import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "kaycee-studio",
    compatibilityDate: "2026-11-29",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
  },
});
