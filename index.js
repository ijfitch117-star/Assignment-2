const http = require("http");
const path = require("path");
const fs = require("fs");

const server = http.createServer((req, res) => {
    
    /*

        

        we can Navigate to different pages via different requests. 
        if / then goto index.html
        if /about about then goto about.html
        if /api then laod the JSON file  /  



    */
   
    
    
    if (req.url === '/') {
        // read public.html file from public folder
        fs.readFile(path.join(__dirname, 'index.html'),
                    (err, content) => {
                                    
                                    if (err) throw err;
                                    res.writeHead(200, { 'Content-Type': 'text/html' });
                                    res.end(content);
                        }
              );
     }

    else if (req.url === '/about') {


        // read the about.html file public folder
        fs.readFile(
            path.join(__dirname, 'about.html'),
                    (err, content) => {
                                    
                                    if (err) throw err;
                                    res.writeHead(200, { 'Content-Type': 'text/html' });
                                    res.end(content);
                        }
              );
     }
    else if (req.url==='/api')
    {
        fs.readFile(
            path.join(__dirname, 'db.json'),'utf-8',
                    (err, content) => {
                                    if (err) throw err;
                                    // Please note the content-type here is application/json
                                    res.writeHead(200, { 'Content-Type': 'application/json' });
                                    res.end(content);
                        }
              );
    }
    else {
        fs.readFile(path.join(__dirname, req.url), (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end("404 not found");
            } else {
                res.end(content);
            }
        });
    }

    /*

        But what if we have  1000 pages/urls ? do we need to write 1000 if-else statements?

    /*/
});

// It first checks if an environment variable named PORT exists.
// If it exists -> it uses that value.
// If it does NOT exist -> it falls back to 5959.
const PORT= process.env.PORT || 5959;

// port, callback
server.listen(PORT,()=> console.log(`Great our server is running on port ${PORT} `));