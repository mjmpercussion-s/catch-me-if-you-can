# Instructions for every Claude Code chat on this repo

Read HANDOFF.md and CHANGE_LIST.md first. CHANGE_LIST.md is the source of truth.

## Chat naming rule (owner's rule, always follow)
- Every app has a PERMANENT ID that never changes, even if the app is renamed.
  - App IDs: **A01 = this game** (currently called "Catch Me If You Can"; first app built with Claude Code).
  - A new app gets the next ID (A02, A03…).
- At the start of every chat, rename the chat (session title) to: `<app ID>-<chat number> · <short description of what the chat is for>`
  - The chat number goes up by 1 for each new chat. The latest number is in the "Chat log" in HANDOFF.md.
  - Example: `A01-03 · Batch 3 · Spanish words`
- Add the new chat to the "Chat log" in HANDOFF.md and push.
- When a chat hands off to a new one, rename the OLD chat to: `<its own ID> ✅ DONE → <new ID> · <old description>` (e.g. `A01-01 ✅ DONE → A01-02 · Original build + handoff`). The old chat keeps its own ID at the front so the order stays clear.
  so the owner never continues work in an old chat by mistake.
- All app-building chats happen in Claude Code. Side chats only for ideas or research are not numbered.

## Prompts for the owner
- Whenever the owner asks about a prompt that was given more than a couple of messages ago, RESEND it in full (they shouldn't have to scroll up and risk copying the wrong one).

## Test links (owner rule, 2026-12-22)
- A test link must open straight on the thing being tested. The owner should never have to play through lots of rounds or retries to reach it. Add a shortcut (a link parameter, a ready-made start state, or a test page) and give the exact link.
