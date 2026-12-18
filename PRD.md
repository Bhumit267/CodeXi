# CodeXi product requirements

## Purpose
CodeXi gives learners a browser-based workspace for writing, running, and revisiting code while practicing programming problems.

## Users and workflows
- A visitor can open the playground, choose a supported language, edit source code, supply input, and view output or an execution error.
- A learner can browse problems, choose a problem, and open its description alongside the editor.
- A signed-in user can save and reopen snippets and view their profile and practice progress.

## Acceptance checks
1. Open the playground and run a small program. Verify that the result or failure appears in the output area.
2. Open a problem from the problem list. Verify that the playground shows the selected problem and its editor together.
3. As a signed-in user, save a snippet, return to it, and verify that the language and code are restored.
4. Exercise an external-service failure and confirm that the UI reports the failure without losing the current source text.

## Scope
This project integrates external code execution and problem data. Building a local compiler or hosting a judging infrastructure is outside its scope.
