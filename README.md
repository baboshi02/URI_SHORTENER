
---

# 🔗 URL Shortener (React + Express)

A simple URL shortener built with a **React frontend** and an **Express.js backend**.
Users can enter a long URL, generate a short link, and use it to redirect to the original URL.

---

## 📁 Project Structure

```
/client   → React frontend  
/server   → Express.js backend  
```

---

## 🚀 Features

* Shorten long URLs
* Redirect using short codes
* Simple UI built with React
* Lightweight Express backend

---

## 🛠️ Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/baboshi02/URI_SHORTENER.git
cd URI_SHORTENER
```

### 2️⃣ Install client and server dependencies

```bash
cd client
npm install

cd ../server
npm install
```

---

## ▶️ Running the App

### Start the backend:

```bash
cd server
npm run dev
```

### Start the frontend:

```bash
cd client
npm start
```

Frontend runs on **[http://localhost:5173](http://localhost:5173)**
Backend runs on **[http://localhost:3000](http://localhost:3000)**

---

## 🔧 How It Works

1. **Frontend (React)**

   * Takes a URL from the user
   * Sends a request to `/` on the Express backend
   * Displays the generated short link

2. **Backend (Express)**

   * Generates a short ID
   * Stores `{ id: originalUrl }` in memory
   * Redirects `/:url` → original URL

---

## 📡 API Routes

### `POST /`

**Body:**

```json
{ "url": "https://example.com" }
```

**Response:**

```json
{ "url": "http://localhost:3000/abc123" }
```

### `GET /:url`

Redirects to the original URL.

---


## 📜 License

MIT License

---

If you want, I can also generate:
✅ A better UI for the React app
✅ A Dockerized version
✅ A production-ready README with environment variables and deployment steps
