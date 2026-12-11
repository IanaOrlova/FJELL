// Sanity project parameters. Project ID and dataset are not secret (they are visible in every API request).
// Tokens (read / write) live only in .env, never here.
export const projectId = 'xjc6kd1o';
/** Live content (branch main, the client edits it) */
export const dataset = 'production';
/** Test content for work in progress (branch dev, the "Тестовий" workspace in the Studio) */
export const STAGING_DATASET = 'staging';
export const apiVersion = '2026-12-01';

// Lead recipients document. The dot makes it private: the public API never returns documents with a dot in the id,
// so the addresses are read only with a token (worker/lead.ts). Kept here, not in the schema file,
// so the Worker doesn't bundle the sanity package.
export const LEAD_SETTINGS_ID = 'private.leadSettings';
