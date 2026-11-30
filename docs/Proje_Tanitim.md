# TASKFLOW — Proje Tanıtım ve Sistem Tasarım Dokümanı

## 1. Projenin Amacı
**TASKFLOW**, Node.js ve Express.js teknolojileri kullanılarak REST API mimarisiyle geliştirilmiş bir **Görev ve Proje Yönetim Sistemi** backend uygulamasıdır. Proje kapsamında; modern sunucu tarafı geliştirme pratiklerinin, modüler routing yapısının, middleware kullanımının ve temel CRUD operasyonlarının gerçek bir iş senaryosuna uygulanması amaçlanmıştır.

## 2. Proje Senaryosu
Bir yazılım geliştirme ekibi; devam eden projelerdeki görevleri merkezi bir sistem üzerinden oluşturmak, ekip üyelerine atamak, öncelik seviyelerini belirlemek ve görevlerin ilerleme durumlarını takip etmek istemektedir. TASKFLOW API, bu ihtiyaçları karşılayacak şekilde tamamen REST prensiplerine uygun bir veri ve işlem katmanı sunar.

## 3. Sistem Özellikleri ve Mimari
Uygulama, sürdürülebilirliği ve kod okunabilirliğini artırmak amacıyla katmanlı bir klasör yapısıyla tasarlanmıştır:

- **Sunucu Katmanı (`server.js`):** Express uygulamasını başlatır, `express.json()` ile gelen JSON verilerini ayrıştırır, global Logger middleware'ini ve rota modüllerini bağlar, tanımsız uç noktalar için `404 Not Found` yanıtı döner.
- **Routing Katmanı (`routes/taskRoutes.js`):** `express.Router()` kullanarak `/tasks` kaynaklarına gelen tüm HTTP isteklerini ilgili kontrolcü fonksiyonlarına yönlendirir.
- **Controller Katmanı (`controllers/taskController.js`):** Görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemlerini gerçekleştirir. Eksik veri (`400 Bad Request`) ve bulunamayan kayıt (`404 Not Found`) durumlarını uygun HTTP durum kodlarıyla yönetir.
- **Middleware Katmanı (`middlewares/logger.js`):** Sisteme gelen her API isteğini ISO 8601 zaman damgası, HTTP metodu ve hedef endpoint bilgisiyle (`[Zaman] METHOD /endpoint`) kayıt altına alır.
- **Veri Katmanı (`data/tasks.json`):** Görev kayıtları harici veritabanı bağımlılığı olmadan, Node.js `fs` modülü üzerinden JSON dosyasında kalıcı olarak saklanır.

## 4. Veri Modeli Tasarımı
Sistemdeki her bir görev nesnesi aşağıdaki JSON şemasına sahiptir:

```json
{
  "id": 1,
  "title": "API routing yapısını kur",
  "description": "Express Router ile /tasks uç noktalarını oluştur",
  "assignee": "Esra",
  "priority": "high",
  "status": "in-progress",
  "createdAt": "2026-11-30T17:00:00.000Z"
}
```

| Alan | Veri Tipi | Açıklama |
| :--- | :--- | :--- |
| `id` | Number | Sistem tarafından otomatik üretilen benzersiz görev kimliği |
| `title` | String | Görevin başlığı (zorunlu alan) |
| `description` | String | Göreve dair detaylı açıklama |
| `assignee` | String | Görevin atandığı çalışan adı (varsayılan: `"Atanmadı"`) |
| `priority` | String | Öncelik seviyesi (`low`, `medium`, `high`) |
| `status` | String | Görev durumu (`pending`, `in-progress`, `completed`) |
| `createdAt` | String | Görevin oluşturulma zamanı (ISO 8601 formatı) |
| `updatedAt` | String | Görev güncellendiğinde otomatik eklenen son düzenleme zamanı |

## 5. API Tasarımı ve Endpoint Özeti

| İşlem | Metot | Endpoint | Başarılı Yanıt Kodu | Hata Durumları |
| :--- | :--- | :--- | :--- | :--- |
| Görev Ekleme | `POST` | `/tasks` | `201 Created` | `400 Bad Request` (title eksikse) |
| Tüm Görevleri Listeleme | `GET` | `/tasks` | `200 OK` | — |
| Tek Görev Detayı | `GET` | `/tasks/:id` | `200 OK` | `404 Not Found` (ID yoksa) |
| Görev Güncelleme | `PUT` | `/tasks/:id` | `200 OK` | `404 Not Found` (ID yoksa) |
| Görev Silme | `DELETE` | `/tasks/:id` | `200 OK` | `404 Not Found` (ID yoksa) |

## 6. Test ve Doğrulama
Geliştirilen tüm CRUD uç noktaları **Postman** üzerinden gerçek HTTP istekleri gönderilerek test edilmiştir. İsteklerin doğru HTTP durum kodları ve JSON yanıtları döndürdüğü, eş zamanlı olarak Logger middleware'inin tüm istekleri terminalde kayıt altına aldığı doğrulanmış ve ekran görüntüleri `screenshots/` dizinine eklenmiştir.