const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const RESPONSES_FILE = 'responses.txt';

// Create responses file if it doesn't exist
if (!fs.existsSync(RESPONSES_FILE)) {
    fs.writeFileSync(RESPONSES_FILE, 'Valentine Responses\n=====================\n');
}

const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/api/yes') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const data = JSON.parse(body);
            const timestamp = new Date().toLocaleString();
            const response = `[${timestamp}] Someone said YES! ❤️\n`;
            
            fs.appendFileSync(RESPONSES_FILE, response);
            console.log(response);
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true, message: 'Response saved!' }));
        });
        return;
    }

    // Serve static files
    let filePath = '.' + (req.url === '/' ? '/index.html' : req.url);
    const extname = path.extname(filePath);
    const contentTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.mp3': 'audio/mpeg',
        '.png': 'image/png',
        '.jpg': 'image/jpeg'
    };

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('File not found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentTypes[extname] || 'text/plain' });
        res.end(content);
    });
});

server.listen(PORT, () => {
    console.log(`\n💕 Valentine Server Running!`);
    console.log(`📍 Open: http://localhost:${PORT}`);
    console.log(`📁 Responses saved to: ${RESPONSES_FILE}`);
    console.log(`🔄 Check responses.txt to see who said YES!\n`);
});
