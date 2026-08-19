// ======================================================
// BHOJANCONNECT - OWNER DASHBOARD
// ======================================================


// ======================================================
// CHECK OWNER LOGIN
// ======================================================

const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "login.html";
}


// ======================================================
// GLOBAL MENU OBJECT
// ======================================================

let menu = {};


// ======================================================
// GET HTML ELEMENTS
// ======================================================

const daySelect = document.getElementById("day");

const breakfastInput =
    document.getElementById("breakfast");

const lunchInput =
    document.getElementById("lunch");

const dinnerInput =
    document.getElementById("dinner");

const updateMenuBtn =
    document.getElementById("updateMenuBtn");

const message =
    document.getElementById("message");


// ======================================================
// PREVIEW ELEMENTS
// ======================================================

const previewDay =
    document.getElementById("previewDay");

const previewBreakfast =
    document.getElementById("previewBreakfast");

const previewLunch =
    document.getElementById("previewLunch");

const previewDinner =
    document.getElementById("previewDinner");


// ======================================================
// TODAY'S MENU ELEMENTS
// OPTIONAL
// ======================================================

const todayBreakfast =
    document.getElementById("todayBreakfast");

const todayLunch =
    document.getElementById("todayLunch");

const todayDinner =
    document.getElementById("todayDinner");


// ======================================================
// FEEDBACK ELEMENTS
// ======================================================

const feedbackList =
    document.getElementById("feedbackList");

const totalFeedback =
    document.getElementById("totalFeedback");

const averageRating =
    document.getElementById("averageRating");


// ======================================================
// DAYS
// ======================================================

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];


// ======================================================
// GET TODAY
// ======================================================

const today =
    days[new Date().getDay()];

console.log("Today is:", today);


// ======================================================
// LOAD MENU FROM MYSQL
// ======================================================

async function loadMenu() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/menu"
        );

        if (!response.ok) {

            throw new Error(
                "Failed to load menu"
            );

        }

        const data =
            await response.json();

        console.log(
            "Menu from MySQL:",
            data
        );


        // ==============================================
        // CONVERT ARRAY INTO OBJECT
        // ==============================================

        menu = {};

        data.forEach(function(item) {

            menu[item.day] = {

                breakfast:
                    item.breakfast,

                lunch:
                    item.lunch,

                dinner:
                    item.dinner

            };

        });


        console.log(
            "Menu object:",
            menu
        );


        // ==============================================
        // SHOW SELECTED DAY
        // ==============================================

        showSelectedDay();


        // ==============================================
        // SHOW TODAY'S MENU
        // Only if today's elements exist in HTML
        // ==============================================

        showTodayMenu();

    }

    catch (error) {

        console.error(
            "Error loading menu:",
            error
        );

        if (message) {

            message.textContent =
                "Unable to load menu.";

            message.style.color =
                "red";

        }

    }

}


// ======================================================
// SHOW SELECTED DAY
// ======================================================

function showSelectedDay() {

    if (!daySelect) {
        return;
    }


    const selectedDay =
        daySelect.value;


    const food =
        menu[selectedDay];


    console.log(
        "Selected day:",
        selectedDay
    );


    console.log(
        "Selected menu:",
        food
    );


    // ==================================================
    // MENU DOES NOT EXIST
    // ==================================================

    if (!food) {

        if (breakfastInput)
            breakfastInput.value = "";

        if (lunchInput)
            lunchInput.value = "";

        if (dinnerInput)
            dinnerInput.value = "";


        updatePreview(
            selectedDay,
            "No menu available",
            "No menu available",
            "No menu available"
        );

        return;

    }


    // ==================================================
    // PUT DATABASE DATA INTO INPUTS
    // ==================================================

    if (breakfastInput)
        breakfastInput.value =
            food.breakfast;

    if (lunchInput)
        lunchInput.value =
            food.lunch;

    if (dinnerInput)
        dinnerInput.value =
            food.dinner;


    // ==================================================
    // UPDATE PREVIEW
    // ==================================================

    updatePreview(
        selectedDay,
        food.breakfast,
        food.lunch,
        food.dinner
    );

}


// ======================================================
// UPDATE PREVIEW
// ======================================================

function updatePreview(
    day,
    breakfast,
    lunch,
    dinner
) {

    if (previewDay) {

        previewDay.textContent =
            day;

    }


    if (previewBreakfast) {

        previewBreakfast.textContent =
            breakfast;

    }


    if (previewLunch) {

        previewLunch.textContent =
            lunch;

    }


    if (previewDinner) {

        previewDinner.textContent =
            dinner;

    }

}


// ======================================================
// SHOW TODAY'S MENU
// ======================================================

