# CloudScale Test App

A tiny, zero-dependency Node.js app for validating the CloudScale deployment pipeline.

## Why this deploys on CloudScale

CloudScale currently clones a GitHub repository, requires a `Dockerfile` at the repository root, maps host traffic to container port `3000`, and checks `GET /health` for JSON containing `status: "healthy"`. This project provides each requirement.

## Run it locally

```bash
npm start
```

Open `http://localhost:3000`. The health check is at `http://localhost:3000/health`.

## Put it on GitHub

Create a new **public** GitHub repository, for example `cloudscale-test-app`, then upload the contents of this folder to the repository root. Keep the branch name as `main`.

## Deploy from CloudScale

1. Start CloudScale's PostgreSQL and Redis services, then start both the web app and worker.
2. Sign in to CloudScale and open **Dashboard → Projects → New Project**.
3. Enter `your-github-username/cloudscale-test-app` as the repository.
4. Name the project `cloudscale-test-app`, choose branch `main`, and select **Node.js**.
5. Create the project and watch the deployment log progress through clone, build, container startup, and the health check.
6. When the status is running, open the live URL shown by CloudScale (normally `http://localhost:<assigned-port>`).

To practice redeployment, edit the heading in `server.js`, commit and push it to GitHub, then trigger a new deployment in CloudScale.
