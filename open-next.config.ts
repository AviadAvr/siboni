import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

// ISR: pages are cached in R2 and refreshed by `revalidate` (time-based, via the DO queue)
// or by res.revalidate in pages/api/revalidate.js (on demand). Pages Router needs no tag cache.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
});
