const http = require('http');

const server = http.createServer((req, res) => {
    const {url, method } = req;

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    console.log(`Request URL: ${url}, Method: ${method}`);
    res.end(`You requested ${url} with method ${method}`);
})

server.listen(4000, () => {
    console.log('Server is listening on port 4000');
});