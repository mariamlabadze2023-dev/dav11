
const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// მონაცემები
let users = [
    {
        id: 1,
        name: 'Mariam',
        age: 15,
        profession: 'Student'
    }
];

let projects = [
    {
        id: 1,
        name: 'Portfolio Website',
        technology: 'React'
    },
    {
        id: 2,
        name: 'Event Website',
        technology: 'HTML, CSS, JavaScript'
    }
];

let skills = [
    {
        id: 1,
        name: 'HTML',
        level: 'Beginner'
    },
    {
        id: 2,
        name: 'CSS',
        level: 'Beginner'
    }
];

// USERS

// GET - ყველა მომხმარებლის მიღება
app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

// POST - მომხმარებლის დამატება
app.post('/api/users', (req, res) => {
    const newUser = {
        id: Date.now(),
        ...req.body
    };

    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - მომხმარებლის სრული განახლება
app.put('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    users[index] = { id, ...req.body };
    res.status(200).json(users[index]);
});

// PATCH - მომხმარებლის ნაწილობრივი განახლება
app.patch('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    Object.assign(user, req.body);
    res.status(200).json(user);
});

// DELETE - მომხმარებლის წაშლა
app.delete('/api/users/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    users.splice(index, 1);
    res.status(200).json({ message: 'User deleted successfully' });
});


// PROJECTS

// GET
app.get('/api/projects', (req, res) => {
    res.status(200).json(projects);
});

// POST
app.post('/api/projects', (req, res) => {
    const newProject = {
        id: Date.now(),
        ...req.body
    };

    projects.push(newProject);
    res.status(201).json(newProject);
});

// PUT
app.put('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = projects.findIndex(project => project.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Project not found' });
    }

    projects[index] = { id, ...req.body };
    res.status(200).json(projects[index]);
});

// PATCH
app.patch('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const project = projects.find(project => project.id === id);

    if (!project) {
        return res.status(404).json({ message: 'Project not found' });
    }

    Object.assign(project, req.body);
    res.status(200).json(project);
});

// DELETE
app.delete('/api/projects/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = projects.findIndex(project => project.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Project not found' });
    }

    projects.splice(index, 1);
    res.status(200).json({ message: 'Project deleted successfully' });
});


// SKILLS

// GET
app.get('/api/skills', (req, res) => {
    res.status(200).json(skills);
});

// POST
app.post('/api/skills', (req, res) => {
    const newSkill = {
        id: Date.now(),
        ...req.body
    };

    skills.push(newSkill);
    res.status(201).json(newSkill);
});

// PUT
app.put('/api/skills/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = skills.findIndex(skill => skill.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    skills[index] = { id, ...req.body };
    res.status(200).json(skills[index]);
});

// PATCH
app.patch('/api/skills/:id', (req, res) => {
    const id = Number(req.params.id);
    const skill = skills.find(skill => skill.id === id);

    if (!skill) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    Object.assign(skill, req.body);
    res.status(200).json(skill);
});

// DELETE
app.delete('/api/skills/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = skills.findIndex(skill => skill.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Skill not found' });
    }

    skills.splice(index, 1);
    res.status(200).json({ message: 'Skill deleted successfully' });
});


// SERVER
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
