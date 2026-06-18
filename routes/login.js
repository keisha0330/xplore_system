
const express = require('express');

const { pool } = require('../config/db');

const router = express.Router();



// //       handling route
// router.post('/login', async (req, res) => {
//     try {
//       const { email, password } = req.body;
  
//       // Validate input fields
//       if (!email || !password) {
//         return res.status(400).json({ error: 'email and password are required.' });
//       }
  
//       // Get a database connection
//       pool.getConnection((err, connection) => {
//         if (err) {
//           console.error('Connection error:', err);
//           return res.status(500).json({ error: 'Database connection error.' });
//         }
  
//         // Query the database , 
//         const sql = `SELECT * FROM students_table WHERE Email = ? AND Registrationnumber = ?`;
//         connection.query(sql, [email, password ], async (err, results) => {
//           if (err) {
//             connection.release();
//             console.error('Query error:', err);
//             return res.status(500).json({ error: 'Database query error.' });
//           }
  
//           if (results.length === 0) {
//             connection.release();
//             console.error('Error during login:');
//             return res.status(400).json({ error: 'Invalid student credentials.' });

//           }
//             res.status(200).json({ message: 'Login successful!' });
//             console.log('login successfull'); 
//           });
//       });
//     } catch (err) {
//       console.error('Error during login:', err);
//       res.status(500).json({ error: 'An error occurred during login.' });
//     }
// });


router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required.' });
    }

    pool.getConnection((err, connection) => {
      if (err) {
        return res.status(500).json({ error: 'Database connection error.' });
      }

      const sql = `
        SELECT id, username, Email
        FROM students_table
        WHERE Email = ? AND Registrationnumber = ?
      `;

      connection.query(sql, [email, password], (err, results) => {
        connection.release();

        if (err) {
          return res.status(500).json({ error: 'Database query error.' });
        }

        if (results.length === 0) {
          return res.status(401).json({ error: 'Invalid credentials.' });
        }

        // const user = results[0];

        // // 🔐 create session
        // req.session.userId = 4;

        return res.status(200).json({
          message: 'Login successful'
        });
      });
    });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});



// profile route
router.get('/profile', (req, res) => {
  // if (!req.session.userId) {
  //   return res.status(401).json({ error: 'Unauthorized' });
  // }

  pool.getConnection((err, connection) => {
    if (err) {
      return res.status(500).json({ error: 'DB connection error' });
    }

    const sql = `
      SELECT id, username, Email
      FROM students_table
      WHERE id = "7"`;

    connection.query(sql, (err, results) => {
      connection.release();

      if (err) {
        return res.status(500).json({ error: 'Query error' });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      const user = results[0];

      res.json({
        username: user.username,
        email: user.Email
      });
    });
  });
});



module.exports = router;