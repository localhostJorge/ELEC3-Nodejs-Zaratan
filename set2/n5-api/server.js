
/*
Name: RJ Joshua C. Zaratan
Section: IV-BSIT B
Activity: ELEC 3 - N5
Date: December 4, 2026
*/

const http = require('http');

let students = [
    { id: 1, name: 'Joshua', course: 'BSIT' },
    { id: 2, name: 'Jorge', course: 'BSIT' },
    { id: 3, name: 'RJ', course: 'BSIT' }
];

const server = http.createServer((req, res) => {
    const urlParts = req.url.split('/');
    const id = parseInt(urlParts[3]);

    if (req.url === '/api/students' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(students));
    }

    else if (urlParts[1] === 'api' && urlParts[2] === 'students' && id && req.method === 'GET') {
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    else if (req.url === '/api/students' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const newStudent = JSON.parse(body);
            newStudent.id = students.length > 0
                ? Math.max(...students.map(s => s.id)) + 1
                : 1;

            students.push(newStudent);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(newStudent));
        });
    }

    else if (urlParts[1] === 'api' && urlParts[2] === 'students' && id && req.method === 'PUT') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            const student = students.find(s => s.id === id);

            if (student) {
                const updatedData = JSON.parse(body);
                student.name = updatedData.name || student.name;
                student.course = updatedData.course || student.course;

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(student));
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Student not found' }));
            }
        });
    }

    else if (urlParts[1] === 'api' && urlParts[2] === 'students' && id && req.method === 'DELETE') {
        const index = students.findIndex(s => s.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(deletedStudent));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Route not found' }));
    }
});

server.listen(8001, () => {
    console.log('N5 API is running at http://localhost:8001');
});
