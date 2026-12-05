# N5: REST-style Students API

A REST-style API built with Node.js' built-in `http` module. Data is stored in an in-memory array, so changes reset when the server restarts.

## Run
```bash
node server.js
```
The API runs at `http://localhost:8001`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student by ID |
| POST | `/api/students` | Add a student (JSON body) |
| PUT | `/api/students/:id` | Update a student (JSON body) |
| DELETE | `/api/students/:id` | Delete a student |

## Example JSON body
```json
{
  "name": "Paolo Dela Cruz",
  "course": "BSIT",
  "year": 2
}
```

All responses are JSON. Initial sample IDs are 1, 2, and 3.
