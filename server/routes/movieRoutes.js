
const express = require('express');
const router = express.Router();

router.get('/now-playing', async (req, res) => {
    try {
        const token = process.env.TMDB_ACCESS_TOKEN;

        if (!token) {
            return res.status(500).json({
                message: 'TMDB access token is missing'
            });
        }

        const response = await fetch(
            'https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1&region=IN',
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    accept: 'application/json'
                }
            }
        );

        if (!response.ok) {
            const error = await response.json();

            return res.status(response.status).json(error);
        }

        const data = await response.json();

        res.json(data.results);

    } catch (error) {
        console.error('TMDB Error:', error.message);

        res.status(500).json({
            message: 'Failed to fetch movies'
        });
    }
});

module.exports = router;
