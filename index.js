const http = require('node:http'); //module name

 const hostname = '127.0.0.1';//local host(e.g address)
 const port = 3000; // (house no)

 const server = http.createServer((req, res) => { //syntax for creating server and takes function(request, response)
    if (req.url === '/'){
        res.statusCode = 200;
     res.setHeader('Content-Type', 'text/plain'); 
     res.end('Welcome to the hpmepage\n');
    } else if (req.url ==='/about'){
        res.statusCode = 200;
     res.setHeader('Content-Type', 'text/plain'); 
     res.end('This is the about page\n');
    } else {
        res.statusCode = 404;
     res.setHeader('Content-Type', 'text/plain'); 
     res.end('Page not found\n');
    }
     
 });

 server.listen(port, hostname, () => {
      console.log(`Server running at http://${hostname}:${port}/`);
  });