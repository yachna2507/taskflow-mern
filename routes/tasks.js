const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

//@route POST api/tasks
//@desc Create a task
//@access Private

router.post('/', auth, async (req, res) => {
    try {
        const { title, description } = req.body;
        //validation
        if(!title) {
            return res.status(400).json({ msg: 'Title is required' });

        }

        const newTask = new Task({
            title,
            description,
            user: req.user //auth middleware se mila user id

        });

        const task = await newTask.save();
        res.json(task);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }

});

//get api task
router.get('/', auth, async (req, res) => {
    try {
        const tasks = await Task.find({ user: req.user }).sort({ cretaedAt: -1 });
        res.json(tasks);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
//PUT update 

router.put('/:id', auth, async (req, res) => {
    const { title, description, status } = req.body;
    //Build task object
    const taskFields = {};
    if (title) taskFields.title = title;
    if (description) taskFields.description = description;
    

    if (status !== undefined) taskFields.status = status;

    try {
        let task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ msg: 'Task not found' });

        if (task.user.toString() !== req.user) {
            return res.status(401).json({ msg: 'Not authorized' });

        }
        task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        res.json({ msg: 'Task updated', task });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
//Delete task

router.delete('/:id', auth, async (req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({ msg: 'Task not found' });
        if (task.user.toString() !== req.user) {
            return res.status(401).json({ msg: 'Not authorized' });

        }

        await Task.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Task removed' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;