import { SURAKSHA_GUIDES, HELPLINES } from "../utils/data";
import { findBestMatches } from "../utils/voiceMatcher";

export async function fetchGuides(tag = "all", query = "") {
  let results = SURAKSHA_GUIDES;
  if (tag && tag !== "all") {
    results = results.filter((g) => g.tags && g.tags.includes(tag));
  }
  if (query && query.trim()) {
    results = findBestMatches(query, results);
  }
  return results;
}

export async function fetchGuideById(id) {
  return SURAKSHA_GUIDES.find((g) => g.id === id) || null;
}

export async function fetchHelplines() {
  return HELPLINES;
}

export async function sendEmergencyAlert(data) {
  return { success: true, offline: true, data };
}
