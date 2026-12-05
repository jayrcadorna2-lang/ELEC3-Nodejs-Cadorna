# N6: Middleware and API Testing

This is the N5 Students API extended with two custom middleware functions. It uses only Node.js built-in modules.

## Run
```bash
node server.js
```
The API runs at `http://localhost:8002`.

## Middleware
1. `loggerMiddleware` prints the HTTP method, URL, and date/time for every request.
2. `jsonHeaderMiddleware` sets `Content-Type: application/json; charset=utf-8` before the route handler runs.

Both middleware functions call `next()` to continue the request flow.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Postman / Thunder Client test examples

Base URL: `http://localhost:8002`

- GET `http://localhost:8002/api/students`
- GET `http://localhost:8002/api/students/1`
- POST `http://localhost:8002/api/students` with Body → JSON:
  `{"name":"Paolo Dela Cruz","course":"BSIT","year":2}`
- PUT `http://localhost:8002/api/students/1` with Body → JSON:
  `{"name":"Alex Updated","course":"BSIT","year":2}`
- DELETE `http://localhost:8002/api/students/3`

For POST and PUT, select JSON as the body type. Test each request and capture its response and the terminal logger output.
