// Send button: a round button with a thin up arrow, as in Codex.
//
// All of it is CSS in send-arrow.css; the script exists so bb keeps that
// stylesheet loaded. It owns no DOM, listener or timer, so it needs no
// disposer.
import type { PluginContentScriptRegistration } from "@get-bb/plugin-sdk/app";
import "./send-arrow.css";

export const sendArrow: PluginContentScriptRegistration = {
  id: "send-arrow",
  mount() {},
};
