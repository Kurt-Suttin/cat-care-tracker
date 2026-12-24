# Cat Care Tracker

A static Angular app for Athena and Zeus's profiles and care records. All records are in `src/app/data/cats.ts`; there is no backend, login, or API. Filter each cat's history by record type. Historical treatment statuses and the open issue remain in the history and are not predicted due dates.

## Run locally

Use Node.js 24.15 or newer in the Node 24 series (or another version supported by Angular 22).

```sh
npm install
npm start
```

Open the address printed by the development server (usually http://localhost:4200). To run the unit tests and production build:

```sh
npm test -- --watch=false
npm run build
```

On iPhone, open the deployed site in Safari and choose Share > Add to Home Screen to use the Zeus icon.

Vaccine and birthday countdowns use the current calendar date in America/Chicago and refresh hourly. Dates are compared as UTC calendar days to avoid daylight-saving and time-zone shifts. For a February 29 birthday, the countdown uses February 28 in non-leap years.

## Deploy to Vercel

Import this project into Vercel. Use `ng build` as the build command and `dist/cat-care-tracker/browser` as the output directory; `vercel.json` supplies these settings. Deploy as a static site. No environment variables or backend services are needed.
