# 📄 Resume Analyser

An AI-powered resume analysis tool built with **Streamlit** and **Groq API** (Qwen 3.6 27B). Upload your PDF resume and receive a comprehensive, structured analysis with actionable feedback and a refined version of your resume.

---

## ✨ Features

- **PDF Upload** — Drag and drop or browse for your resume
- **AI-Powered Analysis** — Uses Groq's free-tier Qwen 3.6 27B LLM
- **6-Section Report:**
  1. Content Clarity & Impact
  2. Skills Presentation
  3. Experience Descriptions
  4. Specific Recommendations for Full Stack Developers
  5. Overall Rating & Checklist
  6. Refined Resume

---

## 🏗️ Architecture

```
Resume Analyser
├── main.py              # Single-file Streamlit app
├── requirements.txt     # Python dependencies
├── .env                 # Groq API key (not committed)
├── .gitignore           # Excludes .env, .venv, __pycache__
└── README.md            # Project documentation
```

**Tech Stack:**

| Layer       | Technology           |
|-------------|----------------------|
| UI          | Streamlit            |
| LLM         | Groq API (Qwen 3.6 27B) |
| PDF Parsing | PyPDF2               |
| Env Config  | python-dotenv        |

---

## 🔄 Workflow

```
User uploads PDF
       │
       ▼
PyPDF2 extracts text
       │
       ▼
Text is inserted into a structured 6-section prompt
       │
       ▼
Prompt is sent to Groq API (qwen/qwen3.6-27b)
       │
       ▼
LLM returns structured analysis
       │
       ▼
Streamlit renders each section in styled cards
```

---

## 🚀 Project Startup

### Prerequisites
- Python 3.10+
- A free Groq API key from [console.groq.com](https://console.groq.com)

### Step 1 — Clone / Open the project
```bash
cd Resume_Analyser_KLEBCA
```

### Step 2 — Create virtual environment
```bash
python -m venv .venv
```

### Step 3 — Activate virtual environment
**Windows (PowerShell):**
```powershell
.venv\Scripts\Activate.ps1
```
**Windows (CMD):**
```cmd
.venv\Scripts\activate.bat
```
**macOS / Linux:**
```bash
source .venv/bin/activate
```

### Step 4 — Install dependencies
```bash
pip install -r requirements.txt
```

### Step 5 — Add your Groq API key
Open `.env` and replace the placeholder:
```
GROQ_API_KEY=your_actual_groq_api_key_here
```

### Step 6 — Run the app
```bash
streamlit run main.py
```

The app will open in your browser at **http://localhost:8501**

---

## 📝 Usage

1. Open the app in your browser
2. Click **Browse files** or drag your PDF resume into the upload area
3. Click **Analyse Resume**
4. Wait 20–40 seconds for the AI to process your resume
5. Review the 6-section analysis report

---

## ⚠️ Notes

- Only **text-based PDFs** are supported (not scanned image PDFs)
- The Groq free tier has rate limits; avoid rapid successive requests
- Your resume content is sent to the Groq API — do not use sensitive personal data in testing

---

## 📜 License

MIT License — Free to use and modify.
