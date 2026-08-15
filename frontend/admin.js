const API_URL =
    "http://localhost:5000/api/menu";


const day =
    document.getElementById("day");

const breakfast =
    document.getElementById("breakfast");

const lunch =
    document.getElementById("lunch");

const dinner =
    document.getElementById("dinner");

const updateBtn =
    document.getElementById("updateBtn");

const message =
    document.getElementById("message");

const menuList =
    document.getElementById("menuList");


// ==========================================
// LOAD MENU FROM MYSQL
// ==========================================

async function loadMenu() {

    try {

        const response =
            await fetch(API_URL);

        const data =
            await response.json();


        displayMenu(data);

        loadSelectedDay(data);

    }

    catch (error) {

        console.error(error);

        menuList.innerHTML =
            "<p>Unable to load menu.</p>";

    }

}


// ==========================================
// DISPLAY CURRENT MENU
// ==========================================

function displayMenu(data) {

    menuList.innerHTML = "";


    data.forEach(function(item) {

        const div =
            document.createElement("div");

        div.classList.add("menu-day");


        div.innerHTML = `

            <h3>${item.day}</h3>

            <p>
                🌅 <strong>Breakfast:</strong>
                ${item.breakfast}
            </p>

            <p>
                ☀️ <strong>Lunch:</strong>
                ${item.lunch}
            </p>

            <p>
                🌙 <strong>Dinner:</strong>
                ${item.dinner}
            </p>

        `;


        menuList.appendChild(div);

    });

}


// ==========================================
// LOAD SELECTED DAY INTO FORM
// ==========================================

function loadSelectedDay(data) {

    const selectedDay =
        day.value;


    const item =
        data.find(function(menuItem) {

            return menuItem.day === selectedDay;

        });


    if (item) {

        breakfast.value =
            item.breakfast;

        lunch.value =
            item.lunch;

        dinner.value =
            item.dinner;

    }

}


// ==========================================
// CHANGE DAY
// ==========================================

day.addEventListener(
    "change",
    function() {

        loadMenu();

    }
);


// ==========================================
// UPDATE MENU
// ==========================================

updateBtn.addEventListener(
    "click",
    async function() {


        const menuData = {

            day: day.value,

            breakfast:
                breakfast.value.trim(),

            lunch:
                lunch.value.trim(),

            dinner:
                dinner.value.trim()

        };


        if (
            !menuData.breakfast ||
            !menuData.lunch ||
            !menuData.dinner
        ) {

            message.textContent =
                "Please fill all fields.";

            message.style.color =
                "red";

            return;

        }


        try {

            const response =
                await fetch(
                    API_URL,
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(
                                menuData
                            )

                    }
                );


            const result =
                await response.json();


            if (response.ok) {

                message.textContent =
                    result.message;

                message.style.color =
                    "green";


                // Refresh menu

                loadMenu();

            }

            else {

                message.textContent =
                    result.message;

                message.style.color =
                    "red";

            }

        }

        catch (error) {

            console.error(error);

            message.textContent =
                "Unable to update menu.";

            message.style.color =
                "red";

        }

    }
);


// ==========================================
// INITIAL LOAD
// ==========================================

loadMenu();