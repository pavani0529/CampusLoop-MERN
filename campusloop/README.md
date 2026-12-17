# CampusLoop — Smart Campus Lost & Found

CampusLoop is a MERN-stack web application that helps a campus community reconnect people with lost belongings. Students can publish lost/found listings, search and filter open reports, contact the listing owner by email, and mark items as resolved.

## Features

- Create lost or found listings with contact details and item descriptions.
- Search by item name, description, or location.
- Filter by listing type and category.
- Mark listings as resolved or delete them.
- Responsive React interface with loading, empty, success, and error states.
- Express REST API backed by MongoDB and Mongoose validation.
- Basic API hardening with Helmet, CORS allow-list, JSON size limit, and rate limiting.

## Technology

- MongoDB and Mongoose
- Express.js and Node.js
- React 18 and Vite
- JavaScript, CSS, Lucide icons

## Architecture

```text
campusloop/
├── client/
│   └── src/
│       ├── App.jsx          # UI, listing workflow and state
│       ├── api.js           # Centralized API client
│       ├── main.jsx
│       └── styles.css
├── server/
│   └── src/
│       ├── config/db.js     # MongoDB connection
│       ├── controllers/     # Request handlers
│       ├── middleware/      # 404 and error handling
│       ├── models/Item.js   # Mongoose schema and indexes
│       ├── routes/          # REST endpoints
│       ├── app.js
│       └── server.js
└── README.md
```

## API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/items` | List/search/filter open listings |
| POST | `/api/items` | Create a listing |
| PATCH | `/api/items/:id` | Update listing fields/status |
| DELETE | `/api/items/:id` | Delete a listing |

`GET /api/items` supports `q`, `type`, `category`, and `status` query parameters. Use `status=All` to include resolved items.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup

1. Clone the repository.
2. Install root and application dependencies:

   ```bash
   npm install
   npm run install:all
   ```

3. Create `server/.env` by copying `server/.env.example`.
4. Set `MONGODB_URI` to your local MongoDB URI or Atlas connection string. Set `CLIENT_ORIGIN=http://localhost:5173`.
5. Start both applications from the project root:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

For a production frontend build, run `npm run build`. Start the API with `npm start` from the project root (ensure the server environment variables are configured).

## Validation and error handling

Mongoose validates required fields, lengths, enumerated values, date values, and email format. The API returns appropriate 400, 404, 409, and 500 responses. The frontend displays API errors and prevents invalid form submissions using browser constraints. Search input is escaped before being used in regular expressions.

## Testing checklist

Run the application with MongoDB available and verify:

- [ ] `GET /api/health` returns `{ "status": "ok", ... }`.
- [ ] Create a valid Lost listing and confirm it appears in the board.
- [ ] Create a Found listing and filter by `Found`.
- [ ] Search for a word in the title, description, and location.
- [ ] Filter by category.
- [ ] Mark a listing resolved and confirm it disappears from the default Open board.
- [ ] Delete a listing and confirm it is removed.
- [ ] Submit invalid data through the API and confirm a 400 response.
- [ ] Stop MongoDB and verify the API reports a startup connection error.

Automated test coverage is not yet included; the checklist is a manual smoke-test plan. Do not claim these checks passed until you have run them in your environment.

## Screenshots / demo

Add screenshots after running the app locally. Suggested captures:
1. Main dashboard with listings.
2. Create listing form.
3. Search and filter result.

A hosted demo is not included in this source package. Deploy the API and frontend separately (for example, Render and Vercel) and configure `VITE_API_URL` to point to the deployed API.

## Code0 AI development experience

**Important: complete this section truthfully.** The project brief requires actual use of the Code0 VS Code extension. Install it from [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0), use it during development, and replace the notes below with the real prompts/actions and outcomes you personally observed. Do not claim an activity was performed if it was not.

Suggested 3–5 activities to document after performing them:

1. **Project understanding:** Ask Code0 to explain the client/server folder structure and trace the create-listing workflow. Independently verify the explanation against `App.jsx`, `api.js`, the Express route, controller, and Mongoose model.
2. **React component review:** Ask Code0 to review the listing form and search/filter UI for state or validation issues. Test required fields, email validation, and filter combinations manually.
3. **REST API review:** Ask Code0 to inspect the item endpoints and error handling. Verify each endpoint using the running application or an API client, including invalid IDs and missing fields.
4. **MongoDB integration:** Ask Code0 to explain the Mongoose schema and connection setup. Confirm that a listing is persisted in MongoDB and can be retrieved after refreshing the page.
5. **Debugging/refactoring:** Ask Code0 to review a bug you actually encounter, apply or adapt its proposed fix, and rerun the relevant workflow. Record the exact bug and observed result.

**Your actual Code0 activity log (fill in):**
- Activity 1 — Prompt/action: [write what you actually did] | Independent verification: [what you checked] | Outcome: [observed result]
- Activity 2 — Prompt/action: [write what you actually did] | Independent verification: [what you checked] | Outcome: [observed result]
- Activity 3 — Prompt/action: [write what you actually did] | Independent verification: [what you checked] | Outcome: [observed result]

## Known limitations

- This assessment version does not include user accounts or role-based authorization. Anyone who can access the API can create, update, or delete listings.
- Contact email addresses are displayed in listings; use test data for demos and consider privacy controls before real deployment.
- No image upload, notifications, pagination, or automated test suite is included.
- Resolved listings are hidden by default; use `status=All` on the API to retrieve them.
- Add authentication, authorization, abuse prevention, and stronger privacy controls before production use.

## Security notes

Never commit `.env`, passwords, database credentials, API keys, or personal contact information. Configure secrets in your deployment provider's environment settings.
