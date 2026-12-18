// Runs `next build` with NODE_ENV=production, then generates the sitemap.
// `tinacms build --local -c ...` starts the wrapped command with a non-production NODE_ENV,
// which breaks Next.js prerendering, so it is forced here.
const { spawnSync } = require('child_process');

const run = (cmd, args) =>
  spawnSync(cmd, args, {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, NODE_ENV: 'production' },
  }).status ?? 1;

const status = run('npx', ['next', 'build']) || run('node', ['scripts/generate-sitemap.js']);
process.exit(status);
