/**
 * Sign in with Hive: Hive's public setup. None of it is secret (the public key
 * only checks passes, it can't make them), so it lives here, not in Netlify.
 * The env vars of the same names override these if set.
 */

/** This app's id in Hive's catalog (Fridge-Board src/config/catalog.js). Passes are made for it. */
export const HIVE_APP_ID = 'learnleaf';

/**
 * On the dev and sandbox Hive, passes are signed with a separate dev key: this site's Branch deploys
 * environment sets HIVE_PUBLIC_KEY to its public half, which the functions read before the built-in one.
 */
/** Where Hive lives. The page only trusts messages from here. */
export const HIVE_ORIGIN = 'https://hive.flyingdoublemranch.com';
/**
 * Hive's earlier address, still accepted while open copies catch up, and the dev and sandbox
 * Hive (branch deploys of Hive's site), which frame this app's dev and sandbox copies.
 */
export const HIVE_OLD_ORIGINS = [
  'https://fridge-board-7u23.netlify.app',
  'https://dev--fridge-board-7u23.netlify.app',
  'https://sandbox--fridge-board-7u23.netlify.app',
];

/** Checks Hive passes. Matches HIVE_SIGNING_KEY in Hive's Netlify settings. */
export const HIVE_PUBLIC_KEY = 'MCowBQYDK2VwAyEAD+9fPYhGN9ftY8MGu8oQZdgfSMZL7coC6pZ812weWVE=';

/**
 * Hive's shared sign-in. On Hive's shared domain the signed-in person's
 * Supabase session sits in a cookie every app can read, so LearnLeaf signs
 * you in from it even outside Hive. All public by design.
 */
export const SHARED_DOMAIN = 'flyingdoublemranch.com';
// The dev-- and sandbox-- branch deploys use Hive's dev database branch, so nothing tried there touches real data.
const ON_DEV_DEPLOY = typeof window !== 'undefined' && /^(dev|sandbox)--[a-z0-9-]+\.netlify\.app$/.test(window.location.hostname);
export const SUPABASE_URL = ON_DEV_DEPLOY ? 'https://qhnpylohyxtxlcmzxtss.supabase.co' : 'https://fcjiummxpacwriwopcho.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = ON_DEV_DEPLOY ? 'sb_publishable_657XRx6ZUmVWJkcbBy6y-g_SasaIk5-' : 'sb_publishable_fZo1FUg_j4O1EHH-W2Jr1A_4P8W3o2S';
