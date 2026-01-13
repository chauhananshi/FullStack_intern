const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const admin = require("../controllers/admin.controller");

router.get("/dashboard", auth(["ADMIN"]), admin.dashboard);

module.exports = router;
