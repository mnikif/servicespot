import type {
  Location,
  Territory,
  ActionScript,
  Profile,
} from "@/types";

// ── Mock Locations ──────────────────────────────────────────────
export const MOCK_LOCATIONS: Location[] = [
  {
    id: "loc-001",
    name: "Maple Grove Estates",
    type: "neighborhood",
    lat: 42.3601,
    lng: -71.0589,
    opportunity_score: 88,
    score_breakdown: {
      income_level: 92,
      business_referral_potential: 80,
      vehicle_density: 85,
      competitor_gap: 90,
      proximity_efficiency: 88,
    },
    tactic: "door_to_door",
    visited: false,
    notes: "",
    address: "Maple Grove Dr, Boston, MA 02115",
    distance_miles: 2.4,
  },
  {
    id: "loc-002",
    name: "Riverfront Business Park",
    type: "business",
    lat: 42.3521,
    lng: -71.0552,
    opportunity_score: 76,
    score_breakdown: {
      income_level: 70,
      business_referral_potential: 88,
      vehicle_density: 72,
      competitor_gap: 65,
      proximity_efficiency: 80,
    },
    tactic: "b2b_approach",
    visited: true,
    notes: "Met with fleet manager at Riverfront Auto. Follow up next week.",
    address: "100 Riverfront Blvd, Boston, MA 02210",
    distance_miles: 3.1,
  },
  {
    id: "loc-003",
    name: "Eastfield Commons",
    type: "neighborhood",
    lat: 42.3681,
    lng: -71.0441,
    opportunity_score: 62,
    score_breakdown: {
      income_level: 65,
      business_referral_potential: 55,
      vehicle_density: 68,
      competitor_gap: 58,
      proximity_efficiency: 70,
    },
    tactic: "flyer_drop",
    visited: false,
    notes: "",
    address: "Eastfield Ave, Boston, MA 02121",
    distance_miles: 4.7,
  },
  {
    id: "loc-004",
    name: "Northshore Luxury Condos",
    type: "neighborhood",
    lat: 42.3742,
    lng: -71.0312,
    opportunity_score: 91,
    score_breakdown: {
      income_level: 96,
      business_referral_potential: 82,
      vehicle_density: 90,
      competitor_gap: 94,
      proximity_efficiency: 85,
    },
    tactic: "referral_pitch",
    visited: false,
    notes: "",
    address: "Northshore Dr, Boston, MA 02128",
    distance_miles: 5.2,
  },
  {
    id: "loc-005",
    name: "Westside Auto Row",
    type: "high_traffic",
    lat: 42.3498,
    lng: -71.0788,
    opportunity_score: 54,
    score_breakdown: {
      income_level: 50,
      business_referral_potential: 60,
      vehicle_density: 75,
      competitor_gap: 35,
      proximity_efficiency: 55,
    },
    tactic: "flyer_drop",
    visited: true,
    notes: "High foot traffic but lots of competitor presence.",
    address: "Western Ave, Boston, MA 02134",
    distance_miles: 1.8,
  },
  {
    id: "loc-006",
    name: "Harbor View Parking",
    type: "high_traffic",
    lat: 42.3581,
    lng: -71.0502,
    opportunity_score: 78,
    score_breakdown: {
      income_level: 74,
      business_referral_potential: 70,
      vehicle_density: 88,
      competitor_gap: 82,
      proximity_efficiency: 76,
    },
    tactic: "event_parking",
    visited: false,
    notes: "",
    address: "Harbor View Dr, Boston, MA 02210",
    distance_miles: 2.9,
  },
  {
    id: "loc-007",
    name: "Pinehurst Corporate Campus",
    type: "business",
    lat: 42.3421,
    lng: -71.0621,
    opportunity_score: 38,
    score_breakdown: {
      income_level: 45,
      business_referral_potential: 40,
      vehicle_density: 38,
      competitor_gap: 30,
      proximity_efficiency: 42,
    },
    tactic: "flyer_drop",
    visited: false,
    notes: "",
    address: "Pinehurst Pkwy, Boston, MA 02101",
    distance_miles: 6.3,
  },
  {
    id: "loc-008",
    name: "Sunnyside Subdivision",
    type: "neighborhood",
    lat: 42.3801,
    lng: -71.0212,
    opportunity_score: 83,
    score_breakdown: {
      income_level: 88,
      business_referral_potential: 75,
      vehicle_density: 82,
      competitor_gap: 86,
      proximity_efficiency: 78,
    },
    tactic: "door_to_door",
    visited: false,
    notes: "",
    address: "Sunnyside Lane, Somerville, MA 02143",
    distance_miles: 7.1,
  },
];

