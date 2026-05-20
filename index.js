const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");
const _ = require("lodash");
const jwt = require("jsonwebtoken");

const app = express();
app.use(bodyParser.json());

const SECRET = process.env.JWT_SECRET || "dev-secret";

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.post("/login", (req, res) => {
  const { username } = req.body || {};
  const token = jwt.sign({ sub: username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/fetch", async (req, res) => {
  const url = req.query.url || "https://api.github.com";
  const r = await axios.get(url);
  res.json(_.pick(r.data, ["current_user_url", "rate_limit_url"]));
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on :${port}`));
