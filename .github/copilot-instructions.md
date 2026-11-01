# LearningPlaywrightJSTS Workspace Workflow

Use this workflow for repository-wide coding, review, and maintenance requests, especially when the user invokes `@workspace`. Do not infer permission to commit or push from the mention alone; follow the current request.

## Before Making Changes

1. Inspect the repository structure, relevant source and documentation, configuration and dependency files, Git status, current branch, and remotes. Review staged, unstaged, and untracked changes before editing.
2. Treat all pre-existing changes as user-owned. Never discard, reset, overwrite, or silently include them. If they overlap the requested work or make the intended commit scope unclear, stop and ask before proceeding.
3. Make precise, necessary changes only. Preserve learning exercises, chapter folders, filenames, numbering, comments, and working behavior. Do not remove useful files or introduce dependencies without a demonstrated need.
4. Inspect imports, dependency declarations and lockfiles, README accuracy, `.gitignore`, assets, and configuration when relevant to the request. Do not claim a security scan or test passed unless it was actually performed.

## Validation and Review

1. Run the smallest relevant available checks; include syntax checks or tests for affected JavaScript and validate documentation links/assets when applicable. Report unavailable tests and unresolved issues plainly.
2. Review the complete intended diff, including new files. Check for accidental changes, secrets, credentials, generated files, and user-owned work before staging.
3. Stage only files belonging to the requested change. If existing staged changes or mixed ownership make this unsafe, stop and ask the user.

## Commit and Push

1. Commit and push only when the user requests it. Use a clear, meaningful commit message and the current branch; do not amend commits.
2. Before pushing, verify the branch and remote, fetch/check remote state, and ensure the push will not overwrite remote history. Never force-push or reset. If the branch diverged or a conflict/destructive action would be required, stop and ask.
3. Verify the push result against the intended remote branch. If authentication, permissions, or network errors prevent it, report the failure without claiming success.
4. Summarize changed files, checks and actual results, commit hash when created, branch, and verified push result.

## Project Notes

- This is a learning repository of numbered JavaScript chapters, QA/prompt-engineering material, SVG learning diagrams, and standalone exercises.
- Preserve the existing educational style and chapter progression. Update the root `README.md` when project structure or usage changes.
- Use the package manager lockfile consistently when dependencies genuinely need to change. Keep installed dependencies and generated output out of Git as configured in `.gitignore`.
- No test suite is assumed to exist. Inspect available scripts and test files before selecting checks.

These instructions guide Copilot but do not grant permissions or guarantee that a prompt mention alone will execute commands. Follow the active chat mode, available tools, and VS Code approval/security settings.
