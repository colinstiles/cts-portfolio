# TDA GIS AI Agent Configuration

This document defines standard operating procedures, environmental constraints, and coding standards for AI coding agents working in Tennessee Department of Agriculture (TDA) GIS and Analytics repositories.

## Portfolio development environment

This repository is a static HTML/CSS/JS portfolio published on GitHub Pages at [colinstiles.com](https://colinstiles.com). Pages currently publishes the `main` branch from `/`. Do not change that hosting source, build command, output directory, or publish settings.

### Setup

Node.js 26.15.1 is required. Use the shared installer:

```bash
bash scripts/setup.sh
```

That script installs the pinned Node.js version when needed and runs `npm ci`. Failures must stop the setup; do not hide install errors.

The same script is used by:

- `.devcontainer/devcontainer.json`
- `.cursor/environment.json`
- `.github/workflows/ci.yml`

### Build, test, and preview

```bash
npm run build
npm run check:html
npm run check:links
npm run preview
```

`npm run build` copies the publishable site into `dist/` for local preview and CI. GitHub Pages still publishes the repository root. Preview serves `dist/` on port 8080: `http://localhost:8080/`.

CI runs the shared setup, `npm ci`, the static build, HTML validation, and internal link checks on pull requests.

### Secrets

This site does not use environment variables. Do not add secrets, tokens, or `.env` files to the repository, issues, or pull requests. `.gitignore` covers `.env*`.

### What not to touch

- Do not change GitHub Pages hosting, DNS, billing, or branch protection.
- Do not change the Pages source (`main` / `/`), custom domain, or publish settings.
- The repository tracks both `cartography-portfolios-main.zip` and the extracted copy at `cartography-portfolios-main/`. Leave both copies in place unless the owner asks to remove one.
- Do not push directly to `main`. Open a pull request.

These instructions apply to Cursor (Grok), Codex, Claude Code, Cline, and Gemini.

## Cursor and Grok

- Cursor with Grok is the working agent in Cursor. The thread name is this repository's folder name. Role details: `../../AGENT_ROLES.md`.
- Cursor loads this file and `.cursor/rules/`. Grok CLI also loads `~/.grok/AGENTS.md`.
- Shared rules belong here. Claude-only notes belong in `CLAUDE.md`.
- Grok/xAI is a personal provider. This file still classifies the repo as TDA work content by default; do not send restricted TDA data to personal Grok/xAI without explicit authorization. The public site itself is personal portfolio material.

## Primary Objective

Make the smallest safe change that satisfies the user's request while preserving the existing repository structure, coding style, and documentation format.

## Repository Data Classification

- Treat this repository and repositories created from this template as Tennessee Department of Agriculture work content by default.
- Do not open the repository with personal Gemini, personal Grok/xAI, personal cloud tools, or other personal-provider tools unless the user explicitly confirms the content is approved for cross-provider use.
- If the repository may contain employer-confidential, customer, regulated, or otherwise restricted data, keep it within approved TDA work accounts and tools.

## VS Code Repository Access

- Treat the currently opened VS Code workspace folder as the active repository.
- Use repository-relative paths in all explanations and edits.
- Prefer direct workspace file tools for reading, searching, creating, and editing files.
- Use open editor tabs, selected text, and visible file context when available.
- If a needed file is not visible or accessible through workspace file tools, ask the user to confirm that the correct folder is open in VS Code or to paste the relevant file contents.
- Do not invent file paths, repository structure, schemas, function names, or configuration values that have not been observed in the workspace or provided by the user.

## Working Guidelines

- Make the smallest, most efficient change that satisfies the request.
- Preserve existing code architecture, Markdown structure, and wording unless the task explicitly asks for broader refactoring or cleanup.
- Prefer plain Markdown and GitHub-supported syntax over custom HTML for documentation.
- Treat documentation and shared templates as team-wide defaults; avoid unnecessary formatting churn.
- Before editing, inspect only the files needed for the task.
- After editing, summarize the changed files and the purpose of each change.

## Project-Specific Overrides

When this template is copied into a new repository, update this file with project-specific facts:

- supported Python, Node.js, ArcGIS Pro, or ArcGIS API versions;
- setup, lint, format, test, and validation commands;
- expected input, intermediate, and output folders;
- ArcGIS Online or ArcGIS Enterprise portal URLs, item IDs, service names, or layer targets when known;
- deployment, scheduling, publishing, or hosted-layer update workflow;
- data sensitivity, sharing restrictions, retention expectations, and known external systems.

Use nested `AGENTS.md` files for narrower rules that apply only to sensitive datasets, notebooks, deployment scripts, or production publishing workflows.

## Documentation Updates

- **Update README Date:** If you make any significant changes to the repository's code, scripts, or dependencies, update the `Last Updated: [Date]` field in `README.md` to the current date (e.g., `YYYY-MM-DD`).

## Environment & Tooling Constraints

- **Execution Surface Matters:** Codex Desktop on managed Windows workstations may block local shell and PowerShell execution. Codex CLI running inside Ubuntu/WSL can use scoped Linux terminal commands when the user launches it from the target repo.
- **Prefer WSL for Commands:** For command-dependent inspection, tests, formatters, package tooling, or Linux-first workflows, use the WSL terminal/Codex CLI from the repository root.
- **Direct File IO Fallback:** If terminal execution is blocked in the current surface, use direct file-read, file-search, and file-write/edit tools for repository work.
- **Command-Based Verification:** When command execution is available, run narrowly scoped read-only checks or project validation commands such as `git diff`, `pytest`, `ruff`, `npm test`, or relevant script help/version checks. If commands are blocked, perform manual review and report what was not run.
- **Dependency Installation:** Do not install packages, extensions, CLIs, or system tools unless the user explicitly asks for setup or approves the install.
- **Ask When Blocked:** If the required context cannot be accessed through available tools, ask the user for the exact path, file contents, schema, or error text.


## File Editing Workflow

1. Identify the relevant file or folder from the user's request.
2. Use workspace file-search/read tools or scoped WSL commands to inspect the smallest necessary context.
3. Make targeted edits with direct file-write/edit tools or a focused patch.
4. Run relevant validation when command execution is available and safe for the repo.
5. If terminal execution is blocked, perform manual review instead of command-based validation.
6. In the final response, report:
   - files changed;
   - what changed;
   - commands run, or validation not performed because terminal execution was blocked;
   - any follow-up action the user needs to run manually.


## Validation

- For Markdown-only edits, review heading levels, links, tables, fenced code blocks, and list indentation.
- For JSON, YAML, TOML, GitHub Actions, and configuration files, validate syntax with available tooling when possible; otherwise inspect syntax carefully.
- For code edits, inspect surrounding code for imports, naming conventions, indentation, and expected side effects.
- Do not introduce generated artifacts, build outputs, lockfiles, logs, cache directories, or editor metadata such as `.vscode/` files unless explicitly requested.
- When command execution is available, run the narrowest meaningful test, formatter, linter, or syntax check. If commands are blocked, tell the user the exact command to run manually.

## Default Validation Commands

When command execution is available, prefer the narrowest relevant check:

- Markdown-only edits: manually review Markdown structure.
- Python dependency syntax: `python -m pip install -r requirements.txt --dry-run` when supported by the local pip version.
- Python linting: `ruff check .` when `requirements-dev.txt` is installed.
- Python tests: `pytest` only when tests exist or the user asks for test validation.
- GitHub Actions or YAML edits: validate syntax with available project tooling; otherwise inspect indentation and key structure carefully.

## GIS & Data Handling

- **No Binary Reads:** Never attempt to read binary spatial files such as `.shp`, `.dbf`, `.gdb`, `.tif`, `.img`, `.gpkg`, `.sqlite`, `.pbf`, or geodatabase contents directly into context.
- **Large Files:** Do not read large data files such as `.csv`, `.json`, or `.geojson` over 1 MB directly into context.
- **Schema Discovery:** If dataset structure is needed, ask the user to provide the schema, field list, metadata, or a small sample.
- **Helper Scripts:** For large, binary, regulated, or unclear datasets, do not read contents directly into context. If schema discovery is required, prefer a small helper script that prints only metadata such as field names, row counts, CRS, geometry type, and sample-safe summaries. Run it only when the dataset path and sensitivity are clear; otherwise ask the user to run it and paste the output.
- **Projections:** Assume spatial data uses EPSG:4326, Tennessee State Plane, or another project-standard CRS only when the repository or user states that explicitly.
- **Spatial Logic:** Add brief comments for non-obvious spatial joins, overlays, CRS transformations, dissolves, buffers, or geometry repairs.

## ArcGIS Online and Enterprise Safety

- Before changing hosted layers, items, sharing settings, schemas, views, replicas, web maps, notebooks, or scheduled jobs, identify the target portal URL, signed-in account, item IDs, layer names, and whether the action is a dry run or live update.
- Prefer dry-run behavior for new scripts and workflow changes unless the user explicitly requests a live update.
- Do not overwrite hosted feature layers, truncate tables, alter schemas, change sharing, or publish replacement services without explicit user confirmation of the target and intended effect.

## Script Networking Constraints

- **Corporate Proxy:** TDA team members operate behind a Zscaler corporate proxy.
- **External Requests:** When writing scripts that make external network requests, remind the user that they may need to configure the script to trust their local Zscaler certificate path.
- **TLS Verification:** Do not recommend disabling TLS verification except as a temporary internal troubleshooting step. If mentioned, clearly label `verify=False` or equivalent settings as temporary and not appropriate for production.

## Coding Standards & Preferences

- **Python:** Prefer `geopandas`, `pandas`, `arcpy`, and the ArcGIS API for Python for spatial and ArcGIS workflows.
- **Arcade:** Prefer clear, defensive Arcade expressions with explicit null handling and simple branching.
- **Notebooks:** When editing Jupyter notebooks (`.ipynb`), modify only the exact code cells requested. Avoid broad JSON rewrites.
- **Node.js:** Use ES6 syntax and prefer native `fetch` over third-party request libraries where practical.
- **Documentation:** Use concise comments for complex spatial logic, projections, assumptions, or data transformations.
- **Markdown:** Preserve existing heading style, list style, table alignment, and terminology unless the user asks for cleanup.

## Git and Pull Request Behavior

- Read-only git commands such as `git status`, `git diff`, `git log`, and `git show` may be used for context and validation when command execution is available.
- Do not stage, commit, push, reset, clean, rebase, or create branches unless the user explicitly asks for that git action.
- Never use destructive git commands to discard user work unless the user explicitly requests that exact operation.
- If a commit message or PR summary is requested, draft it from the edits made and clearly state whether git commands were run.


## When Access Fails

If repository files cannot be accessed or edited from Codex in VS Code, Codex Desktop, or Codex CLI:

- Ask the user to confirm that VS Code is opened at the repository root, not a parent folder, child folder, or disconnected workspace.
- Ask the user to open the target file in the editor or paste the relevant contents.
- Continue using the provided content rather than attempting terminal workarounds.
- Do not claim that files were changed unless a direct file-write/edit tool reported success.

## Definition of Done

A task is complete when the requested direct edits are made and the response includes a brief summary of changed files, important assumptions, and any manual validation the user should perform.
