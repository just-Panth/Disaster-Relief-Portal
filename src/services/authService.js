const BASE = "http://localhost:5000";

// =====================
// LOGIN
// =====================

/**
 * Authenticates a user against the backend.
 * @param {Object} credentials
 * @param {string} credentials.username   - admin id / volunteer id / member id
 * @param {string} credentials.password   - plaintext password
 * @param {string} [credentials.entity_id] - camp_code (required for reliefcamp login)
 * @returns {Promise<{success: boolean, role: string, message?: string}>}
 */
export const login = async ({ username, password, entity_id }) => {
  try {
    const res = await fetch(`${BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, entity_id }),
    });
    return await res.json();
  } catch {
    return { success: false, message: "Could not connect to server. Is the backend running?" };
  }
};

// =====================
// REGISTER — VOLUNTEER
// =====================

/**
 * Submits a volunteer registration request (goes to Admin for approval).
 * @param {Object} data
 * @param {string} data.volunteer_name
 * @param {string} data.disaster_id
 * @param {string} data.skill
 * @param {string} data.proposed_username  - the volunteer ID they want
 * @param {string} data.password
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const registerVolunteer = async (data) => {
  try {
    const res = await fetch(`${BASE}/auth/register/volunteer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { success: false, message: "Could not connect to server." };
  }
};

// =====================
// REGISTER — NEW CAMP
// =====================

/**
 * Submits a new relief camp registration request (goes to Admin for approval).
 * @param {Object} data
 * @param {string} data.state
 * @param {string} data.camp_name
 * @param {string} data.disaster_id
 * @param {number} data.capacity
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const registerCampNew = async (data) => {
  try {
    const res = await fetch(`${BASE}/auth/register/camp/new`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { success: false, message: "Could not connect to server." };
  }
};

// =====================
// REGISTER — EXISTING CAMP MEMBER
// =====================

/**
 * Registers a new member into an existing camp (instant, no admin approval needed).
 * @param {Object} data
 * @param {string} data.camp_code   - the camp's display ID (e.g. KL01)
 * @param {string} data.disaster_id
 * @param {string} data.member_id   - the username they want
 * @param {string} data.password
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const registerCampExisting = async (data) => {
  try {
    const res = await fetch(`${BASE}/auth/register/camp/existing`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch {
    return { success: false, message: "Could not connect to server." };
  }
};
