/* ==========================================================
   MOMENTUM v2
   Dashboard + Analytics
========================================================== */

const Dashboard = (() => {


    function refresh(){

        updateOverall();

        updateToday();

        updateCurrentStreak();

        updateBestStreak();

        updateAnalytics();

    }



    /* ==========================
       OVERALL COMPLETION
    ========================== */


    function updateOverall(){

        let completed = 0;

        let total = 0;


        const days =
            daysInMonth(
                state.currentYear,
                state.currentMonth
            );


        state.habits.forEach(habit=>{


            total += days;


            for(
                let day = 1;
                day <= days;
                day++
            ){


                const key =
                    dateKey(
                        state.currentYear,
                        state.currentMonth,
                        day
                    );


                if(
                    habit.completed &&
                    habit.completed[key]
                ){

                    completed++;

                }

            }


        });



        const percent =
            percentage(
                completed,
                total
            );


        const element =
            document.getElementById(
                "overallCompletion"
            );


        if(element){

            element.textContent =
                percent + "%";

        }

    }





    /* ==========================
       TODAY PROGRESS
    ========================== */


    function updateToday(){


        const now =
            today();


        const key =
            dateKey(
                now.year,
                now.month,
                now.day
            );


        let completed = 0;



        state.habits.forEach(habit=>{


            if(
                habit.completed &&
                habit.completed[key]
            ){

                completed++;

            }


        });



        const element =
            document.getElementById(
                "todayProgress"
            );


        if(element){

            element.textContent =
                `${completed} / ${state.habits.length}`;

        }


    }





    /* ==========================
       CURRENT STREAK
    ========================== */


    function updateCurrentStreak(){


        let current = 0;


        state.habits.forEach(habit=>{


            current =
                Math.max(
                    current,
                    calculateStreak(
                        habit.completed
                    )
                );


        });



        const element =
            document.getElementById(
                "currentStreak"
            );


        if(element){

            element.textContent =
                current;

        }


    }





    /* ==========================
       BEST STREAK
    ========================== */


    function updateBestStreak(){


        let best = 0;


        state.habits.forEach(habit=>{


            best =
                Math.max(
                    best,
                    calculateBestStreak(
                        habit.completed
                    )
                );


        });



        const element =
            document.getElementById(
                "bestStreak"
            );


        if(element){

            element.textContent =
                best;

        }


    }





    /* ==========================
       ANALYTICS
    ========================== */


    function updateAnalytics(){


        let totalCompleted = 0;

        let totalPossible = 0;


        let bestHabit = "-";

        let bestPercent = 0;



        const days =
            daysInMonth(
                state.currentYear,
                state.currentMonth
            );



        const ranking = [];



        state.habits.forEach(habit=>{


            let done = 0;



            for(
                let day = 1;
                day <= days;
                day++
            ){


                const key =
                    dateKey(
                        state.currentYear,
                        state.currentMonth,
                        day
                    );


                if(
                    habit.completed &&
                    habit.completed[key]
                ){

                    done++;

                }


            }



            totalCompleted += done;

            totalPossible += days;



            const percent =
                percentage(
                    done,
                    days
                );



            ranking.push({

                name:habit.name,

                percent

            });



            if(percent > bestPercent){

                bestPercent = percent;

                bestHabit = habit.name;

            }



        });




        ranking.sort(
            (a,b)=>
            b.percent-a.percent
        );




        const overall =
            percentage(
                totalCompleted,
                totalPossible
            );




        const completion =
            document.getElementById(
                "analyticsCompletion"
            );


        if(completion){

            completion.textContent =
                overall + "%";

        }



        const habits =
            document.getElementById(
                "analyticsHabits"
            );


        if(habits){

            habits.textContent =
                state.habits.length;

        }




        const completed =
            document.getElementById(
                "analyticsCompleted"
            );


        if(completed){

            completed.textContent =
                totalCompleted;

        }





        const best =
            document.getElementById(
                "analyticsBest"
            );


        if(best){

            best.textContent =
                bestHabit;

        }





        const rankingDiv =
            document.getElementById(
                "habitRanking"
            );



        if(rankingDiv){


            rankingDiv.innerHTML = "";



            ranking.forEach(
                (habit,index)=>{


                rankingDiv.innerHTML += `


<div class="rank-item">


    <div class="rank-info">


        <div class="rank-name">

            ${index+1}. ${habit.name}

        </div>



        <div class="rank-bar">


            <div 
            class="rank-fill"
            style="width:${habit.percent}%">

            </div>


        </div>


    </div>



    <div class="rank-percent">

        ${habit.percent}%

    </div>


</div>


`;

            });


        }


    }





    return {

        refresh

    };


})();