# TASKFLOW — Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js kullanılarak geliştirilmiş, ekip içerisindeki görevlerin takibini, atanmasını, önceliklendirilmesini ve durum yönetimini sağlayan RESTful Backend API projesidir.

## Özellikler

- **Tam CRUD Desteği:** Görev ekleme, tüm görevleri listeleme, tek görev detayı görüntüleme, görev güncelleme ve görev silme.
- **Modüler Mimari:** `routes`, `controllers`, `middlewares` ve `data` katmanlarına ayrılmış temiz Express.js yapısı.
- **Logger Middleware:** Gelen tüm HTTP isteklerini zaman damgası, metot ve endpoint bilgisiyle konsola kaydeder.
- **JSON Veri Depolama:** Görev verileri `data/tasks.json` dosyasında kalıcı olarak tutulur.

## Klasör Yapısı

```text
taskflow-api/
├── controllers/
│   └── taskController.js    # CRUD iş mantığı ve JSON dosya yönetimi
├── data/
│   └── tasks.json           # Görev verilerinin saklandığı JSON dosyası
├── docs/
│   └── Proje_Tanitim.md     # Proje tanıtım ve sistem tasarım dokümanı
├── middlewares/
│   └── logger.js            # İstek loglama middleware'i
├── routes/
│   └── taskRoutes.js        # /tasks endpoint tanımları
├── screenshots/             # Postman test ve logger ekran görüntüleri
├── .gitignore
├── package.json
├── README.md
└── server.js                # Express sunucu giriş noktası
```

## Kurulum ve Çalıştırma

### Gereksinimler
- [Node.js](https://nodejs.org/) (v18 veya üzeri önerilir)
- npm (Node.js ile birlikte gelir)

### Adım Adım Kurulum

1. **Projeyi bilgisayarınıza klonlayın:**
   ```bash
   git clone [https://github.com/esrakaracaa/taskflow-api.git](https://github.com/esrakaracaa/taskflow-api.git)
   ```

2. **Proje klasörüne girin:**
   ```bash
   cd taskflow-api
   ```

3. **Bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

4. **Sunucuyu başlatın:**
   ```bash
   npm start
   ```

Sunucu varsayılan olarak **`http://localhost:3000`** adresinde çalışmaya başlayacaktır.

## API Endpoint Listesi

| İşlem | HTTP Metodu | Endpoint | Açıklama |
| :--- | :--- | :--- | :--- |
| Sunucu Durumu | `GET` | `/` | API durumu ve endpoint özetini döner |
| Görev Ekleme | `POST` | `/tasks` | Yeni bir görev oluşturur (`201 Created`) |
| Görev Listeleme | `GET` | `/tasks` | Kayıtlı tüm görevleri listeler (`200 OK`) |
| Görev Detayı | `GET` | `/tasks/:id` | ID'si verilen görevin detayını getirir (`200 OK`) |
| Görev Güncelleme | `PUT` | `/tasks/:id` | Belirtilen görevin bilgilerini günceller (`200 OK`) |
| Görev Silme | `DELETE` | `/tasks/:id` | Belirtilen görevi sistemden siler (`200 OK`) |

### Örnek İstek Gövdesi (`POST /tasks`)

```json
{
  "title": "API routing yapısını kur",
  "description": "Express Router ile /tasks uç noktalarını oluştur",
  "assignee": "Esra",
  "priority": "high",
  "status": "in-progress"
}
```

## Postman Test Ekran Görüntüleri

### 1. Görev Ekleme (`POST /tasks`)
![Görev Ekleme](screenshots/1-gorev-ekleme.png)

### 2. Tüm Görevleri Listeleme (`GET /tasks`)
![Görev Listeleme](screenshots/2-gorev-listeleme.png)

### 3. Görev Detayı (`GET /tasks/1`)
![Görev Detayı](screenshots/3-gorev-detay.png)

### 4. Görev Güncelleme (`PUT /tasks/1`)
![Görev Güncelleme](screenshots/4-gorev-guncelleme.png)

### 5. Görev Silme (`DELETE /tasks/1`)
![Görev Silme](screenshots/5-gorev-silme.png)

### 6. Logger Middleware Konsol Çıktısı
![Logger Çıktısı](screenshots/6-logger-cikti.png)

## Geliştirici
- **Esra Karaca** — [GitHub](https://github.com/esrakaracaa)