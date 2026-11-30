// 1. Import Express
const express = require('express');

// 2. Create Express application
const app = express();

// 3. GET all users
app.get('/users', async (req, res) => {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        // Validate external API response
        if (!response.ok) {
            return res.status(502).json({
                message: 'Failed to retrieve users from external API'
            });
        }

        const users = await response.json();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching users',
            error: error.message
        });
    }
});


// 4. GET a specific user by ID
app.get('/users/:id', async (req, res) => {
    try {
        const userId = Number(req.params.id);

        // Validate user ID
        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                message: 'Invalid user ID'
            });
        }

        // Fetch specific user
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!response.ok) {
            return res.status(502).json({
                message: 'Failed to retrieve user from external API'
            });
        }

        const user = await response.json();

        // Check whether user exists
        if (!user || !user.id) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching user',
            error: error.message
        });
    }
});


// 5. BONUS: GET posts belonging to a specific user
app.get('/users/:id/posts', async (req, res) => {
    try {
        const userId = Number(req.params.id);

        // Validate user ID
        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                message: 'Invalid user ID'
            });
        }

        // Check whether the user exists
        const userResponse = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        if (!userResponse.ok) {
            return res.status(502).json({
                message: 'Failed to verify user'
            });
        }

        const user = await userResponse.json();

        if (!user || !user.id) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        // Fetch posts belonging to that user
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/${userId}/posts`
        );

        if (!response.ok) {
            return res.status(502).json({
                message: 'Failed to retrieve user posts'
            });
        }

        const posts = await response.json();

        res.status(200).json(posts);

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching user posts',
            error: error.message
        });
    }
});


// 6. Set server port
const PORT = 3000;

// 7. Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});