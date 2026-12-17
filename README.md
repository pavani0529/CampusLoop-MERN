# CampusLoop – Smart Campus Lost & Found Management System

A full-stack MERN application designed to help students report lost belongings, publish found items, and search for missing items within their campus.

## 🚀 Features

- Report lost and found items.
- Browse available item listings.
- Search and filter items.
- Submit item information through forms.
- Store application data in MongoDB.
- Responsive React frontend.
- REST API integration using Express.js.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | Runtime |
| Express.js | Backend API |
| MongoDB | Database |
| Mongoose | Database integration |
| CSS | Styling |

## 📁 Project Structure

```text
CampusLoop-MERN/
├── client/
│   └── React frontend
├── server/
│   └── Express backend
├── screenshots/
├── package.json
├── README.md
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/pavani0529/CampusLoop-MERN.git
cd CampusLoop-MERN
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

Add:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campusloop
CLIENT_ORIGIN=http://localhost:5173
```

Use your own valid MongoDB connection string.

### 4. Run the application

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## 📸 Application Screenshots

Add your application screenshots to the `screenshots/` folder.

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Lost and Found
![Lost and Found](screenshots/lost-found.png)

### Add Item
![Add Item](screenshots/add-item.png)

### Application Interface
![Application Interface](screenshots/your-fourth-image.png)



## 🤖 AI Development Experience – Code0

Code0 VS Code Extension was used as an AI development assistant during the development process.

Document 3–5 activities you actually performed:

1. **Component Development:** Describe how Code0 assisted with React component development and what you independently verified.
2. **Backend Development:** Describe assistance with Express API implementation.
3. **Database Integration:** Describe assistance with MongoDB integration.
4. **Debugging:** Describe an issue Code0 helped investigate and how you verified the fix.
5. **Code Refactoring:** Describe any improvements made with Code0 assistance.

## 🧪 Testing

Major workflows to verify:

- Lost item submission.
- Found item submission.
- Item listing and retrieval.
- Search functionality.
- MongoDB data persistence.
- API error handling.

Document the tests you actually execute and their results.

## 🔮 Future Enhancements

- Student authentication.
- Image uploads.
- Email notifications.
- Advanced search and filtering.
- Admin dashboard.


## AI-Assisted Development Using CodeZero.

## AI-Assisted Development Using CodeZero

I used the CodeZero VS Code extension during the development of CampusLoop to understand the project structure, review implementation, and support debugging.

### Development Activities

1. **Architecture Understanding:** Used CodeZero to examine the MERN architecture and understand how the frontend, backend, and database interact.
2. **Frontend Review:** Reviewed React components and their responsibilities.
3. **Backend Review:** Examined Express routes, API logic, and input validation.
4. **Database Review:** Reviewed MongoDB schemas and data storage.
5. **Testing and Debugging:** Reviewed important application workflows and checked suggested improvements.

### Independent Verification

I independently reviewed the relevant source files, ran the application, and checked the main workflows to verify the suggestions before including changes.

### Outcome

CodeZero helped me understand the codebase, review implementation, and identify areas for improvement. I also gained a clearer understanding of the complete MERN application workflow.

### Application Testing and Verification

The CampusLoop application was tested locally from start to finish.

- Verified that the application launches successfully.
- Tested the main application workflows.
- Checked frontend and backend communication.
- Verified database operations.
- Tested the implemented features to ensure they work as expected.

**Testing Outcome:** The application was successfully tested end-to-end, and the implemented functionalities worked as expected.


## 👩‍💻 Developer

** ILI Pavani Patel**

GitHub: https://github.com/pavani0529

---

⭐ If you find this project useful, consider giving it a star!
