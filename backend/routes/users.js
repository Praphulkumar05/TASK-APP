const express = require("express");
const axios = require("axios");
const rateLimit = require("../middleware/rateLimiter");

const router = express.Router();

router.get("/:city", rateLimit(3000), async (req, res) => {
  try {
    const city = req.params.city;

    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );

    const users = response.data
      .filter(user => user.address.city === city)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map(user => ({
        name: user.name,
        email: user.email,
      }));

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

module.exports = router;
