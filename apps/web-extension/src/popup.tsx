import React from "react";
import { createRoot } from "react-dom/client";
import browser from "webextension-polyfill";

function App() {
  const [msg, setMsg] = React.useState<string>("");

  React.useEffect(() => {
    browser.runtime.sendMessage({ type: "PING" }).then((resp) => {
      setMsg(JSON.stringify(resp));
    }).catch((e) => setMsg("no response"));
  }, []);

  return (
    <div style={{ padding: 12, width: 600 }}>
      <h3>My TS Extension</h3>
      <p>Response: {msg}</p>
      <button onClick={() => { browser.tabs.create({ url: "https://example.com" }); }}>
        Open example.com ssss
      </button>
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
