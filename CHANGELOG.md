# Changelog

All notable changes to uMediaOps will be documented in this file.

## [3.0.1] - 2026-12-16

### Fixed

- When a request returns 401, the backoffice helper now uses the result of Umbraco's `keepAlive()` to decide whether the session was renewed. Previously the result was ignored, so an expired session could trigger a pointless retry

### Changed

- Version bumped to 3.0.1 in the package, manifest, dashboard label and `?v=` cache-busters, so browsers load the updated helper

### Notes

- No database migrations. Upgrading from 3.0.0 needs no configuration changes

## [3.0.0] - 2026-12-16

### Changed

- Upgraded to Umbraco 19 (version range `[19.0.0,20.0.0)`) and .NET 11 (`net11.0`)
- Backoffice requests now authenticate with Umbraco 19's backoffice cookie (`credentials: 'include'`) instead of reading a bearer token from the auth context, which Umbraco 19 removed. The token cache and refresh logic in `authentication-helper.js` are gone. On a 401 the helper extends the session once and retries
- Backoffice files are loaded with a `?v=3.0.0` query, so browsers pick up the new files after upgrading instead of running cached 2.x code
- Overview dashboard version label updated to v3.0.0

### Security

- The package build pins `Microsoft.Bcl.Cryptography` 11.0.1 (GHSA-jhxf-6qff-p2jg). Umbraco 19.0.0 pulls in the vulnerable 10.0.2 transitively. The pin is not passed on to sites that install uMediaOps, so patch it in your own site's project file if your dependency scan reports it

### CI

- The build workflow fails if the csproj version, `umbraco-package.json`, the dashboard label or any `?v=` cache-buster disagree
- The publish workflow uses NuGet Trusted Publishing (OIDC) instead of a stored API key, accepts a tag for manual publishing of any supported line, and builds each line with the .NET SDK it targets
- Workflows use the Node 24 versions of their actions (`checkout@v7`, `setup-dotnet@v6`, `upload-artifact@v7`, `action-gh-release@v3`)

### Test site

- Updated to Umbraco 19.0.0 and .NET 11
- Navigation views use the Umbraco 19 `Children(...)` method, which replaced the `Children` property
- Removed the `AllowEditInvariantFromNonDefault` setting, which Umbraco 19 no longer reads

### Documentation

- README covers Umbraco 17, 18 and 19: compatibility table and install commands per version, requirements, upgrade steps, and new How It Works and Security sections
- Test site README updated to Umbraco 19

### Notes

- The `main` branch now targets Umbraco 19
- For Umbraco 18, use the `v18/dev` branch (version 2.x). For Umbraco 17, use `v17/dev` (version 1.x)
- No database migrations in this release. Upgrading from 2.x keeps existing hashes, references, backups and audit logs
- No changes to the management API routes or configuration settings

## [2.0.0] - 2026-07-26

### Changed

- Upgraded to Umbraco 18 (version range `[18.0.0,19.0.0)`)

## [1.0.6] - 2026-05-21

### Fixed

- Image previews use HMAC-signed thumbnail URLs

## [1.0.5] - 2026-05-15

### Fixed

- `App_Plugins` deployment on macOS and Linux

## [1.0.0] - 2026-04-27

- Initial release for Umbraco 17: duplicate detection, unused media finder, backup management and audit logging
