// Bigger text: the main area's small type sizes one pixel up, over any theme.
//
// All of it is CSS in bigger-text.css; the script exists so bb keeps that
// stylesheet loaded. It owns no DOM, listener or timer, so it needs no
// disposer.
import type { PluginContentScriptRegistration } from "@get-bb/plugin-sdk/app";
import "./bigger-text.css";

export const biggerText: PluginContentScriptRegistration = {
  id: "bigger-text",
  mount() {},
};
