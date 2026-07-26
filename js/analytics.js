/* ==========================================================
   MOMENTUM v2
   Analytics Engine
========================================================== */


const Analytics = (() => {


    function calculate(){


        let totalPossible = 0;

        let totalCompleted = 0;


        const habits = state.habits;



        habits.forEach(habit => {


            const completed =
                Object.values(
                    habit.completed
                )
                .filter(Boolean)
                .length;



            totalCompleted += completed;



            totalPossible +=
                new Date(
                    state.currentYear,
                    state.currentMonth + 1,
                    0
                ).getDate();



        });



        const percentage =
            totalPossible === 0
            ? 0
            : Math.round(
                (totalCompleted / totalPossible) * 100
            );



        return {

            percentage,

            totalHabits:
                habits.length,

            totalCompleted

        };


    }





    function getHabitRanking(){


        return state.habits

            .map(habit => {


                const completed =
                    Object.values(
                        habit.completed
                    )
                    .filter(Boolean)
                    .length;



                const days =
                    new Date(
                        state.currentYear,
                        state.currentMonth + 1,
                        0
                    ).getDate();



                return {

                        name:
                            habit.name,

                        icon:
                            habit.icon,

                        color:
                            habit.color,

                        completion:
                        Math.round(
                            (completed / days) * 100
                        )


                };


            })


            .sort(
                (a,b)=>
                b.completion -
                a.completion
            );


    }





    function refresh(){


        const data =
            calculate();



        const completion =
            document.getElementById(
                "analyticsCompletion"
            );


        const habits =
            document.getElementById(
                "analyticsHabits"
            );


        const completed =
            document.getElementById(
                "analyticsCompleted"
            );



        if(completion){

            completion.textContent =
                data.percentage + "%";

        }



        /* ==========================
           OVERALL CIRCLE
        ========================== */


        const circle =
            document.getElementById(
                "completionCircle"
            );


        if(circle){


            const offset =
                345 -
                (
                    345 *
                    data.percentage /
                    100
                );


            circle.style.strokeDashoffset =
                offset;


        }





        if(habits){

            habits.textContent =
                data.totalHabits;

        }




        if(completed){

            completed.textContent =
                data.totalCompleted;

        }




        renderRanking();

    



    }






    function renderRanking(){


    const svg =
        document.getElementById(
            "habitRings"
        );


    const legend =
        document.getElementById(
            "habitLegend"
        );


    const center =
        document.getElementById(
            "ringOverall"
        );



    if(!svg)
        return;



    const ranking =
        getHabitRanking();



    if(ranking.length === 0)
        return;



    svg.innerHTML = "";

    legend.innerHTML = "";



    let total = 0;



    ranking.forEach(habit=>{


        total += habit.completion;


    });



    const overall =
        Math.round(
            total / ranking.length
        );



    if(center){

        center.textContent =
            overall + "%";

    }



    const colors = [

        "#8B5CF6",
        "#3B82F6",
        "#22C55E",
        "#F59E0B",
        "#EF4444"

    ];



    ranking.forEach((habit,index)=>{



        const radius =
            120 - (index * 25);



        const circumference =
            2 * Math.PI * radius;



        const offset =
            circumference -
            (
                circumference *
                habit.completion /
                100
            );



        svg.innerHTML += `


        <circle

            class="ring-bg"

            cx="150"

            cy="150"

            r="${radius}">

        </circle>



        <circle

            class="ring-circle"

            cx="150"

            cy="150"

            r="${radius}"

            stroke="${colors[index]}"

            stroke-dasharray="${circumference}"

            stroke-dashoffset="${offset}">

        </circle>


        `;



        legend.innerHTML += `


        <div class="legend-item">


            <div

            class="legend-color"

            style="background:${colors[index]}">

            </div>


            <span>

            ${habit.icon}
            ${habit.name}
            ${habit.completion}%

            </span>


        </div>


        `;


    });



}





    return {


        refresh,

        calculate,

        getHabitRanking


    };



})();