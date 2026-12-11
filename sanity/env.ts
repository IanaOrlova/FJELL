// Sanity project parameters. Project ID and dataset are not secret (they are visible in every API request).
// Tokens (read / write) live only in .env, never here.
export const projectId = 'xjc6kd1o';
export const dataset = 'production';
export const apiVersion = '2026-12-01';

// Lead recipients document. The dot makes it private: the public API never returns documents with a dot in the id,
// so the addresses are read only with a token (functions/api/lead.ts). Kept here, not in the schema file,
// so the Pages Function doesn't bundle the sanity package.
export const LEAD_SETTINGS_ID = 'private.leadSettings';
