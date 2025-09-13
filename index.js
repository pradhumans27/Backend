const express = require('express');
const app = express();
const port = 2000
app.get('/',(req,res)=>{
    res.send('hello world')
})
app.get('/about',(req, res) => {
    res.send('this is the about page')
})
app.get('/contact',(req,res)=>{
    res.send('<h1>Contact me at:')
})


app.listen(port,()=>{
    console.log(`server is running at http://Localhost:${port}`);
})