// Name: YOUR FULL NAME
// Section: IV-BSIT __
// Activity: N3 - File Manager with fs and path
// Date: YYYY-MM-DD

const fs = require("fs");
const path = require("path");

const filesDirectory = path.join(__dirname, "files");
fs.mkdirSync(filesDirectory, { recursive: true });

function getFilePath(filename) {
  // Prevent paths from escaping the files directory.
  if (!filename || path.basename(filename) !== filename) {
    throw new Error("Enter a file name only, such as notes.txt.");
  }
  return path.join(filesDirectory, filename);
}

function createFile(filename, content) {
  const filePath = getFilePath(filename);
  fs.writeFileSync(filePath, content, { flag: "wx", encoding: "utf8" });
  console.log("Created:", filePath);
}

function readFile(filename) {
  const filePath = getFilePath(filename);
  console.log(fs.readFileSync(filePath, "utf8"));
}

function updateFile(filename, content) {
  const filePath = getFilePath(filename);
  fs.appendFileSync(filePath, content, "utf8");
  console.log("Appended text to:", filePath);
}

function deleteFile(filename) {
  const filePath = getFilePath(filename);
  fs.unlinkSync(filePath);
  console.log("Deleted:", filename);
}

function listFiles() {
  const names = fs.readdirSync(filesDirectory);
  if (names.length === 0) {
    console.log("The files folder is empty.");
    return;
  }
  for (const filename of names) {
    const filePath = path.join(filesDirectory, filename);
    if (fs.statSync(filePath).isFile()) {
      console.log("\\nFull path:", filePath);
      console.log("File name:", path.basename(filePath));
      console.log("Extension:", path.extname(filePath));
      console.log("Contents:", fs.readFileSync(filePath, "utf8"));
    }
  }
}

function main() {
  const [command, filename, ...contentParts] = process.argv.slice(2);
  const content = contentParts.join(" ");
  try {
    switch (command) {
      case "create":
        createFile(filename, content);
        break;
      case "read":
        readFile(filename);
        break;
      case "update":
        updateFile(filename, content);
        break;
      case "delete":
        deleteFile(filename);
        break;
      case "list":
        listFiles();
        break;
      default:
        console.log("Commands:");
        console.log('node index.js create notes.txt "Hello"');
        console.log("node index.js read notes.txt");
        console.log('node index.js update notes.txt " More text"');
        console.log("node index.js delete notes.txt");
        console.log("node index.js list");
    }
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log("Error: file does not exist.");
    } else if (error.code === "EEXIST") {
      console.log("Error: file already exists.");
    } else {
      console.log("Error:", error.message);
    }
  }
}

main();
