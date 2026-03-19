export type ServiceType =
  | "detailing"
  | "ceramic_coating"
  | "paint_correction"
  | "interior_detail";

export type PrimaryGoal = "residential" | "b2b_referrals" | "both";

export type LocationType = "neighborhood" | "business" | "high_traffic";

export type TacticType =
  | "door_to_door"
  | "referral_pitch"
  | "flyer_drop"
  | "b2b_approach"
  | "event_parking";

export interface ScoreBreakdown {
  income_level: number; // 0–100, weight 30%
  business_referral_potential: number; // 0–100, weight 25%
  vehicle_density: number; // 0–100, weight 20%
  competitor_gap: number; // 0–100, weight 15%
  proximity_efficiency: number; // 0–100, weight 10%
}

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  lat: number;
  lng: number;
  opportunity_score: number; // 0–100 composite
  score_breakdown: ScoreBreakdown;
  tactic: TacticType;
  visited: boolean;
  notes: string;
  address: string;
  distance_miles: number;
}

export interface ActionScript {
  location_type: LocationType;
  tactic: TacticType;
  opener: string;
  best_time: string;
  what_to_bring: string[];
  talking_points: string[];
  closing_line: string;
}

export interface Territory {
  id: string;
  name: string;
  location_ids: string[];
  created_at: string;
  color: string;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  isPro: boolean;
  services: ServiceType[];
  radius_miles: number;
  primary_goal: PrimaryGoal;
  searches_used: number;
  searches_limit: number;
}

export interface RouteStop {
  location: Location;
  order: number;
  estimated_drive_minutes: number;
}

export type ScoreColor = "emerald" | "yellow" | "red";

export function scoreColor(score: number): ScoreColor {
  if (score >= 70) return "emerald";
  if (score >= 45) return "yellow";
  return "red";
}

export function scoreLabel(score: number): string {
  if (score >= 70) return "High";
  if (score >= 45) return "Medium";
  return "Low";
}

export function tacticLabel(tactic: TacticType): string {
  const map: Record<TacticType, string> = {
    door_to_door: "Door-to-Door",
    referral_pitch: "Referral Pitch",
    flyer_drop: "Flyer Drop",
    b2b_approach: "B2B Approach",
    event_parking: "Event Parking",
  };
  return map[tactic];
}

export function locationTypeLabel(type: LocationType): string {
  const map: Record<LocationType, string> = {
    neighborhood: "Neighborhood",
    business: "Business District",
    high_traffic: "High-Traffic Spot",
  };
  return map[type];
}
