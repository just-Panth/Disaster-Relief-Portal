import disasterData from "../data/disasterData";
import resourceData from "../data/resourceData";
import campData from "../data/campData";
import volunteerData from "../data/volunteerData";

const DISASTER_KEY = "disasters";
const RESOURCE_KEY = "resources";

export const getDisasters = () => {
  const stored = localStorage.getItem(DISASTER_KEY);

  if (stored) return JSON.parse(stored);

  // ✅ initialize if empty
  localStorage.setItem(DISASTER_KEY, JSON.stringify(disasterData));
  return disasterData;
};

export const getResources = () => {
  const stored = localStorage.getItem(RESOURCE_KEY);

  if (stored) return JSON.parse(stored);

  // ✅ initialize if empty
  localStorage.setItem(RESOURCE_KEY, JSON.stringify(resourceData));
  return resourceData;
};

export const getCamps = () => {
  return campData;
};

export const getVolunteers = () => {
  return volunteerData;
};