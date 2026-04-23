# Memory bank — documentation index

Canonical reference material for SOLE/ATLAS lives in `docs/`. Cursor rules and skills **link here** instead of duplicating long tables.

## Docs (`docs/`)

| Doc | Purpose |
|-----|---------|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System layout, request/locale flow, data boundaries |
| [docs/I18N.md](docs/I18N.md) | Locales, URL shape, `messages/` vs product localized fields |
| [docs/THEME.md](docs/THEME.md) | Dark-first theme, CSS variables, Tailwind mapping, typography |
| [docs/LANDING.md](docs/LANDING.md) | Landing page structure and conversion checklist |

## See also (hub)

```mermaid
flowchart LR
  subgraph hub [Hub]
    README[README.md]
    AGENTS[AGENTS.md]
    MBREADME[memory-bank/README.md]
  end
  subgraph canon [Canonical docs]
    ARCH[docs/ARCHITECTURE.md]
    THEME[docs/THEME.md]
    I18N[docs/I18N.md]
    LANDING[docs/LANDING.md]
  end
  README --> AGENTS
  README --> MBREADME
  AGENTS --> ARCH
  AGENTS --> THEME
  AGENTS --> I18N
  MBREADME --> ARCH
  MBREADME --> THEME
  MBREADME --> I18N
  MBREADME --> LANDING
```

- Repo root: [README.md](../README.md), [AGENTS.md](../AGENTS.md)
