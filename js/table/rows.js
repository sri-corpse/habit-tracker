/* ==========================================================
   MOMENTUM v2
   Table Rows
========================================================== */

const TableRows = (() => {

    function render() {

        const tbody = document.createElement("tbody");

        if (state.habits.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan =
                daysInMonth(
                    state.currentYear,
                    state.currentMonth
                ) + 1;

            cell.className = "empty-table";

            cell.innerHTML = `
                <h3>No Habits Yet</h3>
                <p>Click "Add Habit" to begin.</p>
            `;

            row.appendChild(cell);
            tbody.appendChild(row);

            return tbody;
        }

        state.habits.forEach(habit => {
            tbody.appendChild(createRow(habit));
        });

        return tbody;
    }

    function createRow(habit) {

        const row = document.createElement("tr");

        row.dataset.id = habit.id;

        row.appendChild(createHabitCell(habit));

        const totalDays = daysInMonth(
            state.currentYear,
            state.currentMonth
        );

        for (let day = 1; day <= totalDays; day++) {

            row.appendChild(
                createDayCell(
                    habit,
                    day
                )
            );

        }

        return row;
    }

    function createHabitCell(habit) {

        const td = document.createElement("td");

        td.innerHTML = `

<div class="habit-info">

    <div class="habit-left">

        <div
            class="habit-icon"
            style="background:${habit.color};">

            ${habit.icon}

        </div>

        <div>

            <div class="habit-title">

                ${habit.name}

            </div>

            <div class="habit-sub">

                🔥 ${calculateStreak(habit.completed || {})} day streak

            </div>

        </div>

    </div>

    <div class="row-actions">

        <button
            class="action-btn edit-btn"
            onclick="Table.editHabit('${habit.id}')">

            ✏️

        </button>

        <button
            class="action-btn delete-btn"
            onclick="Table.removeHabit('${habit.id}')">

            🗑️

        </button>

    </div>

</div>

`;

        return td;
    }

    function createDayCell(habit, day) {

        const td = document.createElement("td");

        const button = document.createElement("button");

        button.className = "day-cell";

        const key = dateKey(
            state.currentYear,
            state.currentMonth,
            day
        );

        if (
            habit.completed &&
            habit.completed[key]
        ) {

            button.classList.add("completed");
            button.innerHTML = "✓";

        }

        button.onclick = () => {

            Table.toggle(
                habit.id,
                key
            );

        };

        td.appendChild(button);

        return td;
    }

    return {

        render

    };

})();