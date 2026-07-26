/* ==========================================================
   MOMENTUM v2
   App Entry Point
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    init
);

function init() {

    console.log("Momentum Started");
    
    loadState();
     
    Theme.init();

    updateMonthTitle();

    Table.render();

    if (typeof Dashboard !== "undefined") {

        Dashboard.refresh();

    }

    if (typeof Analytics !== "undefined") {

    Analytics.refresh();

}

    registerEvents();

}

/* ==========================================================
   EVENT HANDLER
========================================================== */

function registerEvents() {

    console.log("Events Registered");

    const addBtn =
        document.getElementById("addHabitBtn");

    const modal =
        document.getElementById("habitModal");

    const saveBtn =
        document.getElementById("saveHabit");

    const cancelBtn =
        document.getElementById("cancelHabit");

    const habitName =
        document.getElementById("habitName");

    const habitIcon =
        document.getElementById("habitIcon");

    /* ==========================
       ADD HABIT
    ========================== */

    if (addBtn) {

        addBtn.addEventListener(
            "click",
            function () {

                modal.classList.remove("hidden");

            }
        );

    }

    if (cancelBtn) {

        cancelBtn.addEventListener(
            "click",
            function () {

                modal.classList.add("hidden");

            }
        );

    }

    if (saveBtn) {

        saveBtn.addEventListener(
            "click",
            function () {

                const name =
                    habitName.value.trim();

                const icon =
                    habitIcon.value.trim() || "✅";

                if (name === "") return;

                addHabitToStorage(
                    name,
                    icon
                );

                habitName.value = "";
                habitIcon.value = "";

                modal.classList.add("hidden");

                Table.refresh();

            }
        );

    }

    /* ==========================
       MONTH BUTTONS
    ========================== */

    const previous =
        document.getElementById("prevMonthBtn");

    if (previous) {

        previous.addEventListener(
            "click",
            previousMonth
        );

    }

    const next =
        document.getElementById("nextMonthBtn");

    if (next) {

        next.addEventListener(
            "click",
            nextMonth
        );

    }

    const todayBtn =
        document.getElementById("todayBtn");

    if (todayBtn) {

        todayBtn.addEventListener(
            "click",
            goToToday
        );

    }

    /* ==========================
       EXPORT
    ========================== */

    const exportBtn =
        document.getElementById("exportBtn");

    if (exportBtn) {

        exportBtn.addEventListener(
            "click",
            function () {

                download(
                    "momentum-backup.json",
                    JSON.stringify(
                        state,
                        null,
                        2
                    )
                );

            }
        );

    }

    /* ==========================
   SETTINGS DATA
========================== */


const settingsExport =
    document.getElementById(
        "settingsExport"
    );


if(settingsExport){

    settingsExport.addEventListener(
        "click",
        function(){

            download(
                "momentum-backup.json",
                JSON.stringify(
                    state,
                    null,
                    2
                )
            );


            if(typeof Toast !== "undefined"){

                Toast.success(
                    "Backup Exported"
                );

            }

        }
    );

}




const clearData =
    document.getElementById(
        "clearData"
    );


if(clearData){

    clearData.addEventListener(
        "click",
        function(){


            const confirmDelete =
                confirm(
                    "Are you sure? This will delete all habits permanently."
                );


            if(!confirmDelete){

                return;

            }



            localStorage.removeItem(
    "momentum_v2"
);


            location.reload();


        }
    );

}

    /* ==========================
       PAGE NAVIGATION
    ========================== */

    const dashboardNav =
    document.getElementById("dashboardNav");

const analyticsNav =
    document.getElementById("analyticsNav");

const settingsNav =
    document.getElementById("settingsNav");


if (dashboardNav) {

    dashboardNav.addEventListener(
        "click",
        () => showPage("dashboard")
    );

}


if (analyticsNav) {

    analyticsNav.addEventListener(
        "click",
        () => showPage("analytics")
    );

}


if (settingsNav) {

    settingsNav.addEventListener(
        "click",
        () => showPage("settings")
    );

}

}
/* ==========================================================
   MONTH CONTROL
========================================================== */

function updateMonthTitle() {

    const title =
        document.getElementById("monthTitle");

    if (title) {

        title.textContent =
            `${monthName(state.currentMonth)} ${state.currentYear}`;

    }

}

function previousMonth() {

    state.currentMonth--;

    if (state.currentMonth < 0) {

        state.currentMonth = 11;
        state.currentYear--;

    }

    updateMonthTitle();

    Table.refresh();

    if(typeof Analytics !== "undefined"){
        Analytics.refresh();
    }

}

function nextMonth() {

    state.currentMonth++;

    if (state.currentMonth > 11) {

        state.currentMonth = 0;
        state.currentYear++;

    }

    updateMonthTitle();

    Table.refresh();

    if(typeof Analytics !== "undefined"){
        Analytics.refresh();
    }

}

function goToToday() {

    const now = today();

    state.currentMonth = now.month;
    state.currentYear = now.year;

    updateMonthTitle();

    Table.refresh();

    if(typeof Analytics !== "undefined"){

        Analytics.refresh();

    }

}
/* ==========================================================
   PAGE NAVIGATION
========================================================== */

function showPage(page) {

    document
        .getElementById("dashboardPage")
        .classList.add("hidden");

    document
        .getElementById("analyticsPage")
        .classList.add("hidden");

    document
        .getElementById("settingsPage")
        .classList.add("hidden");

    document
        .getElementById("dashboardNav")
        .classList.remove("active");

    document
        .getElementById("analyticsNav")
        .classList.remove("active");

    document
        .getElementById("settingsNav")
        .classList.remove("active");

    switch (page) {

        case "dashboard":

            document
                .getElementById("dashboardPage")
                .classList.remove("hidden");

            document
                .getElementById("dashboardNav")
                .classList.add("active");

            break;

        case "analytics":

            document
                .getElementById("analyticsPage")
                .classList.remove("hidden");

            document
                .getElementById("analyticsNav")
                .classList.add("active");

            break;

        case "settings":

            document
                .getElementById("settingsPage")
                .classList.remove("hidden");

            document
                .getElementById("settingsNav")
                .classList.add("active");

            break;

    }

}