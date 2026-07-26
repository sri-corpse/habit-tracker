/* ==========================================================
   MOMENTUM v2
   Table Header
========================================================== */

const TableHeader = (() => {

    function render() {

        const thead = document.createElement("thead");
        const row = document.createElement("tr");

        // Habit column
        const habit = document.createElement("th");
        habit.textContent = "Habit";
        row.appendChild(habit);

        const totalDays = daysInMonth(
            state.currentYear,
            state.currentMonth
        );

        const todayDate = today();

        for (let day = 1; day <= totalDays; day++) {

            const th = document.createElement("th");

            const wrapper = document.createElement("div");
            wrapper.className = "day-header";

            const weekday = document.createElement("div");
            weekday.className = "day-name";
            weekday.textContent = weekdayName(
                state.currentYear,
                state.currentMonth,
                day
            );

            const number = document.createElement("div");
            number.className = "day-number";
            number.textContent = day;

            wrapper.appendChild(weekday);
            wrapper.appendChild(number);

            th.appendChild(wrapper);

            // Highlight today
            if (
                todayDate.year === state.currentYear &&
                todayDate.month === state.currentMonth &&
                todayDate.day === day
            ) {
                th.classList.add("today-column");
            }

            row.appendChild(th);
        }

        thead.appendChild(row);

        return thead;
    }

    return {
        render
    };

})();