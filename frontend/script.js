let menu = {};


// ==========================================
// GET MENU FROM BACKEND
// ==========================================

async function loadMenu() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/menu"
        );

        const data = await response.json();


        // Convert database data into menu object

        data.forEach(function(item) {

            menu[item.day] = {

                breakfast: item.breakfast,

                lunch: item.lunch,

                dinner: item.dinner

            };

        });


        console.log(
            "Menu from MySQL:",
            menu
        );


        // After menu is loaded,
        // display today's menu

        showTodayMenu();

        showDayMenu(today);

    }

    catch (error) {

        console.error(
            "Error loading menu:",
            error
        );

    }

}


// ==========================================
// DAYS
// ==========================================

const days = [

    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"

];


// ==========================================
// GET TODAY'S DAY
// ==========================================

const today =
    days[new Date().getDay()];


// ==========================================
// CURRENT DATE
// ==========================================

const currentDate =
    new Date().toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );


document.getElementById(
    "currentDate"
).textContent = currentDate;


// ==========================================
// TODAY'S MENU
// ==========================================

function showTodayMenu() {

    const food = menu[today];


    if (!food) {

        console.log(
            "Today's menu not found"
        );

        return;

    }


    document.getElementById(
        "todayBreakfast"
    ).textContent =
        food.breakfast;


    document.getElementById(
        "todayLunch"
    ).textContent =
        food.lunch;


    document.getElementById(
        "todayDinner"
    ).textContent =
        food.dinner;

}


// ==========================================
// CREATE DAY BUTTONS
// ==========================================

const dayButtons =
    document.getElementById(
        "dayButtons"
    );


days.forEach(function(day) {

    const button =
        document.createElement(
            "button"
        );


    button.textContent = day;


    button.classList.add(
        "day-btn"
    );


    button.addEventListener(
        "click",
        function() {

            showDayMenu(day);

        }
    );


    dayButtons.appendChild(
        button
    );

});


// ==========================================
// SHOW SELECTED DAY MENU
// ==========================================

function showDayMenu(day) {

    const food = menu[day];


    if (!food) {

        console.log(
            "Menu not found for " + day
        );

        return;

    }


    document.getElementById(
        "selectedDay"
    ).textContent = day;


    document.getElementById(
        "weeklyBreakfast"
    ).textContent =
        food.breakfast;


    document.getElementById(
        "weeklyLunch"
    ).textContent =
        food.lunch;


    document.getElementById(
        "weeklyDinner"
    ).textContent =
        food.dinner;


    // ==========================================
    // ACTIVE DAY BUTTON
    // ==========================================

    const buttons =
        document.querySelectorAll(
            ".day-btn"
        );


    buttons.forEach(function(button) {

        button.classList.remove(
            "active"
        );


        if (
            button.textContent === day
        ) {

            button.classList.add(
                "active"
            );

        }

    });

}


// ==========================================
// STAR RATING
// ==========================================

let rating = 0;


function setRating(value) {

    rating = value;


    const stars =
        document.querySelectorAll(
            ".stars span"
        );


    stars.forEach(
        function(star, index) {

            if (index < value) {

                star.classList.add(
                    "active"
                );

            }

            else {

                star.classList.remove(
                    "active"
                );

            }

        }
    );


    console.log(
        "Selected rating:",
        rating
    );

}


// ==========================================
// FEEDBACK FORM
// ==========================================

const feedbackForm =
    document.getElementById(
        "feedbackForm"
    );


if (feedbackForm) {

    feedbackForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();


            console.log(
                "Feedback form submitted"
            );


            // ==========================================
            // GET INPUT ELEMENTS
            // ==========================================

            const nameInput =
                document.getElementById(
                    "name"
                );


            const feedbackInput =
                document.getElementById(
                    "feedbackText"
                );


            console.log(
                "Name element:",
                nameInput
            );


            console.log(
                "Feedback element:",
                feedbackInput
            );


            // ==========================================
            // CHECK ELEMENTS
            // ==========================================

            if (
                !nameInput ||
                !feedbackInput
            ) {

                console.error(
                    "Name or feedback element not found!"
                );

                return;

            }


            // ==========================================
            // GET VALUES
            // ==========================================

            const name =
                String(
                    nameInput.value || ""
                ).trim();


            const feedback =
                String(
                    feedbackInput.value || ""
                ).trim();


            console.log(
                "Name:",
                name
            );


            console.log(
                "Feedback:",
                feedback
            );


            console.log(
                "Rating:",
                rating
            );


            // ==========================================
            // CHECK RATING
            // ==========================================

            if (rating === 0) {

                alert(
                    "Please select a rating."
                );

                return;

            }


            // ==========================================
            // CHECK NAME AND FEEDBACK
            // ==========================================

            if (
                !name ||
                !feedback
            ) {

                alert(
                    "Please fill all fields."
                );

                return;

            }


            // ==========================================
            // CREATE FEEDBACK OBJECT
            // ==========================================

            const feedbackData = {

                name: name,

                rating: rating,

                message: feedback

            };


            console.log(
                "Sending feedback:",
                feedbackData
            );


            // ==========================================
            // SEND FEEDBACK TO BACKEND
            // ==========================================

            try {

                const response =
                    await fetch(
                        "http://localhost:5000/api/feedback",
                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json"

                            },

                            body:
                                JSON.stringify(
                                    feedbackData
                                )

                        }
                    );


                console.log(
                    "Response status:",
                    response.status
                );


                // ==========================================
                // GET SERVER RESPONSE
                // ==========================================

                const result =
                    await response.json();


                console.log(
                    "Server response:",
                    result
                );


                // ==========================================
                // SUCCESS
                // ==========================================

                if (response.ok) {

                    const messageElement =
                        document.getElementById(
                            "feedbackMessage"
                        );


                    if (messageElement) {

                        messageElement.textContent =
                            result.message;


                        messageElement.style.color =
                            "green";

                    }


                    // ==========================================
                    // CLEAR FORM
                    // ==========================================

                    feedbackForm.reset();


                    // ==========================================
                    // RESET RATING
                    // ==========================================

                    rating = 0;


                    // ==========================================
                    // REMOVE ACTIVE STARS
                    // ==========================================

                    document
                        .querySelectorAll(
                            ".stars span"
                        )
                        .forEach(
                            function(star) {

                                star.classList.remove(
                                    "active"
                                );

                            }
                        );


                    console.log(
                        "Feedback submitted successfully!"
                    );

                }


                // ==========================================
                // SERVER ERROR
                // ==========================================

                else {

                    console.error(
                        "Server error:",
                        result
                    );


                    alert(
                        result.message ||
                        "Something went wrong."
                    );

                }

            }


            // ==========================================
            // NETWORK ERROR
            // ==========================================

            catch (error) {

                console.error(
                    "Feedback error:",
                    error
                );


                alert(
                    "Unable to connect to the server."
                );

            }

        }
    );

}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

function toggleMenu() {

    document
        .getElementById(
            "navLinks"
        )
        .classList.toggle(
            "show"
        );

}


// ==========================================
// START APPLICATION
// ==========================================

loadMenu();