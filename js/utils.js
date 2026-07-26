/* ==========================================================
   MOMENTUM v2
   Utility Functions
========================================================== */


/* ==========================
   Date Helpers
========================== */

function daysInMonth(year, month) {

    return new Date(
        year,
        month + 1,
        0
    ).getDate();

}


function monthName(month) {

    return new Date(
        2000,
        month,
        1
    ).toLocaleString(
        "default",
        {
            month:"long"
        }
    );

}


function weekdayName(year, month, day) {

    return new Date(
        year,
        month,
        day
    ).toLocaleString(
        "default",
        {
            weekday:"short"
        }
    );

}



/* ==========================
   Today's Date
========================== */

function today(){

    const d = new Date();

    return {

        day:d.getDate(),

        month:d.getMonth(),

        year:d.getFullYear()

    };

}



/* ==========================
   UUID
========================== */

function uuid(){

    return crypto.randomUUID();

}



/* ==========================
   Percentage
========================== */

function percentage(done,total){

    if(total === 0) return 0;

    return Math.round(
        (done / total) * 100
    );

}



/* ==========================
   Clamp
========================== */

function clamp(value,min,max){

    return Math.min(
        max,
        Math.max(
            min,
            value
        )
    );

}



/* ==========================
   Create Element
========================== */

function create(
    tag,
    className="",
    text=""
){

    const element =
        document.createElement(tag);


    if(className)
        element.className = className;


    if(text)
        element.textContent = text;


    return element;

}



/* ==========================
   SVG Progress Ring
========================== */

function progressRing(percent){

    const radius = 20;

    const circumference =
        2 * Math.PI * radius;


    const offset =
        circumference -
        (percent / 100) * circumference;


    return `

<div class="progress-ring">

<svg width="52" height="52">

<circle
class="progress-bg"
cx="26"
cy="26"
r="${radius}">
</circle>

<circle
class="progress-fill"
cx="26"
cy="26"
r="${radius}"
stroke-dasharray="${circumference}"
stroke-dashoffset="${offset}">
</circle>

</svg>

<div class="progress-text">

${percent}%

</div>

</div>

`;

}



/* ==========================
   Current Streak
========================== */

function calculateStreak(completed){

    if(!completed) return 0;

    let streak = 0;

    const now = today();

    let date = new Date(
        now.year,
        now.month,
        now.day
    );

    while(true){

        const key = dateKey(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        );

        if(completed[key]){

            streak++;

            date.setDate(
                date.getDate() - 1
            );

        }else{

            break;

        }

    }

    return streak;

}


/* ==========================
   Best Streak
========================== */

function calculateBestStreak(completed){

    if(!completed) return 0;

    const dates = Object.keys(completed)
        .filter(key => completed[key])
        .sort();

    if(dates.length === 0){
        return 0;
    }

    let best = 1;
    let current = 1;

    for(let i = 1; i < dates.length; i++){

        const previous = new Date(dates[i - 1]);
        const currentDate = new Date(dates[i]);

        const diff =
            (currentDate - previous) /
            (1000 * 60 * 60 * 24);

        if(diff === 1){

            current++;

        }else{

            best = Math.max(best, current);
            current = 1;

        }

    }

    return Math.max(best, current);

}


/* ==========================
   Export
========================== */

function download(filename,text){

    const a =
        document.createElement("a");


    a.href =
        "data:text/json;charset=utf-8," +
        encodeURIComponent(text);


    a.download =
        filename;


    a.click();

}



/* ==========================
   Date Key
========================== */

function dateKey(
    year,
    month,
    day
){

    return `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

}