const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

// CRUD Rotaları
router.post("/", taskController.createTask);        // Görev ekleme
router.get("/", taskController.getAllTasks);        // Tüm görevleri listeleme
router.get("/:id", taskController.getTaskById);     // Görev detayı
router.put("/:id", taskController.updateTask);      // Görev güncelleme
router.delete("/:id", taskController.deleteTask);   // Görev silme

module.exports = router;