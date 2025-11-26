# Package installation & setup

This document explains how to install project dependencies and perform a basic local setup. It covers common ecosystems (Node.js, Python, PHP, Go) and also Docker. Follow the sections that apply to this repository.

> Note: Replace example values (like `.env` keys, database names, ports) with values appropriate to your environment.

## 1. Prerequisites

- git (>= 2.x)
- The runtime(s) used by the project (Node.js, Python, PHP, Go, etc.)
- A package manager for the chosen runtime:
  - Node.js: npm, yarn, or pnpm
  - Python: pip (or pipenv/poetry)
  - PHP: Composer
  - Go: go modules
- (Optional) Docker & Docker Compose — recommended for running DBs and environment parity.

## 2. Clone the repository

```bash
git clone https://github.com/Vasant-rawat/Crm-Backend.git
cd Crm-Backend
```

## 3. Detect which package manager / ecosystem to use

Look for these files to determine the project type:

- Node.js: `package.json`
- Python: `requirements.txt`, `Pipfile`, or `pyproject.toml`
- PHP: `composer.json`
- Go: `go.mod`
- Docker: `Dockerfile` and/or `docker-compose.yml`

If multiple ecosystems exist, follow the section for the relevant one.

---

## 4. Node.js (if `package.json` exists)

Install dependencies (choose one):

- Using npm:
  ```bash
  npm install
  ```
- Using yarn:
  ```bash
  yarn install
  ```
- Using pnpm:
  ```bash
  pnpm install
  ```

Common scripts:

- Start development server:
  ```bash
  npm run dev
  # or
  yarn dev
  # or
  pnpm dev
  ```
- Run tests:
  ```bash
  npm test
  ```
- Build for production:
  ```bash
  npm run build
  ```

If the project uses TypeScript, run the type check/build step as needed:
```bash
npm run build
```

---

## 5. Python (if `requirements.txt`, `Pipfile` or `pyproject.toml` exists)

Create a virtual environment and install:

- Using pip + requirements.txt:
  ```bash
  python3 -m venv .venv
  source .venv/bin/activate
  pip install --upgrade pip
  pip install -r requirements.txt
  ```

- Using pipenv:
  ```bash
  pipenv install --dev
  pipenv shell
  ```

- Using poetry:
  ```bash
  poetry install
  poetry shell
  ```

Run the app (example):
```bash
python app.py
# or if using Flask/Django:
export FLASK_APP=app.py
flask run
# or
python manage.py runserver
```

Run tests:
```bash
pytest
```

---

## 6. PHP (if `composer.json` exists)

Install Composer dependencies:
```bash
composer install
```

Run any application-specific commands (for frameworks like Laravel):
```bash
php artisan migrate
php artisan serve
```

---

## 7. Go (if `go.mod` exists)

Download dependencies and build:
```bash
go mod download
go build ./...
# Run
go run ./cmd/yourapp
```

---

## 8. Environment variables

1. Copy the example env file if present:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` with the correct values (DB host, user, password, secrets, ports).
3. For local development, ensure the DB and any other required services are reachable.

Example `.env` keys (example only — adjust to your app):
```
PORT=3000
DATABASE_URL=postgres://user:password@localhost:5432/crm_db
JWT_SECRET=change-me
NODE_ENV=development
```

---

## 9. Database setup & migrations

If the project uses a DB, the repo may include migration scripts or an ORM. Common examples:

- Node (TypeORM, Sequelize, Prisma):
  ```bash
  # Example Prisma
  npx prisma migrate dev
  ```
- Python (Alembic, Django):
  ```bash
  # Django
  python manage.py migrate
  ```
- PHP (Laravel):
  ```bash
  php artisan migrate
  ```

If using Docker Compose (see next section), bring up the DB first:
```bash
docker-compose up -d db
```
Then run migrations from the app container or locally.

---

## 10. Using Docker (optional)

If a Dockerfile or docker-compose.yml exists, you can run the entire stack with Docker Compose:

```bash
docker-compose up --build
# or in detached mode
docker-compose up --build -d
```

To run a one-off command inside the app container:
```bash
docker-compose run --rm app npm run migrate
```

Adjust service names (`app`, `db`) to match the compose file.

---

## 11. Common troubleshooting

- Dependency install errors:
  - Ensure correct Node/Python/PHP/Go versions — use a version manager (nvm/pyenv/asdf).
  - Remove lock files and reinstall:
    ```bash
    rm -rf node_modules package-lock.json && npm install
    ```
- Port already in use: change `PORT` in `.env` or stop the conflicting service.
- Database connection refused: verify DB service is running and `.env` connection string is correct.

---

## 12. Next steps

- Check repository README or docs for project-specific setup (API keys, third-party services).
- Run tests and linting to validate the environment:
  ```bash
  npm test
  npm run lint
  ```
- If you want, add CI configuration (GitHub Actions) to validate installs and tests on push/PR.

If you tell me which ecosystem (Node, Python, etc.) this repository uses, I can tailor this file with exact commands and sample .env fields for your project.
