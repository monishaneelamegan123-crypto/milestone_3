const express = require("express");

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    viewTaskSummary,
    getTaskStats
} = require("../controllers/taskControllers");

const router = express.Router();

router.get("/", getTasks);
router.get("/summary", viewTaskSummary);
router.get("/stats", getTaskById); 
router.get("/:id", getTaskById);
router.post("/", createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;