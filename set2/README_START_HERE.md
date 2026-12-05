# ELEC 3 Node.js — Set 2 (N4, N5, N6)

## Folder contents
- `n4-server/` — Basic HTTP server on port 8000
- `n5-api/` — Students REST-style API on port 8001
- `n6-middleware/` — Students API with logger and JSON-header middleware on port 8002, plus `N6_answers.docx`

## Requirements
Install Node.js. No npm packages are required; all projects use the built-in `http` module.

## How to run each activity
Open the project folder in VS Code, open Terminal, and run:

```bash
cd n4-server
node server.js
```
Open the N4 browser URLs listed in its README. Stop with Ctrl+C before running the next project.

For N5:
```bash
cd n5-api
node server.js
```
Use Postman or Thunder Client with port 8001.

For N6:
```bash
cd n6-middleware
node server.js
```
Use Postman or Thunder Client with port 8002. Watch the VS Code terminal for the method, URL, and date/time logs.

## Important notes
- Run only one activity at a time if you want to keep things simple.
- N5 and N6 data are stored in arrays, not a database. Restarting the server resets the sample data.
- For the required screenshots, take your own screenshots after testing. The project cannot include genuine screenshots of your browser or Postman without running it on your computer.
