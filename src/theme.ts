export const C = {
  ink: '#141310',
  paper: '#fbfaf8',
  soft: '#f3f1ec',
  line: '#e5e1d9',
  muted: '#6e6a61',
  clay: '#ad4f28',
  clayTint: '#f7ece4',
  sand: '#e6c9a8',
  // the other place: deliberately cold, grey, our own design
  gBg: '#e8e8e5',
  gSoft: '#f2f2f0',
  gLine: '#d2d2ce',
  gInk: '#3a3a37',
  gMuted: '#7b7b76',
};

export const FONT =
  '"Geist", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
export const SCRIPT = '"Pacifico", cursive';

export const TINTS: Record<string, { bg: string; fg: string }> = {
  Launch: { bg: C.ink, fg: C.paper },
  Hiring: { bg: '#e5f3e9', fg: '#17652f' },
  Ask: { bg: '#e1e7ef', fg: '#2f4a6d' },
  Offer: { bg: C.clayTint, fg: C.clay },
  Win: { bg: '#f0e7cc', fg: '#8a6414' },
  Update: { bg: C.soft, fg: C.muted },
};

export const money = (n: number) =>
  '£' + Math.round(n).toLocaleString('en-GB');

export const shortMoney = (n: number) =>
  n % 1000 === 0 ? `£${n / 1000}k` : money(n);
