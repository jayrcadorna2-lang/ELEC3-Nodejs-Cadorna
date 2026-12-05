const http = require("http");

const PORT = 8002;
const RESOURCE = "students";

let students = [
  { id: 1, name: "Jay-R Cadorna", course: "BSIT", year: 1 },
  { id: 2, name: "Jeo Ong", course: "BSIT", year: 2 },
  { id: 3, name: "Nathan Man", course: "BSCS", year: 3 }
];

// Middleware 1: logs every incoming request.
function loggerMiddleware(req, res, next) {
  const now = new Date().toLocaleString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
}

// Middleware 2: sets the JSON response header for every API response.
function jsonHeaderMiddleware(req, res, next) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
}

// Simple middleware runner, because Node's built-in http module has no
// Express-style app.use() or next() function.
const middlewares = [loggerMiddleware, jsonHeaderMiddleware];

function runMiddlewares(req, res, routeHandler) {
  let index = 0;
  function next() {
    const middleware = middlewares[index++];
    if (middleware) {
      middleware(req, res, next);
    } else {
      routeHandler(req, res);
    }
  }
  next();
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode);
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Request body is too large."));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body."));
      }
    });
    req.on("error", reject);
  });
}

async function routeHandler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const parts = url.pathname.split("/").filter(Boolean);

  if (parts[0] !== "api" || parts[1] !== RESOURCE) {
    return sendJson(res, 404, { message: "Endpoint not found" });
  }

  // GET /api/students
  if (req.method === "GET" && parts.length === 2) {
    return sendJson(res, 200, students);
  }

  // GET /api/students/:id
  if (req.method === "GET" && parts.length === 3) {
    const student = students.find(item => item.id === Number(parts[2]));
    return student
      ? sendJson(res, 200, student)
      : sendJson(res, 404, { message: "Student not found" });
  }

  // POST /api/students
  if (req.method === "POST" && parts.length === 2) {
    try {
      const data = await readJsonBody(req);
      if (!data.name || !data.course || !Number.isInteger(Number(data.year))) {
        return sendJson(res, 400, { message: "name, course, and a valid year are required" });
      }
      const newStudent = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: String(data.name),
        course: String(data.course),
        year: Number(data.year)
      };
      students.push(newStudent);
      return sendJson(res, 201, newStudent);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  // PUT /api/students/:id
  if (req.method === "PUT" && parts.length === 3) {
    const id = Number(parts[2]);
    const index = students.findIndex(item => item.id === id);
    if (index === -1) return sendJson(res, 404, { message: "Student not found" });

    try {
      const data = await readJsonBody(req);
      const updated = {
        ...students[index],
        ...(data.name !== undefined ? { name: String(data.name) } : {}),
        ...(data.course !== undefined ? { course: String(data.course) } : {}),
        ...(data.year !== undefined ? { year: Number(data.year) } : {})
      };
      if (!updated.name || !updated.course || !Number.isInteger(updated.year)) {
        return sendJson(res, 400, { message: "Provide valid name, course, and year values" });
      }
      students[index] = updated;
      return sendJson(res, 200, updated);
    } catch (error) {
      return sendJson(res, 400, { message: error.message });
    }
  }

  // DELETE /api/students/:id
  if (req.method === "DELETE" && parts.length === 3) {
    const index = students.findIndex(item => item.id === Number(parts[2]));
    if (index === -1) return sendJson(res, 404, { message: "Student not found" });
    const deleted = students.splice(index, 1)[0];
    return sendJson(res, 200, { message: "Student deleted successfully", student: deleted });
  }

  return sendJson(res, 405, { message: "Method not allowed for this endpoint" });
}

const server = http.createServer((req, res) => {
  runMiddlewares(req, res, routeHandler);
});

server.listen(PORT, () => {
  console.log(`N6 Students API with middleware is running at http://localhost:${PORT}`);
});
