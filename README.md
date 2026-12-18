# Nivedhitha N – AI & Machine Learning Student Portfolio

Welcome to my personal portfolio! I'm **Nivedhitha N**, a second-year B.E. Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, Chennai.

This portfolio showcases my academic journey, programming practice, coursework, achievements, certifications and interests in Artificial Intelligence and Software Development.

🌐 **Live Portfolio:** (https://ai-ml-student-portfolio-2.ai.studio/)

💼 **LinkedIn:** [My LinkedIn Profile](https://www.linkedin.com/in/nivedhitha-n-656861389/)

💻 **GitHub:** [My GitHub Profile](https://github.com/nivedhithan678-blue/nivedhitha-portfolio)

---

## About Me

- 🎓 Second-year B.E. Artificial Intelligence and Machine Learning student.
- 🏫 Rajalakshmi Engineering College, Chennai.
- 📊 Current CGPA: 8.89/10.
- 💡 Interested in Artificial Intelligence, Machine Learning, Data Science and Software Development.
- 🌱 Continuously learning programming and improving my problem-solving skills.

## Technical Skills

**Programming Languages**
- Python
- Java
- C

**Computer Science Fundamentals**
- Object-Oriented Programming
- Data Structures and Algorithms
- Design and Analysis of Algorithms
- Database Management Systems

**Database**
- SQL
- MySQL

**Currently Exploring**
- Artificial Intelligence
- Machine Learning
- Python for Data Science
- Web Development

## Academic Coursework & GitHub Repositories

Some of my academic practice and coursework repositories:

| Repository | Description |
|---|---|
| Python & Data Science | Python exercises from NPTEL preparation |
| Design and Analysis of Algorithms | Greedy Method, Divide and Conquer, Dynamic Programming and Complexity Analysis |
| Competitive Programming | Programming practice and problem-solving exercises |
| Artificial Intelligence | Academic assignments and lab exercises |

## Achievements & Certifications

### Hackathons
- **Phoenix Hacks 1.0** – Finalist, Health & Well-Being Track.
- **Bharatiya Antariksh Hackathon 2026** – Participant.
- **K! Hacks 3.0** – Participant.

### Certifications
- **Kaggle** – Python Certificate.
- **Bharatiya Antariksh Hackathon 2026** – Participation Certificate.
- **K! Hacks 3.0** – Participation Certificate.

Visit my LinkedIn profile for certificates and achievement proofs.

## Portfolio Features

- Modern, responsive dark-themed design.
- Personal introduction and education details.
- Technical skills and learning interests.
- Academic coursework and GitHub repositories.
- Achievements and certifications.
- Contact section for collaboration and internship enquiries.

## Technologies Used

- React
- TypeScript
- Node.js
- Express.js
- MongoDB
- CSS

## Running Locally

1. Clone this repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_LINK
   ```

2. Open the project folder:

   ```bash
   cd YOUR_PROJECT_FOLDER
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure the required environment variables in a `.env` file using `.env.example`.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in your terminal.

**Note:** MongoDB and Gmail contact functionality require the appropriate backend configuration and environment variables.

## Contact

**Nivedhitha N**

📍 Chengalpattu, Tamil Nadu, India

📧 Email: nivedhitha.n.678@gmail.com

💼 LinkedIn: (https://www.linkedin.com/in/nivedhitha-n-656861389/)

---

⭐ Thank you for visiting my portfolio!





# AI & Machine Learning Student Portfolio (Full-Stack)

A clean, modern, beginner-friendly personal portfolio website built for an Artificial Intelligence & Machine Learning student. It pairs a responsive dark-navy UI with a real **Node.js + Express.js** backend and **MongoDB** database.

---

## Features

- **Modern Dark Navy Design**: Blue and mint gradient accents, clean typography (`Plus Jakarta Sans`, `DM Sans`, `JetBrains Mono`), smooth scrolling, and responsive layout across mobile, tablet, and desktop.
- **5 Complete Website Sections**:
  1. **Home** — Introduction, editable name, role, and engineering summary.
  2. **About Me** — Student introduction, education details, and coursework.
  3. **Skills** — Dedicated breakdown for **HTML**, **CSS**, **JavaScript**, **Python**, **C**, and **AI & ML**.
  4. **Projects** — Interactive project cards loaded dynamically from MongoDB (`GET /api/projects`) with category filters and a detail modal.
  5. **Contact** — Validated contact form (`POST /api/contact`) that saves visitor inquiries directly to MongoDB.
- **Beginner-Friendly Placeholders**: Personal details and starter projects are clearly marked and centralized so you can personalize everything in minutes.

---

## Project Structure

```text
├── backend/
│   ├── config/
│   │   └── db.ts                  # MongoDB connection using process.env.MONGODB_URI
│   ├── data/
│   │   └── starterProjects.ts     # Editable starter project templates
│   ├── middleware/
│   │   └── errorHandler.ts        # Clean API 404 & error-handling middleware
│   ├── models/
│   │   ├── ContactMessage.ts      # Mongoose schema for contact submissions
│   │   └── Project.ts             # Mongoose schema for portfolio projects
│   ├── routes/
│   │   ├── contactRoutes.ts       # POST /api/contact route with validation
│   │   └── projectRoutes.ts       # GET /api/projects & GET /api/projects/:id
│   └── seed.ts                    # Standalone script to reset/seed MongoDB projects
├── src/
│   ├── assets/images/             # Generated visual assets
│   ├── components/
│   │   ├── Navbar.tsx             # Responsive top navigation bar
│   │   ├── HeroSection.tsx        # Home section
│   │   ├── AboutSection.tsx       # About Me & Education section
│   │   ├── SkillsSection.tsx      # HTML, CSS, JS, Python, C, AI & ML cards
│   │   ├── ProjectsSection.tsx    # MongoDB-powered project grid & modal
│   │   ├── ContactSection.tsx     # Validated MongoDB contact form
│   │   └── Footer.tsx             # Page footer
│   ├── config/
│   │   └── portfolioConfig.ts     # Edit your name, bio, email, education & skills here
│   ├── services/
│   │   └── api.ts                 # Frontend REST API client (fetch calls)
│   ├── types/
│   │   └── portfolio.ts           # Shared TypeScript interfaces
│   ├── App.tsx                    # Main layout combining all sections
│   ├── index.css                  # Tailwind CSS setup & theme rules
│   └── main.tsx                   # Frontend entry point
├── server.ts                      # Express server (API routes + frontend serving)
├── .env.example                   # Environment variable template
└── package.json                   # Scripts and dependencies
```

---

## Prerequisites

Before running the project locally in **VS Code**, make sure you have:

1. **Node.js (v18 or newer)** — [Download Node.js](https://nodejs.org/)
2. **VS Code** — [Download Visual Studio Code](https://code.visualstudio.com/)
3. **MongoDB** (choose one option):
   - **Option A (Cloud - Easiest):** A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster.
   - **Option B (Local):** [MongoDB Community Server](https://www.mongodb.com/try/download/community) + MongoDB Compass installed locally.

---

## Step-by-Step Setup in VS Code

### 1. Open the Project
1. Download or clone this repository to your computer.
2. Open **VS Code**, click **File > Open Folder...**, and select the project folder.
3. Open the integrated terminal in VS Code (`Ctrl + ~` on Windows/Linux or `Cmd + ~` on macOS).

### 2. Install Dependencies
Run the following command in the VS Code terminal:

```bash
npm install
```

### 3. Configure Environment Variables (`.env`)
1. Duplicate `.env.example` and rename the copy to `.env` in the root folder.
2. Open `.env` and add your MongoDB and Gmail Nodemailer settings:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/aiml_portfolio
GMAIL_USER=nivedhitha.n.678@gmail.com
GMAIL_APP_PASSWORD=your_16_char_google_app_password
CONTACT_RECEIVER_EMAIL=nivedhitha.n.678@gmail.com
PORT=3000
```

> **Using MongoDB Atlas?** Replace `MONGODB_URI` with your Atlas connection string:
> `MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/aiml_portfolio?retryWrites=true&w=majority`
> Make sure your IP address is allowed in Atlas **Network Access**.
>
> **How to get `GMAIL_APP_PASSWORD`:**
> 1. Turn on **2-Step Verification** in your Google Account Security settings.
> 2. Open **Security -> App passwords**, choose **Mail** (or enter "Portfolio Contact Form"), and generate a 16-character password.
> 3. Paste that 16-character App Password into `GMAIL_APP_PASSWORD` in `.env` (or in your hosting platform's Secrets / Environment Variables). Never put your password in `src/` frontend files.

### 4. Start the Application
Run the development server:

```bash
npm run dev
```

Open your browser and visit:
`http://localhost:3000`

When MongoDB connects for the first time, the backend automatically seeds starter project templates into the `projects` collection if it is empty. Contact form submissions are stored in the `contact` collection. You can also manually reset and re-seed the `projects` collection anytime by running:

```bash
npm run seed
```

---

## Customizing Your Details

1. **Personal Info, Bio, Education & Skills**:
   Open `src/config/portfolioConfig.ts` and replace the `[Your ...]` placeholders with your real name, university, degree, coursework, email, and GitHub/LinkedIn links.
2. **Projects**:
   Edit `backend/data/starterProjects.ts` with your real project titles, descriptions, tech stacks, and GitHub links, then run `npm run seed` to update MongoDB—or edit the documents directly inside **MongoDB Compass** / **MongoDB Atlas**.

---

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Checks server and MongoDB connection status |
| `GET` | `/api/projects` | Fetches all projects (supports `?category=AI%20%26%20ML`) |
| `GET` | `/api/projects/:id` | Fetches a single project by MongoDB ID or slug |
| `POST` | `/api/contact` | Validates and saves a contact message to MongoDB |

---

## Deployment Guide

You can deploy this full-stack application to **Render**, **Railway**, or **Google Cloud Run** using **MongoDB Atlas** as your cloud database:

1. **Create a MongoDB Atlas Database**:
   - Create a free cluster on MongoDB Atlas, create a database user, and copy your `MONGODB_URI`.
2. **Push Code to GitHub**:
   - Ensure `.env` is listed in `.gitignore` (it is ignored by default so your database password stays private).
3. **Deploy on Render / Railway**:
   - Create a new **Web Service** connected to your GitHub repository.
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `MONGODB_URI=<your-mongodb-atlas-uri>`
     - `PORT=3000` (or the port provided by your host)
4. Once deployed, visit `/api/health` to confirm `"database": "connected"` and test your Contact form!
