# Ankit Gupta | AI Engineer Portfolio

Personal portfolio of **Ankit Gupta**, an entry-level AI Engineer and Generative AI Engineer based in Gurugram, India. It showcases RAG, NLP and machine learning projects with live demos, case studies, skills, a certificate and a resume.

**Live site:** https://ankitgupta2026.github.io/ai-engineer-portfolio/

## Features

- Dark and light theme (follows the system, with a manual toggle)
- Animated aurora background, code-window hero card, typing role text and tech marquee
- Project filters (Completed, In Development, Planned) and a case study popup for every project
- Case study with overview table and system architecture flow
- Skills, education, certificate, achievements and resume sections
- Contact form that opens a prefilled email draft (no server needed)
- Responsive, keyboard accessible and respects reduced-motion settings

## Projects

| Project | Status | Stack |
| --- | --- | --- |
| AI Document Intelligence | Completed | Python, Gemini API, FAISS, BM25, Sentence Transformers, Streamlit |
| AI Customer Support Assistant | Completed | Python, FastAPI, Gemini API, RAG, FAISS, SQLite, Docker, Streamlit |
| AI Resume Analyzer | Completed | Python, NLP, Scikit-learn, Streamlit |
| Product Price Estimator | Completed | Python, Pandas, Regression, Streamlit |
| AI Research Agent | In Development | AI Agents, Python |
| AI Job Search Agent | Planned | AI Agents, APIs, Automation |
| AI-Powered EdTech Platform | Planned | LLM, RAG, FastAPI, Docker |

## Project structure

```
portfolio/
├── index.html      # page structure and content
├── style.css       # styles, themes and animations
├── script.js       # data (skills, projects, certificates) and interactions
└── assets/
    └── resume.pdf  # resume used by the View / Download buttons
```

## Run locally

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## How to update content

All editable data is at the top of `script.js`.

- **Add or edit a project:** edit the `projects` array. Set `demo` and `code` to `https://` links. Empty links show a "Case Study" or "GitHub" button instead.
- **Add a certificate:** add an entry to `certificates`. The section stays hidden while the array is empty.

  ```js
  {t:"Course name", by:"Issuer", year:"2026", g:["Skill"], url:"https://..."}
  ```

- **Edit skills or achievements:** edit the `skills` and `achievements` arrays.
- **Change the resume:** replace `assets/resume.pdf` and keep the same file name.
- **Contact details:** the email address is set in `script.js` (`EMAIL`) and in `index.html`.

## Deploy on GitHub Pages

1. Push all files (including the `assets` folder) to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site goes live at `https://<username>.github.io/<repository>/`.

## Tech

HTML, CSS and vanilla JavaScript. Fonts (Sora, DM Sans) load from Google Fonts. No frameworks or dependencies.

## Contact

- Email: ankitguptaa2026@gmail.com
- GitHub: https://github.com/ankitgupta2026
- LinkedIn: https://www.linkedin.com/in/ankitgupta2026/
