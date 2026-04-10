import disasterData from "../data/disasterData";
import campData from "../data/campData";

const DISASTER_KEY = "disasters";

export const getDisasters = () => {
  const stored = localStorage.getItem(DISASTER_KEY);

  if (stored) return JSON.parse(stored);

  // ✅ initialize if empty
  localStorage.setItem(DISASTER_KEY, JSON.stringify(disasterData));
  return disasterData;
};

export const getCamps = () => {
  return campData;
};