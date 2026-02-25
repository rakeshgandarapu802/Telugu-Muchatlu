# 🚀 Portfolio — Spring Boot Web Application

A stunning, production-grade developer portfolio built with **Spring Boot + Thymeleaf + Vanilla JS**.

## 📁 Project Structure

```
portfolio-springboot/
├── src/main/
│   ├── java/com/portfolio/
│   │   ├── PortfolioApplication.java      # Main Spring Boot entry point
│   │   ├── controller/
│   │   │   └── PortfolioController.java   # Routes & REST APIs
│   │   └── model/
│   │       └── ContactMessage.java        # Contact form model
│   └── resources/
│       ├── templates/
│       │   └── index.html                 # Thymeleaf main template
│       ├── static/
│       │   ├── css/style.css              # All styles
│       │   └── js/main.js                 # Frontend JS logic
│       └── application.properties
└── pom.xml
```

## ✨ Features

- 🎨 **Dark editorial design** — Syne + DM Mono fonts, animated blobs
- 🖱️ **Custom cursor** with hover interactions
- 💡 **Hero section** with live code card animation
- 📊 **Skills section** — animated progress bars via REST API (`/api/skills`)
- 🗂️ **Projects section** — filterable cards via REST API (`/api/projects`)
- 📬 **Contact form** — JSON POST to `/api/contact` with validation
- 📱 **Fully responsive** mobile layout
- ⚡ **Smooth scroll + scroll reveal** animations

## 🛠️ Tech Stack

| Layer      | Technology         |
|------------|--------------------|
| Backend    | Spring Boot 3.2    |
| Templating | Thymeleaf          |
| Validation | Spring Validation  |
| Frontend   | HTML + CSS + JS    |
| Fonts      | Syne, DM Mono      |

## 🚀 How to Run

### Prerequisites
- Java 17+
- Maven 3.8+

### Steps
```bash
# Clone / download project
cd portfolio-springboot

# Run the app
./mvnw spring-boot:run

# Visit in browser
open http://localhost:8080
```

## 🔧 Customization

### Update Your Info
Edit `PortfolioController.java` to change:
- Projects list in `/api/projects`
- Skills list in `/api/skills`

### Update HTML Content
Edit `src/main/resources/templates/index.html`:
- Change name, bio, location
- Update social links
- Replace avatar initials

### Enable Email (Contact Form)
Uncomment in `application.properties` and fill in your SMTP details:
```properties
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
```

## 🌐 REST API Endpoints

| Method | Endpoint        | Description           |
|--------|-----------------|-----------------------|
| GET    | `/`             | Main portfolio page   |
| GET    | `/api/skills`   | Returns skills JSON   |
| GET    | `/api/projects` | Returns projects JSON |
| POST   | `/api/contact`  | Submit contact form   |

## 📦 Build for Production
```bash
./mvnw clean package
java -jar target/portfolio-app-0.0.1-SNAPSHOT.jar
```

---
Built with ☕ Spring Boot — Ready to deploy on Heroku, Railway, or Render!
# Telugu-Muchatlu
