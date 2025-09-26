# Review It

**Review It** is a full-stack web application designed to provide a seamless and secure review experience.  
It combines a **React + Tailwind CSS** frontend with a **Node.js + Express + Prisma (MySQL)** backend to deliver a responsive, scalable, and production-ready solution.

---

## 🚀 Features
- **Authentication & Authorization** — Powered by Auth0 for secure login and role management  
- **Responsive Design** — Mobile-first layout using Tailwind CSS  
- **Modern Backend** — RESTful API built with Express and Prisma ORM  
- **Data Persistence** — MySQL database with schema management via Prisma  
- **Accessibility Focused** — Includes accessibility testing and reports  
- **Clean Separation of Concerns** — Independent `client` and `api` apps for modular development  

---

## 📂 Project Structure
Review-It/
├── api/ # Backend (Express + Prisma + MySQL)
│ ├── index.js
│ ├── prisma/
│ └── package.json
├── client/ # Frontend (React + Tailwind CSS)
│ ├── src/
│ ├── public/
│ └── package.json
├── accessibility_reports/ # Accessibility testing results
└── README.md

---

## 🖥️ Getting Started

### Prerequisites
- Node.js (>= 18.x recommended)  
- MySQL database  
- Auth0 account (for authentication)

### 1. Clone the Repository
```bash
git clone https://github.com/<asifaxif>/Review-It.git
cd Review-It
2. Backend Setup (api/)
bash
Copy code
cd api
npm install
# Set up .env with DATABASE_URL and AUTH0 credentials
npx prisma migrate dev
npm run dev   # runs backend at http://localhost:5000
3. Frontend Setup (client/)
bash
Copy code
cd client
npm install
# Set up .env with VITE_API_URL pointing to backend
npm run dev   # runs frontend at http://localhost:3000
⚙️ Tech Stack
Frontend: React, Tailwind CSS, PostCSS
Backend: Node.js, Express, Prisma ORM
Database: MySQL
Authentication: Auth0
Tooling: GitHub Actions, ESLint, Accessibility Testing

🌟 Why This Project?
I built Review It to demonstrate end-to-end development of a SaaS-style application — from designing the database schema and building a scalable backend to creating a responsive frontend and integrating secure authentication.
The project highlights my ability to:

Architect and implement full-stack solutions

Work with modern web technologies

Prioritize security, accessibility, and performance

Deliver a product that’s ready for real users


📄 License
This project is licensed under the MIT License.