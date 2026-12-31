# LangLocalHub

[![CI](https://github.com/EBUKA-EU/LangLocalHub/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/EBUKA-EU/LangLocalHub/actions/workflows/ci.yml)

A React dashboard for managing language interpreters: their profiles, languages, badges, performance ratings and call records. What people see and can do depends on their role. It runs on a separate NestJS and MongoDB API, which I also built.

**[Live site](https://langlocalhub.netlify.app)** · **[Backend code](https://github.com/EBUKA-EU/nestjs-backend-api)** · **[Live API](https://nestjs-backend-api-wotz.onrender.com)**

The API runs on a free server that sleeps when idle, so the first load can take up to a minute. The site shows a message while it wakes up. You can browse the list without an account, or register to open full public profiles.

![The interpreter list as an admin sees it, with buttons to add, view, edit and delete](docs/screenshots/interpreters.png)

<details>
<summary>More screenshots</summary>

**Users page (admins only)**

![The users page, with a role dropdown for each account and the admin's own dropdown disabled](docs/screenshots/users.png)

**Homepage**

![The homepage, explaining what visitors, registered users and admins can do](docs/screenshots/home.png)

</details>

The people in these screenshots are made up.

## Features

| | Visitor | Registered user | Admin |
|---|:---:|:---:|:---:|
| Browse interpreters and their languages | ✓ | ✓ | ✓ |
| Open profiles with badges and performance ratings | | ✓ | ✓ |
| See emails, addresses and call records | | | ✓ |
| Add, edit and delete interpreters | | | ✓ |
| Change other users' roles | | | ✓ |

- **Sessions:** a login survives a page refresh and ends when the tab closes. It also ends after 15 minutes without activity or one hour in total, and the login page explains why.
- **Forms:** adding and editing share one form, with a message next to each field that needs fixing.
- **Slow starts:** the homepage, login and registration pages wake the API early, and a message explains any request that takes longer than three seconds.
- **Small screens:** on phones and tablets, the sidebar becomes tabs and table rows become cards.

## Technologies

| Area | Used |
|---|---|
| Interface | React 19, React Router, Tailwind CSS |
| Server data | TanStack Query |
| Forms | React Hook Form |
| Build | Vite |
| Testing | Vitest, Testing Library |
| Hosting and checks | Netlify, GitHub Actions |

## Run it locally

You need Node.js 22.22 or later and [pnpm](https://pnpm.io/installation).

```bash
git clone https://github.com/EBUKA-EU/LangLocalHub.git
cd LangLocalHub
pnpm install
pnpm dev
```

Then open http://localhost:5173. The app uses the live API unless you choose another one, so anything you save goes to the live database.

To use your own backend, [set it up](https://github.com/EBUKA-EU/nestjs-backend-api#run-it-locally), copy `.env.example` to `.env`, and restart the app:

| Variable | Value |
|---|---|
| `VITE_API_URL` | Address of the backend, such as `http://localhost:3000` |

New accounts are ordinary users. The backend's README explains how to create the first admin.

## Tests

```bash
pnpm test
pnpm lint
```

The tests run the real pages, routes and session code against a fake backend, so they need no server. They cover what each role can see and open, login, expired and inactive sessions, saving interpreters, role changes and API errors.

GitHub Actions runs the lint check, tests and build on every push to `main` and on pull requests.

## Project structure

```text
src/
  api/           Sends every request to the backend
  components/    Interpreter, user, form, layout and homepage components
  context/       Login session
  data/          Homepage text
  pages/         Homepage, login, registration, interpreters and users
  routes/        Page addresses and who can open them
  test/          Fake backend and test setup
```

## Design decisions

- **The backend enforces the rules.** The interface hides what a role cannot use, but the API checks the role on every request and never sends private fields to non-admins.
- **All requests go through one function**, so the token, error messages and expired logins are handled in one place.
- **Each login gets its own data cache**, so private data loaded by an admin cannot appear for the next person using the same tab.

## Known limitations

- The list has no search, filters or pages yet.
- After a role change, the API applies the new role at once, but that person's menus and buttons update only when they log in again.
- Being logged out, for example after 15 minutes without activity, discards an unsaved form.
- The login token is kept in the browser's session storage, where a script injected into the page could read it. It expires after one hour.

## Background

This project began as coursework at Nova Scotia Community College (NSCC). The course's starter repository provided the Vite setup, a basic admin layout and empty placeholder pages. The first versions of the login, registration and route protection were started during class sessions.

I then built the interpreter features, the homepage and the connection to my own API. Later I added role-based access, the users page, lasting sessions, the shared form, tests and automatic checks.

## Author

Ebuka Emmanuel Ugwu ([@EBUKA-EU](https://github.com/EBUKA-EU))
