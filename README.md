# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## AI Use Declaration

**Tool:** Claude (Anthropic)

**Purpose:** setup guidance, deployment debugging, and code for selected complex parts.

**Estimated influence:** ~X% of submitted code

| Date        | File / Task                                         | What Claude did                                                                     | What I did                                                                                                        |
| ----------- | --------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| 14 Dec 2026 | Project setup, GitHub Pages                         | Gave setup steps; helped debug the gh-pages error and a wrong-folder git/npm mix-up | Ran every command, fixed the folder structure                                                                     |
| 14 Dec 2026 | `src/services/taskService.ts`                       | Wrote the full service layer                                                        | Retyped it, studied it, can explain each function                                                                 |
| 20 Dec 2026 | `src/hooks/useTasks.ts`                             | Wrote the hook (loading, error, tasks state)                                        | Typed it myself, can explain try/catch/finally                                                                    |
| 21 Dec 2026 | `src/pages/TaskListPage.tsx`                        | Wrote the full page                                                                 | Pasted it, studied it, can explain the three state checks and `.map()`                                            |
| 26 Dec 2026 | `src/pages/TaskDetailPage.tsx`                      | Wrote the page code (fetch by ID, loading, error, retry, details)                   | Added it to the file, fixed the function name and retry dependency with Claude's help, tested a valid ID and 999  |
| 27 Dec 2026 | `src/store/authStore.ts`, `src/pages/LoginPage.tsx` | Wrote the auth store, validation and submit code; gave steps for the form           | Added the code to the files and tested the errors and login                                                       |
| 27 Dec 2026 | `ProtectedRoute.tsx`, `App.tsx`, `Layout.tsx`       | Wrote the protected route, route changes and logout code                            | Added the code, fixed a duplicate import and missing `useNavigate` with Claude's help, tested redirect and logout |

| 27 Dec 2026 | `src/pages/TaskFormPage.tsx` | Wrote the full create form, validation and submit code | coded it in and tested creating a task |

| 27 Dec 2026 | `src/pages/TaskDetailPage.tsx` | Added delete with confirmation and error handling | coded it in and tested Cancel and OK |

| 27 Dec 2026 | `TaskFormPage.tsx`, `App.tsx`, `TaskDetailPage.tsx` | Wrote the edit mode code, edit route and Edit link | Added the code and tested editing a task |

| 27 Dec 2026 | `src/index.css` | Wrote the styling and responsive layout | Pasted it in, checked pages at 375px and 1280px |

| 27 Dec 2026 | `vite.config.ts`, `setupTests.ts`, `src/tests` | Set up testing, wrote the EmptyState test and gave outlines for the others | Filled in the ErrorMessage and Loader tests and ran them |

| 27 Dec 2026 | `src/tests/taskService.test.ts` | Wrote the service layer test with a fake fetch | Added it and ran the tests and build |

| 27 Dec 2026 | `src/tests/ProtectedRoute.test.tsx` | Wrote the protected route tests | Added them and ran the tests |
| 28 Dec 2026 | `FieldError.tsx`, `LoginPage.tsx`, `TaskFormPage.tsx` | Gave an outline and steps for a reusable error component | Wrote `FieldError` and swapped it into both forms |

| 31 Dec 2026 | `src/pages/NotFoundPage.tsx` | Suggested reusing EmptyState and showed the change | Made the change and checked the page |
