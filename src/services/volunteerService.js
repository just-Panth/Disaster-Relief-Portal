const BASE = "http://localhost:5000";

export const getDisasters = async () => {
  const res = await fetch(`${BASE}/disasters`);
  return await res.json();
};

export const getCamps = async () => {
  const res = await fetch(`${BASE}/camps`);
  return await res.json();
};

export const getResources = async () => {
  const res = await fetch(`${BASE}/resources`);
  return await res.json();
};

export const getVolunteers = async () => {
  const res = await fetch(`${BASE}/volunteers`);
  return await res.json();
};
