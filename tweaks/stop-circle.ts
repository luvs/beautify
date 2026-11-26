// Stop button: the send button's circle with a small square inside, as in
// Codex.
//
// All of it is CSS in stop-circle.css; the script exists so bb keeps that
// stylesheet loaded. It owns no DOM, listener or timer, so it needs no
// disposer.
import type { PluginContentScriptRegistration } from "@get-bb/plugin-sdk/app";
import "./stop-circle.css";

export const stopCircle: PluginContentScriptRegistration = {
  id: "stop-circle",
  mount() {},
};
