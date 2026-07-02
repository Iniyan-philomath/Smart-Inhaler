# Smart Inhaler

Smart Inhaler is a full-stack app with:
- `client/`: React + Vite frontend
- `server/`: Node.js + Express + MongoDB backend
- MQTT integration for inhaler/alarm device signals

## 1. Prerequisites

Install these on each collaborator machine:
- Node.js `18+` (recommended: latest LTS)
- npm `9+`
- MongoDB Community Server (running locally)
- Git

## 2. Clone The Repository

```bash
git clone https://github.com/Iniyan-philomath/Smart-Inhaler.git
cd Smart-Inhaler
```

## 3. Install Dependencies

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

## 4. Start MongoDB

Make sure MongoDB is running on:

`mongodb://127.0.0.1:27017/smartinhaler`

If needed, update connection in:
- `server/db.js`

## 5. Run The App

Open terminal 1 (backend):

```bash
cd server
node server.js
```

Backend runs at:
- `http://localhost:5000`

Open terminal 2 (frontend):

```bash
cd client
npm run dev
```

Frontend runs at:
- `http://localhost:5173` (default Vite port)

## 6. First Usage

1. Open frontend URL in browser.
2. Create accounts from Signup (`doctor` and `patient` roles).
3. Login as doctor and set alarms for a patient.
4. Login as patient to view active alarms and recent triggers.

## 7. MQTT Topics Used

- Publish/subscribe inhaler: `smartinhaler/inhaler`
- Alarm trigger topic: `smartinhaler/alarm`
- Alarm metadata topic: `smartinhaler/alarm/meta`
- Broker: `mqtt://test.mosquitto.org`

## 8. Useful Commands

Clear notifications and alarms from DB:

```bash
node cleanup.js
```

Run frontend lint:

```bash
cd client
npm run lint
```

## 9. Collaboration Workflow (Friends / Team)

1. Create your own branch:
   ```bash
   git checkout -b feature/<name>
   ```
2. Commit your changes:
   ```bash
   git add .
   git commit -m "Describe your changes"
   ```
3. Push branch:
   ```bash
   git push -u origin feature/<name>
   ```
4. Open a Pull Request on GitHub.
5. After review, merge into `main`.

## 10. Add Collaborators On GitHub

Repository owner steps:
1. Open repo on GitHub.
2. Go to `Settings`.
3. Go to `Collaborators and teams`.
4. Click `Add people`.
5. Enter your friend's GitHub username and send invite.
6. Once they accept, they can clone, push branches, and create PRs.

## 11. Notes

- Do not commit `node_modules`.
- Keep `.env` or secrets out of git.
- If backend URL changes, update hardcoded `http://localhost:5000` calls in frontend files.
