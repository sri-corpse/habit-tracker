/* ==========================================================
   MOMENTUM v2
   Table Controller
========================================================== */

const Table = (() => {

    const containerId = "habitTable";

    function container() {

        return document.getElementById(containerId);

    }

    function render(scrollPosition = 0) {

        const root = container();

        if (!root) return;

        root.innerHTML = "";

        const wrapper = create(
            "div",
            "habit-table-container fade-in"
        );

        const table = create(
            "table",
            "habit-table"
        );

        table.appendChild(
            TableHeader.render()
        );

        table.appendChild(
            TableRows.render()
        );

        wrapper.appendChild(table);

        root.appendChild(wrapper);

        // Restore horizontal scroll
        wrapper.scrollLeft = scrollPosition;

    }

    function refresh() {

        let scrollPosition = 0;

        const oldWrapper =
            document.querySelector(".habit-table-container");

        if (oldWrapper) {

            scrollPosition = oldWrapper.scrollLeft;

        }

        render(scrollPosition);

        if (typeof Dashboard !== "undefined") {

            Dashboard.refresh();

        }

    }

    function toggle(habitId, dateKeyValue) {

        toggleDay(
            habitId,
            dateKeyValue
        );

        refresh();

    }

    function removeHabit(id) {

        if (!confirm("Delete this habit?")) {

            return;

        }

        deleteHabit(id);

        refresh();

        if (typeof Toast !== "undefined") {

            Toast.success("Habit Deleted");

        }

    }

    function editHabit(id) {

        const habit = state.habits.find(
            h => h.id === id
        );

        if (!habit) return;

        const name = prompt(
            "Habit Name",
            habit.name
        );

        if (!name) return;

        updateHabit(
            id,
            {
                name
            }
        );

        refresh();

        if (typeof Toast !== "undefined") {

            Toast.success("Habit Updated");

        }

    }

    function addHabit() {

        const name = prompt("Habit Name");

        if (!name) return;

        addHabitToStorage(name);

        refresh();

        if (typeof Toast !== "undefined") {

            Toast.success("Habit Added");

        }

    }

    return {

        render,

        refresh,

        toggle,

        removeHabit,

        editHabit,

        addHabit

    };

})();