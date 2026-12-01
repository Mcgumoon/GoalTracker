// Demo account so recruiters and visitors can try the app without signing up.
// Set VITE_DEMO_EMAIL and VITE_DEMO_PASSWORD in Vercel (Project > Settings >
// Environment Variables). If they are not set, the "Try the demo" button is hidden.
export const DEMO_EMAIL = import.meta.env.VITE_DEMO_EMAIL || "";
export const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD || "";
export const DEMO_ENABLED = Boolean(DEMO_EMAIL && DEMO_PASSWORD);

// True when the signed-in user is the shared demo account.
export const isDemoUser = (user) =>
  DEMO_ENABLED && user?.email?.toLowerCase() === DEMO_EMAIL.toLowerCase();
