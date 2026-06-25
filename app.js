const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const db = require('./databaseutil'); // Import the database utility

db.execute('SELECT * FROM info')
  .then(([rows]) => {
    console.log('getting from db', rows);
  })
  .catch(error => {
    console.log('error', error);
  });

// Middleware to log requests
app.use((req, res, next) => {
    console.log("Request:", req.method, req.url);
    next();
});

// Parse form data
app.use(bodyParser.urlencoded({ extended: false }));

// Route for home page with form
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head><title>Complete Coding</title></head>
            <body>
                <h1>Enter your details</h1>
                <form action="/submit-details" method="POST">
                    <input type="text" name="username" placeholder="Enter your name" required>
                    <br><br>
                    <input type="radio" id="male" name="gender" value="male">
                    <label for="male">Male</label>
                    <input type="radio" id="female" name="gender" value="female">
                    <label for="female">Female</label>
                    <br><br>
                    <input type="submit" value="Submit">
                </form>
            </body>
        </html>
    `);
});

// Route to handle form submission
app.post('/submit-details', async (req, res) => {
    const { username, gender } = req.body;
    const data = `${username || 'unknown'}${gender ? ' - ' + gender : ''}`;

    const insertSql = 'INSERT INTO info (username, gender) VALUES (?, ?)';
    try {
        await db.execute(insertSql, [username || null, gender || null]);
        console.log('Data inserted into info table');

        await fs.promises.writeFile('user.txt', data);
        console.log('Data written to user.txt');

        res.redirect('/');
    } catch (err) {
        console.error('Error writing to DB or file:', err);
        res.status(500).send('Internal Server Error');
    }
});

// Optional route to verify records
app.get('/records', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM info');
        res.json(rows);
    } catch (err) {
        console.error('Error fetching records:', err);
        res.status(500).send('Database error');
    }
});

// Fallback route
app.use((req, res) => {
    res.status(404).send('<h1>Page Not Found</h1>');
});

// Start server
app.listen(3007, () => {
    console.log('Server running at http://localhost:3007/');
});