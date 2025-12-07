const https = require('https');
const { URL } = require('url'); // Import URL module to construct and parse URLs

const apiUrl = new URL('https://api.github.com/users/octocat'); /*
-const apiUrl = new URL('https://api.github.com/users/octocat');  Create a URL object from the string
- This make it easier to manage different parts of the URL (like hostname, path, query parameters, etc.) */

// Request options
const options = {
    hostname: apiUrl.hostname,  // where to send the request
    port: 443,  // HTTPS default port
    path: apiUrl.pathname + apiUrl.search,  // endpoint path (/data) + any query (e.g., ?id=123)
    method: 'GET',  //type of request
    headers: {
        'User-Agent': 'MyNodeApp/1.0',  // identify the client application
        'Accept': 'application/json',   // we expect JSON response
        'Cache-Control': 'no-cache'     // don't use cached response
    },
    // security settings
    rejectUnauthorized: true,  // ensure we only connect to trusted servers
    // Timeout setting in milliseconds
    timeout: 10000, // 10 seconds
};

console.log(`Making a request to: https://${options.hostname}${options.path}`);

const req = https.request(options, (res) => {
    const { statusCode, statusMessage, headers } = res;  // Destructure response status and headers
    const contentType = headers['content-type'] || '';   // Get content type from headers

    console.log(`Status: ${statusCode} ${statusMessage}`);
    console.log('Headers:', headers);

    // Handle redirects
    if (statusCode >= 300 && statusCode <= 400 && headers.location) {   // Check for redirect status codes
        console.log(`Redirected to: ${headers.location}`);  // Log the redirect location
        res.resume();
        return;
    }

    /* Check for successful response
       and expected response content type is (application/json)
     */
    let error;
    if (statusCode !== 200) {
        error = new Error(`Request Failed. \nstatusCode: ${statusCode}`);
    } else if (!/^application\/json/.test(contentType)) {
        error = new Error(`Invalid content-type.\nExpected application/json but received ${contentType}`);
    }

    // log and handle any errors
    if (error) {
        console.error(error.message);
        res.resume();
        return;
    }

    // Process the response 
    let rawData = '';
    res.setEncoding('utf8');  // Resonse initially comes as binary buffer, set encoding to UTF-8 string

    // Collect data chunks
    res.on('data', (chunk) => {
        rawData += chunk;  // each chunk is appended to rawData
    });

    // Process the complete response
    res.on('end', () => {
        try {
            const parsedData = JSON.parse(rawData);  // Parse the complete JSON string into an object
            console.log('Response Data:', parsedData);  // Log the parsed JSON data
        } catch (e) {
            console.error('Error parsing JSON:', e.message);
        }
    });

    // Handle request errors like No internet, server down, SSL failures, timeouts, etc.
    req.on('error', (e) => {
        console.error(`Request error: ${e.message}`);
        if (e.code === 'ECONNRESET') {
            console.error('Connection was reset by the server.');
        } else if (e.code === 'ETIMEDOUT') {
            console.error('Request timed out.');
        }
    });

    // Set a timeout for the entire request (including DNS lookup, TCP connect, )
    req.setTimeout(15000, () => {
        req.destroy(new Error('Request timeout after 15 seconds'));
    });

    // Handle socket errors (network-level errors)
    req.on('socket', (socket) => {
        socket.on('error', (error) => {
            console.error('Socket error:', error.message);
            req.destroy(error);
        });
        // Set a timeout for the socket connection
        socket.setTimeout(5000, () => {
            req.destroy(new Error('Socket timeout after 5 seconds'));
        });
    });
});

// End the request
req.end();