// ── Mock Territories ────────────────────────────────────────────
export const MOCK_TERRITORIES: Territory[] = [
  {
    id: "ter-001",
    name: "North Route — Premium Residential",
    location_ids: ["loc-001", "loc-004", "loc-008"],
    created_at: "2026-03-10T09:00:00Z",
    color: "amber",
  },
  {
    id: "ter-002",
    name: "Downtown B2B Corridor",
    location_ids: ["loc-002", "loc-006", "loc-007"],
    created_at: "2026-03-14T14:00:00Z",
    color: "blue",
  },
];

// ── Mock Action Scripts ─────────────────────────────────────────
export const MOCK_ACTION_SCRIPTS: Record<string, ActionScript> = {
  neighborhood_door_to_door: {
    location_type: "neighborhood",
    tactic: "door_to_door",
    opener:
      "Hi, my name is [Your Name] — I'm a local mobile detailer and I work right in this area. I noticed some vehicles on your street that I think I could make look brand new. Mind if I leave you a card?",
    best_time: "Saturday 9–11 AM or weekday evenings 5–7 PM",
    what_to_bring: [
      "Business cards (50+)",
      "Before/after photo flyer",
      "Small sample detail spray bottle",
      "QR code to Google reviews",
    ],
    talking_points: [
      "We come to you — no drop-off, no waiting",
      "Completed over [X] details in this zip code",
      "Paint protection packages starting at $149",
      "Ceramic coating lasts 3–5 years",
    ],
    closing_line:
      "I'll be in the neighborhood Saturday. Want me to put you on the schedule? First-time clients get 10% off.",
  },
  neighborhood_referral_pitch: {
    location_type: "neighborhood",
    tactic: "referral_pitch",
    opener:
      "Hey [Name], I wanted to personally thank you for trusting me with your car. I'm growing my business in this neighborhood and would love your help.",
    best_time: "Anytime after completing a job — while the car looks great",
    what_to_bring: [
      "Referral cards with unique code",
      "Thank-you handwritten note",
      "Small gift (air freshener, microfiber cloth)",
    ],
    talking_points: [
      "For every referral that books, you get $20 off your next detail",
      "Your neighbors will love the convenience",
      "Takes 2 minutes to text a friend my number",
    ],
    closing_line:
      "If you know anyone who wants that new-car feeling back, just share my number and I'll take care of them.",
  },
  business_b2b_approach: {
    location_type: "business",
    tactic: "b2b_approach",
    opener:
      "Hi, I'm [Your Name] with [Business Name]. We provide mobile fleet detailing for local businesses — we come to your parking lot on your schedule with zero downtime for your team.",
    best_time: "Tuesday–Thursday, 10 AM–12 PM (avoid Monday chaos, Friday prep)",
    what_to_bring: [
      "Fleet pricing sheet (5+ vehicles)",
      "Business card with LinkedIn QR",
      "Insurance & liability certificate copy",
      "One-page client case study",
    ],
    talking_points: [
      "No vehicle drop-off — we work in your lot",
      "Volume pricing for 5+ vehicles",
      "Flexible scheduling — monthly, bi-weekly, or on-demand",
      "Improves first impressions for client-facing vehicles",
    ],
    closing_line:
      "Could I send you a fleet proposal this week? Takes 5 minutes to review and could save your company hours of hassle.",
  },
  high_traffic_event_parking: {
    location_type: "high_traffic",
    tactic: "event_parking",
    opener:
      "Hey! I'm setting up a quick car detailing demo right here today. Want to see what your car could look like in 30 minutes?",
    best_time: "Event days, weekend afternoons 12–4 PM",
    what_to_bring: [
      "Pop-up banner with before/after photos",
      "Wet sponge demo kit",
      "QR code booking system",
      "500 flyers with coupon code",
    ],
    talking_points: [
      "Watch the transformation in real time",
      "Book today and lock in today's event pricing",
      "Mobile service — we come to your driveway",
    ],
    closing_line:
      "Scan this code right now to book — spots fill fast on weekends and we're only 10 minutes from here.",
  },
};

// ── Mock User ───────────────────────────────────────────────────
export const MOCK_USER: Profile = {
  id: "user-001",
  name: "Alex",
  email: "alex@example.com",
  isPro: false,
  services: ["detailing", "ceramic_coating"],
  radius_miles: 15,
  primary_goal: "both",
  searches_used: 3,
  searches_limit: 5,
};

export function getMockLocation(id: string): Location | undefined {
  return MOCK_LOCATIONS.find((l) => l.id === id);
}

export function getActionScript(location: Location): ActionScript | undefined {
  const key = `${location.type}_${location.tactic}`;
  return (
    MOCK_ACTION_SCRIPTS[key] ||
    MOCK_ACTION_SCRIPTS[`${location.type}_door_to_door`] ||
    MOCK_ACTION_SCRIPTS["neighborhood_door_to_door"]
  );
}
