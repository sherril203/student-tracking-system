const express = require('express');
const cors = require('cors');
const router = require('./Routers/routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);
// Root route
app.get('/', (req, res) => {
  res.send('API is working!');
});

module.exports = app;  