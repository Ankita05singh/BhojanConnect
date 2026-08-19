require("dotenv").config();

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const db = require("./db");

const app = express();


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());


// ==========================================
// JWT SECRET
// ==========================================

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    console.error("ERROR: JWT_SECRET is missing in .env file");
}


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.send("BhojanConnect Backend is Running!");

});


// ==========================================
// AUTHENTICATION MIDDLEWARE
// ==========================================

function authenticateToken(req, res, next) {

    const authHeader =
        req.headers["authorization"];

    console.log(
        "Authorization header:",
        authHeader
    );


    // Check if token exists

    if (!authHeader) {

        return res.status(401).json({

            message: "Authentication token missing"

        });

    }


    // Expected format:
    // Bearer TOKEN

    const parts =
        authHeader.split(" ");


    if (
        parts.length !== 2 ||
        parts[0] !== "Bearer"
    ) {

        return res.status(401).json({

            message:
                "Invalid authorization format"

        });

    }


    const token = parts[1];


    // Verify token

    jwt.verify(
        token,
        JWT_SECRET,
        (err, user) => {

            if (err) {

                console.log(
                    "JWT verification error:",
                    err.message
                );

                return res.status(403).json({

                    message:
                        "Invalid or expired token"

                });

            }


            console.log(
                "Authenticated user:",
                user
            );


            req.user = user;

            next();

        }
    );

}


// ==========================================
// GET ALL MENU
// PUBLIC ROUTE
// ==========================================

app.get(
    "/api/menu",
    (req, res) => {

        const sql =
            "SELECT * FROM menu";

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
// ADD / UPDATE MENU
// OWNER ONLY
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


        console.log(
            "Menu update request:",
            req.body
        );


        // Check fields

        if (
            !day ||
            !breakfast ||
            !lunch ||
            !dinner
        ) {

            return res.status(400).json({

                message:
                    "All fields are required"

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

                        message:
                            "Database error"

                    });

                }


                res.json({

                    message:
                        `${day} menu updated successfully`

                });

            }
        );

    }
);


// ==========================================
// ADD FEEDBACK
// PUBLIC ROUTE
// ==========================================

app.post(
    "/api/feedback",
    (req, res) => {

        const {
            name,
            rating,
            message
        } = req.body;


        console.log(
            "Feedback received:",
            req.body
        );


        // Validate fields

        if (
            !name ||
            !rating ||
            !message
        ) {

            return res.status(400).json({

                message:
                    "All fields are required"

            });

        }


        // Validate rating

        if (
            rating < 1 ||
            rating > 5
        ) {

            return res.status(400).json({

                message:
                    "Rating must be between 1 and 5"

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

                        message:
                            "Database error"

                    });

                }


                res.json({

                    message:
                        "Thank you for your feedback!"

                });

            }
        );

    }
);


// ==========================================
// GET ALL FEEDBACK
// OWNER ONLY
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
// START SERVER
// ==========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});