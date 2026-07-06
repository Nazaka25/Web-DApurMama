const express = require('express');
const cors = require('cors');
require('dotenv').config();

const orderRoutes = require('./routes/orderRoutes');
const db = require('./config/db'); // ensure DB init runs

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.send("Catering Booking API is running");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
