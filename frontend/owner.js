// ==========================================
// CHECK OWNER LOGIN
// ==========================================

const token = localStorage.getItem("token");


if (!token) {

    window.location.href = "login.html";

}


// ==========================================
// GLOBAL MENU OBJECT
// ==========================================

let menu = {};


// ==========================================
// GET ELEMENTS
// ==========================================

const daySelect =
    document.getElementById("day");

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


// Preview

const previewDay =
    document.getElementById("previewDay");

const previewBreakfast =
    document.getElementById("previewBreakfast");

const previewLunch =
    document.getElementById("previewLunch");

const previewDinner =
    document.getElementById("previewDinner");


// ==========================================
// LOAD MENU
// ==========================================

async function loadMenu() {

    try {

        const response =
            await fetch(
                "http://localhost:5000/api/menu"
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load menu"
            );

        }


        const data =
            await response.json();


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
            "Menu:",
            menu
        );


        showSelectedDay();

        showTodayMenu();

    }

    catch (error) {

        console.error(
            "Menu error:",
            error
        );


        message.textContent =
            "Unable to load menu.";

        message.style.color =
            "red";

    }

}


// ==========================================
// SHOW SELECTED DAY
// ==========================================

function showSelectedDay() {

    const day =
        daySelect.value;

    const food =
        menu[day];


    if (!food) {

        breakfastInput.value = "";

        lunchInput.value = "";

        dinnerInput.value = "";

        previewDay.textContent =
            day;

        previewBreakfast.textContent =
            "No menu available";

        previewLunch.textContent =
            "No menu available";

        previewDinner.textContent =
            "No menu available";

        return;

    }


    breakfastInput.value =
        food.breakfast;

    lunchInput.value =
        food.lunch;

    dinnerInput.value =
        food.dinner;


    updatePreview(
        day,
        food.breakfast,
        food.lunch,
        food.dinner
    );

}


// ==========================================
// PREVIEW
// ==========================================

function updatePreview(
    day,
    breakfast,
    lunch,
    dinner
) {

    previewDay.textContent =
        day;

    previewBreakfast.textContent =
        breakfast;

    previewLunch.textContent =
        lunch;

    previewDinner.textContent =
        dinner;

}


// ==========================================
// TODAY'S MENU
// ==========================================

function showTodayMenu() {

    const days = [

        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"

    ];


    const today =
        days[new Date().getDay()];


    const food =
        menu[today];


    const todayDay =
        document.getElementById(
            "todayDay"
        );

    const todayBreakfast =
        document.getElementById(
            "todayBreakfast"
        );

    const todayLunch =
        document.getElementById(
            "todayLunch"
        );

    const todayDinner =
        document.getElementById(
            "todayDinner"
        );


    if (!todayDay) {

        return;

    }


    todayDay.textContent =
        today;


    if (!food) {

        todayBreakfast.textContent =
            "Not available";

        todayLunch.textContent =
            "Not available";

        todayDinner.textContent =
            "Not available";

        return;

    }


    todayBreakfast.textContent =
        food.breakfast;

    todayLunch.textContent =
        food.lunch;

    todayDinner.textContent =
        food.dinner;

}


// ==========================================
// DAY CHANGE
// ==========================================

daySelect.addEventListener(
    "change",
    function() {

        message.textContent = "";

        showSelectedDay();

    }
);


// ==========================================
// UPDATE MENU
// ==========================================

updateMenuBtn.addEventListener(
    "click",
    async function() {


        const day =
            daySelect.value;

        const breakfast =
            breakfastInput.value.trim();

        const lunch =
            lunchInput.value.trim();

        const dinner =
            dinnerInput.value.trim();


        // Validation

        if (
            !day ||
            !breakfast ||
            !lunch ||
            !dinner
        ) {

            message.textContent =
                "Please fill all menu fields.";

            message.style.color =
                "red";

            return;

        }


        const menuData = {

            day: day,

            breakfast: breakfast,

            lunch: lunch,

            dinner: dinner

        };


        updateMenuBtn.disabled =
            true;

        updateMenuBtn.textContent =
            "Updating...";


        try {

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


            const result =
                await response.json();


            if (
                response.status === 401 ||
                response.status === 403
            ) {

                logout();

                return;

            }


            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Unable to update menu"
                );

            }


            // Update local object

            menu[day] = {

                breakfast:
                    breakfast,

                lunch:
                    lunch,

                dinner:
                    dinner

            };


            updatePreview(
                day,
                breakfast,
                lunch,
                dinner
            );


            showTodayMenu();


            message.textContent =
                result.message ||
                "Menu updated successfully!";

            message.style.color =
                "green";


        }

        catch (error) {

            console.error(
                error
            );


            message.textContent =
                error.message ||
                "Unable to connect to server.";

            message.style.color =
                "red";

        }


        updateMenuBtn.disabled =
            false;

        updateMenuBtn.textContent =
            "Update Menu";

    }
);


