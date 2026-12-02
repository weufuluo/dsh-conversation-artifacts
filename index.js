import path from 'node:path'

export const name = 'conversation-artifacts'
export const inject = ['connection', 'sessionQuery', 'sessionPersistence']

const ROUTE_PATH = '/api/artifact-library.index'

/** Tools whose successful calls create or change a workspace file. */
const FILE_WRITE_TOOLS = new Set([
  'write',
  'write_file',
  'create_file',
  'edit',
  'edit_file',
  'multi_edit',
  'multiedit',
  'apply_patch',
  'applypatch',
  'str_replace',
  'str_replace_editor',
  'replace_in_file',
  'notebook_edit',
])

const NOISE_SEGMENT = /(^|[\\/])(node_modules|\.git)([\\/]|$)/

/**
 * Register one authenticated, read-only JSON route that builds the artifact
 * catalog for every stored conversation.
 */
export function apply(ctx) {
  const { sessionQuery, sessionPersistence, connection } = ctx
  const scans = new Map()

  const readSession = (sessionId, signal) => sessionQuery.readSession(sessionId, signal)

  async function scanSession(record, signal) {
    const header = record.header
    const snapshot = record.persisted
      ? await sessionPersistence.stat(header.id, { signal }).catch(() => undefined)
      : undefined
    const cacheKey = snapshot && !record.live
      ? `${String(snapshot.revision)}|${snapshot.eventCount ?? ''}|${snapshot.sizeBytes ?? ''}`
      : null
    if (cacheKey) {
      const cached = scans.get(header.id)
      if (cached && cached.key === cacheKey) return cached.value
    }

    const log = await readSession(header.id, signal)
    const value = summarize(log, header, record.live)
    if (cacheKey) scans.set(header.id, { key: cacheKey, value })
    return value
  }

  async function index(signal) {
    const records = await sessionQuery.listSessions(signal)
    const rows = await mapLimit(records, 4, async (record) => {
      const header = record.header
      try {
        return await scanSession(record, signal)
      } catch (error) {
        return {
          id: header.id,
          title: null,
          cwd: header.cwd ?? null,
          createdAt: header.createdAt,
          updatedAt: header.createdAt,
          live: record.live,
          artifacts: [],
          error: messageOf(error),
        }
      }
    })
    rows.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
    return {
      version: 1,
      generatedAt: new Date().toISOString(),
      sessions: rows,
    }
  }

  ctx.effect(() => {
    const dispose = connection.fetch.register({
      path: ROUTE_PATH,
      methods: ['GET'],
      requestBody: 'buffered',
      fetch: async (request) => {
        try {
          const body = await index(request.signal)
          return Response.json(body, {
            headers: { 'cache-control': 'no-store' },
          })
        } catch (error) {
          return Response.json(
            { error: messageOf(error) },
            { status: 500, headers: { 'cache-control': 'no-store' } },
          )
        }
      },
    })
    return () => {
      void dispose()
    }
  }, 'conversation-artifacts: index route')
}

/**
 * Derive the conversation folder: title, cwd, timestamps, and every file the
 * conversation declared or wrote.
 */
