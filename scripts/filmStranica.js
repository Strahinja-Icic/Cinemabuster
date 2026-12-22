import { Termin } from '../module.js'
import { filmovi } from '../filmovi.js'

let film = filmovi[parseInt(sessionStorage.getItem("Izabranfilm"))];

console.log("Izabran id filma: " + sessionStorage.getItem("Izabranfilm"));
console.log(film);

let filmSlika = document.getElementById("filmImage");
let filmIme = document.getElementById("filmName");
let filmGodina = document.getElementById("filmYear");
let filmDrzava = document.getElementById("filmCountry");
let filmZanr = document.getElementById("filmGenre");
let filmOGIme = document.getElementById("filmOGTitle");
let filmReditelji = document.getElementById("filmDirectors");

let filmOpis = document.getElementById("filmDescription");

let filmTermini = document.getElementById("filmAppointments");


function NemaDostupnihProjekcija() {
    filmTermini.innerHTML = "";

    let h2 = document.createElement("h2");

    h2.className = "whiteText";
    h2.innerHTML = "Nema dostupnih projekcija.";

    filmTermini.appendChild(h2);
}

setTimeout(function () {
    filmSlika.src = film.slika;
    filmIme.innerHTML = film.ime;
    filmGodina.innerHTML = film.godina;
    filmDrzava.innerHTML = film.zemlja;
    filmZanr.innerHTML = film.zanr;
    filmOGIme.innerHTML = film.ogNaslov;
    filmOpis.innerHTML = film.opis;

    if (film.reditelji != null && film.reditelji.length > 0) {
        filmReditelji.innerHTML = "";

        for (let i = 0; i < film.reditelji.length; i++) {
            filmReditelji.innerHTML += film.reditelji[i];

            if (i != film.reditelji.length - 1)
                filmReditelji.innerHTML += ', ';
        }
    }

    if (film.termini != null && film.termini.length > 0 && film.stranica != "uskoro") {
        // Na uskoro stranici se podrazumeva da nema termina
        let elementi = document.querySelectorAll(".filmDate");  // Sklanjamo sve elemente sa klasom filmDate pre nego sto krenemo sa unosenje termina za film

        for (let i = 0; i < elementi.length; i++) {
            elementi[i].remove();
        }

        let dostupniTermini = film.termini.slice(); // Kreiramo duplikat niza termina

        console.log(dostupniTermini);
        // Uklanjamo sve termine cija godina je manja od trenutne godine
        while (
            dostupniTermini[Termin.NadjiNajranijiTermin(dostupniTermini)].datum.getFullYear() < new Date().getFullYear()    // Poredimo godinu najranijeg termina i trenutnu godinu
        ) {
            dostupniTermini.splice(
                Termin.NadjiNajranijiTermin(dostupniTermini),
                1
            );

            if (dostupniTermini.length == 0)    // Ako se desi da uklonimo sve termine stavljamo da nema dostupnih projekcija za film
            {
                NemaDostupnihProjekcija();
                return;
            }
        }


        // Uklanjamo sve termine cija godina je veca od trenutne godine
        while (
            dostupniTermini[Termin.NadjiNajkasnijiTermin(dostupniTermini)].datum.getFullYear() > new Date().getFullYear()    // Poredimo godinu najranijeg termina i trenutnu godinu
        ) {
            dostupniTermini.splice(
                Termin.NadjiNajkasnijiTermin(dostupniTermini),
                1
            );

            if (dostupniTermini.length == 0)
            {
                NemaDostupnihProjekcija();
                return;
            }
        }


        console.log(dostupniTermini);

        let daniUNedelji = ["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"];

        while (dostupniTermini.length > 0) {
            // Kreiranje redova
            let najranijiTermin = dostupniTermini[Termin.NadjiNajranijiTermin(dostupniTermini)];

            let filmDatum = document.createElement("div");
            filmDatum.className = "filmDate";

            let h2 = document.createElement("h2");
            h2.innerHTML = `${daniUNedelji[najranijiTermin.datum.getDay()]} ${najranijiTermin.datum.getDate()}.${najranijiTermin.datum.getMonth() + 1}.${najranijiTermin.datum.getFullYear()}.`;

            console.log(h2.innerHTML);
            filmDatum.appendChild(h2);

            let filmVremena = document.createElement("div");
            filmVremena.className = "filmTimes";

            // Kreiranje kartica
            let refTermin = najranijiTermin;
            while
                (
                dostupniTermini.length > 0 &&
                dostupniTermini[Termin.NadjiNajranijiTermin(dostupniTermini)].datum.getMonth() == najranijiTermin.datum.getMonth() &&   /* Provera da li su u istom mesecu */
                dostupniTermini[Termin.NadjiNajranijiTermin(dostupniTermini)].datum.getDate() == najranijiTermin.datum.getDate()    /* Provera da li su termini u istom danu */
            ) {
                let filmKartica = document.createElement("div");
                filmKartica.className = "appointmentCard darkBlueBG";

                let vreme = document.createElement("h2");

                let minuti = String(refTermin.datum.getMinutes());
                if (minuti.length == 1)
                    minuti = "0" + minuti;

                vreme.innerHTML = `${refTermin.datum.getHours()}:${minuti}`;
                filmKartica.appendChild(vreme);

                let sala = document.createElement("p");
                sala.innerHTML = `Sala ${refTermin.sala}`;
                filmKartica.appendChild(sala);

                filmVremena.appendChild(filmKartica);

                dostupniTermini.splice(Termin.NadjiNajranijiTermin(dostupniTermini), 1);
                refTermin = dostupniTermini[Termin.NadjiNajranijiTermin(dostupniTermini)];
            }

            filmDatum.appendChild(filmVremena);
            filmTermini.appendChild(filmDatum);
        }
    }
    else if (film.stranica != "pocetna") {
        NemaDostupnihProjekcija();
    }

}, 50);