// server.js

const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Handle billing orders
app.post('/billing', (req, res) => {
    // Logic for handling billing goes here
    res.send('Billing order received.');
});

// Handle COD orders
app.post('/cod', (req, res) => {
    // Logic for handling COD orders goes here
    res.send('COD order received.');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
