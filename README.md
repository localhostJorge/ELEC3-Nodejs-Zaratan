# ELEC3-Nodejs-Zaratan

**Name:** RJ Joshua C. Zaratan  
**Section:** IV-BSIT B  
**Course:** ELEC 3 – Node.js

## Set 1 Activities

### N1 – Setup and Package Management
[Open N1 Folder](set1/n1-setup/)

Configured a Node.js project using npm, installed regular and development dependencies, and created a start script.

**Run the program:**
```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshots:**
- [Node.js and npm Version Check](set1/n1-setup/screenshots/N1_Version_Check.jpg)
- [NPM Start Output](set1/n1-setup/screenshots/N1_NPM_Start_Output.jpg)

### N2 – Modular Calculator
[Open N2 Folder](set1/n2-calculator/)

Created a command-line calculator using custom modules for mathematical operations and result formatting. Used the built-in OS module to display system information.

**Run the program:**
```bash
cd set1/n2-calculator
node index.js add 10 5
```

Available operations: `add`, `subtract`, `multiply`, `divide`, and `average`.

**Screenshots:**
- [Addition](set1/n2-calculator/screenshots/N2_Addition.jpg)
- [Subtraction](set1/n2-calculator/screenshots/N2_Subtraction.jpg)
- [Multiplication](set1/n2-calculator/screenshots/N2_Multiplication.jpg)
- [Division](set1/n2-calculator/screenshots/N2_Division.jpg)
- [Average](set1/n2-calculator/screenshots/N2_Average.jpg)
- [Division by Zero](set1/n2-calculator/screenshots/N2_Division_By_Zero.jpg)
- [Unknown Operation](set1/n2-calculator/screenshots/N2_Unknown_Operation.jpg)

### N3 – File Manager
[Open N3 Folder](set1/n3-file-manager/)

Developed a menu-driven file manager using Node.js built-in `fs` and `path` modules. It supports creating, reading, updating, deleting, and listing text files, with error handling for missing files.

**Run the program:**
```bash
cd set1/n3-file-manager
node index.js
```

**Screenshots:**
- [Create File](set1/n3-file-manager/screenshots/N3_Create_File.jpg)
- [Read File](set1/n3-file-manager/screenshots/N3_Read_File.jpg)
- [Update File](set1/n3-file-manager/screenshots/N3_Update_File.jpg)
- [Delete File](set1/n3-file-manager/screenshots/N3_Delete_File.jpg)
- [List Files](set1/n3-file-manager/screenshots/N3_List_Files.jpg)
- [Read Missing File](set1/n3-file-manager/screenshots/N3_Read_Missing_File.jpg)
- [Delete Missing File](set1/n3-file-manager/screenshots/N3_Delete_Missing_File.jpg)

---

## Set 2 Activities

### N4 – Basic HTTP Server
[Open N4 Folder](set2/n4-server/)

Created a basic HTTP server using Node.js built-in `http` module. The server displays Home, About, and Contact pages and returns a 404 response for unknown routes.

**Run the program:**
```bash
cd set2/n4-server
node server.js
```

Open the server at `http://localhost:8000`.

**Screenshots:**
- [Home Page](set2/n4-server/screenshots/N4_Home_Page.jpg)
- [About Page](set2/n4-server/screenshots/N4_About_Page.jpg)
- [Contact Page](set2/n4-server/screenshots/N4_Contact_Page.jpg)
- [404 Page](set2/n4-server/screenshots/N4_404_Page.jpg)

### N5 – REST-style API
[Open N5 Folder](set2/n5-api/)

Developed a REST-style API using Node.js built-in `http` module. The API manages student records stored in an in-memory array and supports GET, POST, PUT, and DELETE requests.

**Run the program:**
```bash
cd set2/n5-api
node server.js
```

The API runs at `http://localhost:8001`.

**Available endpoints:**
- `GET /api/students` – Retrieve all students.
- `GET /api/students/:id` – Retrieve a student by ID.
- `POST /api/students` – Add a new student.
- `PUT /api/students/:id` – Update a student by ID.
- `DELETE /api/students/:id` – Delete a student by ID.

**Screenshots:**
- [GET All Students](set2/n5-api/screenshots/N5_GET_All_Students.jpg)
- [GET Student by ID](set2/n5-api/screenshots/N5_GET_Student_By_ID.jpg)
- [POST Add Student](set2/n5-api/screenshots/N5_POST_Add_Student.jpg)
- [PUT Update Student](set2/n5-api/screenshots/N5_PUT_Update_Student.jpg)
- [DELETE Student](set2/n5-api/screenshots/N5_DELETE_Student.jpg)
- [GET Missing Student](set2/n5-api/screenshots/N5_GET_Missing_Student.jpg)

### N6 – Middleware and API Testing
[Open N6 Folder](set2/n6-middleware/)

Extended the N5 REST-style API by adding custom middleware. The Logger Middleware records the HTTP method, URL, and date/time of each request, while the Content-Type Middleware automatically sets the response content type to JSON.

**Run the program:**
```bash
cd set2/n6-middleware
node server.js
```

The API runs at `http://localhost:8002`.

**Available endpoints:**
- `GET /api/students` – Retrieve all students.
- `GET /api/students/:id` – Retrieve a student by ID.
- `POST /api/students` – Add a new student.
- `PUT /api/students/:id` – Update a student by ID.
- `DELETE /api/students/:id` – Delete a student by ID.

**Screenshots:**
- [GET All Students](set2/n6-middleware/screenshots/N6_GET_All_Students.jpg)
- [GET Student by ID](set2/n6-middleware/screenshots/N6_GET_Student_By_ID.jpg)
- [POST Add Student](set2/n6-middleware/screenshots/N6_POST_Add_Student.jpg)
- [PUT Update Student](set2/n6-middleware/screenshots/N6_PUT_Update_Student.jpg)
- [DELETE Student](set2/n6-middleware/screenshots/N6_DELETE_Student.jpg)
- [Logger Middleware Output](set2/n6-middleware/screenshots/N6_Logger_Middleware.jpg)

**Written Answer:**
- [N6 Middleware Explanation](set2/n6-middleware/N6_answers.docx)

---

**Repository:** ELEC3-Nodejs-Zaratan  
**Working Branches:** set-1, set-2