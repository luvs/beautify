// bb-plugin-beautify — server entry. Every tweak lives in the frontend
// (app.tsx); bb requires a server entry, and this one has nothing to do.
import type { BbPluginApi } from "@get-bb/plugin-sdk";

export default function plugin(bb: BbPluginApi) {
  bb.log.info("loaded");
}
