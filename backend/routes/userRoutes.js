const express = require("express");
const router = express.Router();
<<<<<<< HEAD
const { getUsers, getAssignableUsers, getTeamStructure, getUserTasks, getUser, updateProfile, updateWhatsAppSettings } = require("../controllers/userController");
=======
const { getUsers, getAssignableUsers, getTeamStructure, getUserTasks, getUser, updateProfile } = require("../controllers/userController");
>>>>>>> 139fa618a66fc91aeb1c96cc7f27097a2e318bda
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/",               getUsers);
router.get("/assignable",     getAssignableUsers);
router.get("/team-structure", getTeamStructure);
router.get("/:id/tasks",      getUserTasks);
router.get("/:id",            getUser);
router.put("/profile",        updateProfile);
<<<<<<< HEAD
router.put("/whatsapp-settings", updateWhatsAppSettings);
=======
>>>>>>> 139fa618a66fc91aeb1c96cc7f27097a2e318bda

module.exports = router;
