# Conversation artifacts

A DeepSeek Harness plugin that gives every conversation its own folder of artifacts.

- Adds **Artifacts** to the left sidebar.
- Each conversation is a folder named after its title.
- Folders contain the files the conversation declared with `present` and the files it successfully created or edited.
- Click an artifact to open it in the right sidebar preview.
- Search filters conversations and artifacts by name or path.
- The index is built from the durable session log, so it also covers conversations that are no longer running.

The plugin registers one authenticated, read-only route (`GET /api/artifact-library.index`) on the Host and a
left-sidebar panel in the browser. It stores no data of its own.

## Install

```sh
dsh plugin add dsh-conversation-artifacts
```

Restart DeepSeek Harness once after installing, so the Host and Client entries load.

## License

MIT.
