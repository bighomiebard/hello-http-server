const http = require('http')

const port = process.env.PORT || 8080

const server = http.createServer((req, res) => {
    console.log(req.url);
    if (req.method === 'GET' && req.url === '/'){
        res.writeHead(200,{'Content-Type': 'text/plain'});
        return res.end('Hello World');
    }
    res.writeHead(404, { 'Content-Type': 'text/plain'});
    res.end('Not Found');
});

server.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
