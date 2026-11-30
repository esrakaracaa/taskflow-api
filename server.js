const express = require("express");
const logger = require("./middlewares/logger");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// JSON istek gövdelerini (body) okuyabilmek için
app.use(express.json());

// Tüm istekleri kaydeden temel Logger Middleware
app.use(logger);

// Ana karşılama ucu
app.get("/", (req, res) => {
  res.status(200).json({
    project: "TASKFLOW - Görev ve Proje Yönetim Sistemi API",
    status: "Çalışıyor",
    endpoints: {
      createTask: "POST /tasks",
      getAllTasks: "GET /tasks",
      getTaskById: "GET /tasks/:id",
      updateTask: "PUT /tasks/:id",
      deleteTask: "DELETE /tasks/:id"
    }
  });
});

// Görev yönetimi rotaları
app.use("/tasks", taskRoutes);

// Tanımsız endpoint istekleri için 404 yanıtı
app.use((req, res) => {
  res.status(404).json({
    message: "İstenen endpoint bulunamadı."
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API sunucusu http://localhost:${PORT} adresinde çalışıyor.`);
});