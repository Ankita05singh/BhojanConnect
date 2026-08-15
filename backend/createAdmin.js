const bcrypt = require("bcrypt");
const db = require("./db");


// ==========================================
// ADMIN DETAILS
// ==========================================

const username = "admin";
const plainPassword = "admin123";


// ==========================================
// HASH PASSWORD
// ==========================================

async function createAdmin() {

    try {

        const hashedPassword =
            await bcrypt.hash(
                plainPassword,
                10
            );


        console.log(
            "Hashed password:",
            hashedPassword
        );


        // ==========================================
        // INSERT ADMIN
        // ==========================================

        const sql = `
            INSERT INTO users
            (username, password)
            VALUES (?, ?)
        `;


        db.query(
            sql,
            [
                username,
                hashedPassword
            ],

            (err, result) => {

                if (err) {

                    console.error(
                        "Error creating admin:",
                        err
                    );

                    return;

                }


                console.log(
                    "Admin created successfully!"
                );


                console.log(
                    "Username:",
                    username
                );

                console.log(
                    "Password:",
                    plainPassword
                );


                process.exit();

            }
        );

    }

    catch (error) {

        console.error(
            "Error:",
            error
        );

    }

}


createAdmin();