function summarize(log, header, live) {
  const cwd = header.cwd ?? undefined
  const artifacts = new Map()
  const calls = new Map()
  let title = null
  let updatedAt = header.createdAt

  for (const event of log.events.slice(log.inheritedEventCount ?? 0)) {
    if (typeof event.time === 'number' && event.time > Date.parse(updatedAt)) {
      updatedAt = new Date(event.time).toISOString()
    }

    if (event.type === 'session/title') {
      const next = event.data?.title
      if (typeof next === 'string' && next.trim()) title = next.trim()
      continue
    }

    if (event.type === 'tool/call') {
      const data = event.data ?? {}
      const paths = writtenPaths(data.name, parseArguments(data.arguments), cwd)
      if (paths.length > 0) calls.set(String(data.callId), paths)
      continue
    }

    if (event.type === 'tool/result') {
      const data = event.data ?? {}
      const callId = String(data.message?.toolCallId ?? '')
      const paths = calls.get(callId)
      if (!paths) continue
      calls.delete(callId)
      if (data.message?.isError === true || data.error) continue
      for (const file of paths) addArtifact(artifacts, file, undefined, data.turn, 'written')
      continue
    }

    if (event.type === 'deliverables/presented') {
      const data = event.data ?? {}
      for (const file of Array.isArray(data.files) ? data.files : []) {
        if (!file || typeof file.path !== 'string') continue
        const absolute = resolvePath(file.path, cwd)
        if (!absolute) continue
        addArtifact(artifacts, absolute, file.description, data.turn, 'presented')
      }
    }
  }

  const files = [...artifacts.values()].sort((a, b) => {
    if (b.turn !== a.turn) return b.turn - a.turn
    if (a.source !== b.source) return a.source === 'presented' ? -1 : 1
    return a.display.localeCompare(b.display)
  })

  return {
    id: header.id,
    title,
    cwd: header.cwd ?? null,
    createdAt: header.createdAt,
    updatedAt,
    live,
    artifacts: files,
  }
}

function addArtifact(map, file, description, turn, source) {
  const key = file.absolute
  const previous = map.get(key)
  if (previous) {
    if (source === 'presented' && previous.source !== 'presented') {
      previous.source = source
      previous.turn = Number.isInteger(turn) ? turn : previous.turn
      if (description) previous.description = description
    }
    return
  }
  map.set(key, {
    path: file.absolute,
    display: file.display,
    description: typeof description === 'string' && description.trim() ? description.trim() : undefined,
    turn: Number.isInteger(turn) ? turn : 0,
    source,
  })
}

function writtenPaths(toolName, args, cwd) {
  if (!FILE_WRITE_TOOLS.has(String(toolName))) return []
  const raw = args?.path ?? args?.file_path ?? args?.filePath ?? args?.target_file ?? args?.filename
  const paths = []
  if (typeof raw === 'string') paths.push(raw)
  if (Array.isArray(args?.files)) {
    for (const entry of args.files) {
      if (typeof entry === 'string') paths.push(entry)
      else if (entry && typeof entry.path === 'string') paths.push(entry.path)
    }
  }
  if (String(toolName).toLowerCase().includes('patch') && typeof args?.patch === 'string') {
    for (const match of args.patch.matchAll(/^\*\*\* (?:Add|Update|Move to) File: (.+)$/gm)) {
      paths.push(match[1].trim())
    }
  }
  const unique = new Set()
  for (const item of paths) {
    const file = resolvePath(item, cwd)
    if (!file) continue
    if (cwd && !isInside(cwd, file.absolute)) continue
    unique.add(file)
  }
  return [...unique]
}

function isInside(root, absolute) {
  const relative = path.relative(root, absolute)
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative))
}

function resolvePath(value, cwd) {
  if (typeof value !== 'string') return undefined
  const raw = value.trim()
  if (!raw || raw.includes('\0')) return undefined
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) && !/^file:/i.test(raw)) return undefined
  const withoutScheme = raw.startsWith('file:') ? raw.slice('file:'.length) : raw
  const absolute = path.isAbsolute(withoutScheme)
    ? path.normalize(withoutScheme)
    : cwd
      ? path.resolve(cwd, withoutScheme)
      : undefined
  if (!absolute || NOISE_SEGMENT.test(absolute)) return undefined
  if (!cwd) {
    return { absolute, display: absolute }
  }
  const relative = path.relative(cwd, absolute)
  const display =
    relative && !relative.startsWith('..') && !path.isAbsolute(relative) ? relative : absolute
  return { absolute, display }
}

function parseArguments(value) {
  if (value && typeof value === 'object') return value
  if (typeof value !== 'string') return {}
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

async function mapLimit(items, limit, run) {
  const results = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const index = next++
      results[index] = await run(items[index], index)
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}
