# kestrel-api: DevOps take-home assessment

Welcome to Kestrel Labs. This repo is what the previous engineer left behind. It does not work yet. Your job is to find out why and fix it.

The full task list is in [ASSESSMENT.md](ASSESSMENT.md). This README only covers setup.

## What you need

- Git and a GitHub account
- Docker Desktop (or Docker Engine with the Compose plugin)
- Node.js 20 or newer is optional. Everything can run inside Docker.

## Getting started

1. Click **Use this template**, then **Create a new repository**. Make your copy **private**.
2. Add the reviewer as a collaborator on your copy (Settings, then Collaborators).
3. In your copy, open **Settings, Secrets and variables, Actions** and add a repository secret named `DEPLOY_TOKEN`. Any dummy value is fine.
4. Clone your copy and start with Task 1:

   ```bash
   docker build -t kestrel-api .
   docker run kestrel-api
   ```

## What is in here

| File | What it is |
| --- | --- |
| `server.js`, `app.js` | The API. `GET /health` returns `{"status":"ok"}`. `GET /db` checks the database connection. |
| `test/` | Tests, run with `npm test` |
| `Dockerfile` | Broken. See Task 1. |
| `docker-compose.yml` | Broken. See Task 2. |
| `.github/workflows/deploy.yml` | Broken. See Task 3. |
| `deploy.sh` | Placeholder deploy script |
| `ASSESSMENT.md` | The tasks. Read this first. |
| `ANSWERS.md` | Write your answers here |

## Rules

- **Commit as you go**, with clear messages. We look at your history, not only the final result.
- You may use Google, docs and AI tools, but be ready to explain any line you submit on the follow-up call.
- If something in the task looks wrong or impossible, say so in `ANSWERS.md` instead of quietly working around it.
- Do not change `app.js` or `server.js` unless a task needs it. If you do, explain why.

## Submitting

Send the link to your private repo by the deadline you were given. Make sure the reviewer has access.
