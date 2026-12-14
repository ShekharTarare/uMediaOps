# uMediaOps - Media Management Suite for Umbraco

[![NuGet](https://img.shields.io/nuget/v/uMediaOps?color=blue)](https://www.nuget.org/packages/uMediaOps)
[![NuGet Downloads](https://img.shields.io/nuget/dt/uMediaOps)](https://www.nuget.org/packages/uMediaOps)
[![Umbraco Marketplace](https://img.shields.io/badge/Umbraco-Marketplace-3544B1?logo=umbraco)](https://marketplace.umbraco.com/package/umediaops)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/ShekharTarare/uMediaOps/blob/main/LICENSE)
[![Umbraco 19](https://img.shields.io/badge/Umbraco-19-orange)](https://umbraco.com)
[![.NET 10](https://img.shields.io/badge/.NET-10.0-purple)](https://dotnet.microsoft.com)

![uMediaOps Logo](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/src/uMediaOps/icon.png)

Comprehensive media management package for Umbraco 19 that helps you find duplicates, clean up unused media, create backups, and track all operations with audit logging.

## Features

| Feature             | Description                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| Duplicate Detection | SHA256-based file hashing with bulk delete operations and reference checking                        |
| Unused Media Finder | Scans content, templates, views, JS, CSS, SCSS, TypeScript, and config files for unreferenced media |
| Backup Management   | Export media library as ZIP with integrity verification                                             |
| Audit Log           | Full history of all media operations with user attribution                                          |
| Analytics Dashboard | Duplicate trends over time, storage savings tracking, and file type statistics                      |

## Screenshots

![Overview Dashboard](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/overview.png)
![Duplicate Detection](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/duplicates.png)
![Duplicate Results](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/duplicates-results.png)
![Duplicate Group Detail](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/individual-duplicates-page.png)
![Unused Media Finder](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/unused-media-finder.png)
![Unused Media Results](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/unused-media-finder-results.png)
![Backup Management](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/backup-management.png)
![Audit Log](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/screenshots/audit-log.png)

## Installation

```bash
dotnet add package uMediaOps
```

> **On Umbraco 18?** Use `dotnet add package uMediaOps --version 2.0.0`. **On Umbraco 17?** Use `dotnet add package uMediaOps --version 1.0.6`.

The package automatically:

- Registers all services via Umbraco's Composer pattern
- Runs database migrations on first startup
- Adds the "uMediaOps" section to the Umbraco backoffice

## Getting Started

After installing the package and restarting your Umbraco site:

1. Log in to the Umbraco backoffice
2. Go to **Users** section → select your user group (e.g., "Administrators")
3. Under **Permissions → Sections**, enable the **uMediaOps** section and save
4. Refresh the page — the **uMediaOps** icon will appear in the left sidebar
5. Click it to access the Overview dashboard with all features

## Configuration

Add to your `appsettings.json` (optional — defaults are provided):

```json
{
  "uMediaOps": {
    "BackupDirectory": "~/App_Data/uMediaOps/Backups",
    "BackupRetentionDays": 30
  }
}
```

| Setting               | Default                        | Description                                                                 |
| --------------------- | ------------------------------ | --------------------------------------------------------------------------- |
| `BackupDirectory`     | `~/App_Data/uMediaOps/Backups` | Directory for backup ZIP files. `~/` resolves to content root.              |
| `BackupRetentionDays` | `30`                           | Days to retain backups before cleanup eligibility. `0` = keep indefinitely. |

## Requirements

- Umbraco 19.0+
- .NET 11.0+
- SQLite or SQL Server

## Version Compatibility

| uMediaOps Version | Umbraco Version | .NET Version | Branch    | NuGet Package    |
| ----------------- | --------------- | ------------ | --------- | ---------------- |
| **3.x**           | Umbraco 19.x    | .NET 11      | `main`    | `uMediaOps` v3.x |
| **2.x**           | Umbraco 18.x    | .NET 10      | `v18/dev` | `uMediaOps` v2.x |
| **1.x**           | Umbraco 17.x    | .NET 10      | `v17/dev` | `uMediaOps` v1.x |

### Which version should I use?

- **Umbraco 19** → Install `uMediaOps` version 3.x (`dotnet add package uMediaOps`)
- **Umbraco 18** → Install `uMediaOps` version 2.x (`dotnet add package uMediaOps --version 2.0.0`)
- **Umbraco 17** → Install `uMediaOps` version 1.x (`dotnet add package uMediaOps --version 1.0.6`)

### Upgrading from 2.x to 3.x

If you're upgrading from Umbraco 18 to Umbraco 19:

1. Install the .NET 11 SDK and set your project to `net11.0`
2. Update your Umbraco packages to 19.x
3. Update uMediaOps to 3.x: `dotnet add package uMediaOps --version 3.0.0`
4. Build and run, no migration steps required

The backoffice in Umbraco 19 authenticates with a cookie instead of client-side tokens, and uMediaOps 3.x uses that. Database tables, configuration, and functionality remain the same.

### Upgrading from 1.x to 2.x

If you're upgrading from Umbraco 17 to Umbraco 18:

1. Update your Umbraco packages to 18.x
2. Update uMediaOps to 2.x: `dotnet add package uMediaOps --version 2.0.0`
3. Build and run — no code changes or migration steps required

The v2.0 package is API-compatible with v1.x. The only change is the Umbraco version target. All database tables, configuration, and functionality remain the same.

### Branch Strategy

- **`main`** — Active development for Umbraco 19 (v3.x releases)
- **`v18/dev`** — Maintenance branch for Umbraco 18 (v2.x patch releases)
- **`v17/dev`** — Maintenance branch for Umbraco 17 (v1.x patch releases)

## Database Tables

uMediaOps creates the following tables automatically via migrations:

- `uMediaOps_FileHashes` — SHA256 hashes for duplicate detection
- `uMediaOps_References` — Media reference tracking
- `uMediaOps_AuditLog` — Operation audit trail
- `uMediaOps_Analytics` — Scan statistics and trends
- `uMediaOps_Backups` — Backup metadata
- `uMediaOps_UnusedMediaScans` — Unused media scan metadata
- `uMediaOps_UnusedMediaItems` — Individual unused media items

## API Endpoints

All endpoints require backoffice authentication and are available under:
`/umbraco/management/api/v1/umediaops/`

| Route Prefix           | Description                        |
| ---------------------- | ---------------------------------- |
| `umediaops/scan`       | Duplicate scan operations          |
| `umediaops/duplicates` | Duplicate group management         |
| `umediaops/unused`     | Unused media scanning              |
| `umediaops/backup`     | Backup create/list/download/delete |
| `umediaops/auditlog`   | Audit log queries                  |
| `umediaops/analytics`  | Statistics and trends              |
| `umediaops/references` | Media reference lookups            |

## Known Limitations

- Background operations (scans, backups) run in-process. If the app pool recycles mid-operation, work in progress will be lost.
- Progress tracking uses in-process memory cache, designed for single-instance deployments.

## Documentation

- [Contributing](https://github.com/ShekharTarare/uMediaOps/blob/main/CONTRIBUTING.md)

## License

MIT License — see [LICENSE](https://github.com/ShekharTarare/uMediaOps/blob/main/LICENSE) for details.
