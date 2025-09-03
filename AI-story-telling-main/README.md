# AI Storytelling App

This project is an end-to-end AI-powered storytelling platform for kids and families.  
It features a **Django REST API backend** (with Gemini AI integration) and a **Next.js frontend** styled with Tailwind CSS.

---

## 🗂️ Project Structure

```
AI-story-telling/
│
├── backend/         # Django REST API (serves only JSON)
│   ├── app/
│   ├── story/
│   ├── .env
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/        # Next.js app (UI, Tailwind CSS)
    ├── app/
    ├── public/
    ├── package.json
    └── tailwind.config.js
```

---

## 🚀 Getting Started

### 1. Backend (Django API)

#### a. Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # On Windows
pip install -r requirements.txt
```

#### b. Environment Variables

Create a `.env` file in `backend/`:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

#### c. Database

- By default, uses MySQL (see `story/settings.py`).  
- Make sure your MySQL server is running and credentials are correct.

#### d. Migrate & Run

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

API will be available at:  
`http://localhost:8000/api/generate-story/`

---

### 2. Frontend (Next.js + Tailwind CSS)

#### a. Setup

```bash
cd frontend
npm install
```

#### b. Run

```bash
npm run dev
```

Frontend will be available at:  
`http://localhost:3000`

---

## 🛠️ Features

- **AI Story Generation:** Uses Gemini API to generate stories based on age group and genre.
- **Modern UI:** Built with Next.js and styled using Tailwind CSS.
- **Read Aloud:** Listen to generated stories with browser speech synthesis.
- **API-Only Backend:** Django serves only JSON; all UI is handled by Next.js.

---

## 📦 Tech Stack

- **Backend:** Django, Django REST Framework, MySQL, google-generativeai, python-dotenv
- **Frontend:** Next.js (React), Tailwind CSS

---

## 📝 Usage

1. Open the frontend in your browser.
2. Select an age group and genre (or type your own).
3. Click "Generate Story".
4. Read or listen to your AI-generated story!

---

## 🧑‍💻 Development Notes

- **CORS:** Enabled for all origins in Django for development.
- **API Endpoint:** Change the API URL in `frontend/app/page.js` if backend runs on a different host/port.
- **Sensitive Files:** `.env`, database files, and build artifacts are excluded via `.gitignore`.

---

## 📄 License

MIT

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

---

## 📚 Learn More

- [Django Documentation](https://docs.djangoproject.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)