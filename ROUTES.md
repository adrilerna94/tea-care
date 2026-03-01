# tea-care Route Structure

This file documents the folder-based routes defined under `app/`.

## Routing model

- Each folder under `app/` represents a route segment.
- `page.tsx` in a segment defines the UI for that route.
- `layout.tsx` defines shared layout for its segment and descendants.
- Route groups and nested folders determine nesting and URL structure according to Next.js App Router conventions.

## Notes

Only folder structure is documented here. Feature-specific route behavior and implementations were intentionally removed as part of the scaffold reset.
