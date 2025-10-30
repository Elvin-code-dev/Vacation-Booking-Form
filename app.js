// Import the express module
import express from 'express';

// Create an Express app
const app = express();

// Serve static files
app.use(express.static('public'));
app.use(express.static('views'));

// Allow form data
app.use(express.urlencoded({ extended: true }));

// Port number
const PORT = 3011;

// Home route
app.get('/', (req, res) => {
    res.redirect('/index.html');
});

// Submit order route
app.post('/submit-order', (req, res) => {
    res.redirect('/conformation.html');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
