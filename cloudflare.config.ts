import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "95155d869bb27b8b02730f6ee89423de",
  worker: {
    name: "herstorybd-org",
    compatibilityDate: "2026-12-10",
    workersDev: true,
    domains: ["herstorybd.org", "www.herstorybd.org"],
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
