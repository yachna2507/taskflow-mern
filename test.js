const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());

// Middleware - Security guard
const guard = (req, res, next) => {
    console.log("Yachana ka guard DB check kr rha hai");
    next();//Aage jane do 

};
app.use(guard);

//MongoDB Connect -Bas yahan 
mongoose.connect('mongodb://yachna:yachu1234@ac-uxzur5s-shard-00-00.twvocon.mongodb.net:27017,ac-uxzur5s-shard-00-01.twvocon.mongodb.net:27017,ac-uxzur5s-shard-00-02.twvocon.mongodb.net:27017/yachana_mern_day1?ssl=true&replicaSet=atlas-2calqq-shard-0&authSource=admin&appName=Cluster0')
.then(() => console.log("MongoDB Connected - Yachana ka naya DB ready"))
.catch(err => console.log("DB Error:", err));

//T-shirt ka schema

const TshirtSchema = new mongoose.Schema({
    name: String,
    price: Number,
    cartCount: { type: Number, default: 0 }
});

const Tshirt = mongoose.model('Tshirt', TshirtSchema);
//API 1: Sab T-shirt lao
app.get('/tshirt', async (req, res)=> {
    const tshirts = await Tshirt.find();
        res.json(tshirts);
    });

    //API 2: Naya T-shirt save kro
    app.post('/tshirt', async (req, res) => {
        const newTshirt =new Tshirt({
            name: "Yachana Special T-Shirt",
        price: 999
        });
await newTshirt.save();
res.json({
    msg: "Day 1 MERN COMPLETE - Naye DB me save ho gaya",
    data: newTshirt
});


    
});


app.listen(3000, () => {
    console.log("Day 1 Server + Naya DB running on 3000");
});