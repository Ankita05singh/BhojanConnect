// ==========================================
// LOGIN FORM
// ==========================================

const loginForm =
    document.getElementById("loginForm");


const loginBtn =
    document.getElementById("loginBtn");


const loginMessage =
    document.getElementById("loginMessage");


// ==========================================
// LOGIN
// ==========================================

loginForm.addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();


        const username =
            document
                .getElementById("username")
                .value
                .trim();


        const password =
            document
                .getElementById("password")
                .value;


        if (!username || !password) {

            loginMessage.textContent =
                "Please enter username and password.";

            loginMessage.style.color =
                "red";

            return;

        }


        // Disable button

        loginBtn.disabled = true;

        loginBtn.textContent =
            "Logging in...";


        try {

            const response =
                await fetch(
                    "http://localhost:5000/api/login",
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify({

                                username:
                                    username,

                                password:
                                    password

                            })

                    }
                );


            const result =
                await response.json();


            console.log(
                "Login response:",
                result
            );


            if (response.ok) {

                // Save JWT

                localStorage.setItem(
                    "token",
                    result.token
                );


                localStorage.setItem(
                    "ownerLoggedIn",
                    "true"
                );


                loginMessage.textContent =
                    "Login successful!";

                loginMessage.style.color =
                    "green";


                // Go to dashboard

                setTimeout(
                    function() {

                        window.location.href =
                            "owner.html";

                    },
                    500
                );

            }

            else {

                loginMessage.textContent =
                    result.message;

                loginMessage.style.color =
                    "red";

            }

        }

        catch (error) {

            console.error(
                "Login error:",
                error
            );


            loginMessage.textContent =
                "Unable to connect to server.";

            loginMessage.style.color =
                "red";

        }


        loginBtn.disabled = false;

        loginBtn.textContent =
            "Login";

    }
);