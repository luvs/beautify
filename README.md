# Beautify

Cosmetic tweaks to the bb interface. No settings: install it and the tweaks are on; disable the plugin and bb looks as before.

## Tweaks

| Tweak | What changes |
| --- | --- |
| Send arrow (`tweaks/send-arrow.*`) | The composer's send button is a circle with a thin ↑, as in Codex, in place of bb's ↵ square. Colors stay bb's (`bg-foreground` / `text-background`), so it follows the light and dark theme. When the draft has text, bb's "Send options" chevron shows to the circle's left as a small muted glyph with no background; the circle itself never moves or resizes. |
| Stop circle (`tweaks/stop-circle.*`) | While an agent runs, the Stop button is the same circle as send, with a small rounded square inside, as in Codex, in place of bb's light-grey rounded square. |
| Bigger text (`tweaks/bigger-text.*`) | In the main area (the chat), the xs, sm and base text sizes are 1px larger (13/14/16px in place of 12/13/15px), over any bb theme. The sidebar, popovers and the mobile layout keep bb's sizes. |

## How it works

Each tweak is a content script plus a stylesheet under `tweaks/`, switched on in `app.tsx`. A content script is bb's supported place to restyle existing app DOM: while it is mounted, bb keeps the plugin's imported CSS loaded. A tweak that is pure CSS has an empty `mount`.

The CSS targets bb's own markup, which is not a public API. Each stylesheet names the attributes it relies on and the bb version it was checked on. If bb renames them, the selectors stop matching and bb's original look comes back; nothing breaks.

## Adding a tweak

1. Add `tweaks/<name>.ts` exporting a `PluginContentScriptRegistration` with a unique `id`, and import its `tweaks/<name>.css` there.
2. Add it to the `tweaks` list in `app.tsx`.
3. A tweak that creates DOM, listeners or timers removes them in the disposer `mount` returns.

## Develop

```sh
npm ci
bb plugin install .
bb plugin dev   # rebuilds and reloads on every change
```
