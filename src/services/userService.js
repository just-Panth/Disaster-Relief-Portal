const BASE = "http://localhost:5000";

export const getDisasters = async () => {
  const res = await fetch(`${BASE}/disasters`);
  return await res.json();
};

export const getCamps = async () => {
  const res = await fetch(`${BASE}/camps`);
  return await res.json();
};
