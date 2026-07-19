# docker-hardening-demo
## Docker Hardening Demo
A small project for practicing multi-stage, non-root Docker builds —
useful prep for Azure/AKS + ACR style pipelines.
Files
	•	index.js / package.json — tiny Express app with /health and /api/releases
	•	Dockerfile.naive — the “bad” version (root user, bloated image, npm install)
	•	Dockerfile — the hardened version (multi-stage, alpine, non-root, npm ci)
	•	.dockerignore — keeps node_modules/git out of the build context
Running from iPad via GitHub Codespaces
	1.	Create a new repo on GitHub (e.g. docker-hardening-demo) — you can do this
in Safari/Chrome on the GitHub mobile web UI.
	2.	Upload these 6 files to the repo (GitHub’s web UI supports drag-and-drop
file upload, or use “Add file > Create new file” and paste contents).
	3.	From the repo page, click Code > Codespaces > Create codespace on main.
This spins up a full VS Code environment in your browser with Docker
already installed — works well on iPad Safari.
	4.	Once the Codespace loads, open the terminal (Ctrl+` or the hamburger menu
Terminal > New Terminal) and run:
