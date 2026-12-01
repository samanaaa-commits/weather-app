const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs/promises')

const hostname = '127.0.0.1';
const port = 6767;

async function RequestHandler(req, res) {

    console.log("Client is asking for:", req.url);

    let filePath;
    let contentType;

    if (req.url === '/') {

        filePath = path.join(__dirname, 'index.html');
        contentType = 'text/html';

    }

    else if (req.url === '/style.css') {

        filePath = path.join(__dirname, 'style.css');
        contentType = 'text/css';

    }

    else if (req.url === '/script.js') {

        filePath = path.join(__dirname, 'script.js');
        contentType = 'text/javascript';

    }

    else if (req.url === '/favicon.ico') {

        filePath = path.join(__dirname, 'favicon.ico');
        contentType = 'image/x-icon';

    }

    else {

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('404 - File not found');
        return;
    }
    // try to read the requested file
    try {
    const data = await fs.readFile(filePath);

    res.writeHead(200, {
        'Content-Type': contentType
    });

    res.end(data);
}
 // If something goes wrong while reading the file
    catch (error) {

        console.log("Error:", error.message);

        res.writeHead(500, {
            'Content-Type': 'text/plain'
        });

        res.end('500 - Internal Server Error');
    }
    }

function AfterListening(){
    console.log("We are listening now.");
}
const server = http.createServer(RequestHandler);

// RequestHandler(inp1, inp2);

server.listen(port, hostname,AfterListening);
