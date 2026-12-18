# Weather Application

A weather web app made with React, Vite and Material UI. It shows live weather from OpenWeatherMap for any city.

- **Live site:** https://vetti-srinivas.github.io/weather-application/
- **Repository:** https://github.com/Vetti-Srinivas/weather-application

## Screenshots

Desktop:

![Weather Application on desktop](screenshots/desktop.png)

Phone:

<img src="screenshots/mobile.png" alt="Weather Application on a phone" width="320" />

## Features

- Shows the current weather for any city. London loads by default.
- Checks the city name before searching: empty, only spaces, or shorter than 2 letters.
- Shows temperature, feels like, min / max, humidity, wind speed and condition.
- Switch between °C and °F. Wind speed shows in km/h or mph.
- Colors and icons change with the temperature and weather condition.
- Shows a loading spinner, an empty state and clear error alerts.

## How the code is organized

- `services/weatherApi.js` calls the OpenWeatherMap API and turns the response into one simple object.
- `hooks/useWeather.js` holds the weather state: data, loading, error, last updated time and unit.
- `context/WeatherContext.jsx` shares that state with all components.
- `pages/Home.jsx` is the main weather page.
- `components/SearchBox.jsx` and `components/InfoBox.jsx` are the search form and the weather card.

## What you need

- Node.js (version 18 or newer)
- An OpenWeatherMap API key

## Environment variables

| Name | Required | What it is |
|---|---|---|
| `VITE_OPENWEATHER_API_KEY` | Yes | Your OpenWeatherMap API key. The app reads it from the `.env` file. |

The repository has `.env.example` with an empty value. Put your real key only in `.env`.

## 1. Set the API key

The app reads the key from a file named `.env` in the project folder.

1. Copy `.env.example` to `.env`:

   ```
   Copy-Item .env.example .env
   ```

2. Open `.env` and put your real key after the `=`:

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

The terminal shows a link, for example `http://localhost:5173/weather-application/`. Hold **Ctrl** and click the link to open the app in your browser.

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

## Lint, test, build and preview

```
npm run lint
npm test
npm run build
npm run preview
```

`npm run lint` checks the code with ESLint. `npm test` runs the Vitest tests once. `npm run build` makes the production files in `dist/`. `npm run preview` serves the built app. Open the link shown in the terminal.

The tests cover the weather API error messages in `src/services/weatherApi.test.js` and the temperature unit conversion in `src/components/InfoBox.test.jsx`.

## Deploy to GitHub Pages

Push your changes to the `main` branch. The workflow in `.github/workflows/deploy.yml` builds the app and deploys it to GitHub Pages. The API key comes from the repository secret `VITE_OPENWEATHER_API_KEY`.

The base path in `vite.config.js` is `/weather-application/`, which matches the repository name.

## What each file does

| File | Purpose |
|---|---|
| `src/pages/Home.jsx` | Main weather page: header, unit switch, alert, spinner and card |
| `src/components/SearchBox.jsx` | City search form and input validation |
| `src/components/InfoBox.jsx` | Weather card, colors and icons that change with the weather |
| `src/hooks/useWeather.js` | Weather state: data, loading, error, last updated time, unit |
| `src/services/weatherApi.js` | OpenWeatherMap API call and error messages |
| `src/services/weatherApi.test.js` | Tests for the API call and its error messages |
| `src/components/InfoBox.test.jsx` | Tests for the temperature unit conversion |
| `src/context/WeatherContext.jsx` | Shares the weather state with all components |
| `src/App.jsx` | Main application component; wraps the page with the provider |
| `src/main.jsx` | React entry point and Material UI theme |
| `src/App.css` | Application styling |
| `.env` | Stores the API key |
| `index.html` | Main HTML page |
| `package.json` | Dependencies and scripts |

## Project files

```
weather-app/
|
├── public/
|   └── .gitkeep
|
├── screenshots/
|   ├── desktop.png
|   └── mobile.png
|
├── src/
|   |
|   ├── components/
|   |   ├── InfoBox.jsx
|   |   ├── InfoBox.test.jsx
|   |   └── SearchBox.jsx
|   |
|   ├── context/
|   |   └── WeatherContext.jsx
|   |
|   ├── hooks/
|   |   └── useWeather.js
|   |
|   ├── pages/
|   |   └── Home.jsx
|   |
|   ├── services/
|   |   ├── weatherApi.js
|   |   └── weatherApi.test.js
|   |
|   ├── App.css
|   ├── App.jsx
|   └── main.jsx
|
├── .env
├── .env.example
├── eslint.config.js
├── index.html
└── package.json
```

Extra files in this repository: `.gitignore`, `README.md`, `vite.config.js`, `eslint.config.js`, `package-lock.json`, `screenshots/`, `public/.gitkeep` and `.github/workflows/deploy.yml`. They help to run, check and deploy the app.

Push these files to GitHub:

```
.gitignore
.github/workflows/deploy.yml
.env.example
eslint.config.js
README.md
index.html
package-lock.json
package.json
vite.config.js
public/.gitkeep
screenshots/desktop.png
screenshots/mobile.png
src/App.css
src/App.jsx
src/main.jsx
src/components/InfoBox.jsx
src/components/InfoBox.test.jsx
src/components/SearchBox.jsx
src/context/WeatherContext.jsx
src/hooks/useWeather.js
src/pages/Home.jsx
src/services/weatherApi.js
src/services/weatherApi.test.js
```

Do not push these. They are not needed to run the app, or they hold your secret key:

- `.env` (holds your API key; keep it on your computer only)
- `node_modules/` (make it again with `npm install`)
- `dist/` (make it again with `npm run build`)
- `.zip` files
