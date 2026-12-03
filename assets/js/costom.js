
document.addEventListener("DOMContentLoaded", function () {

    // 1. IGUDZIU MASYVAS

    const igudziai = [
        { pavadinimas: "AutoCAD projektavimas", busena: "Planuojama", xp: 40 },
        { pavadinimas: "PLC programavimas", busena: "Planuojama", xp: 50 },
        { pavadinimas: "Saulės elektrinės", busena: "Planuojama", xp: 60 },
        { pavadinimas: "Elektros schemų analizė", busena: "Mokomasi", xp: 50 },
        { pavadinimas: "Elektros matavimai", busena: "Mokomasi", xp: 40 },
        { pavadinimas: "Elektros sauga", busena: "Mokomasi", xp: 60 },
        { pavadinimas: "Elektrotechnikos pagrindai", busena: "Atlikta", xp: 40 },
        { pavadinimas: "Elektros instaliacija", busena: "Atlikta", xp: 60 }
    ];

    // 2. IGUDZIU KORTELIU ATVAIZDAVIMAS

    function atvaizduotiIgudzius() {

        const kategorijos = {
            "Planuojama": "planned-skills",
            "Mokomasi": "learning-skills",
            "Atlikta": "completed-skills"
        };

        Object.values(kategorijos).forEach(function (id) {
            document.getElementById(id).replaceChildren();
        });

        igudziai.forEach(function (igudis, indeksas) {

            const kortele = document.createElement("div");
            kortele.className = "skill-card";

            const pavadinimas = document.createElement("h4");
            pavadinimas.textContent = igudis.pavadinimas;

            const busena = document.createElement("span");
            busena.className = "skill-status";
            busena.textContent = igudis.busena;

            const xp = document.createElement("div");
            xp.className = "xp-points";
            xp.textContent = igudis.xp + " XP";

            const pasirinkimas = document.createElement("select");
            pasirinkimas.className = "form-select mt-3";

            ["Planuojama", "Mokomasi", "Atlikta"].forEach(function (statusas) {

                const option = document.createElement("option");
                option.value = statusas;
                option.textContent = statusas;

                if (statusas === igudis.busena) {
                    option.selected = true;
                }

                pasirinkimas.appendChild(option);
            });

            pasirinkimas.addEventListener("change", function () {
                pakeistiBusena(indeksas, pasirinkimas.value);
            });

            kortele.appendChild(pavadinimas);
            kortele.appendChild(busena);
            kortele.appendChild(xp);
            kortele.appendChild(pasirinkimas);

            document.getElementById(kategorijos[igudis.busena])
                .appendChild(kortele);
        });

        atnaujintiKategorijuSkaicius();
    }

    // 3. IGUDZIO BUSENOS PAKEITIMAS

    function pakeistiBusena(indeksas, naujaBusena) {

        igudziai[indeksas].busena = naujaBusena;

        atvaizduotiIgudzius();
        atnaujintiXP();
        atnaujintiStatistika();
    }

    // 4. XP, LYGIO IR RANGO SKAICIAVIMAS

    function atnaujintiXP() {

        const bendrasXP = igudziai
            .filter(igudis => igudis.busena === "Atlikta")
            .reduce((suma, igudis) => suma + igudis.xp, 0);

        let lygis;
        let rangas;

        if (bendrasXP >= 300) {
            lygis = 4;
            rangas = "Profesionalas";
        } else if (bendrasXP >= 150) {
            lygis = 3;
            rangas = "Specialistas";
        } else if (bendrasXP >= 50) {
            lygis = 2;
            rangas = "Praktikantas";
        } else {
            lygis = 1;
            rangas = "Pradedantysis";
        }

        document.getElementById("total-xp").textContent =
            bendrasXP + " XP";

        document.getElementById("current-level").textContent =
            lygis + " lygis";

        document.getElementById("current-rank").textContent =
            rangas;

        atnaujintiProgresoJuosta(bendrasXP, lygis);
    }

    // 5. PROGRESO JUOSTOS ATNAUJINIMAS

    function atnaujintiProgresoJuosta(xp, lygis) {

        const ribos = {
            1: [0, 50],
            2: [50, 150],
            3: [150, 300],
            4: [300, 300]
        };

        const pradzia = ribos[lygis][0];
        const pabaiga = ribos[lygis][1];

        let procentai;

        if (lygis === 4) {
            procentai = 100;
        } else {
            procentai = ((xp - pradzia) /
                (pabaiga - pradzia)) * 100;
        }

        procentai = Math.max(0, Math.min(100, procentai));

        document.getElementById("xp-progress-fill").style.width =
            procentai + "%";

        if (lygis === 4) {

            document.getElementById("xp-progress-text").textContent =
                xp + " XP – maksimalus lygis";

        } else {

            document.getElementById("xp-progress-text").textContent =
                xp + " / " + pabaiga + " XP";
        }

        const footer = document.querySelector(".xp-progress-footer");

        if (lygis === 4) {

            footer.children[0].textContent = "4 lygis";
            footer.children[1].textContent = "Pasiektas maksimalus lygis";

        } else {

            footer.children[0].textContent = lygis + " lygis";

            footer.children[1].textContent =
                "Liko " + (pabaiga - xp) +
                " XP iki " + (lygis + 1) + " lygio";
        }
    }

    // 6. IGUDZIU STATISTIKOS ATNAUJINIMAS

    function atnaujintiStatistika() {

        const viso = igudziai.length;

        const atlikta = igudziai.filter(function (igudis) {
            return igudis.busena === "Atlikta";
        }).length;

        const procentai = viso === 0
            ? 0
            : Math.round((atlikta / viso) * 100);

        const statistikosElementai =
            document.querySelectorAll(".skills-stat-value");

        statistikosElementai[0].textContent = viso;
        statistikosElementai[1].textContent = atlikta;
        statistikosElementai[2].textContent = procentai + "%";

        atnaujintiKategorijuSkaicius();
    }

    // 7. KATEGORIJU SKAICIU ATNAUJINIMAS

    function atnaujintiKategorijuSkaicius() {

        document.getElementById("planned-count").textContent =
            igudziai.filter(i => i.busena === "Planuojama").length;

        document.getElementById("learning-count").textContent =
            igudziai.filter(i => i.busena === "Mokomasi").length;

        document.getElementById("completed-count").textContent =
            igudziai.filter(i => i.busena === "Atlikta").length;
    }

    // 8. PRADINIS MODULIO ATVAIZDAVIMAS

    atvaizduotiIgudzius();
    atnaujintiXP();
    atnaujintiStatistika();

    // 9. VERTINIMO SLANKIKLIU ATNAUJINIMAS

    const vertinimai = [
        { input: "vertinimas1", output: "reiksme1" },
        { input: "vertinimas2", output: "reiksme2" },
        { input: "vertinimas3", output: "reiksme3" }
    ];

    vertinimai.forEach(function (item) {

        const slankiklis = document.getElementById(item.input);
        const reiksme = document.getElementById(item.output);

        if (slankiklis && reiksme) {

            slankiklis.addEventListener("input", function () {
                reiksme.textContent = slankiklis.value;
            });
        }
    });

    // 10. KONTAKTU FORMOS FUNKCIONALUMAS

    const forma = document.querySelector(".php-email-form");
    const siustiMygtukas = document.getElementById("siusti");

    if (forma && siustiMygtukas) {

        function tikrintiForma() {
            siustiMygtukas.disabled = !forma.checkValidity();
        }

        forma.addEventListener("input", tikrintiForma);
        forma.addEventListener("change", tikrintiForma);

        tikrintiForma();
    }

    // 11. KONTAKTU FORMOS DUOMENU APDOROJIMAS

    if (forma) {

        forma.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!forma.checkValidity()) {
                forma.reportValidity();
                return;
            }

            const formosDuomenys = {
                vardas: forma.elements["vardas"].value,
                pavarde: forma.elements["pavarde"].value,
                email: forma.elements["email"].value,
                telefonas: forma.elements["telefonas"].value,
                adresas: forma.elements["adresas"].value,
                vertinimas1: forma.elements["vertinimas1"].value,
                vertinimas2: forma.elements["vertinimas2"].value,
                vertinimas3: forma.elements["vertinimas3"].value
            };

            const vidurkis = (
                Number(formosDuomenys.vertinimas1) +
                Number(formosDuomenys.vertinimas2) +
                Number(formosDuomenys.vertinimas3)
            ) / 3;

            formosDuomenys.vidurkis = vidurkis.toFixed(2);

            console.log("Formos duomenys:");
            console.log(formosDuomenys);

            const rezultatas =
                document.getElementById("formos-rezultatas");

            if (!rezultatas) {
                console.error("Nerastas formos rezultatų elementas!");
                return;
            }

            rezultatas.replaceChildren();

            const antraste = document.createElement("h3");
            antraste.textContent = "Jūsų pateikti duomenys:";
            rezultatas.appendChild(antraste);

            const laukai = [
                ["Vardas", formosDuomenys.vardas],
                ["Pavardė", formosDuomenys.pavarde],
                ["El. paštas", formosDuomenys.email],
                ["Tel. Numeris", formosDuomenys.telefonas],
                ["Adresas", formosDuomenys.adresas],
                ["Vertinimas 1", formosDuomenys.vertinimas1],
                ["Vertinimas 2", formosDuomenys.vertinimas2],
                ["Vertinimas 3", formosDuomenys.vertinimas3]
            ];

            laukai.forEach(function (laukas) {

                const eilute = document.createElement("p");
                const pavadinimas = document.createElement("strong");

                pavadinimas.textContent = laukas[0] + ": ";

                eilute.appendChild(pavadinimas);
                eilute.appendChild(
                    document.createTextNode(laukas[1])
                );

                rezultatas.appendChild(eilute);
            });

            const vidurkioRezultatas = document.createElement("h3");

            vidurkioRezultatas.textContent =
                formosDuomenys.vardas + " " +
                formosDuomenys.pavarde + ": " +
                formosDuomenys.vidurkis;

            rezultatas.appendChild(vidurkioRezultatas);
        });
    }

});

