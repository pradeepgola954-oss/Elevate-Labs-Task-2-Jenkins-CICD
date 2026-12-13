
const http = require('http');

const PORT = 3001;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    res.end(`
        <h1>Welcome to Elevate Labs!</h1>
        <h2>Jenkins CI/CD Pipeline Project</h2>
        <h3>Version 2.0</h3>
        <p>My Node.js Application is Updated Successfully!</p>
        <p>Docker Image Updated Through Jenkins CI/CD Pipeline.</p>
        <p>This is my second Task for CI/CD.</p>
        
    `);
});

server.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});
