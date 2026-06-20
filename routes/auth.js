const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();
const auth = require('../middleware/auth');

//SIGNUP - Interview ka fav sawal

router.post('/signup', async(req, res) => {
    try {
        const { name, email, password } = req.body;

        //1. User exist check

        let user = await User.findOne({ email });
        if(user) 
            return res.status(400).json({ msg: "User already exists" })

//2. password hash - Day1 Revision
const salt = await bcrypt.genSalt(10);
const hashedPass = await bcrypt.hash(password, salt);
//3. Save user

user = new User({ name, email, password: hashedPass })
await user.save()

//4. JWT token banao

const token = jwt.sign({ id: user._id } , process.env.JWT_SECRET, { expiresIn: '1d' }); 

res.status(201).json({ token, user: { id: user._id, name, email } });


    } catch (err) {
        console.log(err)
        res.status(500).json({ msg: 'Server error' })
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        //1. User dhundo
        const user = await User.findOne({ email });
        if(!user)
            return res.status(400).json({ msg: 'User not found' });

        //2.password check 
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(400).json({ msg: 'Invalid credentials' });
        // 3. Token banao - same as sign up

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        res.json({
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Get user data - Protected route

router.get('/user', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user).select('-password'); //password don't send
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


module.exports = router;