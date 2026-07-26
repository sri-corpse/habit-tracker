/* ==========================================================
   MOMENTUM v2
   Toast Notifications
========================================================== */

const Toast = (() => {

    let container = null;

    function init() {

        container = document.getElementById("toastContainer");

        if (!container) {

            container = document.createElement("div");

            container.id = "toastContainer";

            container.style.position = "fixed";
            container.style.top = "20px";
            container.style.right = "20px";
            container.style.zIndex = "9999";
            container.style.display = "flex";
            container.style.flexDirection = "column";
            container.style.gap = "10px";

            document.body.appendChild(container);

        }

    }

    function show(message, type = "success") {

        if (!container) init();

        const toast = document.createElement("div");

        toast.className = "toast toast-enter";

        toast.style.minWidth = "250px";
        toast.style.padding = "14px 18px";
        toast.style.borderRadius = "12px";
        toast.style.color = "#fff";
        toast.style.fontWeight = "600";
        toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";
        toast.style.backdropFilter = "blur(10px)";

        switch (type) {

            case "success":
                toast.style.background = "#22c55e";
                break;

            case "error":
                toast.style.background = "#ef4444";
                break;

            case "warning":
                toast.style.background = "#f59e0b";
                break;

            default:
                toast.style.background = "#3b82f6";

        }

        toast.textContent = message;

        container.appendChild(toast);

        setTimeout(() => {

            toast.classList.remove("toast-enter");
            toast.classList.add("toast-exit");

            setTimeout(() => {

                toast.remove();

            }, 350);

        }, 2500);

    }

    function success(message) {

        show(message, "success");

    }

    function error(message) {

        show(message, "error");

    }

    function warning(message) {

        show(message, "warning");

    }

    return {

        success,
        error,
        warning,
        show

    };

})();