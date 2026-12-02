window.__ModuleLoader__.load({
  id: 'dsh-conversation-artifacts',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'conversation-artifacts'
    const PANEL_ID = 'conversation-artifacts'
    const ROUTE = 'api/artifact-library.index'

    const zh = {
      panel: '会话产物',
      title: '会话产物',
      subtitle: '{sessions} 个会话 · {artifacts} 个产物',
      search: '搜索会话或产物…',
      clearSearch: '清除搜索',
      refresh: '刷新',
      loading: '正在整理产物…',
      emptyTitle: '还没有会话',
      emptyBody: '开始一次对话后，这里会按会话标题建立文件夹。',
      emptySearch: '没有匹配的会话或产物',
      emptySearchBody: '换一个关键词试试。',
      noArtifacts: '这个会话还没有产物',
      untitled: '未命名会话',
      count: '{n} 个产物',
      errorTitle: '暂时读不到产物',
      errorBody: '插件服务没有返回数据。请稍后重试；如果一直失败，重启 DeepSeek Harness 后再试。',
      retry: '重试',
      opening: '正在打开…',
      openFailed: '无法打开这个产物：{message}',
      openHint: '在右侧栏打开',
      sourcePresented: '产物',
      sourceWritten: '写入',
      turn: '第 {n} 轮',
      justNow: '刚刚',
      minutesAgo: '{n} 分钟前',
      hoursAgo: '{n} 小时前',
      daysAgo: '{n} 天前',
    }

    const en = {
      panel: 'Artifacts',
      title: 'Conversation artifacts',
      subtitle: '{sessions} conversations · {artifacts} artifacts',
      search: 'Search conversations or artifacts…',
      clearSearch: 'Clear search',
      refresh: 'Refresh',
      loading: 'Collecting artifacts…',
      emptyTitle: 'No conversations yet',
      emptyBody: 'Start a conversation and its artifacts will appear in a folder named after it.',
      emptySearch: 'No matching conversations or artifacts',
      emptySearchBody: 'Try another keyword.',
      noArtifacts: 'No artifacts in this conversation yet',
      untitled: 'Untitled conversation',
      count: '{n} artifacts',
      errorTitle: 'Artifacts are unavailable',
      errorBody: 'The plugin service did not return data. Retry in a moment; if it keeps failing, restart DeepSeek Harness.',
      retry: 'Retry',
      opening: 'Opening…',
      openFailed: 'Could not open this artifact: {message}',
      openHint: 'Open in right sidebar',
      sourcePresented: 'Presented',
      sourceWritten: 'Written',
      turn: 'Turn {n}',
      justNow: 'just now',
      minutesAgo: '{n} min ago',
      hoursAgo: '{n} h ago',
      daysAgo: '{n} d ago',
    }

    const CSS = `
[data-dsh-artifact-library] { box-sizing: border-box; }
[data-dsh-artifact-library] *, [data-dsh-artifact-library] *::before, [data-dsh-artifact-library] *::after { box-sizing: border-box; }
[data-dsh-artifact-library] .al-page {
  display: flex; flex-direction: column; height: 100%; min-height: 100%;
  background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary);
  font-family: inherit; font-size: 13px; line-height: 1.5;
}
[data-dsh-artifact-library] .al-head {
  flex: none; padding: calc(var(--dsh-frame-top-clearance, 48px) + 10px) 28px 0;
}
[data-dsh-artifact-library] .al-inner { width: 100%; max-width: 960px; margin: 0 auto; }
[data-dsh-artifact-library] .al-title-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
[data-dsh-artifact-library] .al-title { margin: 0; font-size: 22px; line-height: 1.25; font-weight: 600; letter-spacing: -0.02em; }
[data-dsh-artifact-library] .al-subtitle { margin: 6px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
[data-dsh-artifact-library] .al-refresh {
  flex: none; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 11px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 9px; background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer;
}
[data-dsh-artifact-library] .al-refresh:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); }
[data-dsh-artifact-library] .al-search {
  display: flex; align-items: center; gap: 9px; height: 38px; margin-top: 18px; padding: 0 11px;
  border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary);
}
[data-dsh-artifact-library] .al-search:focus-within { border-color: var(--dsw-alias-brand-primary); }
[data-dsh-artifact-library] .al-search input {
  flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--dsw-alias-label-primary);
  font: inherit; font-size: 13px;
}
[data-dsh-artifact-library] .al-search input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.8; }
[data-dsh-artifact-library] .al-clear {
  display: inline-grid; place-items: center; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 6px;
  background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer;
}
[data-dsh-artifact-library] .al-clear:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
[data-dsh-artifact-library] .al-scroll { flex: 1; min-height: 0; overflow: auto; padding: 18px 28px 64px; }
[data-dsh-artifact-library] .al-folder {
  margin-bottom: 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1); overflow: hidden;
}
[data-dsh-artifact-library] .al-folder.is-open { border-color: var(--dsw-alias-border-l2); }
[data-dsh-artifact-library] .al-folder-head {
  display: flex; align-items: center; gap: 9px; width: 100%; padding: 11px 13px;
  border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
[data-dsh-artifact-library] .al-folder-head:hover { background: var(--dsw-alias-bg-layer-2); }
[data-dsh-artifact-library] .al-chevron { flex: none; color: var(--dsw-alias-label-secondary); transition: transform 140ms ease; }
[data-dsh-artifact-library] .al-folder.is-open .al-chevron { transform: rotate(90deg); }
[data-dsh-artifact-library] .al-folder-glyph { flex: none; color: var(--dsw-alias-state-warn-primary); }
[data-dsh-artifact-library] .al-folder-title {
  flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  font-size: 13.5px; font-weight: 550;
}
[data-dsh-artifact-library] .al-folder-time { flex: none; color: var(--dsw-alias-label-secondary); font-size: 11px; }
[data-dsh-artifact-library] .al-count {
  flex: none; min-width: 22px; height: 20px; padding: 0 7px; border-radius: 999px;
  display: inline-grid; place-items: center; background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary); font-size: 11px; font-variant-numeric: tabular-nums;
}
[data-dsh-artifact-library] .al-files { border-top: 1px solid var(--dsw-alias-border-l1); padding: 5px; }
[data-dsh-artifact-library] .al-file {
  display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 9px;
  border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer;
}
[data-dsh-artifact-library] .al-file:hover { background: var(--dsw-alias-bg-layer-2); }
[data-dsh-artifact-library] .al-file:disabled { cursor: progress; opacity: 0.65; }
[data-dsh-artifact-library] .al-file-glyph {
  flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary);
}
[data-dsh-artifact-library] .al-file-glyph.is-code { color: var(--dsw-alias-brand-primary); }
[data-dsh-artifact-library] .al-file-glyph.is-doc { color: var(--dsw-alias-state-warn-primary); }
[data-dsh-artifact-library] .al-file-glyph.is-image { color: var(--dsw-alias-state-success-primary); }
[data-dsh-artifact-library] .al-file-glyph.is-data { color: var(--dsw-alias-state-idle-primary); }
[data-dsh-artifact-library] .al-file-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
[data-dsh-artifact-library] .al-file-name {
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 500;
}
[data-dsh-artifact-library] .al-file-path {
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dsw-alias-label-secondary); font-size: 11px;
}
[data-dsh-artifact-library] .al-file-side {
  flex: none; display: inline-flex; align-items: center; gap: 5px; color: var(--dsw-alias-label-secondary);
  font-size: 11px; opacity: 0; transition: opacity 120ms ease;
}
[data-dsh-artifact-library] .al-file:hover .al-file-side, [data-dsh-artifact-library] .al-file:focus-visible .al-file-side { opacity: 1; }
[data-dsh-artifact-library] .al-file:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
[data-dsh-artifact-library] .al-empty-folder { padding: 10px 12px 12px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
[data-dsh-artifact-library] .al-empty {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  min-height: 280px; padding: 40px 20px; text-align: center;
}
[data-dsh-artifact-library] .al-empty-icon {
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1); border: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary); margin-bottom: 4px;
}
[data-dsh-artifact-library] .al-empty-title { font-size: 14px; font-weight: 550; }
[data-dsh-artifact-library] .al-empty-body { max-width: 340px; color: var(--dsw-alias-label-secondary); font-size: 12.5px; }
[data-dsh-artifact-library] .al-error {
  margin: 0 0 14px; padding: 12px 14px; border: 1px solid var(--dsw-alias-state-error-primary);
  border-radius: 10px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent);
}
[data-dsh-artifact-library] .al-error-title { font-weight: 550; font-size: 13px; }
[data-dsh-artifact-library] .al-error-body { margin-top: 3px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
[data-dsh-artifact-library] .al-error-actions { margin-top: 9px; }
[data-dsh-artifact-library] .al-retry {
  height: 28px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 7px;
  background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; cursor: pointer;
}
[data-dsh-artifact-library] .al-retry:hover { background: var(--dsw-alias-bg-layer-2); }
[data-dsh-artifact-library] .al-toast {
  display: flex; align-items: flex-start; gap: 8px; margin: 0 0 12px; padding: 10px 12px;
  border: 1px solid var(--dsw-alias-state-error-primary); border-radius: 9px;
  background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); font-size: 12px;
}
[data-dsh-artifact-library] .al-toast button {
  flex: none; margin-left: auto; border: 0; background: transparent; color: var(--dsw-alias-label-secondary);
  cursor: pointer; font: inherit; padding: 0 2px;
}
[data-dsh-artifact-library] .al-skeleton { display: flex; flex-direction: column; gap: 10px; }
[data-dsh-artifact-library] .al-skeleton-row {
  height: 52px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-l1);
  background: linear-gradient(100deg, var(--dsw-alias-bg-layer-1) 30%, var(--dsw-alias-bg-layer-2) 50%, var(--dsw-alias-bg-layer-1) 70%);
  background-size: 220% 100%; animation: al-shimmer 1.4s ease-in-out infinite;
}
@keyframes al-shimmer { 0% { background-position: 120% 0; } 100% { background-position: -120% 0; } }
[data-dsh-artifact-library] .al-spinner {
  width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid var(--dsw-alias-border-l2);
  border-top-color: var(--dsw-alias-brand-primary); animation: al-spin 700ms linear infinite;
}
@keyframes al-spin { to { transform: rotate(360deg); } }
@media (max-width: 720px) {
  [data-dsh-artifact-library] .al-head { padding-left: 16px; padding-right: 16px; }
  [data-dsh-artifact-library] .al-scroll { padding-left: 16px; padding-right: 16px; }
  [data-dsh-artifact-library] .al-title { font-size: 19px; }
}
@media (prefers-reduced-motion: reduce) {
  [data-dsh-artifact-library] .al-skeleton-row, [data-dsh-artifact-library] .al-spinner { animation: none; }
}
`

    const ICON_PATHS = {
      code: ['M7.5 6.5 3.5 10l4 3.5', 'M12.5 6.5 16.5 10l-4 3.5'],
      image: ['M3.5 4.5h13v11h-13z', 'M3.5 12.5l3.2-3.2 3.1 3.1 2.2-2.2 3.5 3.5', 'M12.8 7.3a1 1 0 1 0 0-.1'],
      doc: ['M5 2.8h6.4L15.5 7v10.2H5z', 'M11 2.8V7h4.5', 'M7.2 9.5h6', 'M7.2 12h6'],
      data: ['M5 3.5c-1 0-1.5.6-1.5 1.6v2.2c0 1-.5 1.7-1.5 1.7 1 0 1.5.7 1.5 1.7v2.2c0 1 .5 1.6 1.5 1.6', 'M15 3.5c1 0 1.5.6 1.5 1.6v2.2c0 1 .5 1.7 1.5 1.7-1 0-1.5.7-1.5 1.7v2.2c0 1-.5 1.6-1.5 1.6'],
      file: ['M5 2.8h6.4L15.5 7v10.2H5z', 'M11 2.8V7h4.5'],
      folder: ['M2.8 5.2c0-.9.7-1.6 1.6-1.6h3.4l1.7 2h6.1c.9 0 1.6.7 1.6 1.6v7.6c0 .9-.7 1.6-1.6 1.6H4.4c-.9 0-1.6-.7-1.6-1.6z'],
      chevron: ['M8 5.5l4.5 4.5L8 14.5'],
      search: ['M9 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z', 'M13.2 13.2 17 17'],
      refresh: ['M16 10a6 6 0 1 1-1.8-4.3', 'M16 3.5V7h-3.5'],
      close: ['M6 6l8 8', 'M14 6l-8 8'],
      arrow: ['M6 14 14 6', 'M8 6h6v6'],
      spark: ['M10 3.5 11.4 8.6 16.5 10l-5.1 1.4L10 16.5 8.6 11.4 3.5 10l5.1-1.4z'],
    }

    function Glyph({ name, size = 18, strokeWidth = 1.5, className }) {
      const paths = ICON_PATHS[name] || ICON_PATHS.file
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 20 20',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          className,
        },
        paths.map((d, index) => h('path', { key: index, d })),
      )
    }

    function PanelIcon({ size = 20 }) {
      return h(
        'span',
        { className: 'al-panel-icon', style: { display: 'inline-grid', placeItems: 'center', width: size, height: size } },
        h(
          'svg',
          {
            width: size,
            height: size,
            viewBox: '0 0 20 20',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.4,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': true,
          },
          h('path', { d: 'M2.4 5.1c0-.8.6-1.4 1.4-1.4h3.2l1.6 1.9h6.6c.8 0 1.4.6 1.4 1.4v7.4c0 .8-.6 1.4-1.4 1.4H3.8c-.8 0-1.4-.6-1.4-1.4z' }),
          h('path', { d: 'M10.1 7.8l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7z' }),
        ),
      )
    }

    function fill(template, vars) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
      )
    }

    function basename(file) {
      const text = String(file).replace(/\\/g, '/')
      const index = text.lastIndexOf('/')
      return index >= 0 ? text.slice(index + 1) || text : text
    }

    function dirname(file) {
      const text = String(file).replace(/\\/g, '/')
      const index = text.lastIndexOf('/')
      return index > 0 ? text.slice(0, index) : ''
    }

    function extensionOf(name) {
      const base = basename(name)
      const dot = base.lastIndexOf('.')
      return dot > 0 ? base.slice(dot + 1).toLowerCase() : ''
    }

    const CODE_EXT = new Set(['js', 'jsx', 'ts', 'tsx', 'mjs', 'cjs', 'py', 'rb', 'go', 'rs', 'java', 'kt', 'swift', 'c', 'h', 'cc', 'cpp', 'hpp', 'cs', 'php', 'sh', 'bash', 'zsh', 'fish', 'ps1', 'lua', 'vue', 'svelte', 'html', 'css', 'scss', 'less', 'sql', 'yaml', 'yml', 'toml', 'ini', 'xml', 'gradle'])
    const DATA_EXT = new Set(['json', 'jsonl', 'csv', 'tsv', 'ndjson', 'parquet', 'xlsx', 'xls', 'sqlite', 'db'])
    const DOC_EXT = new Set(['md', 'mdx', 'txt', 'pdf', 'doc', 'docx', 'rtf', 'ppt', 'pptx', 'epub', 'log'])
    const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'ico', 'tiff', 'avif'])

    function fileKind(name) {
      const ext = extensionOf(name)
      if (CODE_EXT.has(ext)) return 'code'
      if (DATA_EXT.has(ext)) return 'data'
      if (IMAGE_EXT.has(ext)) return 'image'
      if (DOC_EXT.has(ext)) return 'doc'
      return 'file'
    }

    function encodeSegment(value) {
      return encodeURIComponent(value).replace(/%3A/gi, ':')
    }

    function sessionFileAddress(sessionId, filePath) {
      const normalized = String(filePath).replace(/\\/g, '/').replace(/^\.\//, '')
      const joined = normalized.split('/').map(encodeSegment).join('/')
      return 'dsh-resource://file/session/' + encodeSegment(sessionId) + '/' + joined
    }

    function delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms))
    }

    function relativeTime(iso, t) {
      const value = Date.parse(iso)
      if (!Number.isFinite(value)) return ''
      const diff = Date.now() - value
      if (diff < 60_000) return t('justNow')
      if (diff < 3_600_000) return fill(t('minutesAgo'), { n: Math.floor(diff / 60_000) })
      if (diff < 86_400_000) return fill(t('hoursAgo'), { n: Math.floor(diff / 3_600_000) })
      if (diff < 7 * 86_400_000) return fill(t('daysAgo'), { n: Math.floor(diff / 86_400_000) })
      return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    }

    function SectionEmpty({ t, kind }) {
      const searching = kind === 'search'
      return h(
        'div',
        { className: 'al-empty' },
        h('span', { className: 'al-empty-icon' }, h(Glyph, { name: searching ? 'search' : 'folder', size: 22 })),
        h('div', { className: 'al-empty-title' }, t(searching ? 'emptySearch' : 'emptyTitle')),
        h('div', { className: 'al-empty-body' }, t(searching ? 'emptySearchBody' : 'emptyBody')),
      )
    }

    function FileRow({ artifact, sessionId, openingKey, onOpen, t }) {
      const key = sessionId + ':' + artifact.path
      const opening = openingKey === key
      const pathText = artifact.description || dirname(artifact.display) || artifact.display
      return h(
        'button',
        {
          type: 'button',
          className: 'al-file',
          disabled: opening,
          title: artifact.display + (artifact.description ? '\n' + artifact.description : ''),
          onClick: () => onOpen(sessionId, artifact.display),
        },
        h(
          'span',
          { className: 'al-file-glyph is-' + fileKind(artifact.display) },
          h(Glyph, { name: fileKind(artifact.display), size: 16 }),
        ),
        h(
          'span',
          { className: 'al-file-body' },
          h('span', { className: 'al-file-name' }, basename(artifact.display)),
          h('span', { className: 'al-file-path' }, pathText),
        ),
        h(
          'span',
          { className: 'al-file-side' },
          opening
            ? [h('span', { key: 'spinner', className: 'al-spinner' }), t('opening')]
            : [artifact.source === 'presented' ? t('sourcePresented') : null, h(Glyph, { key: 'arrow', name: 'arrow', size: 13 })],
        ),
      )
    }

    function Folder({ session, open, onToggle, onOpen, openingKey, t }) {
      const count = session.artifacts.length
      const title = session.title || t('untitled')
      return h(
        'section',
        { className: 'al-folder' + (open ? ' is-open' : '') },
        h(
          'button',
          {
            type: 'button',
            className: 'al-folder-head',
            'aria-expanded': open,
            onClick: onToggle,
            title: title,
          },
          h(Glyph, { name: 'chevron', size: 14, className: 'al-chevron' }),
          h(Glyph, { name: 'folder', size: 18, className: 'al-folder-glyph' }),
          h('span', { className: 'al-folder-title' }, title),
          h('span', { className: 'al-folder-time' }, relativeTime(session.updatedAt, t)),
          h('span', { className: 'al-count', title: fill(t('count'), { n: count }) }, count),
        ),
        open
          ? h(
              'div',
              { className: 'al-files' },
              count === 0
                ? h('div', { className: 'al-empty-folder' }, t('noArtifacts'))
                : session.artifacts.map((artifact) =>
                    h(FileRow, {
                      key: artifact.path,
                      artifact,
                      sessionId: session.id,
                      openingKey,
                      onOpen,
                      t,
                    }),
                  ),
            )
          : null,
      )
    }

    function ArtifactLibraryPage(props) {
      const { api, t } = props
      const [state, setState] = React.useState({ status: 'loading' })
      const [query, setQuery] = React.useState('')
      const [expanded, setExpanded] = React.useState(() => new Set())
      const [reload, setReload] = React.useState(0)
      const [openingKey, setOpeningKey] = React.useState(null)
      const [message, setMessage] = React.useState(null)
      const initialized = React.useRef(false)

      React.useEffect(() => {
        const controller = new AbortController()
        let alive = true
        setState((previous) => (previous.status === 'ready' ? previous : { status: 'loading' }))
        api
          .loadIndex(controller.signal)
          .then((data) => {
            if (!alive) return
            setState({ status: 'ready', data })
          })
          .catch((error) => {
            if (!alive || error?.name === 'AbortError') return
            setState({ status: 'error', error: error?.message || String(error) })
          })
        return () => {
          alive = false
          controller.abort()
        }
      }, [reload])

      React.useEffect(() => {
        if (state.status !== 'ready' || initialized.current) return
        const sessions = state.data.sessions
        if (sessions.length === 0) return
        initialized.current = true
        const first = sessions.find((session) => session.artifacts.length > 0) || sessions[0]
        setExpanded(new Set([first.id]))
      }, [state])

      React.useEffect(() => {
        if (!message) return undefined
        const timer = setTimeout(() => setMessage(null), 6000)
        return () => clearTimeout(timer)
      }, [message])

      const data = state.status === 'ready' ? state.data : null
      const sessions = React.useMemo(() => {
        if (!data) return []
        const needle = query.trim().toLowerCase()
        if (!needle) return data.sessions
        return data.sessions.filter((session) => {
          if ((session.title || '').toLowerCase().includes(needle)) return true
          return session.artifacts.some((artifact) =>
            (artifact.display + ' ' + (artifact.description || '')).toLowerCase().includes(needle),
          )
        })
      }, [data, query])

      const totalArtifacts = data
        ? data.sessions.reduce((sum, session) => sum + session.artifacts.length, 0)
        : 0

      const toggle = React.useCallback((sessionId) => {
        setExpanded((previous) => {
          const next = new Set(previous)
          if (next.has(sessionId)) next.delete(sessionId)
          else next.add(sessionId)
          return next
        })
      }, [])

      const open = React.useCallback(
        async (sessionId, filePath) => {
          const key = sessionId + ':' + filePath
          setOpeningKey(key)
          setMessage(null)
          try {
            await api.openArtifact(sessionId, filePath)
          } catch (error) {
            const reason = error?.message || String(error)
            setMessage(fill(t('openFailed'), { message: reason }))
          } finally {
            setOpeningKey(null)
          }
        },
        [api, t],
      )

      const retry = () => {
        setState({ status: 'loading' })
        setReload((value) => value + 1)
      }

      let body
      if (state.status === 'loading') {
        body = h(
          'div',
          { className: 'al-skeleton', 'aria-label': t('loading') },
          [0, 1, 2, 3].map((index) => h('div', { key: index, className: 'al-skeleton-row' })),
        )
      } else if (state.status === 'error') {
        body = h(
          'div',
          { className: 'al-error' },
          h('div', { className: 'al-error-title' }, t('errorTitle')),
          h('div', { className: 'al-error-body' }, t('errorBody')),
          h('div', { className: 'al-error-actions' }, h('button', { type: 'button', className: 'al-retry', onClick: retry }, t('retry'))),
        )
      } else if (sessions.length === 0) {
        body = h(SectionEmpty, { t, kind: query.trim() ? 'search' : 'empty' })
      } else {
        const searching = Boolean(query.trim())
        body = sessions.map((session) =>
          h(Folder, {
            key: session.id,
            session,
            open: searching || expanded.has(session.id),
            onToggle: () => toggle(session.id),
            onOpen: open,
            openingKey,
            t,
          }),
        )
      }

      return h(
        'div',
        { className: 'al-page', 'data-dsh-artifact-library': '' },
        h(
          'header',
          { className: 'al-head' },
          h(
            'div',
            { className: 'al-inner' },
            h(
              'div',
              { className: 'al-title-row' },
              h(
                'div',
                null,
                h('h1', { className: 'al-title' }, t('title')),
                h(
                  'p',
                  { className: 'al-subtitle' },
                  data
                    ? fill(t('subtitle'), { sessions: data.sessions.length, artifacts: totalArtifacts })
                    : t('loading'),
                ),
              ),
              h(
                'button',
                { type: 'button', className: 'al-refresh', onClick: retry, title: t('refresh') },
                h(Glyph, { name: 'refresh', size: 14 }),
                t('refresh'),
              ),
            ),
            h(
              'div',
              { className: 'al-search' },
              h(Glyph, { name: 'search', size: 15 }),
              h('input', {
                value: query,
                onChange: (event) => setQuery(event.target.value),
                placeholder: t('search'),
                'aria-label': t('search'),
                spellCheck: false,
              }),
              query
                ? h(
                    'button',
                    { type: 'button', className: 'al-clear', onClick: () => setQuery(''), title: t('clearSearch'), 'aria-label': t('clearSearch') },
                    h(Glyph, { name: 'close', size: 13 }),
                  )
                : null,
            ),
          ),
        ),
        h(
          'div',
          { className: 'al-scroll' },
          h(
            'div',
            { className: 'al-inner' },
            message
              ? h(
                  'div',
                  { className: 'al-toast', role: 'alert' },
                  h('span', null, message),
                  h('button', { type: 'button', onClick: () => setMessage(null), 'aria-label': t('clearSearch') }, h(Glyph, { name: 'close', size: 13 })),
                )
              : null,
            body,
          ),
        ),
      )
    }

    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(NS, { zh, en }),
        'conversation-artifacts: dictionaries',
      )

      ctx.effect(() => {
        const style = document.createElement('style')
        style.setAttribute('data-dsh-conversation-artifacts', '')
        style.textContent = CSS
        document.head.append(style)
        return () => style.remove()
      }, 'conversation-artifacts: styles')

      const t = ctx.locale.bind(NS)

      const api = {
        async loadIndex(signal) {
          const response = await fetch(ROUTE, {
            method: 'GET',
            headers: { accept: 'application/json' },
            signal,
            cache: 'no-store',
          })
          if (!response.ok) {
            let detail = ''
            try {
              const payload = await response.json()
              if (payload && typeof payload.error === 'string') detail = ': ' + payload.error
            } catch {
              // The status is enough when the body is not JSON.
            }
            throw new Error('HTTP ' + response.status + detail)
          }
          const payload = await response.json()
          if (!payload || !Array.isArray(payload.sessions)) {
            throw new Error('Unexpected artifact index payload')
          }
          return payload
        },
        async openArtifact(sessionId, filePath) {
          ctx.layout.selectPanel(null)
          ctx.uiWorkspace.openSession(sessionId)
          await waitForSession(sessionId)
          ctx.sidebarRight.openResource(sessionFileAddress(sessionId, filePath), { revealIfOpened: true })
        },
      }

      async function waitForSession(sessionId) {
        const started = Date.now()
        while (Date.now() - started < 6000) {
          if (ctx.sidebarRight.mounted.getSnapshot() === sessionId) return
          await delay(60)
        }
        throw new Error('session did not become visible')
      }

      ctx.slots.inject('sidebar.panellist', () =>
        ctx.slots.register(
          {
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 10,
            locale: NS,
            label: () => t('panel'),
          },
          PanelIcon,
        ),
      )

      ctx.slots.inject('main', () =>
        ctx.slots.register(
          {
            name: 'main',
            key: PANEL_ID,
            locale: NS,
            inject: () => ({ api, t }),
          },
          ArtifactLibraryPage,
        ),
      )
    }

    return {
      inject: ['slots', 'locale', 'layout', 'uiWorkspace', 'sidebarRight'],
      apply,
    }
  },
})
