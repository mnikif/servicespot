export const DETAILING_TIPS: string[] = [
  "Leave a door hanger on the 5 neighbors closest to every job you do — warm proximity beats cold outreach every time.",
  "Always photograph the before state of every vehicle. A side-by-side post takes 2 minutes and books clients for weeks.",
  "Text your last 10 clients on the first of each month. 'Hey [Name], spring clean-up season is here — want me to block time for you?' converts at 40%+.",
  "A ceramic coating demo on half a panel is your best sales tool. Let the hydrophobic bead do the talking.",
  "Set a Google Business reminder to ask for a review right when you hand the keys back — that's peak satisfaction.",
  "Offer a 'neighbor referral' card on every job site. The neighbor who sees you working is already pre-sold.",
  "Fleet accounts are 5–10x more predictable income than one-off clients. Pitch one business every Tuesday.",
  "Door hangers on luxury SUVs in parking lots — not the windshield. Windshield flyers get thrown out. Door hangers get read.",
  "Price ceramic coating by value, not hours. You're selling 3–5 years of protection, not a day of labor.",
  "Your van is a billboard. Wrap just the back and rear windows with your number and before/after photo.",
  "The best time to upsell interior detail is while the client is watching you work the exterior — they're already impressed.",
  "Monthly billing for fleet accounts eliminates the awkward payment conversation and locks in recurring revenue.",
  "A short 30-second Reel of swirl marks disappearing under a polisher gets more reach than any static photo.",
  "Offer a 'detail subscription' — every 6 weeks, automatic booking. Clients love the set-it-and-forget-it model.",
  "Industrial parks have dozens of company vehicles in one lot. One yes to a fleet manager opens the whole parking lot.",
  "Bad weather days are perfect for follow-up calls, booking future appointments, and ordering supplies.",
  "Keep a printed rate card in your van. Showing a physical menu builds professionalism and reduces pricing objections.",
  "Partner with a local car wash: you handle the premium details they turn away. Win-win referral system.",
  "Schedule your jobs geographically, not chronologically. A 10-minute drive day vs a 45-minute drive day changes your profitability.",
  "The easiest sale is to a previous client. Every 90 days, send a 'How's the car looking?' check-in text.",
];

export function getDailyTip(): string {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000
  );
  return DETAILING_TIPS[dayOfYear % DETAILING_TIPS.length];
}
