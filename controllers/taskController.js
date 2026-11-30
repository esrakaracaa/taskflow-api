const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "data", "tasks.json");

// JSON dosyasından görevleri okuyan yardımcı fonksiyon
const readTasks = () => {
  if (!fs.existsSync(dataPath)) {
    return [];
  }
  const rawData = fs.readFileSync(dataPath, "utf-8");
  if (!rawData.trim()) {
    return [];
  }
  return JSON.parse(rawData);
};

// Görevleri JSON dosyasına kaydeden yardımcı fonksiyon
const writeTasks = (tasks) => {
  fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2), "utf-8");
};

// 1. Görev Ekleme (POST /tasks)
const createTask = (req, res) => {
  const { title, description, assignee, priority, status } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Görev başlığı (title) zorunludur."
    });
  }

  const tasks = readTasks();
  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

  const newTask = {
    id: newId,
    title,
    description: description || "",
    assignee: assignee || "Atanmadı",
    priority: priority || "medium",
    status: status || "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({
    message: "Görev başarıyla oluşturuldu.",
    data: newTask
  });
};

// 2. Tüm Görevleri Listeleme (GET /tasks)
const getAllTasks = (req, res) => {
  const tasks = readTasks();
  res.status(200).json({
    count: tasks.length,
    data: tasks
  });
};

// 3. Tek Görev Detayı (GET /tasks/:id)
const getTaskById = (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      message: `ID'si ${taskId} olan görev bulunamadı.`
    });
  }

  res.status(200).json({
    data: task
  });
};

// 4. Görev Güncelleme (PUT /tasks/:id)
const updateTask = (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: `ID'si ${taskId} olan görev bulunamadı.`
    });
  }

  const { title, description, assignee, priority, status } = req.body;
  const currentTask = tasks[taskIndex];

  tasks[taskIndex] = {
    ...currentTask,
    title: title !== undefined ? title : currentTask.title,
    description: description !== undefined ? description : currentTask.description,
    assignee: assignee !== undefined ? assignee : currentTask.assignee,
    priority: priority !== undefined ? priority : currentTask.priority,
    status: status !== undefined ? status : currentTask.status,
    updatedAt: new Date().toISOString()
  };

  writeTasks(tasks);

  res.status(200).json({
    message: "Görev başarıyla güncellendi.",
    data: tasks[taskIndex]
  });
};

// 5. Görev Silme (DELETE /tasks/:id)
const deleteTask = (req, res) => {
  const taskId = parseInt(req.params.id, 10);
  const tasks = readTasks();
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: `ID'si ${taskId} olan görev bulunamadı.`
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];
  writeTasks(tasks);

  res.status(200).json({
    message: "Görev başarıyla silindi.",
    data: deletedTask
  });
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};