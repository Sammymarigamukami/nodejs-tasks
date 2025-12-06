const http = require('http'); 
// Imports Node.js' built-in HTTP module so we can create a web server.

const fs = require('fs'); 
// Imports the file system module to read and interact with files.

const path = require('path'); 
// Imports the path module to safely work with file paths.

const server = http.createServer((req, res) => { 
    // Creates an HTTP server. Every time a request comes in, this callback runs.
    
    const filepath = path.join(__dirname, req.url)
    // Builds the absolute file path by joining the current folder (__dirname)
    // with the URL the user requested. Example: "/image.jpg" → "/project/image.jpg"

    // Check if file exists
    fs.access(filepath, fs.constants.F_OK, (err) => {
        // fs.access checks if the file exists. If not, an error is returned.

        if (err) {
            res.statusCode = 404;
            res.end('File not found');
            // If file does NOT exist, send back 404 Not Found.
            return;
        }

        // Get file stats
        fs.stat(filepath, (err, stats) => {
            // fs.stat retrieves details about the file, like size, modified date, etc.

            if (err) {
                res.statusCode = 500;
                res.end('Server error');
                // If something goes wrong reading file info, send error.
                return;
            }
            
            // Set appropriate headers
            res.setHeader('Content-Length', stats.size);
            // Sets the size of the file, so the browser knows how much data to expect.

            res.setHeader('Content-Type', 'application/octet-stream');
            // Sets the MIME type. "application/octet-stream" means raw binary file.

            // Create a read stream and pipe it to the response
            const stream = fs.createReadStream(filepath);
            // Creates a readable stream for the file, so we send it in chunks (streaming).

            // Handles errors

            stream.on('error', (err) => {
                // If an error occurs WHILE streaming (reading the file)…

                if (!res.headersSent) {
                    // If we have not already sent headers, we can safely send an error.

                    res.statusCode = 500;
                    res.end('Error reading file');
                    // Sends a server error response.
                }
            })
            
            // Pipe the file stream to the response
            stream.pipe(res);
            // Takes the file stream and writes it directly to the client (browser).
            // Very efficient: Node doesn't load the whole file into memory at once.
        })
    })
})

const PORT = 3000;
// Sets the port number the server will listen on.

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
    // Starts the server and logs a message when it's running.
})
