const https = require('https');
const { URL } = require('url');

//Request data to be sent in the POST request
const postData = JSON.stringify({
    title: 'foo',
    body: 'bar',
    userId: 1
});

// Parse the URL
const apiUrl = new URL('https://jsonplaceholder.typicode.com/posts');

// request options
const options = {
    hostname: apiUrl.hostname,
    port: 443,
    path: apiUrl.pathname,
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
        'User-Agent': 'MyNodeApp/1.0',
        'Accept': 'application/json'
    },
    timeout: 10000, // 10 seconds
};

console.log('Sending Post request to:', `https://${options.hostname}${options.path}`);

// Create the request
const req = https.request(options, (res) => {
    console.log(`Status: ${res.statusCode} ${res.statusMessage}`);
    console.log('Headers:', res.headers);

    let responseData = '';  // Variable to accumulate response data
    res.setEncoding('utf8');  // Set response encoding to UTF-8

    // Collect response data
    res.on('data', (chunk) => {
        responseData += chunk;    // Append each chunk to responseData
    });

    // Process complete response
    res.on('end', () => {
        try {
            const parsedData = JSON.parse(responseData);   // Parse JSON response
            console.log('Response:', parsedData);
        } catch (e) {
            console.error('Error parsing JSON:', e.message);
        }
    });
});

// Handle request errors
req.on('error', (e) => {
    console.error(`Request error: ${e.message}`);
});

// Set a timeout
req.setTimeout(15000, () => {
    req.destroy(new Error('Request timeout after 15 seconds'));
});

// write data to request body
req.write(postData);

// End the request
req.end();
