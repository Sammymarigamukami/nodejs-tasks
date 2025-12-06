const http = require('http');
const path = require('path');

// Importing named exports and default export from other modules
const { getCurrentDate, formatCurrency } = require('./utils');
const Logger = require('./logger');

// Create a logger instance
const logger = new Logger('App');

// Create a simple HTTP server

const server = http.createServer((req, res) => {
    try {
        logger.log(`Received request for ${req.url} at ${getCurrentDate()}`);
        

        res.writeHead(200, { 'Content-Type': 'text/html'});
        res.write(`<h1>Welcome to the Exporting Modules App</h1>`);
        res.write(`<p>Current Date: ${getCurrentDate()}</p>`);
        res.write(`<p>Formarted amount: ${formatCurrency(99.99)}</p>`);
        res.end();
    } catch (error) {
        logger.error(error);
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
    }
})

// Start the server
const PORT = 3000;
server.listen(PORT, () => {
    logger.log(`Server is running at http://localhost:${PORT}`);
});