const express = require('express')
const app = express()
const PORT = 3000; 

app.get('/', (req,res) => {
    res.send('<h1>this is html code</h1>')
});

app.listen(PORT, ( ) => console.log(`Server has started on : ${PORT}`))