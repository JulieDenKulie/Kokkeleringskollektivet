fetch('./widgets/header/header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;

        let menyknappEl = document.getElementById("menyikon");
        menyknappEl.addEventListener("click", droppNed);

        // lukker dropdownmeny når man trykker på skjermen
        function lukkMeny() {
            if (!event.target.matches('#menyikon')) {
                if (document.getElementById("menyikon").src.match("./bilder/bestikkryss.png")) {
                    document.getElementById("dropdown-container").style.display = "none";
                    document.getElementById("menyikon").src = "./bilder/menyikon.png";
                }
            }
        };

        // gjør dropdown-elementene synlige og endrer meny-ikon når menyknappen trykkes
        function droppNed(){
            document.getElementById("dropdown-container").style.display = "block";
            // endrer menyknapp når man trykker på den
            if (document.getElementById("menyikon").src.match("./bilder/menyikon.png")){
                document.getElementById("menyikon").src = "./bilder/bestikkryss.png";
            } else {
                document.getElementById("menyikon").src = "./bilder/menyikon.png";
                document.getElementById("dropdown-container").style.display = "none";
            }
            finnDropdownHoyde()
        };

        // endrer høyde på dropdown basert på skjermhøyde
        function finnDropdownHoyde(){
            let headerHoyde = document.querySelector("header").offsetHeight
            let skjermplass = window.innerHeight - headerHoyde;
            let r = document.querySelector(':root');
            let antallLenker = 0
            let hoyde_dropdown = 0
            for (let lenke of document.getElementsByClassName("dropdown-element")) {
                antallLenker += 1
                hoyde_dropdown += lenke.getBoundingClientRect().height
            }
            if (skjermplass < hoyde_dropdown){
                // gjør dropdownhøyden til gjenværende høyde på skjermen om den er lengre, slik at man kan scrolle
                r.style.setProperty('--hoyde_dropdown', skjermplass);
            } else {
                r.style.setProperty('--hoyde_dropdown', hoyde_dropdown);
            }
        }

        window.addEventListener("resize", finnDropdownHoyde);
        window.addEventListener("click", lukkMeny);
    });

