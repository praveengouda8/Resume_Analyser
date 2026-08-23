import os
import streamlit as st
import PyPDF2
from groq import Groq
from dotenv import load_dotenv

# Load environment variables
load_dotenv()


def get_setting(name: str, default: str | None = None) -> str | None:
    """Read a setting from the environment, then Streamlit Cloud secrets."""
    value = os.getenv(name)
    if value:
        return value

    try:
        return st.secrets.get(name, default)
    except (FileNotFoundError, KeyError):
        return default

# Page configuration
st.set_page_config(
    page_title="Resume Analyser",
    page_icon="📄",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Custom CSS
st.markdown(
    """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

    html, body, [class*="css"] {
        font-family: 'Inter', sans-serif;
    }

    .stApp {
        background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
        min-height: 100vh;
    }

    .hero {
        text-align: center;
        padding: 2.5rem 1rem 1rem;
    }
    .hero h1 {
        font-size: 3rem;
        font-weight: 700;
        background: linear-gradient(90deg, #a78bfa, #60a5fa, #34d399);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        margin-bottom: 0.4rem;
    }
    .hero p {
        color: #94a3b8;
        font-size: 1.1rem;
        font-weight: 300;
    }

    .upload-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        padding: 2rem;
        backdrop-filter: blur(12px);
        margin: 1.5rem auto;
        max-width: 720px;
    }

    .stButton > button {
        width: 100%;
        padding: 0.75rem 1.5rem;
        background: linear-gradient(90deg, #7c3aed, #2563eb);
        color: white;
        font-size: 1.05rem;
        font-weight: 600;
        border: none;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s ease;
        letter-spacing: 0.5px;
    }
    .stButton > button:hover {
        background: linear-gradient(90deg, #6d28d9, #1d4ed8);
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
    }

    .section-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        padding: 1.5rem 2rem;
        margin-bottom: 1.2rem;
        backdrop-filter: blur(8px);
        transition: border-color 0.3s ease;
    }
    .section-card:hover {
        border-color: rgba(124, 58, 237, 0.4);
    }
    .section-title {
        font-size: 1.15rem;
        font-weight: 600;
        color: #a78bfa;
        margin-bottom: 0.6rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    hr {
        border-color: rgba(255,255,255,0.08);
    }

    .stFileUploader label {
        color: #cbd5e1 !important;
        font-weight: 500;
    }

    .stAlert {
        border-radius: 10px;
    }
    </style>
    """,
    unsafe_allow_html=True,
)


def extract_text_from_pdf(uploaded_file) -> str:
    """Extract all text from an uploaded PDF file using PyPDF2."""
    reader = PyPDF2.PdfReader(uploaded_file)
    text_parts = []
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text_parts.append(page_text)
    return "\n".join(text_parts)


def build_prompt(resume_text: str) -> str:
    """Build the structured analysis prompt for the LLM."""
    return f"""
You are an expert resume reviewer and career coach specialising in tech roles.
Analyse the following resume and provide a comprehensive, structured review
covering exactly the six sections below. Be specific, actionable, and honest.

---

RESUME TEXT:
{resume_text}

---

Please respond with the following six sections in order, using the exact
headings provided:

## 1. Content Clarity & Impact
Assess how clearly the candidate communicates their value. Comment on:
- Use of action verbs and quantifiable achievements
- Readability and conciseness
- Overall narrative strength

## 2. Skills Presentation
Evaluate how skills are listed and presented:
- Relevance and organisation of the skills section
- Whether skills match the experience described
- Missing or over-claimed skills

## 3. Experience Descriptions
Review each listed role or project:
- Quality of bullet points (impact-first vs. task-first)
- Use of metrics and concrete outcomes
- Gaps or inconsistencies

## 4. Specific Recommendations for Full Stack Developer
Provide targeted advice for a Full Stack Developer role:
- Key technologies to highlight (frontend, backend, databases, DevOps)
- Portfolio / GitHub / project links suggestions
- How to better position themselves for Full Stack roles

## 5. Overall Rating & Checklist
Give an overall score out of 10 and a quick checklist:
- Overall Score: X/10
- Check or Cross: Professional summary present
- Check or Cross: Quantified achievements
- Check or Cross: Relevant tech stack listed
- Check or Cross: Projects / portfolio linked
- Check or Cross: Clean formatting / ATS-friendly
- Check or Cross: Education section complete
- Check or Cross: Contact information complete

## 6. Refined Resume
Rewrite the full resume in a polished, professional format that incorporates
all your recommendations above. Keep the original candidate's information
but improve phrasing, structure, and impact.
"""


def analyse_resume(resume_text: str) -> str:
    """Send the resume to Groq and return the analysis."""
    api_key = get_setting("GROQ_API_KEY")
    if not api_key or api_key == "your_groq_api_key_here":
        raise ValueError(
            "GROQ_API_KEY is not set. Add it to .env locally or Streamlit Cloud secrets."
        )

    client = Groq(api_key=api_key)
    prompt = build_prompt(resume_text)
    model = get_setting("GROQ_MODEL", "qwen/qwen3.6-27b")

    response = client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a professional resume analyst and career coach. "
                    "Provide detailed, structured, and actionable feedback."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        temperature=0.7,
        max_tokens=4096,
    )

    return response.choices[0].message.content


