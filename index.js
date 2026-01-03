const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/nikhil',(req,res)=>{
   res.send('hello from nikhil ojha')
})
app.get('/login',(req,res)=>{
    res.send('this is login page')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
