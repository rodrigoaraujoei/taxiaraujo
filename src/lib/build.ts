/**
 * True while building on Railway, where the database is not reachable (its private network only
 * exists at runtime). Pages are then not pre-rendered at build time: each one is rendered on its
 * first visit and cached, and the admin refreshes the cache when content changes.
 * Set by the build command in railway.json; a local `npm run build` still pre-renders everything.
 */
export const skipDbAtBuild = process.env.SKIP_DB_AT_BUILD === '1'
