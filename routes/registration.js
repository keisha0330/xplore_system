const express = require('express');

const { pool } = require('../config/db');

const router = express.Router();

router.post('/registration', async (req, res) => {
    const { name, phonenumber, email,  registrationnumber } = req.body;

           
    try {
    
//     // Validate phonenumber id
//       const validatephonenumber = `SELECT * FROM users WHERE phonenumber = ?`;
//       const [contactResults] = await pool.promise().execute(validateContact, [contact]);
  
//       if (contactResults.length > 0) {
//         return res.status(400).json({ error: 'Phone number already registered.' });
//       }

//       // Check if the email already exists
//       const validateEmail = `SELECT * FROM users WHERE email = ?`;
//       const [emailResults] = await pool.promise().execute(validateEmail, [email]);
  
//       if (emailResults.length > 0) {
//         return res.status(400).json({ error: 'Email already registered.' });
//       }
  
       
//       // Hash the password
//       const hashedPassword = await bcrypt.hash(password, 10);
  
//       // Generate verification token
//       const verificationToken = crypto.randomBytes(20).toString('hex');
      
//       // Prepare the email
//       const transporter = nodemailer.createTransport({
//         host: 'smtp.gmail.com',
//         port: 465,
//         secure: true,
//         auth: {
//           user: process.env.SMTP_USER,
//           pass: process.env.SMTP_PASS,
//         },
//         connectionTimeout: 60000,
//         tls: {
//           rejectUnauthorized: false,
//         },
//       });
  
//       const mailOptions = {
//         from: 'no-reply@beyboss.com',
//         to: email,
//         subject: 'BeyBoss Account Verification',
//         html: `
//           <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; text-align: center;">
//             <h2 style="color: #007BFF; margin-bottom: 20px;">Welcome to BeyBos.</h2>
//             <p style="font-size: 16px;">Please click the button below to verify your email address:</p>
//             <a href="http://192.168.1.124:5000/activate/${verificationToken}"
//                style="
//                  display: inline-block;
//                  padding: 10px 20px;
//                  margin: 20px auto;
//                  color: #fff;
//                  background-color: #28a745;
//                  text-decoration: none;
//                  font-size: 16px;
//                  border-radius: 5px;
//                ">
//               Activate your account
//             </a>
//             <p style="font-size: 14px; color: #666;">If you didn't create an account, you can safely ignore this email.</p>
//           </div>
//         `,
//       };
  
//       async function sendEmailWithRetry(mailOptions, retries = 3) {
//         for (let attempt = 1; attempt <= retries; attempt++) {
//           try {
//             await transporter.sendMail(mailOptions);
//             return;
//           } catch (error) {
//             console.error(`Attempt ${attempt} failed:`, error);
//             if (attempt === retries) throw error;
//           }
//         }
//       }
  
//       await sendEmailWithRetry(mailOptions);
//   const role = 'student'; // Default role for new users
      // Insert the user into the database
      const insertQuery = `INSERT INTO  students_table (Username, Phonenumber, Email, Registrationnumber) VALUES (?, ?, ?, ?)`;
      await pool.promise().execute(insertQuery, [name, phonenumber, email,  registrationnumber]);
    
  
      res.status(200).json({ message: 'Registration successful!' });
    } catch (error) {
      console.error('Detailed error during registration:', {
        message: error.message,
        // stack: error.stack,
        // code: error.code,
      });
      res.status(500).json({ error: 'Could not complete registration due to a technical issue. Please try again later.' });
    }
  });

  module.exports = router;