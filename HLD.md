# CodeXi high-level design

## Components
- **Web client** — React and Vite in [code_curator/frontend](code_curator/frontend). React Router switches between the landing page, sign-in, playground, problems and profile. Context providers make session and snippet state available across routes.
- **Application API** — Express in [backend/index.js](code_curator/backend/index.js). It mounts authentication, user and snippet routes. The API uses Mongoose for MongoDB persistence.
- **External services** — The playground sends code execution requests to Wandbox and retrieves problem details from the Alfa LeetCode API. The current playground implementation is the reference for these integrations.

## Data flow
The browser owns the current source text, language, input and output. A run sends the selected program and input to the execution service, and the result updates the output panel. Saved snippets use the application API and MongoDB. Opening a problem passes its slug to the playground, which loads its description independently of the current editor state.

## Operational boundaries
Frontend and API deployments need their own configuration. Keep MongoDB connection data, token signing keys and other secrets in the server environment. External API availability affects execution and problem retrieval, so test those flows separately from login and saved snippets.
