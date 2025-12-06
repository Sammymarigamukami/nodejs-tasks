const https = require('https');
const fs = require('fs');
const path = require('path');

// Path to my SSL/TLS certificate and key 
const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),

    // Enable all security features
    minVersion: 'TLSv1.2',
    secureOptions: require('constants').SSL_OP_NO_SSLv3 |
                   require('constants').SSL_OP_NO_TLSv1 |
                   require('constants').SSL_OP_NO_TLSv1_1
};

// Create an HTTPS server
const server = https.createServer(sslOptions, (req, res) => {
    // set security headers
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');


// Handle different routes
if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
    res.end('<h1>Welcome to the Secure HTTPS Server!</h1>');
} else if (req.url === '/api/status') {
    res.writeHead(200, { 'Content-type': 'application/json'});
    res.end(JSON.stringify({ status: 'ok', time: new Date().toISOString()}));
} else {
    res.writeHead(404, { 'Content-Type': 'text/plain'});
    res.end('404 Not Found')
}
});

server.on('error', (error) => {
    console.error('Server error:', error);
});

// Start the server on port 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`HTTPS Server is running on https://localhost:${PORT}`);
});