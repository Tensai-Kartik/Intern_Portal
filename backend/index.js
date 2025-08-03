const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

const dashboardRoutes = require('./routes/dashboard');
app.use(cors());
app.use(express.json());
app.use('/', dashboardRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

app.get('/', (req, res) => res.send('Intern Portal Backend Running'));
