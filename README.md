# Portfolio API
Name: Zamira Yermukan  
Group: SE-2510

This project is a backend API for managing personal portfolio profiles. It was built with Node.js and Express. The API supports creating, retrieving, updating, and deleting profiles through HTTP requests.

The project uses an MVC structure to separate data management, request handling, and routing. API requests and responses use JSON. The endpoints were tested with Postman.

## Profile Fields

Each profile contains:

- `id` — a unique profile ID assigned by the server
- `name` — the person's name
- `email` — the person's email address
- `professionalTitle` — the person's professional title
- `biography` — a short biography
- `skills` — a list of skills

## Technologies

- Node.js
- Express.js
- Postman

## Project Structure

```text
portfolio-api/
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── errorHandler.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── app.js
├── server.js
├── package.json
└── package-lock.json
```

## MVC Architecture

- **Model:** `models/profileModel.js` stores and manages profile data.
- **Controller:** `controllers/profileController.js` processes requests and prepares responses.
- **Routes:** `routes/profileRoutes.js` connects HTTP methods and URLs to controller functions.
- **Middleware:** The validation middleware checks profile data. The error-handling middleware returns structured JSON errors.
- **Application:** `app.js` configures Express, middleware, routes, and error handling.
- **Server:** `server.js` starts the application on port 3000.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve one profile by ID |
| POST | `/api/profiles` | Create a profile |
| PUT | `/api/profiles/:id` | Update a profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

For POST and PUT requests, select **Body → raw → JSON** in Postman. Example request body:

```json
{
  "name": "Zamira Yermukan",
  "email": "zamira@example.com",
  "professionalTitle": "Student",
  "biography": "I am learning Node.js and Express.",
  "skills": ["Backend", "Web2"]
}
```

## Validation and Error Handling

The API checks that the required profile fields are provided. Invalid or missing data returns `400 Bad Request`. A request for a profile that does not exist returns `404 Not Found`. Unknown routes also return `404 Not Found`. Unexpected errors are handled by centralized error-handling middleware and return a JSON response with status `500 Internal Server Error`.

Profile data is stored in an in-memory array, so it resets when the server restarts.

## Running the Project

Install the dependencies:

```bash
npm install
```

Start the server:

```bash
node server.js
```

The API is available at:

```text
http://localhost:3000
```

## Postman Screenshots

### GET Profile by ID

![GET profile by ID in Postman](screenshots/get.png)

### PUT Update Profile

![PUT profile update in Postman](screenshots/put.png)

### DELETE Profile

![DELETE profile in Postman](screenshots/delete.png)

## Summary

I created a REST API for managing personal portfolio profiles with Express.js. I organized the project using MVC, added validation and centralized error handling, and used Postman to check the profile endpoints.
