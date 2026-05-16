# ReWire OpenWolf

OpenWolf has been initialized for this project.

Useful checks:

```powershell
openwolf status
openwolf scan
openwolf daemon start
```

Current setup notes:

- Core OpenWolf files live in `.wolf/`.
- Hook scripts live in `.wolf/hooks/`.
- Claude hooks in `.claude/settings.json` call the OpenWolf hook scripts.
- The daemon was started successfully for ReWire on 2026-05-16.
