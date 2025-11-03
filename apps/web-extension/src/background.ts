import browser from "webextension-polyfill";

console.log("background service worker running");

browser.runtime.onInstalled.addListener(() => {
  console.log("Installed");
});

browser.runtime.onMessage.addListener((message: any) => {
  if (message?.type === "PING") {
    return Promise.resolve({ type: "PONG", ts: Date.now() });
  }
});
