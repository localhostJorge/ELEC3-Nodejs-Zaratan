
/*
Name: RJ Joshua C. Zaratan
Section: IV-BSIT B
Activity: ELEC 3 - N4
Date: December 4, 2026
*/

const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        res.statusCode = 200;
        res.end(`
            <h1>Home Page</h1>
            <p>Name: RJ Joshua C. Zaratan</p>
            <p>Section: IV-BSIT B</p>
        `);
    } 
    else if (req.url === '/about') {
        res.statusCode = 200;
        res.end(`
            <h1>About Me</h1>
            <p>I am a BSIT student learning Node.js programming.</p>
        `);
    } 
    else if (req.url === '/contact') {
        res.statusCode = 200;
        res.end(`
            <h1>Contact Page</h1>
            <p>email: rjjoshuazaratan6@gmail.com</p>
        `);
    } 
    else {
        res.statusCode = 404;
        res.end('<h1>404 - Page not found</h1>');
    }
});

server.listen(8000, () => {
    console.log('Server is running at http://localhost:8000');
});
