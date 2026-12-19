# Changelog

A complete, technical changelog is available at [GitHub](https://github.com/cevi/automatic_walk-time_tables/releases).

## Version 7 - New Route Editor & Map Layers
- Reworked route editor: floating tool menu, snapping, moving and deleting points, undo history (7.0.0)
- Waypoints are named automatically and can be renamed and given breaks before the export (7.0.0)
- Redesigned walk-time table (Marschzeittabelle) and preview table (7.0.0)
- Additional map layers: public transport stops, fountains, SAC huts, fire pits (Brätlistellen), protected areas and a black and white base map (7.0.0)
- Info popups for public transport stops and fountains, right click shows the coordinates (7.0.0)
- Place search (7.0.0)
- Improved waypoint naming: buildings, schools, sports facilities, dams, spot heights and path intersections are now part of the name index (7.0.0)
- Routing engine considers ground level (bridges and tunnels) (7.0.0)
- Map export uses the native tile resolution of 508 dpi (7.0.0)
- QR code in the PDF is clickable (7.0.0)
- Statistics page (7.0.0)
- Routes are limited to 21 waypoints (7.0.0)
- Imported routes: fetch elevation for KML files with elevation set to zero, support all KML line geometries and GPX files without elevation (7.0.0)
- Automatic map scale selection works again (7.0.0)
- Special characters in waypoint names are exported correctly (7.0.0)
- Security fixes: route ids and file names are validated (7.0.0)
- Security updates: Node.js 24 for the frontend and docs builds (October 2026 Node.js security release), updated base images and dependencies (7.0.1)
- Automatic waypoints prefer points you can recognise on the ground or on the map: stations, huts, summits, passes, bridges, junctions and spot heights, at most 1.5 km apart (7.1.0)
- Better waypoint names: huts and remote inns, bridges named after the river they cross ("Brücke (Linth)"), forks named after the nearby field name or hamlet (7.1.0)
- Waypoint names you find on the map: villages ("Punkt 584 (Banco)"), small lakes ("Stadlersee"), spot heights next to junctions and bus stops; no more empty names, and two places of a route never get the same name (7.1.0)
- Manually added waypoints stay exactly where you click; the 21-waypoint limit no longer blocks drawing a long route (7.1.0)
- Elevation profiles follow bridges and tunnels instead of the terrain below or above them (7.1.0)
- GPX export: heights above sea level instead of ellipsoidal heights (about 50 m too high) (7.1.0)
- Sentinel-2 satellite images as an additional background map, with a choice of the image date (7.1.0)
- Updated name index (swissTLM3D 2026-02, swissNAMES3D 2025) (7.1.0)
- Sharper 1:25'000 map exports: printed at 635 dpi so the swisstopo tiles are not resampled (7.1.0)
- Map export works when the QR code service is down; the PDF is created without the QR code (7.1.0)
- Choose how the route is drawn on the exported map: orange (classic), magenta or highlighter (7.1.0)
- Place search: coordinates (LV95, LV03, WGS 84), type and icon per result, peaks and places ranked above addresses, Ctrl+K / ⌘K to search (7.1.0)
- Redesigned Marschzeittabellen side panel: way points as a timeline, map settings in an export dialog, help and statistics open as dialogs over the map (7.1.0)
- The Excel walk-time table continues on a second page, with up to 42 way points (7.1.0)
- Aerial images load down to 10 cm per pixel when zooming in (7.1.0)
- Map overlays for closed hiking trails (Sperrungen) and livestock guardian dogs (Herdenschutzhunde) show current data (7.1.0)
- Updated routing index (swissTLM3D 2026-02) (7.1.0)
- Angular 22 and TypeScript 6 (7.1.0)
- Dependency updates: Angular 22.3, pypdf 7, gunicorn 27 (7.1.1)
- Python 3.13 for all backend services and Node.js 26 for the frontend and docs builds (7.1.2)
- Security updates: Node.js 26.15.1 for the frontend and docs builds (CVE-2026-143945) and Vite 6.4.6 for the docs (CVE-2026-140097) (7.1.3)
- Security updates of indirect npm dependencies; frontend unit tests run with Vitest and in CI (7.1.4)
- Bug fixes
- Dependency updates

## Version 6 - Route storing & QR Codes
- Exports are now stored in a database. This allows for further exports and:
- QR Code generation for import into swisstopo app
- Add height profile again (revert removal in 5.1.0)
- Improve Drawing: you can now delete the last point of the path
- Improve Drawing: you can now draw off-road paths
- Bug fixes
- Dependency updates

## Version 5 - Drawing Paths directly within the Web App
- Adds basic path drawing functionality to the web app (experimental) (5.0.0)
- Fixes a bug where the generated Excel file was buggy (5.0.0)
- Add 1:5'000 scale to the PDF export (5.0.0)
- Dependency updates
- Bug fixes
- Do not create height profile anymore (5.1.0)
- Always create map pdf and excel (5.1.0)

## Version 4 - Improved Error handling & drop CLI support
- Add option to delete waypoints (4.1.0)
- Added waypoints are now more likely to be selected for the Excel export (4.1.0)
- Error messages are better shown to the user (4.0.0)
- CLI support is fully dropped (4.0.0)
- Map numbers computation uses less API requests (4.0.0)
- Healthcheck for docker containers at startup (4.0.0)
- Linting (PEP8), (4.0.0)
- Bug fixes
- Dependency updates

## Version 3 - Interactive Exports
- Circular Paths are now supported (3.3.2)
- Interactive exports: modify the selected waypoints using points of interest (POI) (3.0.0)
- Improved Documentation and Changelog (on this page) (3.0.0)
- combine all maps in a single PDF file (3.0.0)
- Add download button (for cases where the auto download does not work) (3.1.0)
- New [Split Screen and Mobile View](https://github.com/cevi/automatic_walk-time_tables/issues/182) (3.3.0)
- Bug fixes
- Dependency updates

## Version 2 - Web App
- Web app with user guide
- Improved point selecting algorithm (2.3.0)
- Change in background map (2.3.0)
- Support for KML files (2.2.0)
- Bug fixes
- Dependency updates

## Version 1 - Initial Script
- Docker-based deployment
- Support for GPX files