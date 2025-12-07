const https = require('https');
const fs = require('fs');
const path = require('path');
const tls = require('tls');

// Path to SSL/TLS certificate and key

const sslOptions = {
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),

    // Enforce strong security settings
    minVersion: 'TLSv1.2',
    maxVersion: 'TLSv1.3',
    ciphers: [
    'TLS_AES_256_GCM_SHA384',
    'TLS_CHACHA20_POLY1305_SHA256',
    'TLS_AES_128_GCM_SHA256',
    'ECDHE-ECDSA-AES256-GCM-SHA384',
    'ECDHE-RSA-AES256-GCM-SHA384',
    'ECDHE-ECDSA-CHACHA20-POLY1305',
    'ECDHE-RSA-CHACHA20-POLY1305',
    'ECDHE-ECDSA-AES128-GCM-SHA256',
    'ECDHE-RSA-AES128-GCM-SHA256'   ].join(':'),
  honorCipherOrder: true,

  // enable OCSP Stapling
  requestCert: true,   // Request client certificate
  rejectUnauthorized: true,   // Reject unauthorized clients

  // Enable session resumption
  sessionTimeout: 300,  // Session timeout in seconds
  sessionIdContext: 'my_https_server',  // Unique context for session IDs

  // Enable HSTS(HTTP Strict Transport Security) preload 
  // HSTS forces browsers to use HTTPS for all future requests
  hsts: {
    maxAge: 63072000, // 2 years in seconds
    includeSubDomains: true, // Apply to all subdomains
    preload: true // Allow inclusion in browser preload lists
  },

  // Enable secure renegotiation
  // Bitmask of TLS options to disable legacy/weak protocols and enforce secure behavior.
  secureOptions: require('constants').SSL_OP_LEGACY_SERVER_CONNECT |  
                 require('constants').SSL_OP_NO_SSLv3 |
                 require('constants').SSL_OP_NO_TLSv1 |
                 require('constants').SSL_OP_NO_TLSv1_1 |
                 require('constants').SSL_OP_CIPHER_SERVER_PREFERENCE
}

// Create an HTTPS server
const server = https.createServer(sslOptions, (req, res) => {
    // set security headers to protect against XSS, clickjacking, MIME sniffing, etc.
    const securityHeaders = {
        'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'X-XSS-Protection': '1; mode=block',
        'Content-Security-Policy': "default-src 'self'",
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    };
    //iterate and set each security header
    Object.entries(securityHeaders).forEach(([key, value]) => {
        res.setHeader(key, value);
    });

    // Handle request
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type' : 'text/html; charset=utf-8'})
        res.end('<h1>Welcome to the Advanced Secure HTTPS Server!</h1>');
    } else {
        res.writeHead(404, { 'Content-Type' : 'text/plain'});
        res.end('404 Not Found');
    }
});
    // Handle server errors
    server.on('error', (error) => {
        console.error('Server error:', error);
    });

    // handle uncought exceptions
    process.on('uncaughtException', (error) => {
        console.error('Uncaught Exception:', error);
        // Gracefully shut down the server on uncaught exceptions
        server.close(() => process.exit(1));
    });

    //handle unhandled promise rejections
    process.on('unhandledRejection', (reason, promise) => {
        console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });

    //Handle graceful shutdown
    const gracefulShutdown = () => {
        console.log('Shutting down server gracefully...');
        server.close(() => {
            console.log('server closed');
            process.exit(0);
        });
        setTimeout(() => {
            console.error('Forcing server shutdown...');
            process.exit(1);
        }, 10000); // Force shutdown after 10 seconds if not closed gracefully
    };

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);

    const PORT = 3000;

    server.listen( PORT, () => {
        console.log(`Advanced HTTPS Server is running on https://localhost:${PORT}`);
    });