const BASE = "http://localhost:5000";

// =====================
// DISASTERS
// =====================
export const getDisasters = async () => {
  const res = await fetch(`${BASE}/disasters`);
  return await res.json();
};

export const addDisaster = async (data) => {
  await fetch(`${BASE}/disasters`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      disaster_name: data.title,
      disaster_type: data.type,        // ✅ FIXED: was incorrectly data.title
      location: data.location,
      severity: data.severity,
      status: "Active",
      disaster_date: data.date,
    }),
  });
};

export const removeDisaster = async (id) => {
  await fetch(`${BASE}/disasters/${id}`, { method: "DELETE" });
};

// =====================
// CAMPS
// =====================
export const getCamps = async () => {
  const res = await fetch(`${BASE}/camps`);
  return await res.json();
};

export const removeCamp = async (id) => {
  await fetch(`${BASE}/camps/${id}`, { method: "DELETE" });
};

// =====================
// RESOURCES
// =====================
export const getResources = async () => {
  const res = await fetch(`${BASE}/resources`);
  return await res.json();
};

export const addResource = async (data) => {
  const res = await fetch(`${BASE}/resources`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      resource_type: data.type,
      total_quantity: Number(data.quantity),
      available_quantity: Number(data.quantity),
    }),
  });
  return res;
};

export const removeResource = async (id) => {
  await fetch(`${BASE}/resources/${id}`, { method: "DELETE" });
};

// =====================
// VOLUNTEERS
// =====================
export const getVolunteers = async () => {
  const res = await fetch(`${BASE}/volunteers`);
  return await res.json();
};

export const removeVolunteer = async (id) => {
  await fetch(`${BASE}/volunteers/${id}`, { method: "DELETE" });
};

// =====================
// REQUESTS
// =====================
export const getRequests = async () => {
  const res = await fetch(`${BASE}/requests`);
  return await res.json();
};

/**
 * Approves any request type.
 * The req object must contain the prefixed id (e.g. "rr_1", "vr_2", "cr_3")
 * and the entity_type field returned by GET /requests.
 */
export const approveRequest = async (req) => {
  const res = await fetch(`${BASE}/requests/${req.id}/approve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
};

/**
 * Declines any request type.
 */
export const declineRequest = async (req) => {
  const res = await fetch(`${BASE}/requests/${req.id}/decline`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return await res.json();
};

// =====================
// ALLOCATIONS
// =====================
export const getAllocations = async () => {
  const res = await fetch(`${BASE}/allocations`);
  return await res.json();
};
