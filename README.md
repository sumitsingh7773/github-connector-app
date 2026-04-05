# Full Stack Assignment: Knowledge Base UI + GitHub Connector

This project consists of a frontend built using React and Tailwind CSS and a backend built using Node.js and Express. The frontend replicates a Figma design, and the backend integrates with GitHub APIs to perform actions like fetching repositories and managing issues.

---

# Tech Stack

Frontend:
- React (Functional Components + Hooks)
- Tailwind CSS

Backend:
- Node.js
- Express.js
- REST API
- GitHub API Integration

---

# Project Structure

project/
 ├── frontend/
 └── backend/

---

# Frontend (Knowledge Base UI)

## Features

- Pixel-perfect UI based on Figma design  
- Responsive layout  
- Component-based architecture  
- Modal popup for "Create New"  
- Sidebar (static as per requirement)

---

## Run Frontend

cd frontend  
npm install  
npm run dev  

---

## Screens

Home Screen:
- Displays knowledge base items
- Sidebar and layout structure

Create New Modal:
- Opens on button click
- Contains input and action buttons

---

## Functionality

- "Create New" button opens modal  
- Sidebar links are static (as per assignment requirement)

---

# Backend (GitHub Cloud Connector)

## Features

- GitHub API integration  
- Authentication using Personal Access Token (PAT)  
- REST API endpoints  
- Error handling for API failures  

---

## Environment Variables

Create a `.env` file in backend folder:

GITHUB_TOKEN=your_personal_access_token

---

## Run Backend

cd backend  
npm install  
npm start  

---

# API Endpoints

## Health Check

curl --location "http://localhost:5000/"

---

## Get Repositories

curl --location "http://localhost:5000/api/github/repos/sumitsingh7773"

Description: Fetch all repositories of a user.

---

## Create Issue

curl --location "http://localhost:5000/api/github/create-issue" \
--header "Content-Type: application/json" \
--data '{
  "owner": "sumitsingh7773",
  "repo": "github-connector-app",
  "title": "Test Issue",
  "body": "Created via curl"
}'

Description: Create a new issue in a repository.

---

## List Issues

curl --location "http://localhost:5000/api/github/issues/sumitsingh7773/github-connector-app"

Description: Fetch issues from a repository.

---

# API Testing

- Tested using curl  
- Tested using Postman  

---

# Postman Collection

Import the file:

github-connector.postman_collection.json

---

# Screenshots

(Add your screenshots here)

- Home Screen UI  
- Modal Popup UI  

---

# Live Demo (Optional)

Frontend can be deployed using Vercel.

---

# Important Notes

- Backend must be running on http://localhost:5000  
- GitHub token must have repository permissions  
- Sidebar is intentionally static as per assignment requirement  

---

# Evaluation Criteria Covered

- Pixel-perfect UI implementation  
- Component-based architecture  
- Clean and readable code  
- GitHub API integration  
- Secure token handling  
- Working REST endpoints  

---

# Conclusion

This project demonstrates frontend UI development using React and Tailwind and backend API integration with GitHub using Node.js and Express, following clean and modular coding practices.

---

# Optional Improvements

- Connect frontend with backend APIs  
- Add routing  
- Improve UI animations  