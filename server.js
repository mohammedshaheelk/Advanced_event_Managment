const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');

const app = express();
const port = 3000;

const fs = require('fs').promises;
const path = require('path');
const dataFilePath = path.join(__dirname, 'data', 'events.json');


app.use(cors());
app.use(express.json());
app.use(cookieParser());



app.post('/api/events', async (req, res) => {
    const { eventName, date, Location, description } = req.body;
    if (!eventName || !date || !Location || !description) {
        return res.status(400).send({ message: 'All fields are required' });
    }
    // Logic to save event details to data/events.json
    res.status(201).send({ message: 'Event created successfully' });
}

);
app.get('/api/events', async (req, res) => {
    // Logic to read event details from data/events.json
    res.status(200).send({ events: [] });
    
}
);
app.put('/api/events/:id', async (req, res) => {
    const { id } = req.params;
    const { eventName, date, Location, description } = req.body;
    // Logic to update event details in data/events.json
    res.status(200).send({ message: 'Event updated successfully' });
}
);
app.delete('/api/events/:id', async (req, res) => {
    const { id } = req.params;
    // Logic to delete event from data/events.json
    res.status(200).send({ message: 'Event deleted successfully' });
}
);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);

}
);

module.exports = app;







   



