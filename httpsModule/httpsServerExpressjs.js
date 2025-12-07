const express = require('express');   // Import Express framework
const https = require('https');  // For creating HTTPS server
const fs = require('fs');  // For file system operations
const path = require('path');  // For handling file paths
const helmet = require('helmet'); // For setting security headers

// Create Express appp
const app = express();

// Use Helmet to set various security headers
app.use(helmet());

// parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public'),{
    dotfiles: 'ignore',
    etag: true,
    extensions: ['htm', 'html', 'css', 'js', 'png', 'jpg', 'jpeg', 'gif'],
    index: 'index.html',
    maxAge: '1d',
    redirect: true
}))

// Routes
app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Secure Express HTTPS Server!</h1>')
});

app.get('/api/status', (req,res) => {   // API endpoint to check server status
    res.json({
        status: 'operational',    // server status
        timestamp: new Date().toISOString(),    // current server time
        enviroment: process.env.NODE_ENV || 'development',  // current environment
        nodeVersion: process.version  // Node.js version
    });
});

// Error handling middleware
app.use((err, req, res, next) => {    // Catch errors and respond with 500 status
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong'})
});

// 404 handler 
app.use((req, res) => {
    res.status(404).json({ error: 'Not Found'});
});

// SSL/TLS options
const sslOptions = {
  key: fs.readFileSync(path.join(__dirname, 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
  // Enable HTTP/2 if available
  allowHTTP1: true,
  // Recommended security options
  minVersion: 'TLSv1.2',
  ciphers: [
    'TLS_AES_256_GCM_SHA384',  
    'TLS_CHACHA20_POLY1305_SHA256',
    'TLS_AES_128_GCM_SHA256',
    'ECDHE-RSA-AES128-GCM-SHA256',
    '!DSS',
    '!aNULL',
    '!eNULL',
    '!EXPORT',
    '!DES',
    '!RC4',
    '!3DES',
    '!MD5',
    '!PSK'
  ].join(':'),
  honorCipherOrder: true
};

// Create HTTPS server
const server = https.createServer(sslOptions, app);

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});

// Graceful shutdown
const gracefulShutdown = (signal) => {    
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);

    server.close(() => {
        console.log('HTTP server closed.');
        process.exit(0);   // Exit successfully
    });

    // Forse close server after 10 seconds
    setTimeout(() => {
        console.error('Forcing shutdown...');
        process.exit(1);  // Exit with failure code
    }, 10000);
};

// Listen for shutdown signals
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Express HTTPS Server is running at https://localhost:${PORT}`);
});
