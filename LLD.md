# CodeXi low-level design

| Concept | Implementation evidence |
| --- | --- |
| Client-side routing and shared state | [App.jsx](code_curator/frontend/src/App.jsx) declares the routes and wraps them in theme, auth and snippet providers. |
| Editor and component state | [Playground.jsx](code_curator/frontend/src/pages/Playground.jsx) holds language, code, input and output state and renders the Monaco editor. |
| URL-driven behavior | The playground reads the `id` and `problem` query parameters. An ID loads a saved snippet, while a problem slug loads the problem context. |
| External API integration | The playground calls the Alfa LeetCode problem endpoint by slug and posts compilation requests to Wandbox. It puts execution output or an error message in the output panel. |
| API routing | [backend/index.js](code_curator/backend/index.js) mounts `/auth`, `/user` and `/snippets`, and registers the not-found and error handlers. |

## Walkthrough
1. Open `/problems` and choose a challenge. Show the resulting `/playground` URL and the problem panel.
2. Change languages and explain which state controls Monaco. Run a small program and trace the request and rendered output.
3. Open a previously saved snippet through its ID and trace how the snippet context restores it.

The walkthrough describes current repository behavior. A successful run still depends on the external execution and problem services.
