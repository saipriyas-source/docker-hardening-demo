# Docker Hardening Demo

A small project for practicing multi-stage, non-root Docker builds —
useful prep for Azure/AKS + ACR style pipelines.

## Files
- `index.js` / `package.json` — tiny Express app with `/health` and `/api/releases`
- `Dockerfile.naive` — the "bad" version (root user, bloated image, `npm install`)
- `Dockerfile` — the hardened version (multi-stage, alpine, non-root, `npm ci`)
- `.dockerignore` — keeps node_modules/git out of the build context

## Running from iPad via GitHub Codespaces

1. Create a new repo on GitHub (e.g. `docker-hardening-demo`) — you can do this
   in Safari/Chrome on the GitHub mobile web UI.
2. Upload these 6 files to the repo (GitHub's web UI supports drag-and-drop
   file upload, or use "Add file > Create new file" and paste contents).
3. From the repo page, click **Code > Codespaces > Create codespace on main**.
   This spins up a full VS Code environment in your browser with Docker
   already installed — works well on iPad Safari.
4. Once the Codespace loads, open the terminal (Ctrl+` or the hamburger menu
   > Terminal > New Terminal) and run:

   ```bash
   # Build the naive version first to see the contrast
   docker build -f Dockerfile.naive -t demo-naive .
   docker images demo-naive

   # Build the hardened version
   docker build -t demo-hardened .
   docker images demo-hardened
   ```

5. Compare image sizes:
   ```bash
   docker images | grep demo
   ```
   The alpine + multi-stage version should be noticeably smaller.

6. Run the hardened container and confirm it works as non-root:
   ```bash
   docker run -d -p 3000:3000 --name demo demo-hardened
   docker exec demo whoami   # should print "appuser", not "root"
   curl localhost:3000/health
   curl localhost:3000/api/releases
   ```

7. Clean up:
   ```bash
   docker stop demo && docker rm demo
   ```

## Stretch goal — tag as if pushing to Azure Container Registry (ACR)

Even without a live ACR, get the muscle memory:
```bash
docker tag demo-hardened myacr.azurecr.io/demo-hardened:v1
```
Talking point for onboarding: real push would be
`docker push myacr.azurecr.io/demo-hardened:v1` after `az acr login`.

## Talking points to remember
- Alpine base image → smaller attack surface, faster pulls
- `npm ci` (not `npm install`) → reproducible builds from the lockfile
- Non-root `USER` → required for restricted Pod Security Admission in
  Kubernetes, similar to SCC "restricted" in OpenShift
- Multi-stage build → dev dependencies and build tools never ship in
  the final runtime image
