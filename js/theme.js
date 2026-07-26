/* ==========================================================
   MOMENTUM v2
   Theme Controller
========================================================== */


const Theme = (() => {


    const storageKey = "momentum-theme";



    function init(){


        const saved =
            localStorage.getItem(storageKey);



        if(saved){

            set(saved);

        }
        else{

            set("dark");

        }


        register();

    }




    function set(mode){


        if(mode === "light"){

            document.body.classList.add("light-mode");

        }
        else{

            document.body.classList.remove("light-mode");

        }



        localStorage.setItem(
            storageKey,
            mode
        );



        updateButton(mode);


    }





    function toggle(){


        const isLight =
            document.body.classList.contains(
                "light-mode"
            );



        set(
            isLight ? "dark" : "light"
        );


    }





    function updateButton(mode){


    const settingsBtn =
        document.getElementById(
            "themeToggle"
        );


    const headerBtn =
        document.getElementById(
            "themeBtn"
        );



    if(settingsBtn){

        settingsBtn.innerHTML =
            mode === "light"
            ? "☀️ Light"
            : "🌙 Dark";

    }



    if(headerBtn){

        headerBtn.innerHTML =
            mode === "light"
            ? "☀️"
            : "🌙";

    }


}





    function register(){


    const settingsBtn =
        document.getElementById(
            "themeToggle"
        );

console.log("Settings button:", settingsBtn);

    const headerBtn =
        document.getElementById(
            "themeBtn"
        );

    console.log(
        "Theme buttons:",
        settingsBtn,
        headerBtn
    );

    if(settingsBtn){

        settingsBtn.addEventListener(
            "click",
            toggle
        );

    }



    if(headerBtn){

        headerBtn.addEventListener(
            "click",
            toggle
        );

    }


}





    return {

        init,

        set,

        toggle

    };


})();