// Public Sanity project settings (not secrets). The dataset is public, so published content is
// read without a token. Never add a Sanity token here or in a NEXT_PUBLIC_* variable.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '5bab8wu4';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = '2026-12-18';
