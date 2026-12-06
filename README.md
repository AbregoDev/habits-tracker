# Tracker

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.12.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Azure Functions API

The `api/` directory contains a TypeScript Azure Functions app deployed alongside
the frontend by the existing Azure Static Web Apps workflow. It uses Node.js 22
and exposes anonymous endpoints:

- `GET /api/health` – backend status; pings MongoDB. Returns 200 `{ "status": "ok", "database": "up" }` or 503 `{ "status": "degraded", "database": "down" }`.
- `POST /api/records` – creates a record from `{ activity, quantity, eventTimestamp }` and returns 201 with the stored record.
- `GET /api/records` – returns 200 with all records ordered by `eventTimestamp` descending (newest record date first), with descending ID as a tie-breaker. Each record contains `{ _id, activity, quantity, eventTimestamp, registeredAt }`; IDs are strings and timestamps are ISO date strings. Returns `[]` when there are no records.

Configure `MONGODB_URI` (required) as app settings
(locally in `api/local.settings.json`, which is git-ignored).

When running the API locally with `func start`, allow the Angular dev server origin by adding
`"Host": { "CORS": "http://localhost:4200" }` to `api/local.settings.json`. This isn't needed
when deployed, because Static Web Apps serves the frontend and API from the same origin.

After the deployment completes, test it using your Static Web App's URL:

```bash
curl https://<your-static-web-app-hostname>/api/hello
```

Expected response (HTTP 200, JSON):

```json
{ "message": "Hello, world!" }
```

To run the API locally, install Node.js 22 and
[Azure Functions Core Tools v4](https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local),
then run from the repository root:

```bash
npm ci --prefix api
FUNCTIONS_WORKER_RUNTIME=node npm start --prefix api
```

In another terminal, run `curl http://localhost:7071/api/hello`.
This HTTP-only function does not require a storage account or function key.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
