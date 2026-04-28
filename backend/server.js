import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
dotenv.config();

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// =====================
// STATE CODES MAP
// =====================
const STATE_CODES = {
  "andhra pradesh": "ANP",
  "arunachal pradesh": "ARP",
  "assam": "AS",
  "bihar": "BR",
  "chhattisgarh": "CG",
  "goa": "GA",
  "gujarat": "GJ",
  "haryana": "HR",
  "himachal pradesh": "HP",
  "jharkhand": "JH",
  "karnataka": "KA",
  "kerala": "KL",
  "madhya pradesh": "MP",
  "maharashtra": "MH",
  "manipur": "MN",
  "meghalaya": "ML",
  "mizoram": "MZ",
  "nagaland": "NL",
  "odisha": "OD",
  "punjab": "PB",
  "rajasthan": "RJ",
  "sikkim": "SK",
  "tamil nadu": "TN",
  "telangana": "TG",
  "tripura": "TP",
  "uttar pradesh": "UP",
  "uttarakhand": "UK",
  "west bengal": "WB",
  "andaman and nicobar islands": "AN",
  "chandigarh": "CH",
  "dadra and nagar haveli and daman and diu": "DD",
  "delhi": "DL",
  "jammu and kashmir": "JK",
  "ladakh": "LA",
  "lakshadweep": "LD",
  "puducherry": "PY",
};

// =====================
// HELPER — Camp Code Generator
// Format: [STATE_CODE][ZERO_PADDED_SEQUENCE]
// e.g. KL01, KL02, MH01
// =====================
async function generateCampCode(state) {
  const stateCode =
    STATE_CODES[state.toLowerCase().trim()] ||
    state.replace(/\s+/g, "").substring(0, 3).toUpperCase();

  const countResult = await pool.query(
    "SELECT COUNT(*) FROM relief_camp WHERE camp_code LIKE $1",
    [`${stateCode}%`]
  );
  const count = parseInt(countResult.rows[0].count, 10);
  const sequence = String(count + 1).padStart(2, "0");
  return `${stateCode}${sequence}`;
}

// =====================
// SEED — Default Admin on First Run
// =====================
async function seedAdmin() {
  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE role = 'admin' LIMIT 1"
    );
    if (result.rows.length === 0) {
      const hash = await bcrypt.hash("admin123", 10);
      await pool.query(
        "INSERT INTO users (username, password_hash, role) VALUES ($1, $2, $3)",
        ["admin", hash, "admin"]
      );
      console.log("==============================================");
      console.log("  Default admin account created:");
      console.log("  Username : admin");
      console.log("  Password : admin123");
      console.log("  CHANGE THIS PASSWORD AFTER FIRST LOGIN!");
      console.log("==============================================");
    }
  } catch (err) {
    // Table may not exist yet — remind user to run schema.sql
    if (err.code === "42P01") {
      console.error(
        "ERROR: 'users' table not found. Please run backend/schema.sql in your PostgreSQL database first."
      );
    } else {
      console.error("Seed error:", err.message);
    }
  }
}

