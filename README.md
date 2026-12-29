# MoneyConversion App (Public)

Currency converter with both mobile (React Native) and web versions.

## Overview
Secure app where APIs are not exposed. Backend (Java Spring Boot proxy to free Frankfurter API) is kept in a private repository for implementation and analysis.

## Features
- Multiple currencies
- Live rates
- Historical data support
- Fast and accurate via backend caching
- Mobile + Web versions

## Web App
Open `web/index.html` in a browser (or serve it with any static server).

1. Start the Java backend (from the private repo) on port 8080.
2. Open `web/index.html`.
3. It defaults to `http://localhost:8080/api/v1` — update `API_BASE` in the file if needed.

## Mobile App
See `mobile/App.js` for the starter React Native screen.

Update `API_BASE` to point to your deployed backend.

## Docs & Changes
- This public repo holds documentation, changelog, mobile frontend, and web app.
- Private repo holds the full backend implementation, Docker, CI/CD, and any analysis.

## Getting Started
1. Clone this repo.
2. Start the backend from the private repo.
3. Open the web app or run the React Native app.

## Security
No third-party API keys or endpoints are exposed in the client apps.

## Repositories
- Public (this): docs, changes, mobile frontend, web app
- Private: https://github.com/vamsee2010/MoneyConversionApp (backend, Docker, CI/CD, analysis)
