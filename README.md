# notes-app
# Full Stack React + Node Notes App

*Build a Notes App from Scratch using React and Node.js* — a full-stack project that I built from scratch and polished for my portfolio.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
  - [Frontend](#frontend)
  - [Backend](#backend)
- [Usage](#usage)
- [Challenges & Learnings](#challenges--learnings)
- [Possible Improvements & Next Steps](#possible-improvements--next-steps)
- [License](#license)
- [Contact](#contact)

---

## Project Overview

This is a full-stack Notes App built with React on the frontend and Node.js (Express) on the backend.  
It demonstrates CRUD operations, form state management, and responsive UI design.  

I built it following the tutorial *"Full Stack React Node Project | Build a Notes App from Scratch"* and then expanded it with enhancements.

---

## Features

- **Create**, **read**, **update**, and **delete** notes.
- Frontend form validation and backend request validation.
- Responsive design optimized for desktop and mobile.
- Clear workflow: create a note → list updates → form resets.
- API endpoints for CRUD operations returning JSON.

---

## Tech Stack

- **Frontend**: React, CSS (or Tailwind if added)
- **Backend**: Node.js, Express
- **Database**: (Optional) MongoDB / PostgreSQL / SQLite or mock data
- **Tools**: Git/GitHub, VS Code, npm

---

## Project Structure

├── client/ # React frontend
│ ├── src/
│ │ ├── components/ # NoteList, NoteForm, etc.
│ │ ├── App.js
│ │ └── App.css
│ └── package.json
├── server/ # Node backend
│ ├── index.js # Express server + routes (CRUD)
│ └── package.json
├── README.md
└── .gitignore



---

## Setup & Installation

### Frontend

cd client
npm install
npm start
Runs the app in development mode at http://localhost:3000.

### Backend

cd server
npm install
npm start
Starts the backend API at http://localhost:5000.

(If using a database, add .env setup instructions here.)

## Usage
Run both frontend and backend.

Open http://localhost:3000 in the browser.

Add a new note (title + content).

The note appears instantly in the list.

Click a note to edit or update it.

Delete a note to remove it permanently.

## Challenges & Learnings
Controlled components and form state in React.

CRUD API implementation with Express.

Designing a responsive layout with CSS.

Resetting form state after submission.

Understanding how frontend and backend communicate via API calls.
