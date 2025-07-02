const requireAuth = require("../middleware/authMiddleware");
const router = require("express").Router();

router.get("/protected", requireAuth, (req, res) => {
  res.json({ message: "You accessed a protected route", user: req.user });
});

module.exports = router;
