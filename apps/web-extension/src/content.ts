console.log("content script injected");

window.addEventListener("load", () => {
  chrome.runtime.sendMessage({ type: "PING_FROM_CONTENT" }, response => {
    console.log("BG responded:", response);
  });
});
