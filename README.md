# Nour — your AI PR Manager

Nour is a PR (public relations) manager character that runs in
[Claude Code](https://claude.com/claude-code) on your laptop. Nour writes press releases,
pitches journalists, handles crises, plans campaigns, writes social posts and builds
coverage reports, in English and Arabic.

## Setup on your laptop (one time)

1. Install Claude Code (Mac / Windows / Linux): https://claude.com/claude-code
   — or use the Claude desktop app and open this folder in its Code tab.
2. Download this repository:
   ```bash
   git clone https://github.com/eyadalashaal-netizen/Eyad-Yousry.git
   cd Eyad-Yousry
   ```
3. Fill in `brand/brand-profile.md` (your company, voice, spokespeople, key messages).
   Optionally add journalists to `media/media-list.md`.
4. Start Nour:
   ```bash
   claude
   ```

## How to use

Just talk to Nour normally, or use a shortcut:

| Type | To get |
|---|---|
| `/press-release` | A press release with headline options |
| `/media-pitch` | Journalist pitches + follow-ups |
| `/crisis-response` | Holding statement, Q&A, action plan |
| `/pr-plan` | Weekly / monthly / campaign PR plan |
| `/social-posts` | LinkedIn, X, Instagram, Facebook posts |
| `/coverage-report` | A results report for your boss or client |

Examples:
- "Good morning Nour" → daily briefing and priorities
- "We're launching our new app on Dec 10, write the press release"
- "A customer posted an angry video about us and it's going viral. Help."
- "Prep me for a radio interview tomorrow about our expansion to Saudi"

Everything Nour writes is saved in `outputs/`.

## Folder map

```
CLAUDE.md               ← Nour's personality and rules
.claude/skills/         ← the slash-command shortcuts
brand/brand-profile.md  ← your brand info (fill this in!)
media/media-list.md     ← your journalist contacts
outputs/                ← everything Nour writes for you
```

Want to rename Nour or change the personality? Edit `CLAUDE.md`.

## Use Nour in Claude Cowork (desktop app)

Nour is also packaged as a Cowork plugin in `cowork-plugin/nour-pr-manager/`.

**Option A: upload the zip**
1. Download `cowork-plugin/nour-pr-manager.zip` from this repo.
2. In the Claude desktop app, open **Cowork** → plugins / customize → upload a plugin,
   and choose the zip.

**Option B: add this repo as a plugin marketplace**
In Cowork's plugin settings, add a marketplace from GitHub:
`eyadalashaal-netizen/Eyad-Yousry`, then install **nour-pr-manager**.

Then start a Cowork task, select this folder (so Nour can read `brand/` and save to
`outputs/`), and say: "Hi Nour, good morning". If you connect Gmail, Google Calendar
or Slack in Cowork, Nour can use them for briefings and drafts, but will never send
anything without your OK.