function showTodayMenu() {

    console.log(
        "Loading today's menu for:",
        today
    );


    const food =
        menu[today];


    console.log(
        "Today's food:",
        food
    );


    // ==================================================
    // IMPORTANT:
    // Your current owner.html does NOT have these
    // elements. Therefore we safely stop here.
    // ==================================================

    if (
        !todayBreakfast &&
        !todayLunch &&
        !todayDinner
    ) {

        console.log(
            "Today's menu section is not present in owner.html"
        );

        return;

    }


    // ==================================================
    // NO MENU
    // ==================================================

    if (!food) {

        if (todayBreakfast)
            todayBreakfast.textContent =
                "No menu available";

        if (todayLunch)
            todayLunch.textContent =
                "No menu available";

        if (todayDinner)
            todayDinner.textContent =
                "No menu available";

        return;

    }


    // ==================================================
    // DISPLAY TODAY'S FOOD
    // ==================================================

    if (todayBreakfast)
        todayBreakfast.textContent =
            food.breakfast;

    if (todayLunch)
        todayLunch.textContent =
            food.lunch;

    if (todayDinner)
        todayDinner.textContent =
            food.dinner;


    console.log(
        "Today's menu displayed successfully"
    );

}


// ======================================================
// DAY CHANGE EVENT
// ======================================================

if (daySelect) {

    daySelect.addEventListener(
        "change",
        function() {

            console.log(
                "Day changed:",
                daySelect.value
            );


            if (message) {

                message.textContent = "";

            }


            showSelectedDay();

        }
    );

}


// ======================================================
// UPDATE MENU
// ======================================================

if (updateMenuBtn) {

    updateMenuBtn.addEventListener(
        "click",
        async function() {


            // ==========================================
            // GET VALUES
            // ==========================================

            const day =
                daySelect.value;


            const breakfast =
                breakfastInput.value.trim();


            const lunch =
                lunchInput.value.trim();


            const dinner =
                dinnerInput.value.trim();


            console.log(
                "Updating menu:",
                {
                    day,
                    breakfast,
                    lunch,
                    dinner
                }
            );


            // ==========================================
            // VALIDATION
            // ==========================================

            if (
                !day ||
                !breakfast ||
                !lunch ||
                !dinner
            ) {

                if (message) {

                    message.textContent =
                        "Please fill all menu fields.";

                    message.style.color =
                        "red";

                }

                return;

            }


            // ==========================================
            // DISABLE BUTTON
            // ==========================================

            updateMenuBtn.disabled =
                true;

            updateMenuBtn.textContent =
                "Updating...";


            // ==========================================
            // DATA TO SEND
            // ==========================================

            const menuData = {

                day: day,

                breakfast:
                    breakfast,

                lunch:
                    lunch,

                dinner:
                    dinner

            };


            console.log(
                "Sending menu:",
                menuData
            );


            try {


                // ======================================
                // SEND TO BACKEND
                // ======================================

                const response =
                    await fetch(
                        "http://localhost:5000/api/menu",
                        {

                            method: "POST",

                            headers: {

                                "Content-Type":
                                    "application/json",

                                "Authorization":
                                    "Bearer " + token

                            },

                            body:
                                JSON.stringify(
                                    menuData
                                )

                        }
                    );


                // ======================================
                // GET SERVER RESPONSE
                // ======================================

                const result =
                    await response.json();


                console.log(
                    "Server response:",
                    result
                );


                // ======================================
                // SUCCESS
                // ======================================

                if (response.ok) {


                    // Update local object

                    menu[day] = {

                        breakfast:
                            breakfast,

                        lunch:
                            lunch,

                        dinner:
                            dinner

                    };


                    // Update preview

                    updatePreview(
                        day,
                        breakfast,
                        lunch,
                        dinner
                    );


                    // Update today's section
                    // if it exists

                    if (day === today) {

                        showTodayMenu();

                    }


                    // Success message

                    if (message) {

                        message.textContent =
                            result.message ||
                            `${day} menu updated successfully`;

                        message.style.color =
                            "green";

                    }


                    console.log(
                        "Menu updated successfully!"
                    );

                }


                // ======================================
                // ERROR FROM SERVER
                // ======================================

                else {

                    if (message) {

                        message.textContent =
                            result.message ||
                            "Unable to update menu.";

                        message.style.color =
                            "red";

                    }


                    console.error(
                        "Server error:",
                        result
                    );

                }

            }


            catch (error) {

                console.error(
                    "Update menu error:",
                    error
                );


                if (message) {

                    message.textContent =
                        "Unable to connect to the server.";

                    message.style.color =
                        "red";

                }

            }


            // ==========================================
            // ENABLE BUTTON
            // ==========================================

            updateMenuBtn.disabled =
                false;

            updateMenuBtn.textContent =
                "Update Menu";

        }
    );

}


