
# N5 - REST-style API

Name: RJ Joshua C. Zaratan  
Section: IV-BSIT B  
Course: ELEC 3 - Node.js

## Description
A simple REST-style API for managing student records using Node.js built-in HTTP module and an in-memory array.

## How to Run

```bash
node server.js
```

Server URL: `http://localhost:8001`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve one student by ID |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Sample Student Records

1. Joshua - BSIT
2. Jorge - BSIT
3. RJ - BSIT