// ==========================================
// LOAD FEEDBACK
// ==========================================

async function loadFeedback() {

    const feedbackList =
        document.getElementById(
            "feedbackList"
        );


    try {

        const response =
            await fetch(
                "http://localhost:5000/api/feedback",
                {

                    headers: {

                        "Authorization":
                            "Bearer " + token

                    }

                }
            );


        if (
            response.status === 401 ||
            response.status === 403
        ) {

            logout();

            return;

        }


        const feedback =
            await response.json();


        feedbackList.innerHTML = "";


        // ==========================================
        // STATISTICS
        // ==========================================

        const total =
            feedback.length;


        let totalRating = 0;


        feedback.forEach(function(item) {

            totalRating +=
                Number(item.rating);

        });


        const average =
            total > 0
                ? (totalRating / total).toFixed(1)
                : "0.0";


        const totalFeedback =
            document.getElementById(
                "totalFeedback"
            );


        const averageRating =
            document.getElementById(
                "averageRating"
            );


        if (totalFeedback) {

            totalFeedback.textContent =
                total;

        }


        if (averageRating) {

            averageRating.textContent =
                average + " ⭐";

        }


        // ==========================================
        // NO FEEDBACK
        // ==========================================

        if (feedback.length === 0) {

            feedbackList.innerHTML = `

                <div class="no-feedback">

                    <h3>No feedback yet</h3>

                    <p>
                        Customer feedback will
                        appear here.
                    </p>

                </div>

            `;

            return;

        }


        // ==========================================
        // CREATE FEEDBACK CARDS
        // ==========================================

        feedback.forEach(function(item) {


            let stars = "";


            for (
                let i = 1;
                i <= 5;
                i++
            ) {

                if (
                    i <=
                    Number(item.rating)
                ) {

                    stars += "★";

                }

                else {

                    stars += "☆";

                }

            }


            const date =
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


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "feedback-card";


            card.innerHTML = `

                <div class="feedback-top">

                    <div>

                        <h3>
                            ${item.name}
                        </h3>

                        <div
                            class="feedback-rating"
                        >
                            ${stars}
                        </div>

                    </div>

                    <button
                        class="delete-btn"
                        onclick="deleteFeedback(${item.id})"
                    >
                        🗑️ Delete
                    </button>

                </div>

                <p class="feedback-text">
                    "${item.message}"
                </p>

                <p class="feedback-date">
                    ${date}
                </p>

            `;


            feedbackList.appendChild(
                card
            );

        });

    }

    catch (error) {

        console.error(
            "Feedback error:",
            error
        );


        feedbackList.innerHTML = `

            <p class="no-feedback">
                Unable to load feedback.
            </p>

        `;

    }

}


// ==========================================
// DELETE FEEDBACK
// ==========================================

async function deleteFeedback(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this feedback?"
        );


    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(
                `http://localhost:5000/api/feedback/${id}`,
                {

                    method: "DELETE",

                    headers: {

                        "Authorization":
                            "Bearer " + token

                    }

                }
            );


        const result =
            await response.json();


        if (
            response.status === 401 ||
            response.status === 403
        ) {

            logout();

            return;

        }


        if (!response.ok) {

            alert(
                result.message ||
                "Unable to delete feedback."
            );

            return;

        }


        alert(
            "Feedback deleted successfully!"
        );


        loadFeedback();

    }

    catch (error) {

        console.error(
            "Delete feedback error:",
            error
        );


        alert(
            "Unable to connect to server."
        );

    }

}


// ==========================================
// LOGOUT
// ==========================================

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


// ==========================================
// START
// ==========================================

loadMenu();

loadFeedback();