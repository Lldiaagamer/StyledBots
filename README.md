# License Managers — clean real-reset build

This package keeps the original neon License Managers interface and all of its HTML pages. The old product-specific reset backend and seeded fake product have been removed.

## Reset API
The reset page loads real provider products from `/api/products`, uses each provider `slug`, and calls `/api/reset`. The Vercel functions keep the provider key server-side and forward `{ product: slug, key }` to:

`https://resetapi.site/api/v1/reset`

The browser never receives the provider key or calls the upstream provider directly. The supplied key is already included only in the server-side proxy fallback, so no API-key setup is required. You may still override it with `RESET_API_KEY`; optionally set `RESET_API_URL`.

Account reset quotas default to 10 per day and can be assigned from 1 to 500 when creating a user.

## Deploy
Upload the project root containing `index.html`. Use Vercel preset **Other**, leave Build Command empty, and use `.` as Output Directory.

## Database behavior
The app first attempts the configured Firebase Realtime Database using a read-only health check. It no longer writes a temporary health-test record. If Firebase rules deny access or the service is unavailable, the app automatically switches to a persistent browser-local database instead of locking the login screen with a false database failure. Cloud synchronization requires valid Firebase Realtime Database rules and an authenticated Firebase setup; the local fallback keeps the HTML project usable when those are not available.

## Password change and provider fields
The editable UI source is in `src/full_app.html` and `src/pages/`. The sidebar includes a 4–12-character alphanumeric password-change page; usernames remain immutable. Reset products can return `fields`, `requiredFields`, or `requirements` from `/api/products`; those fields are rendered automatically and forwarded by `/api/reset`. BR Mods receives the required Password, ID, and optional additional-value inputs when the provider catalog does not declare its own schema.
