/**
 * End-user "What's New" entries — NEWEST FIRST.
 *
 * When you ship user-facing changes, add a new entry at the top with `version`
 * set to today's date as YYYY.MM.DD — or YYYY.MM.DD.N for the 2nd+ release in a
 * single day (the pre-commit hook stamps this automatically). Plain-language,
 * benefit-focused
 * bullets. The next time each person opens the app, the popup shows every entry
 * newer than what their device last saw — so if several releases stacked up
 * between visits, they see them all at once (tracked per-device in localStorage).
 *
 * Skip adding an entry when a release has nothing a user would notice
 * (refactors, config, infra) — the popup only fires when a newer `version` appears.
 */
export const WHATS_NEW = [
  {
    version: '2026.12.07',
    date: 'December 2026',
    items: [
      '📱 Fixed: on a phone the page could wiggle sideways. It now stays put and fits the screen.',
    ],
  },
  {
    version: '2026.12.05.9',
    date: 'December 2026',
    items: [
      "LearnLeaf opens faster: the calendar now loads only when you open it.",
    ],
  },
  {
    version: '2026.12.03.2',
    date: 'December 2026',
    items: [
      '📌 Fixed: on an iPhone with LearnLeaf installed as an app, the top bar could scroll away on some pages instead of staying put.',
    ],
  },
  {
    version: '2026.12.03.1',
    date: 'December 2026',
    items: [
      '🐞 On a phone, "Report a bug or request a feature" now sits right below your tabs at the bottom, so it\'s always a tap away.',
    ],
  },
  {
    version: '2026.12.03',
    date: 'December 2026',
    items: [
      '🔐 Inside Hive, LearnLeaf keeps you signed in and opens straight to your tasks, with no login page flashing up first.',
    ],
  },
  {
    version: '2026.12.02',
    date: 'December 2026',
    items: [
      '📱 On a phone, every page now has its own tab with an icon at the bottom, Archive included. Tap your initial at the top for your profile and to sign out.',
    ],
  },
  {
    version: '2026.12.01',
    date: 'December 2026',
    items: [
      '✨ Cleaner icons for search, filters and the menu, from one matching set.',
    ],
  },
  {
    version: '2026.11.27',
    date: 'November 2026',
    items: [
      '📱 Fits phones and tablets better — tapping into a field no longer zooms the screen, and short pages no longer scroll just to show the footer.',
    ],
  },
  {
    version: '2026.11.19',
    date: 'November 2026',
    items: [
      '🐝 Sign in with Hive — open LearnLeaf from Hive and you are signed in already, with no second login.',
    ],
  },
  {
    version: '2026.11.17',
    date: 'November 2026',
    items: [
      '🔗 Connected apps — let another of your apps (like Fridge Board) read and update your tasks. Find it under Account & Preferences: name the app, copy its key, and revoke it there whenever you like.',
    ],
  },
  {
    version: '2026.08.25',
    date: 'August 2026',
    items: [
      '📊 Import tasks from a spreadsheet — paste rows straight from Excel or Google Sheets (or pick a CSV file) on the Tasks page, check the preview, then add them all at once.',
      '✨ Subjects and projects named in your sheet are matched to the ones you already have, and any new ones are created for you.',
    ],
  },
  {
    version: '2026.07.26',
    date: 'July 2026',
    items: [
      '🐛 Spot a bug or have an idea? There’s now a “Report a bug or request a feature” link in the footer.',
    ],
  },
];
