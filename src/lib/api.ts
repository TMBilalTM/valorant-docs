import { Agent, Map, ValorantResponse, Weapon, ContentTier, Ceremony, LevelBorder, PlayerCard, Spray } from "@/types";

const BASE_URL = "https://valorant-api.com/v1";

export async function getAgents(language: string = "tr-TR"): Promise<Agent[]> {
  const res = await fetch(`${BASE_URL}/agents?isPlayableCharacter=true&language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch agents");
  const json: ValorantResponse<Agent[]> = await res.json();
  return json.data;
}

export async function getMaps(language: string = "tr-TR"): Promise<Map[]> {
  const res = await fetch(`${BASE_URL}/maps?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch maps");
  const json: ValorantResponse<Map[]> = await res.json();
  return json.data;
}

export async function getWeapons(language: string = "tr-TR"): Promise<Weapon[]> {
  const res = await fetch(`${BASE_URL}/weapons?language=${language}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch weapons");
  const json: ValorantResponse<Weapon[]> = await res.json();
  return json.data;
}

export async function getWeapon(uuid: string, language: string = "tr-TR"): Promise<Weapon> {
  const res = await fetch(`${BASE_URL}/weapons/${uuid}?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch weapon");
  const json: ValorantResponse<Weapon> = await res.json();
  return json.data;
}

export async function getContentTiers(language: string = "tr-TR"): Promise<ContentTier[]> {
  const res = await fetch(`${BASE_URL}/contenttiers?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch content tiers");
  const json: ValorantResponse<ContentTier[]> = await res.json();
  return json.data;
}

export async function getCeremonies(language: string = "tr-TR"): Promise<Ceremony[]> {
  const res = await fetch(`${BASE_URL}/ceremonies?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch ceremonies");
  const json: ValorantResponse<Ceremony[]> = await res.json();
  return json.data;
}

export async function getLevelBorders(language: string = "tr-TR"): Promise<LevelBorder[]> {
  const res = await fetch(`${BASE_URL}/levelborders?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch level borders");
  const json: ValorantResponse<LevelBorder[]> = await res.json();
  return json.data;
}

export async function getPlayerCards(language: string = "tr-TR"): Promise<PlayerCard[]> {
  const res = await fetch(`${BASE_URL}/playercards?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch player cards");
  const json: ValorantResponse<PlayerCard[]> = await res.json();
  return json.data;
}

export async function getSprays(language: string = "tr-TR"): Promise<Spray[]> {
  const res = await fetch(`${BASE_URL}/sprays?language=${language}`);
  if (!res.ok) throw new Error("Failed to fetch sprays");
  const json: ValorantResponse<Spray[]> = await res.json();
  return json.data;
}
