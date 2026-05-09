# Task Tracker Frontend

Angular frontend for the "From Click to Database" demo.
This project was created to support https://www.youtube.com/watch?v=kwuNsfEQIQI

It connects to the Spring Boot backend here:

```text
http://localhost:8080/api/tasks
```

## Requirements

- Node.js 20+
- npm
- Angular CLI is optional, because the project can run through npm scripts

## Run

```bash
npm install
npm start
```

Open:

```text
http://localhost:4200
```

## Demo flow

1. Open browser DevTools → Network.
2. Create a task.
3. You should see `POST /api/tasks`.
4. The new task card should immediately show:
   - title
   - description
   - status `TODO`
5. Click `Start`.
6. You should see `PUT /api/tasks/{id}` and status should become `IN_PROGRESS`.
7. Click `Done`.
8. Status should become `DONE`.
9. Click `Delete`.
10. You should see `DELETE /api/tasks/{id}` and the card disappears.