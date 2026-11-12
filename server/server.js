
const movieRoutes = require('./routes/movieRoutes');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use('/api/movies', movieRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to CineBook Backend!');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CineBook server running on port ${PORT}`);
});
