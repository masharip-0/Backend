const express = require('express')
const app = express()
const PORT = 8080; 

app.get('/', (req,res) => {
    res.send('<h1>this int html code</h1>')
});

app.listen(PORT, ( ) => console.log(`Server has started on : ${PORT}`))