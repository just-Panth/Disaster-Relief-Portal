import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";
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
  const {
    disaster_name,
    disaster_type,
    location,
    severity,
    status,
    disaster_date,
  } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO disaster (disaster_name, disaster_type, location, severity, status, disaster_date)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [disaster_name, disaster_type, location, severity, status, disaster_date],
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
      "SELECT DISTINCT resource_type FROM resource ORDER BY resource_type",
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
      return res
        .status(400)
        .send("resource_type and total_quantity are required");
    }

    const result = await pool.query(
      `INSERT INTO resource (resource_type, total_quantity, available_quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (resource_type)
       DO UPDATE SET
         total_quantity = resource.total_quantity + EXCLUDED.total_quantity,
         available_quantity = resource.available_quantity + EXCLUDED.available_quantity
       RETURNING *`,
      [resource_type, total_quantity, available_quantity],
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
// REQUESTS API
// =====================
app.post("/requests", async (req, res) => {
  const { resource_id, requested_quantity, camp_id } = req.body;
  try {
    if (!resource_id || !requested_quantity || !camp_id) {
      return res
        .status(400)
        .send("resource_id, requested_quantity and camp_id are required");
    }
    const result = await pool.query(
      `INSERT INTO resource_request (resource_id, requested_quantity, camp_id)
       VALUES ($1, $2, $3) RETURNING *`,
      [resource_id, requested_quantity, camp_id],
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.get("/requests", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT rr.request_id, rc.camp_name, r.resource_type, rr.requested_quantity
      FROM resource_request rr
      JOIN resource r ON rr.resource_id = r.resource_id
      JOIN relief_camp rc ON rr.camp_id = rc.camp_id
    `);
    const requests = result.rows.map((r) => ({
      id: r.request_id,
      type: "Resource Request",
      name: r.camp_name,
      details: `${r.requested_quantity} ${r.resource_type}`,
      status: "Pending",
    }));
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.post("/requests/:id/approve", async (req, res) => {
  const { id } = req.params;
  try {
    const request = await pool.query(
      "SELECT * FROM resource_request WHERE request_id = $1",
      [id],
    );
    if (request.rows.length === 0)
      return res.status(404).send("Request not found");

    const { resource_id, requested_quantity } = request.rows[0];

    const resource = await pool.query(
      "SELECT available_quantity FROM resource WHERE resource_id = $1",
      [resource_id],
    );
    if (resource.rows[0].available_quantity < requested_quantity) {
      return res.status(400).send("Not enough resources");
    }

    await pool.query(
      `INSERT INTO resource_allocation (request_id, allocated_quantity, allocation_date)
       VALUES ($1, $2, CURRENT_DATE)`,
      [id, requested_quantity],
    );

    await pool.query(
      `UPDATE resource SET available_quantity = available_quantity - $1 WHERE resource_id = $2`,
      [requested_quantity, resource_id],
    );

    // Delete the request after approval
    await pool.query("DELETE FROM resource_request WHERE request_id = $1", [
      id,
    ]);

    res.send("Request Approved & Resource Allocated");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

app.post("/requests/:id/decline", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM resource_request WHERE request_id = $1",
      [id],
    );
    if (result.rowCount === 0) return res.status(404).send("Request not found");
    res.send("Request Declined & Deleted");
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
             COALESCE(rc.camp_name, 'Unknown') AS camp_name
      FROM resource_allocation ra
      LEFT JOIN resource_request rr ON ra.request_id = rr.request_id
      LEFT JOIN resource r ON rr.resource_id = r.resource_id
      LEFT JOIN relief_camp rc ON rr.camp_id = rc.camp_id
      ORDER BY ra.allocation_id
    `);
    const allocations = result.rows.map((a) => ({
      id: a.allocation_id,
      resource: a.resource_type,
      quantity: a.allocated_quantity,
      allocatedTo: a.camp_name,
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
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
