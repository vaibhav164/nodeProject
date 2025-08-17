const http = require('http');

const server = http.createServer((req, res)=>{
    console.log("req_______",req.url)
    if(req.url === '/'){
        res.end('Welcome to our Homepage')
        return
    }
    if(req.url === '/favicon.ico'){
        res.end("Seams like you are looking for Favicon")
        return
    }
    if(req.url === '/page'){
        res.end("Welcome to the next Page bro")
        return
    }
    res.setHeader('Content-Type', 'text/html');
    res.end(`
        <h1>Opps!!!!</h1>
        <p>Seams like the page you are looking for is not Present</p>
        <a href='/'>Go Back to Homepage</a>`)
})


server.listen(41996)