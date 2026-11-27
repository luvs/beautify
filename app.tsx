// bb-plugin-beautify — frontend entry. Each tweak is one module under
// tweaks/ that exports a content script; this file only switches them on.
//
// A content script is bb's supported place for styling existing app-shell
// DOM: while it is mounted, bb keeps this plugin's imported stylesheet
// (tweaks/*.css) active, and drops it when the plugin is disabled.
import { definePluginApp } from "@get-bb/plugin-sdk/app";
import { biggerText } from "./tweaks/bigger-text";
import { sendArrow } from "./tweaks/send-arrow";
import { stopCircle } from "./tweaks/stop-circle";

const tweaks = [sendArrow, stopCircle, biggerText];

export default definePluginApp((app) => {
  for (const tweak of tweaks) app.contentScripts.register(tweak);
});
