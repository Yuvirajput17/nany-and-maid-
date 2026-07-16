text
# CareConnect

A multi-page maid, nanny, and home-service booking website built with HTML, CSS, JavaScript, Express, and MongoDB.

## Features

- Multi-page frontend.
- Search and filter service providers.
- Booking form with validation.
- Real backend API.
- MongoDB data storage.
- Easy to add more professions.

## Project Structure

careconnect/
  frontend/
  backend/

## Requirements

- Node.js
- npm
- MongoDB Atlas or local MongoDB
- VS Code

## 1. Clone or create the project

If you already have the files:

```bash
cd careconnect
```

If you are starting from GitHub:

```bash
git clone your-repo-link
cd careconnect
```

## 2. Backend setup

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend in development mode:

```bash
npx nodemon server.js
```

Or, if you add a script in `package.json`:

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

Then run:

```bash
npm run dev
```

## 3. Frontend setup

Open the `frontend/` folder in VS Code and run the HTML files using Live Server or directly in browser.

If using Live Server:
- Right-click `index.html`
- Click "Open with Live Server"

If you want to open directly:
- Double-click `index.html`

## 4. API endpoints

Backend runs at:

```bash
http://localhost:5000
```

Use these endpoints:

- `GET /api/providers`
- `GET /api/professions`
- `POST /api/bookings`
- `POST /api/auth/register`
- `POST /api/auth/login`

## 5. Example backend package.json scripts

```json
{
  "name": "backend",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

## 6. Add sample data

Insert sample professions and providers into MongoDB Atlas before testing the frontend.

## 7. Run order

1. Start MongoDB or connect Atlas.
2. Start backend:
   ```bash
   cd backend
   npm run dev
   ```
3. Open frontend with Live Server:
   ```bash
   frontend/index.html
   ```

## 8. Notes

- If frontend is running on another port, CORS must remain enabled in Express.
- Make sure `MONGO_URI` is correct.
- If provider cards do not load, check backend is running on port 5000.

## 9. Future improvements

- Add password hashing.
- Add JWT authentication.
- Add admin dashboard.
- Add image upload.
- Add booking status updates.
Recommended package.json scripts
In backend/package.json:


json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
Best run order
Start MongoDB Atlas connection.

Run backend with npm run dev.

Open frontend with Live Server.

Test services page, search, and booking form.

The README above follows the common pattern of separate backend install/run instructions and a frontend launch step, which is standard for MERN-style projects.