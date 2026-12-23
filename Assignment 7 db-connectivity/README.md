# Assignment 7 • Course Management System

## Run in Windows PowerShell

Install Node.js 24 or newer. Extract the ZIP, open the Assignment-7 folder containing demo.js in VS Code, and open Terminal > New Terminal.

```powershell
node -v
node demo.js
```

The default demo uses an in-memory SQLite database. It needs no npm packages. It prints three sample records and checks all functions. The final line should read "All 21 functions passed. Demo rows removed."

## Use MySQL instead

1. Start MySQL 8 or newer. In MySQL Workbench, run the following in a fresh query tab.

```sql
CREATE DATABASE assignment7;
USE assignment7;
```

2. Paste the entire contents of schema.sql below those commands and execute the schema in the same database. If assignment7 already exists, choose a fresh name and update DB_NAME accordingly.
3. In the project terminal run these commands.

```powershell
npm.cmd install
Copy-Item .env.example .env
```

4. Edit .env with your MySQL username and password, then save. Keep .env private.
5. Run `node demo.js`. The first line should say "Database: mysql". The demo deletes the rows it creates. To return to SQLite, change DB_ENGINE to sqlite.

## Source guide

- users.js implements the seven user functions. Passwords are salted and hashed. Lookups omit password hashes.
- courses.js implements the seven course functions. Dates use YYYY-MM-DD.
- modules.js implements the seven module functions. Create the course first and delete its modules before deleting it.
- db.js handles database connections and parameterized queries.
- index.js exports all functions. See demo.js for calls with sample arguments.

Use await with each function. List queries return arrays. Single lookups return a row or null. Inserts return the new ID. Updates and deletes return the affected row count. Status defaults to active. Hours are whole numbers. Call close() when your script finishes.
