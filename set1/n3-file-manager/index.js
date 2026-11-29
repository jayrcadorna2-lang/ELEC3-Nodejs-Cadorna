/*
 * Full Name: Jay-R Cadorna
 * Section: IV-BSIT-A
 * Activity Code: N1 - Project Setup and Package Management
 * Date: November 28, 2026
 */

const fs = require("fs");
const path = require("path");

// Files folder location
const FILES_DIR = path.join(__dirname, "files");

// Validate file name and create its path
function getFilePath(fileName) {
    if (
        !fileName ||
        path.basename(fileName) !== fileName ||
        fileName === "." ||
        fileName === ".."
    ) {
        throw new Error("Please enter a valid file name.");
    }

    return path.join(FILES_DIR, fileName);
}

// Main function
async function main() {

    const [, , command, fileName, ...contentParts] = process.argv;

    // Make sure the files folder exists
    await fs.promises.mkdir(FILES_DIR, { recursive: true });

    try {

        switch (command) {

            // CREATE FILE
            case "create": {

                if (!fileName || contentParts.length === 0) {
                    throw new Error(
                        'Usage: node index.js create <filename> "content"'
                    );
                }

                const filePath = getFilePath(fileName);

                await fs.promises.writeFile(
                    filePath,
                    contentParts.join(" "),
                    { flag: "wx" }
                );

                console.log("File created successfully!");
                console.log("File:", fileName);

                break;
            }

            // READ FILE
            case "read": {

                if (!fileName) {
                    throw new Error(
                        "Please provide a file name."
                    );
                }

                const filePath = getFilePath(fileName);

                const content = await fs.promises.readFile(
                    filePath,
                    "utf8"
                );

                console.log("\n===== FILE CONTENT =====");
                console.log(content);

                break;
            }

            // UPDATE FILE
            case "update": {

                if (!fileName || contentParts.length === 0) {
                    throw new Error(
                        'Usage: node index.js update <filename> "text"'
                    );
                }

                const filePath = getFilePath(fileName);

                await fs.promises.appendFile(
                    filePath,
                    "\n" + contentParts.join(" ")
                );

                console.log("File updated successfully!");
                console.log("File:", fileName);

                break;
            }

            // DELETE FILE
            case "delete": {

                if (!fileName) {
                    throw new Error(
                        "Please provide a file name."
                    );
                }

                const filePath = getFilePath(fileName);

                await fs.promises.unlink(filePath);

                console.log("File deleted successfully!");
                console.log("File:", fileName);

                break;
            }

            // LIST FILES
            case "list": {

                const entries = await fs.promises.readdir(
                    FILES_DIR,
                    { withFileTypes: true }
                );

                const files = entries.filter(
                    entry => entry.isFile()
                );

                if (files.length === 0) {
                    console.log("No files found.");
                    break;
                }

                console.log("\n===== FILE MANAGER LIST =====");

                for (const entry of files) {

                    const fullPath = path.join(
                        FILES_DIR,
                        entry.name
                    );

                    const fileName = path.basename(fullPath);

                    const extension = path.extname(fullPath);

                    const content = await fs.promises.readFile(
                        fullPath,
                        "utf8"
                    );

                    console.log("\n-----------------------------");
                    console.log("Full Path:", fullPath);
                    console.log("File Name:", fileName);
                    console.log("Extension:", extension);
                    console.log("Contents:");
                    console.log(content);
                }

                break;
            }

            default:

                console.log("\n===== NODE.JS FILE MANAGER =====");
                console.log("Available commands:");
                console.log("create - Create a text file");
                console.log("read   - Read a text file");
                console.log("update - Append text to a file");
                console.log("delete - Delete a file");
                console.log("list   - Display all files");

                break;
        }

    } catch (error) {

        if (error.code === "ENOENT") {
            console.error(`Error: File "${fileName}" does not exist.`);
        }
        else if (error.code === "EEXIST") {
            console.error(`Error: File "${fileName}" already exists.`);
        }
        else {
            console.error("Error:", error.message);
        }

        process.exitCode = 1;
    }
}

main();
