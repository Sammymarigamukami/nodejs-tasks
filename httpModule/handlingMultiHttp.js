const http = require('http');

let todos = [
    { id: 1, task: 'Learn Node.js', completed: false },
    { id: 2, task: 'Build a REST API', completed: false }
];

const server = http.createServer((req, res) => {
    const method = req.method;
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;

    // CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
        res.writeHead(204);
        return res.end();
    }

    // GET /todos
    if (method === 'GET' && pathname === '/todos') {
        const id = parseInt(pathname.split('/')[2]);
        const todo =todos.find(t => t.id === id);

        if (!todo) {
            res.writeHead(404);
            return res.end(JSON.stringify({ error: 'Todo not found' }));
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(todos));
    }

    // POST /todos
    else if (method === 'POST' && pathname === '/todos') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());

        req.on('end', () => {
            try {
                const newTodo = JSON.parse(body);
                newTodo.id = todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1;
                todos.push(newTodo);

                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(newTodo));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
    }

    // PUT /todos/:id
    else if (method === 'PUT' && pathname.startsWith('/todos/')) {
        const id = parseInt(pathname.split('/')[2]);
        let body = '';

        req.on('data', chunk => body += chunk.toString());

        req.on('end', () => {
            try {
                const updatedTodo = JSON.parse(body);
                const index = todos.findIndex(t => t.id === id);

                if (index === -1) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({ error: 'Todo not found' }));
                }

                todos[index] = { ...todos[index], ...updatedTodo };

                res.writeHead(200);
                res.end(JSON.stringify(todos[index]));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        });
    }

    // DELETE /todos/:id
    else if (method === 'DELETE' && pathname.startsWith('/todos/')) {
        const id = parseInt(pathname.split('/')[2]);
        const index = todos.findIndex(t => t.id === id);

        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({ error: 'Todo not found' }));
        }

        todos.splice(index, 1); // remove item

        res.writeHead(204);
        res.end();
    }

    // 404
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});

server.listen(3001, () => {
    console.log('Server running on port 3001');
});
