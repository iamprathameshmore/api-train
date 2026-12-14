# Contributing

## Toolchain

- Python 3.11
- Node.js 20
- pnpm 9
- Git

## Install development dependencies

From the repository root:

```bash
python -m pip install -r Backend/requirements-dev.txt
pnpm --dir Frontend install
pre-commit install
pre-commit install --hook-type commit-msg
```

The frontend install refreshes `Frontend/pnpm-lock.yaml` when package
dependencies change. Commit that lockfile with the dependency update.

## Quality commands

Backend:

```bash
cd Backend
ruff check src
ruff format --check src
python -m compileall -q src
```

Frontend:

```bash
cd Frontend
pnpm run lint
pnpm run format:check
pnpm run type-check
pnpm run build
```

The full frontend type-check/build currently has pre-existing application
errors and is not yet a blocking CI gate. Changed frontend files are linted
and format-checked in CI.

## Commit messages

Use Conventional Commits. Commitizen is installed as a `commit-msg` hook:

```bash
cz commit
```

Examples:

- `feat(auth): add OTP login flow`
- `fix(api): handle missing API usage records`
- `chore(ci): add frontend quality checks`
