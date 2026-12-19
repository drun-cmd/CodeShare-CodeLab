
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

app.get("/", (req, res) => {
  res.json({
    status: "online",
    name: "CodeShare CodeLab Backend",
    network: "TON Testnet"
  });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/payment/create", async (req, res) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token || !supabase) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: userData, error } = await supabase.auth.getUser(token);

    if (error || !userData.user) {
      return res.status(401).json({ error: "Invalid session" });
    }

    return res.status(501).json({
      error: "TON Testnet payment creation is not implemented yet"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`CodeLab Backend running on port ${PORT}`);
});