# Hero Section
st.markdown(
    """
    <div class="hero">
        <h1>Resume Analyser</h1>
        <p>Upload your resume and get an AI-powered analysis in seconds</p>
    </div>
    """,
    unsafe_allow_html=True,
)

st.markdown("---")

# Upload Section
st.markdown('<div class="upload-card">', unsafe_allow_html=True)
st.markdown("### Upload Your Resume")
st.markdown(
    "<p style='color:#94a3b8; font-size:0.95rem;'>Supported format: PDF</p>",
    unsafe_allow_html=True,
)

uploaded_file = st.file_uploader(
    label="Drop your PDF here or click to browse",
    type=["pdf"],
    label_visibility="collapsed",
)

if uploaded_file:
    st.success(f"Uploaded: {uploaded_file.name} ({uploaded_file.size // 1024} KB)")

analyse_btn = st.button("Analyse Resume", use_container_width=True)
st.markdown("</div>", unsafe_allow_html=True)

# Analysis Results
if analyse_btn:
    if not uploaded_file:
        st.warning("Please upload a PDF resume before clicking Analyse.")
    else:
        with st.spinner("Analysing your resume with AI... This may take 20-40 seconds."):
            try:
                resume_text = extract_text_from_pdf(uploaded_file)

                if not resume_text.strip():
                    st.error(
                        "Could not extract any text from the PDF. "
                        "Please ensure it is not a scanned image-only PDF."
                    )
                    st.stop()

                analysis = analyse_resume(resume_text)

                st.markdown("---")
                st.markdown("## Analysis Report")

                sections = [
                    ("1. Content Clarity & Impact", "Content Clarity"),
                    ("2. Skills Presentation", "Skills"),
                    ("3. Experience Descriptions", "Experience"),
                    ("4. Specific Recommendations for Full Stack Developer", "Recommendations"),
                    ("5. Overall Rating & Checklist", "Rating"),
                    ("6. Refined Resume", "Refined"),
                ]

                raw_sections = analysis.split("## ")
                raw_sections = [s for s in raw_sections if s.strip()]

                for raw in raw_sections:
                    lines = raw.strip().split("\n")
                    heading = lines[0].strip()
                    body = "\n".join(lines[1:]).strip()

                    st.markdown(
                        f"""
                        <div class="section-card">
                            <div class="section-title">{heading}</div>
                        </div>
                        """,
                        unsafe_allow_html=True,
                    )
                    st.markdown(body)
                    st.markdown("")

            except ValueError as ve:
                st.error(f"API Key Error: {ve}")
            except Exception as e:
                st.error(f"An error occurred: {e}")

# Footer
st.markdown("---")
st.markdown(
    "<p style='text-align:center; color:#475569; font-size:0.85rem;'>"
    "Powered by Groq · Qwen 3.6 27B · Built with Streamlit"
    "</p>",
    unsafe_allow_html=True,
)
