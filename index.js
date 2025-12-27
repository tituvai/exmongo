const express = require('express')
const userSchema = require('./model/userSchema')
const app = express()
const port = 4000
app.use(express.json())
const bcrypt = require('bcrypt');

// database conaction Part Start 

const mongoose = require('mongoose');
const nodemailerFn = require('./helpers/emailConfig')

mongoose.connect('mongodb+srv://mern2407:titu@exmongo.qme9vfu.mongodb.net/user?appName=exmongo')
  .then(() => console.log('Connected!'));
// database conaction Part End

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post('/user', (req, res)=>{
    res.send('data geche')
    const {name, email, password}=req.body
    bcrypt.hash(password, 10, function(err, hash) {
    const user = new userSchema({
        name: name,
        email: email,
        password: hash,
    }) 
    user.save()
    nodemailerFn(email)
});

    
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

