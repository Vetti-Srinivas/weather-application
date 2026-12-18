# Weather Application

A weather app made with React, Vite and Material UI. It shows live weather from OpenWeatherMap for any city.

## What you need

- Node.js (version 18 or newer)
- An OpenWeatherMap API key

## 1. Set the API key

The app reads the key from a file named `.env` in the project folder.

1. Create a file named `.env` in the project root.
2. Add this line, and put your real key after the `=`:

   ```
   VITE_OPENWEATHER_API_KEY=your_key_here
   ```

Notes:

- Keep `.env` in the project folder. Vite reads it when the server starts.
- If you change `.env`, stop the server and start it again.
- `.env` is in `.gitignore`, so the key is not committed.
- If the key is missing or empty, the app shows an error alert.

## 2. Open the folder in VS Code

1. Open VS Code.
2. Click **File → Open Folder**.
3. Select the project folder, then click **Select Folder**.

## 3. Install and run

Open a terminal in VS Code: **Terminal → New Terminal** (or press `` Ctrl+` ``).

Run these commands:

```
npm install
npm run dev
```

`npm install` is needed only the first time.

The terminal shows a link, for example `http://localhost:5173/`. Hold **Ctrl** and click the link to open the app in your browser.

If that port is busy, Vite picks another port, such as 5174. Click the link shown in the terminal.

To stop the server, click in the terminal and press **Ctrl+C**.

## PowerShell error fix

If you see this error:

```
npm : File ...\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

PowerShell blocks `.ps1` scripts. Use one of these fixes.

### Option 1: Use the Command Prompt terminal (easiest)

1. In the terminal area, click the small arrow next to **+**.
2. Choose **Command Prompt**.
3. Run the commands again:

   ```
   npm install
   npm run dev
   ```

### Option 2: Allow scripts for your user only

In the PowerShell terminal, run:

```
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Type `Y` and press Enter. Close the terminal, open a new one, then run `npm install` and `npm run dev`.

### Option 3: Use `npm.cmd` in PowerShell

```
npm.cmd install
npm.cmd run dev
```

## Build for production

```
npm run build
npm run preview
```

Open the link shown in the terminal.

## What each file does

| File | Purpose |
|---|---|
| SearchBox.jsx | City search and input validation |
| InfoBox.jsx | Display weather information |
| WeatherApp.jsx | API integration and state management |
| App.jsx | Main application component |
| App.css | Application styling |
| main.jsx | React application entry point |
| .env | Store API key |
| index.html | Main HTML page |
| package.json | Dependencies and scripts |

## Project files

```
weather-app/
|
├── public/
|   └── .gitkeep
|
├── src/
|   |
|   ├── components/
|   |   ├── SearchBox.jsx
|   |   └── InfoBox.jsx
|   |
|   ├── WeatherApp.jsx
|   ├── App.jsx
|   ├── App.css
|   └── main.jsx
|
├── .env
├── index.html
└── package.json
```

Extra files in this repository: `.gitignore`, `README.md`, `vite.config.js` and `.github/workflows/deploy.yml`. They are needed to run the app and to deploy it to GitHub Pages.

Push these files to GitHub:

```
.gitignore
.github/workflows/deploy.yml
README.md
index.html
package.json
vite.config.js
public/.gitkeep
src/App.css
src/App.jsx
src/main.jsx
src/WeatherApp.jsx
src/components/InfoBox.jsx
src/components/SearchBox.jsx
```

Do not push these. They are not needed to run the app, or they hold your secret key:

- `.env` (holds your API key; keep it on your computer only)
- `node_modules/` (make it again with `npm install`)
- `dist/` (make it again with `npm run build`)
- `.zip` files