// ======================================================
// LOAD CUSTOMER FEEDBACK
// ======================================================

async function loadFeedback() {


    // If feedback container doesn't exist,
    // don't continue

    if (!feedbackList) {

        return;

    }


    try {


        console.log(
            "Loading customer feedback..."
        );


        const response =
            await fetch(
                "http://localhost:5000/api/feedback",
                {

                    method: "GET",

                    headers: {

                        "Authorization":
                            "Bearer " + token

                    }

                }
            );


        // ==============================================
        // CHECK RESPONSE
        // ==============================================

        if (!response.ok) {


            if (response.status === 401 ||
                response.status === 403) {

                console.error(
                    "Owner authentication failed."
                );


                feedbackList.innerHTML = `

                    <p class="no-feedback">

                        Session expired.
                        Please login again.

                    </p>

                `;


                return;

            }


            throw new Error(
                "Failed to load feedback"
            );

        }


        const feedback =
            await response.json();


        console.log(
            "Feedback from MySQL:",
            feedback
        );


        // ==============================================
        // CLEAR OLD FEEDBACK
        // ==============================================

        feedbackList.innerHTML = "";


        // ==============================================
        // UPDATE TOTAL FEEDBACK
        // ==============================================

        if (totalFeedback) {

            totalFeedback.textContent =
                feedback.length;

        }


        // ==============================================
        // CALCULATE AVERAGE RATING
        // ==============================================

        if (feedback.length > 0) {


            let totalRating = 0;


            feedback.forEach(
                function(item) {

                    totalRating +=
                        Number(item.rating);

                }
            );


            const average =
                totalRating /
                feedback.length;


            if (averageRating) {

                averageRating.textContent =
                    average.toFixed(1) + " ⭐";

            }

        }

        else {

            if (averageRating) {

                averageRating.textContent =
                    "0.0 ⭐";

            }

        }


        // ==============================================
        // NO FEEDBACK
        // ==============================================

        if (feedback.length === 0) {

            feedbackList.innerHTML = `

                <p class="no-feedback">

                    No feedback available yet.

                </p>

            `;

            return;

        }


        // ==============================================
        // DISPLAY FEEDBACK
        // ==============================================

        feedback.forEach(
            function(item) {


                // ======================================
                // CREATE CARD
                // ======================================

                const card =
                    document.createElement(
                        "div"
                    );


                card.classList.add(
                    "feedback-card"
                );


                // ======================================
                // NAME
                // ======================================

                const name =
                    document.createElement(
                        "h3"
                    );

                name.textContent =
                    item.name || "Anonymous";


                // ======================================
                // RATING
                // ======================================

                const rating =
                    document.createElement(
                        "div"
                    );

                rating.classList.add(
                    "feedback-rating"
                );


                let stars = "";


                for (
                    let i = 1;
                    i <= 5;
                    i++
                ) {

                    if (
                        i <= Number(item.rating)
                    ) {

                        stars += "★";

                    }

                    else {

                        stars += "☆";

                    }

                }


                rating.textContent =
                    stars;


                // ======================================
                // MESSAGE
                // ======================================

                const text =
                    document.createElement(
                        "p"
                    );

                text.classList.add(
                    "feedback-text"
                );

                text.textContent =
                    `"${item.message || ""}"`;


                // ======================================
                // DATE
                // ======================================

                const dateElement =
                    document.createElement(
                        "p"
                    );

                dateElement.classList.add(
                    "feedback-date"
                );


                if (item.created_at) {

                    dateElement.textContent =
                        new Date(
                            item.created_at
                        ).toLocaleDateString(
                            "en-IN",
                            {

                                day: "numeric",

                                month: "short",

                                year: "numeric"

                            }
                        );

                }


                // ======================================
                // ADD ELEMENTS TO CARD
                // ======================================

                card.appendChild(name);

                card.appendChild(rating);

                card.appendChild(text);

                card.appendChild(
                    dateElement
                );


                // ======================================
                // ADD CARD TO PAGE
                // ======================================

                feedbackList.appendChild(
                    card
                );

            }
        );

    }


    catch (error) {

        console.error(
            "Error loading feedback:",
            error
        );


        feedbackList.innerHTML = `

            <p class="no-feedback">

                Unable to load feedback.

            </p>

        `;

    }

}


// ======================================================
// LOGOUT
// ======================================================

function logout() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "ownerLoggedIn"
    );


    window.location.href =
        "login.html";

}


// ======================================================
// START APPLICATION
// ======================================================

console.log(
    "BhojanConnect Owner Dashboard started"
);


loadMenu();

loadFeedback();