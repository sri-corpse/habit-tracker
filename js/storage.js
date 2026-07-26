/* ==========================================================
   MOMENTUM v2
   Storage Manager
========================================================== */

const STORAGE_KEY = "momentum_v2";


let state = {

    currentMonth: new Date().getMonth(),

    currentYear: new Date().getFullYear(),

    habits: [],

    settings: {

        theme: "dark"

    }

};



/* ==========================================================
   SAMPLE HABITS
========================================================== */


function createStarterHabits() {


    return [

        createHabit(
            "Read 20 Pages",
            "📖",
            "#3B82F6"
        ),

        createHabit(
            "Workout",
            "💪",
            "#22C55E"
        ),

        createHabit(
            "Drink 2L Water",
            "💧",
            "#06B6D4"
        ),

        createHabit(
            "Meditate",
            "🧘",
            "#A855F7"
        )

    ];


}



/* ==========================================================
   CREATE HABIT
========================================================== */


function createHabit(
    name,
    icon,
    color
) {


    return {

        id: uuid(),

        name,

        icon,

        color,

        completed:{}

    };


}



/* ==========================================================
   SAVE
========================================================== */


function saveState(){

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
    );

}



/* ==========================================================
   LOAD
========================================================== */


function loadState(){


    const saved =
        localStorage.getItem(STORAGE_KEY);



    if(!saved){

        state.habits =
            createStarterHabits();

        saveState();

        return;

    }



    state =
        JSON.parse(saved);


}



/* ==========================================================
   ADD HABIT
========================================================== */


function addHabitToStorage(
    name,
    icon="✅",
    color="#22C55E"
){


    state.habits.push(

        createHabit(
            name,
            icon,
            color
        )

    );


    saveState();


}



/* ==========================================================
   DELETE HABIT
========================================================== */


function deleteHabit(id){


    state.habits =
        state.habits.filter(
            habit =>
            habit.id !== id
        );


    saveState();


}



/* ==========================================================
   DATE KEY
========================================================== */


function dateKey(
    year,
    month,
    day
){

    return `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

}



/* ==========================================================
   TOGGLE DAY
========================================================== */


function toggleDay(
    habitId,
    date
){


    const habit =
        state.habits.find(
            h => h.id === habitId
        );


    if(!habit) return;



    habit.completed[date] =
        !habit.completed[date];



    saveState();


}



/* ==========================================================
   UPDATE HABIT
========================================================== */


function updateHabit(
    id,
    values
){


    const habit =
        state.habits.find(
            h => h.id === id
        );


    if(!habit) return;



    Object.assign(
        habit,
        values
    );


    saveState();


}