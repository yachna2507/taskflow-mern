const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
//Day1 Revision: Middleware
app.use(cors());

app.use(express.json()); // Iske bina req.body undefined = Interview me phaste

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);   // Ab  signup chalega
app.use('/api/users', require('./routes/users'));
app.use('/api/tasks', require('./routes/tasks'));
console.log('Tasks route loaded');
// Test Route - Interview me bolegi "Health check k liye banaya"
app.get('/', (req, res) => {
    res.json( 'Hello Yachana! Your App is Working');
});

//DB Connect - Non-blocking, Event Loop ka poll phase
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("DB Error:", err));



const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});