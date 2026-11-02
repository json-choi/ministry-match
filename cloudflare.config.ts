import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "ministry-match",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-02",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    domains: ["ministry-match.notish.cloud"],
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ name: "ministry-match", id: "bbdf95c4-0404-4640-a097-bd99df208924" }),
    },
  }),
});
