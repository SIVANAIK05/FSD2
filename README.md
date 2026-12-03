# FSD-2 Exercises

This folder contains separate React/Vite and Express exercises. Install dependencies and run each exercise from its own directory; there is no single app at the repository root.

## Requirements

- Node.js 20.19 or newer (or 22.12 or newer) and npm. The React exercises use Vite 8.
- MongoDB Community Server is also required for `Exp07_Mongoose_CRUD`.

## React/Vite exercises

These projects are `Exp02_React_Props_State`, `Exp04_React_Conditional_Rendering`, `Exp06_React_JSX`, `Exp08_React_CSS_SASS`, `Exp10_React_Router`, `Exp12_React_Event_Handling`, and `Exp14_React_Component_Data`.

In the terminal, change into the directory for the exercise you want, then install and start it:

```powershell
cd .\Exp14_React_Component_Data
npm ci
npm run dev
```

Replace `Exp14_React_Component_Data` with another React/Vite directory from the list above. Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the server with `Ctrl+C`.

## Express exercises with a package file

For `Exp01_Express_Routing`, `Exp07_Mongoose_CRUD`, and `Exp13_Express_EJS`, run these commands from the selected project directory:

```powershell
cd .\Exp01_Express_Routing
npm ci
node app.js
```

Replace `Exp01_Express_Routing` with the project you want to run. The server prints its URL, normally `http://localhost:3000`. Stop it with `Ctrl+C`; only one of these Express exercises can use port 3000 at a time.

`Exp07_Mongoose_CRUD` connects to `mongodb://127.0.0.1:27017/studentDB`, so start your local MongoDB service before running it.

## Express exercises without a package file

`Exp03_Express_Sessions`, `Exp05_Express_REST_API`, and `Exp11_Express_Form` do not include a `package.json`. Run the following in the selected directory to create one, install the required packages, and start the server.

For sessions:

```powershell
cd .\Exp03_Express_Sessions
npm init -y
npm install express express-session cookie-parser
node app.js
```

For the REST API:

```powershell
cd .\Exp05_Express_REST_API
npm init -y
npm install express
node app.js
```

For the form:

```powershell
cd .\Exp11_Express_Form
npm init -y
npm install express
node app.js
```

Each server prints its URL, normally `http://localhost:3000`. Stop it with `Ctrl+C`.
