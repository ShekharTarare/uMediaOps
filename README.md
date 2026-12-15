# uMediaOps - Media Management Suite for Umbraco

[![NuGet](https://img.shields.io/nuget/v/uMediaOps?color=blue)](https://www.nuget.org/packages/uMediaOps)
[![NuGet Downloads](https://img.shields.io/nuget/dt/uMediaOps)](https://www.nuget.org/packages/uMediaOps)
[![Umbraco Marketplace](https://img.shields.io/badge/Umbraco-Marketplace-3544B1?logo=umbraco)](https://marketplace.umbraco.com/package/umediaops)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/ShekharTarare/uMediaOps/blob/main/LICENSE)
[![Umbraco 17–19](https://img.shields.io/badge/Umbraco-17%20%7C%2018%20%7C%2019-orange)](https://umbraco.com)
[![.NET 10 | 11](https://img.shields.io/badge/.NET-10.0%20%7C%2011.0-purple)](https://dotnet.microsoft.com)

![uMediaOps Logo](https://raw.githubusercontent.com/ShekharTarare/uMediaOps/main/src/uMediaOps/icon.png)

Comprehensive media management package for Umbraco that helps you find duplicates, clean up unused media, create backups, and track all operations with audit logging.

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

### Version Compatibility

| uMediaOps Version | Umbraco Version | .NET | Branch    |
| ----------------- | --------------- | ---- | --------- |
| 3.0.x             | 19              | 11   | `main`    |
| 2.0.x             | 18              | 10   | `v18/dev` |
| 1.0.x             | 17              | 10   | `v17/dev` |

### Umbraco 19

```bash
dotnet add package uMediaOps --version 3.0.1
```

### Umbraco 18

```bash
dotnet add package uMediaOps --version 2.0.0
```

### Umbraco 17

```bash
dotnet add package uMediaOps --version 1.0.6
```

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

## How It Works

1. **Scan for duplicates** — Every media file is hashed with SHA256. Files with the same hash are grouped together
2. **Review the groups** — Open a group to compare the files and see where each one is used in your content
3. **Delete safely** — Files that are referenced in content are blocked from deletion by default
4. **Find unused media** — A separate scan looks for media that nothing references, across content, templates, views, scripts, styles and config files
5. **Back up first** — Export the media library as a ZIP and verify its integrity with a checksum
6. **Track everything** — The Audit Log records each operation with the user who ran it, and the Analytics view shows duplicate trends and storage savings

## Requirements

- Umbraco 19 on .NET 11 (for v3.x)
- Umbraco 18 on .NET 10 (for v2.x)
- Umbraco 17 on .NET 10 (for v1.x)
- SQLite or SQL Server

## Upgrading

### From 2.x (Umbraco 18) to 3.x (Umbraco 19)

1. Back up your database. Once Umbraco 19 has upgraded it, Umbraco 18 can no longer open it.
2. Follow Umbraco's [upgrade guide](https://docs.umbraco.com/umbraco-cms/get-started/upgrading-and-migrating/version-specific) to move your site to Umbraco 19 and .NET 11.
3. Update the package:

   ```bash
   dotnet add package uMediaOps --version 3.0.1
   ```

4. Start the site. Umbraco runs its own upgrade first. uMediaOps 3.0.0 has no new database migrations, so its tables and data are used as they are.

Existing file hashes, references, backups, analytics and audit history keep working after the upgrade. No configuration changes are needed.

The updated backoffice files in `App_Plugins/uMediaOps` are copied into your project on build, replacing the 2.x files. Umbraco 19's backoffice authenticates with a cookie instead of client-side tokens, and uMediaOps 3.x uses that.

Umbraco 19.0.0 depends on a version of `Microsoft.Bcl.Cryptography` with a known vulnerability ([GHSA-jhxf-6qff-p2jg](https://github.com/advisories/GHSA-jhxf-6qff-p2jg)), and NuGet shows warning NU1903 for it. This comes from Umbraco, not uMediaOps. Until an Umbraco patch release fixes it, add the patched version to your site project:

```bash
dotnet add package Microsoft.Bcl.Cryptography --version 11.0.1
```

### From 1.x (Umbraco 17) to 2.x (Umbraco 18)

1. Update your Umbraco packages to 18.x
2. Update uMediaOps to 2.x: `dotnet add package uMediaOps --version 2.0.0`
3. Build and run — no code changes or migration steps required

The v2.0 package is API-compatible with v1.x. The only change is the Umbraco version target. All database tables, configuration, and functionality remain the same.

## Security

- All management endpoints require backoffice authentication (the `BackOfficeAccess` policy)
- Files that are referenced in content are blocked from deletion by default, and each blocked attempt is written to the Audit Log
- Backup downloads are checked to make sure the file is inside the configured backup directory
- Backups carry a checksum, and you can verify a backup's integrity from the dashboard
- Every operation is recorded in the Audit Log with the user who ran it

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

- [Changelog](https://github.com/ShekharTarare/uMediaOps/blob/main/CHANGELOG.md)
- [Contributing](https://github.com/ShekharTarare/uMediaOps/blob/main/CONTRIBUTING.md)

## License

MIT License — see [LICENSE](https://github.com/ShekharTarare/uMediaOps/blob/main/LICENSE) for details.
