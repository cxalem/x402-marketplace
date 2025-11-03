import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: "My TS Extension",
  version: "0.1.0",
  description: "Starter extension using TypeScript + Vite",
  icons: {
    "16": "icons/icon-16.jpeg",
    "48": "icons/icon-48.jpeg",
    "128": "icons/icon-128.jpeg"
  },
  action: {
    default_popup: "src/index.html",
    default_icon: {
      "48": "icons/icon-48.jpeg"
    }
  },
  background: {
    service_worker: "src/background.ts"
  },
  content_scripts: [
    {
      matches: ["<all_urls>"],
      js: ["src/content.ts"],
      run_at: "document_idle"
    }
  ],
  permissions: ["storage", "activeTab", "scripting"],
  host_permissions: ["https://*/*", "http://*/*"]
})
