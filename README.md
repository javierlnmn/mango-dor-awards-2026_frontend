# Mango d'Or Awards — Frontend

Web app for the Mango d'Or Awards, a live voting gala for a group of friends. Guests sign in with Google, follow
the categories that the admin opens one at a time, vote from their phones and watch the results revealed live.

The API lives in a separate repository, `mango-dor-awards-2026_backend`.

## Architecture

- **React 19 + TypeScript**, built with **Vite**.
- **Styling:** Tailwind CSS v4, with a retro synthwave look defined in `src/styles/index.css`.
- **Animation:** Motion.
- **Routing:** React Router.
- **Server data:** TanStack Query. The live voting state and the category board are polled every 2 seconds.
- **API access:** one `ApiClient` class that adds the JWT token and refreshes it when it expires.
- **Login:** Google sign-in through `@react-oauth/google`.

## Folder structure

| Folder         | Content                                                                     |
| -------------- | --------------------------------------------------------------------------- |
| `src/app`      | App entry point, router and the shared query client                         |
| `src/modules`  | Features, each with its own `api`, `components`, `hooks`, `config`, `pages` |
| `src/ui`       | Reusable components: layout, dialogs, form fields, backgrounds              |
| `src/lib`      | Framework-free helpers: API client, class names, theme, motion presets      |
| `src/config`   | Site-wide settings                                                          |
| `src/styles`   | Global CSS, design tokens and keyframes                                     |
| `public`       | Favicons and the web manifest                                               |

A component goes to `src/ui` only when it does not depend on any module.

## Modules

| Module       | Route         | Responsibility                                                                   |
| ------------ | ------------- | -------------------------------------------------------------------------------- |
| `landing`    | `/`           | Home page with the countdown to the gala, and its live and finished states       |
| `auth`       | `/access`     | Google sign-in, session state and logout                                         |
| `voting`     | `/voting`     | The live gala: nominee cards, live tally, reveal podium and the admin controls   |
| `results`    | `/results`    | After the gala: a category grid with a ranking page each, and the nominee list   |
| `backoffice` | `/backoffice` | Staff-only management of categories, nominees and the guest whitelist            |

## Development

**Requirements:** Node 22 and Yarn. The backend must be running for the app to load data.

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd mango-dor-awards-2026_frontend
   ```

2. **Install the dependencies**

   ```bash
   yarn install
   ```

3. **Create your `.env`**

   ```bash
   cp .env.example .env
   ```

   Then fill in the values:
   - `VITE_API_URL`: the backend API, for example `http://localhost:8000/api/v1`.
   - `VITE_GOOGLE_CLIENT_ID`: the Google OAuth client ID. It must match the backend's.
   - `VITE_FORCE_WIP`: set it to `true` to show the "work in progress" teaser on every route.

4. **Start the development server**

   ```bash
   yarn dev
   ```

   The app runs at http://localhost:5173. The backend must allow this origin in `CORS_ALLOWED_ORIGINS`.

**Checks:**
- `yarn lint` runs ESLint, and `yarn lint:fix` fixes what it can.
- `yarn format` formats the code with Prettier, and `yarn format:check` only reports.
- `yarn typecheck` runs the TypeScript compiler without output.

## Deployment

The `Dockerfile` builds the app with Node and serves it with nginx on port `80`. `nginx.conf` sends every route
to `index.html`, so the client-side routes work on reload.

Vite writes the environment values into the bundle at build time. The Docker build ignores `.env`, so pass each
value as a build argument:

```bash
docker build \
  --build-arg VITE_API_URL=https://<backend-domain>/api/v1 \
  --build-arg VITE_GOOGLE_CLIENT_ID=<client-id> \
  -t mango-dor-awards-frontend .
```

If a build argument is missing, the app is built without that value. For example, without `VITE_API_URL` the API
requests go to the frontend's own nginx and fail.
