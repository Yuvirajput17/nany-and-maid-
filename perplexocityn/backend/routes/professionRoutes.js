const express = require("express");
const {
  getProfessions,
  createProfession
} = require("../controllers/professionController");

const router = express.Router();

router.get("/", getProfessions);
router.post("/", createProfession);

module.exports = router;