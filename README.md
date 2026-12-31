# Personal Task Manager

A React and TypeScript app for creating, viewing, editing and deleting personal tasks.

**Live site:** https://rishavmaharjan.github.io/Personal-Task-Manager/
(Login is simulated. Use any made-up username of 3+ characters and password of 6+ characters.)

## Setup

Requires Node.js (built with version v24.14.0).

```bash
npm install
npm run dev
```

## Tests

Tests use Vitest and React Testing Library. The configuration is in `vite.config.ts`.

```bash
npm test
```

## Features

- Simulated login and logout with protected routes
- Task list and task details loaded from a JSON file
- Create, edit and delete tasks, with delete confirmation
- Form validation with field-level error messages
- Loading, error and empty states
- Responsive layout for mobile and laptop

## Data structure

Tasks are stored in `public/data/tasks.json`.

| Field       | Type   | Values                        |
| ----------- | ------ | ----------------------------- |
| id          | number | unique                        |
| title       | string |                               |
| description | string |                               |
| status      | string | `todo`, `in progress`, `done` |
| priority    | string | `low`, `medium`, `high`       |
| dueDate     | string | `YYYY-MM-DD`                  |

## Limitations

- Task changes are kept in memory, so refreshing the page resets them.
- Authentication is simulated. The fake token is kept in sessionStorage, which injected scripts (XSS) could read.

## AI Use Declaration

- Used **Claude (Anthropic)** to explain protected routes, help debug a GitHub Pages deployment error, and review form validation.
- Also used it for guidance, debugging, and code reviews.
- Wrote the code myself, with about 30% adapted from Claude's suggestions and skeleton code.
- Handled the domain and task data, `FieldError` component, test completion, manual testing, Lighthouse checks, Git, and deployment.