// =====================
// DISASTER API
// =====================
app.get("/disasters", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM disaster");
    const disasters = result.rows.map((d) => ({
      id: d.disaster_id,
      title: d.disaster_name,
      location: d.location,
      severity: d.severity,
      type: d.disaster_type,
      status: d.status,
      date: d.disaster_date,
    }));
    res.json(disasters);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.post("/disasters", async (req, res) => {
  const { disaster_name, disaster_type, location, severity, status, disaster_date } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO disaster (disaster_name, disaster_type, location, severity, status, disaster_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [disaster_name, disaster_type, location, severity, status || "Active", disaster_date]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.delete("/disasters/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM disaster WHERE disaster_id = $1", [id]);
    res.send("Deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// CAMPS API
// =====================
app.get("/camps", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM relief_camp");
    const camps = result.rows.map((c) => ({
      id: c.camp_id,
      campCode: c.camp_code || null,
      name: c.camp_name,
      location: c.location,
      capacity: c.capacity,
      occupied: c.occupied,
      disasterId: c.disaster_id,
    }));
    res.json(camps);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.delete("/camps/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM relief_camp WHERE camp_id = $1", [id]);
    res.send("Camp deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// RESOURCES API
// =====================
app.get("/resource-types", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT DISTINCT resource_type FROM resource ORDER BY resource_type"
    );
    res.json(result.rows.map((r) => r.resource_type));
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.get("/resources", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM resource");
    const resources = result.rows.map((r) => ({
      id: r.resource_id,
      type: r.resource_type,
      totalQuantity: r.total_quantity,
      availableQuantity: r.available_quantity,
      quantity: r.total_quantity,
      allocated: r.total_quantity - r.available_quantity,
    }));
    res.json(resources);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.post("/resources", async (req, res) => {
  const { resource_type, total_quantity, available_quantity } = req.body;
  try {
    if (!resource_type || !total_quantity) {
      return res.status(400).send("resource_type and total_quantity are required");
    }
    const result = await pool.query(
      `INSERT INTO resource (resource_type, total_quantity, available_quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (resource_type)
       DO UPDATE SET
         total_quantity = resource.total_quantity + EXCLUDED.total_quantity,
         available_quantity = resource.available_quantity + EXCLUDED.available_quantity
       RETURNING *`,
      [resource_type, total_quantity, available_quantity]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.delete("/resources/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM resource WHERE resource_id = $1", [id]);
    res.send("Resource deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// VOLUNTEERS API
// =====================
app.get("/volunteers", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM volunteer");
    const volunteers = result.rows.map((v) => ({
      id: v.volunteer_id,
      name: v.volunteer_name,
      skill: v.skill,
      status: "Approved",
    }));
    res.json(volunteers);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.delete("/volunteers/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM volunteer WHERE volunteer_id = $1", [id]);
    res.send("Volunteer deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// AUTH API
// =====================

// POST /auth/login
app.post("/auth/login", async (req, res) => {
  const { username, password, entity_id } = req.body;
  try {
    if (!username || !password) {
      return res.json({ success: false, message: "Username and password are required." });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (result.rows.length === 0) {
      return res.json({ success: false, message: "Invalid credentials." });
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.json({ success: false, message: "Invalid credentials." });
    }

    // For relief camp members, also verify their camp code
    if (user.role === "reliefcamp" && entity_id) {
      if (user.entity_id !== entity_id) {
        return res.json({ success: false, message: "Invalid Camp ID." });
      }
    }

    res.json({ success: true, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// POST /auth/register/volunteer
// Submits a volunteer registration → goes to Admin Requests (pending approval)
app.post("/auth/register/volunteer", async (req, res) => {
  const { volunteer_name, disaster_id, skill, proposed_username, password } = req.body;
  try {
    if (!volunteer_name || !proposed_username || !password) {
      return res.json({ success: false, message: "Name, Volunteer ID, and Password are required." });
    }

    // Check if proposed username already taken (in users or pending requests)
    const existingUser = await pool.query(
      "SELECT username FROM users WHERE username = $1", [proposed_username]
    );
    if (existingUser.rows.length > 0) {
      return res.json({ success: false, message: "Volunteer ID already taken. Choose a different one." });
    }
    const existingReq = await pool.query(
      "SELECT proposed_username FROM volunteer_registration_request WHERE proposed_username = $1",
      [proposed_username]
    );
    if (existingReq.rows.length > 0) {
      return res.json({ success: false, message: "A registration with this Volunteer ID is already pending approval." });
    }

    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      `INSERT INTO volunteer_registration_request
         (volunteer_name, skill, disaster_id, proposed_username, password_hash)
       VALUES ($1, $2, $3, $4, $5)`,
      [volunteer_name, skill || null, disaster_id || null, proposed_username, hash]
    );

    res.json({ success: true, message: "Registration submitted! Awaiting Admin approval." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// POST /auth/register/camp/new
// Submits a new camp registration → goes to Admin Requests (pending approval)
app.post("/auth/register/camp/new", async (req, res) => {
  const { state, camp_name, disaster_id, capacity } = req.body;
  try {
    if (!state || !camp_name) {
      return res.json({ success: false, message: "State and Camp Name are required." });
    }

    await pool.query(
      `INSERT INTO camp_registration_request (camp_name, state, disaster_id, capacity)
       VALUES ($1, $2, $3, $4)`,
      [camp_name, state, disaster_id || null, capacity || 0]
    );

    res.json({ success: true, message: "Camp registration submitted! Awaiting Admin approval." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// POST /auth/register/camp/existing
// Registers a member into an existing camp (instant — no admin approval needed)
app.post("/auth/register/camp/existing", async (req, res) => {
  const { camp_code, disaster_id, member_id, password } = req.body;
  try {
    if (!camp_code || !member_id || !password) {
      return res.json({ success: false, message: "Camp ID, Member ID, and Password are required." });
    }

    // Verify the camp exists
    const camp = await pool.query(
      "SELECT * FROM relief_camp WHERE camp_code = $1", [camp_code]
    );
    if (camp.rows.length === 0) {
      return res.json({ success: false, message: "Relief Camp ID not found." });
    }

    // Check member_id not already taken
    const existingUser = await pool.query(
      "SELECT username FROM users WHERE username = $1", [member_id]
    );
    if (existingUser.rows.length > 0) {
      return res.json({ success: false, message: "Member ID already taken. Choose a different one." });
    }

    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      "INSERT INTO users (username, password_hash, role, entity_id) VALUES ($1, $2, $3, $4)",
      [member_id, hash, "reliefcamp", camp_code]
    );

    res.json({ success: true, message: "Registration successful! You can now log in." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// =====================
// REQUESTS API
// =====================

// POST /requests — Volunteer submits a resource request
app.post("/requests", async (req, res) => {
  const { resource_id, requested_quantity, camp_id } = req.body;
  try {
    if (!resource_id || !requested_quantity || !camp_id) {
      return res.status(400).send("resource_id, requested_quantity and camp_id are required");
    }
    const result = await pool.query(
      `INSERT INTO resource_request (resource_id, requested_quantity, camp_id)
       VALUES ($1, $2, $3) RETURNING *`,
      [resource_id, requested_quantity, camp_id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// GET /requests — Admin sees ALL pending: resource requests + volunteer regs + camp regs
// IDs are prefixed: rr_ (resource request), vr_ (volunteer), cr_ (camp)
app.get("/requests", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        'rr_' || rr.request_id::text          AS id,
        'resource_request'                     AS entity_type,
        'Resource Request'                     AS type,
        rc.camp_name                           AS name,
        rr.requested_quantity::text || ' x ' || r.resource_type AS details,
        'Pending'                              AS status
      FROM resource_request rr
      JOIN resource r    ON rr.resource_id = r.resource_id
      JOIN relief_camp rc ON rr.camp_id    = rc.camp_id

      UNION ALL

      SELECT
        'vr_' || vrr.request_id::text         AS id,
        'volunteer'                            AS entity_type,
        'Volunteer Registration'               AS type,
        vrr.volunteer_name                     AS name,
        'Skills: ' || COALESCE(vrr.skill, 'N/A') || '  |  Proposed ID: ' || vrr.proposed_username AS details,
        'Pending'                              AS status
      FROM volunteer_registration_request vrr

      UNION ALL

      SELECT
        'cr_' || crr.request_id::text         AS id,
        'relief_camp'                          AS entity_type,
        'Camp Registration'                    AS type,
        crr.camp_name                          AS name,
        'State: ' || crr.state || '  |  Capacity: ' || crr.capacity::text AS details,
        'Pending'                              AS status
      FROM camp_registration_request crr
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// POST /requests/:id/approve
// id format: rr_<n> | vr_<n> | cr_<n>
app.post("/requests/:id/approve", async (req, res) => {
  const { id } = req.params;
  const parts = id.split("_");
  const prefix = parts[0];
  const numericId = parseInt(parts[1], 10);

  if (isNaN(numericId)) return res.status(400).send("Invalid request ID format");

  try {
    // ---- RESOURCE REQUEST ----
    if (prefix === "rr") {
      const request = await pool.query(
        "SELECT * FROM resource_request WHERE request_id = $1", [numericId]
      );
      if (request.rows.length === 0) return res.status(404).send("Request not found");

      const { resource_id, requested_quantity } = request.rows[0];

      const resource = await pool.query(
        "SELECT available_quantity FROM resource WHERE resource_id = $1", [resource_id]
      );
      if (resource.rows[0].available_quantity < requested_quantity) {
        return res.status(400).send("Not enough resources available");
      }

      await pool.query(
        `INSERT INTO resource_allocation (request_id, allocated_quantity, allocation_date)
         VALUES ($1, $2, CURRENT_DATE)`,
        [numericId, requested_quantity]
      );
      await pool.query(
        `UPDATE resource SET available_quantity = available_quantity - $1 WHERE resource_id = $2`,
        [requested_quantity, resource_id]
      );
      await pool.query(
        "DELETE FROM resource_request WHERE request_id = $1", [numericId]
      );

      return res.json({ success: true, message: "Resource Request Approved & Allocated" });

    // ---- VOLUNTEER REGISTRATION ----
    } else if (prefix === "vr") {
      const vrResult = await pool.query(
        "SELECT * FROM volunteer_registration_request WHERE request_id = $1", [numericId]
      );
      if (vrResult.rows.length === 0) return res.status(404).send("Request not found");

      const vrr = vrResult.rows[0];

      // Check proposed username not already claimed
      const userExists = await pool.query(
        "SELECT username FROM users WHERE username = $1", [vrr.proposed_username]
      );
      if (userExists.rows.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Cannot approve: username '${vrr.proposed_username}' has already been taken.`,
        });
      }

      // Insert into volunteer table
      const volResult = await pool.query(
        "INSERT INTO volunteer (volunteer_name, skill) VALUES ($1, $2) RETURNING volunteer_id",
        [vrr.volunteer_name, vrr.skill]
      );
      const newVolunteerId = volResult.rows[0].volunteer_id;

      // Create user account (username = proposed_username, entity_id = real volunteer_id)
      await pool.query(
        "INSERT INTO users (username, password_hash, role, entity_id) VALUES ($1, $2, $3, $4)",
        [vrr.proposed_username, vrr.password_hash, "volunteer", String(newVolunteerId)]
      );

      // Delete from pending
      await pool.query(
        "DELETE FROM volunteer_registration_request WHERE request_id = $1", [numericId]
      );

      return res.json({
        success: true,
        message: `Volunteer '${vrr.volunteer_name}' approved. Login ID: ${vrr.proposed_username}`,
      });

    // ---- CAMP REGISTRATION ----
    } else if (prefix === "cr") {
      const crResult = await pool.query(
        "SELECT * FROM camp_registration_request WHERE request_id = $1", [numericId]
      );
      if (crResult.rows.length === 0) return res.status(404).send("Request not found");

      const crr = crResult.rows[0];

      // Generate camp code
      const campCode = await generateCampCode(crr.state);

      // Insert into relief_camp
      await pool.query(
        `INSERT INTO relief_camp (camp_name, location, capacity, occupied, disaster_id, camp_code)
         VALUES ($1, $2, $3, 0, $4, $5)`,
        [crr.camp_name, crr.state, crr.capacity, crr.disaster_id || null, campCode]
      );

      // Delete from pending
      await pool.query(
        "DELETE FROM camp_registration_request WHERE request_id = $1", [numericId]
      );

      return res.json({
        success: true,
        message: `Camp '${crr.camp_name}' approved. Assigned Camp Code: ${campCode}`,
      });

    } else {
      return res.status(400).send("Unknown request type");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// POST /requests/:id/decline
// id format: rr_<n> | vr_<n> | cr_<n>
app.post("/requests/:id/decline", async (req, res) => {
  const { id } = req.params;
  const parts = id.split("_");
  const prefix = parts[0];
  const numericId = parseInt(parts[1], 10);

  if (isNaN(numericId)) return res.status(400).send("Invalid request ID format");

  try {
    let result;
    if (prefix === "rr") {
      result = await pool.query(
        "DELETE FROM resource_request WHERE request_id = $1", [numericId]
      );
    } else if (prefix === "vr") {
      result = await pool.query(
        "DELETE FROM volunteer_registration_request WHERE request_id = $1", [numericId]
      );
    } else if (prefix === "cr") {
      result = await pool.query(
        "DELETE FROM camp_registration_request WHERE request_id = $1", [numericId]
      );
    } else {
      return res.status(400).send("Unknown request type");
    }

    if (result.rowCount === 0) return res.status(404).send("Request not found");
    res.json({ success: true, message: "Request Declined & Removed" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// ALLOCATIONS API
// =====================
app.get("/allocations", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT ra.allocation_id, ra.allocated_quantity, ra.allocation_date,
             COALESCE(r.resource_type, 'Unknown') AS resource_type,
             COALESCE(rc.camp_name, 'Unknown')    AS camp_name
      FROM resource_allocation ra
      LEFT JOIN resource_request rr ON ra.request_id = rr.request_id
      LEFT JOIN resource r           ON rr.resource_id = r.resource_id
      LEFT JOIN relief_camp rc       ON rr.camp_id     = rc.camp_id
      ORDER BY ra.allocation_id
    `);
    const allocations = result.rows.map((a) => ({
      id: a.allocation_id,
      resource: a.resource_type,
      quantity: a.allocated_quantity,
      allocatedTo: a.camp_name,
      date: a.allocation_date,
      approvedBy: "Admin",
    }));
    res.json(allocations);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// =====================
// START SERVER
// =====================
app.listen(5000, async () => {
  console.log("Server running on port 5000");
  await seedAdmin();
});
