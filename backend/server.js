require('dotenv').config();
const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());
// ==========================================
// JWT AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticateToken(req, res, next) {

    const authHeader = req.headers["authorization"];

    // Check if token exists
    if (!authHeader) {

        return res.status(401).json({
            message: "Access denied. Please login."
        });

    }

    // Format:
    // Bearer TOKEN

    const token = authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({
            message: "Token missing."
        });

    }

    // Verify token

    jwt.verify(
        token,
        process.env.JWT_SECRET,
        (err, user) => {

            if (err) {

                return res.status(403).json({
                    message: "Invalid or expired token."
                });

            }

            // Store user information
            // inside request

            req.user = user;

            next();

        }
    );

}


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.send("BhojanConnect Backend is Running!");

});


// ==========================================
// GET ALL MENU
// ==========================================

app.get("/api/menu", (req, res) => {

    const sql = "SELECT * FROM menu";

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json({

                message: "Database error"

            });

        }

        res.json(result);

    });

});


// ==========================================
// ADD / UPDATE MENU
// ==========================================

app.post(
    "/api/menu",
    authenticateToken,
    (req, res) => {

    const {
        day,
        breakfast,
        lunch,
        dinner
    } = req.body;


    // Check if all fields are provided

    if (
        !day ||
        !breakfast ||
        !lunch ||
        !dinner
    ) {

        return res.status(400).json({

            message: "All fields are required"

        });

    }


    const sql = `
        INSERT INTO menu
        (day, breakfast, lunch, dinner)

        VALUES (?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE

        breakfast = VALUES(breakfast),
        lunch = VALUES(lunch),
        dinner = VALUES(dinner)
    `;


    db.query(
        sql,
        [
            day,
            breakfast,
            lunch,
            dinner
        ],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message: "Database error"

                });

            }


            res.json({

                message:
                    `${day} menu updated successfully`

            });

        }
    );

});
// ==========================================
// ADD FEEDBACK
// ==========================================

app.post("/api/feedback", (req, res) => {

    const {
        name,
        rating,
        message
    } = req.body;


    // Check required fields

    if (
        !name ||
        !rating ||
        !message
    ) {

        return res.status(400).json({

            message: "All fields are required"

        });

    }


    // Validate rating

    if (rating < 1 || rating > 5) {

        return res.status(400).json({

            message: "Rating must be between 1 and 5"

        });

    }


    const sql = `
        INSERT INTO feedback
        (name, rating, message)
        VALUES (?, ?, ?)
    `;


    db.query(
        sql,
        [
            name,
            rating,
            message
        ],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message: "Database error"

                });

            }


            res.json({

                message:
                    "Thank you for your feedback!"

            });

        }
    );

});
// ==========================================
// GET ALL FEEDBACK
// ==========================================

app.get(
    "/api/feedback",
    authenticateToken,
    (req, res) => {

        const sql = `
            SELECT *
            FROM feedback
            ORDER BY created_at DESC
        `;

        db.query(
            sql,
            (err, result) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({

                        message:
                            "Database error"

                    });

                }

                res.json(result);

            }
        );

    }
);
// ==========================================
// DELETE FEEDBACK
// ==========================================

app.delete(
    "/api/feedback/:id",
    authenticateToken,
    (req, res) => {

    const id = req.params.id;

    if (!id) {

        return res.status(400).json({

            message: "Feedback ID is required"

        });

    }


    const sql =
        "DELETE FROM feedback WHERE id = ?";


    db.query(
        sql,
        [id],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message: "Database error"

                });

            }


            if (result.affectedRows === 0) {

                return res.status(404).json({

                    message: "Feedback not found"

                });

            }


            res.json({

                message:
                    "Feedback deleted successfully"

            });

        }
    );

});

// ==========================================
// OWNER LOGIN
// ==========================================

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


app.post("/api/login", (req, res) => {

    const {
        username,
        password
    } = req.body;


    // Check fields

    if (!username || !password) {

        return res.status(400).json({

            message:
                "Username and password are required"

        });

    }


    // Find user

    const sql = `
        SELECT *
        FROM users
        WHERE username = ?
    `;


    db.query(
        sql,
        [username],

        async (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({

                    message:
                        "Database error"

                });

            }


            // User doesn't exist

            if (result.length === 0) {

                return res.status(401).json({

                    message:
                        "Invalid username or password"

                });

            }


            const user = result[0];


            // Compare password

            const passwordMatch =
                await bcrypt.compare(
                    password,
                    user.password
                );


            if (!passwordMatch) {

                return res.status(401).json({

                    message:
                        "Invalid username or password"

                });

            }


            // Create JWT

            const token =
                jwt.sign(

                    {
                        id: user.id,
                        username: user.username
                    },

                    process.env.JWT_SECRET,

                    {
                        expiresIn: "1h"
                    }

                );


            res.json({

                message:
                    "Login successful",

                token: token

            });

        }

    );

});

// ==========================================
// START SERVER
// ==========================================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});