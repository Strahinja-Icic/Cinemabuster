export class Slajd {
    constructor(film, desktopSlikaFilma, mobilnaSlikaFilma) {
        this.film = film;     // instanca klase Film
        this.desktopSlikaFilma = desktopSlikaFilma;     // Putanja do slike
        this.mobilnaSlikaFilma = mobilnaSlikaFilma;     // Putanja do slike
    }
}

export class Film {
    constructor(id, slika, ime, trajanje, godina, zemlja, zanr, ogNaslov, reditelji, opis) {
        this.id = id;   // Brojcani id filma
        this.slika = slika;     // String sa putanjom do slike
        this.ime = ime;     // String sa imenom filma
        this.trajanje = trajanje;   // Trajanje filma izrazena u minutima (broj)
        this.godina = godina;   // Godina izdanja filma (broj)
        this.zemlja = zemlja;   // Zemlja u kojoj je film nastao (string)
        this.zanr = zanr;       // Zanr filma (string)
        this.ogNaslov = ogNaslov;   // Originalni naslov filma (string)
        this.reditelji = reditelji;     // Reditelji filma (niz sa stringovima)
        this.opis = opis;   // Opis filma (string)
    }
}

export function MobilnaRezolucija() {
    if (window.innerWidth <= 815)
        return true;
    else
        return false;
}

export function UcitajFilmoveUElement(element, filmovi) {
    element.innerHTML = "";

    for (let i = 0; i < filmovi.length; i++) {
        let film = document.createElement("a");

        film.className = "filmCard";
        film.href = "./filmStranica.html";

        let slikaFilma = document.createElement("img");

        slikaFilma.src = filmovi[i].slika;
        slikaFilma.alt = "Slika filma";
        slikaFilma.className = "filmImage";

        film.appendChild(slikaFilma);

        let imeFilma = document.createElement("p");

        imeFilma.innerHTML = filmovi[i].ime;
        imeFilma.className = "filmName whiteText";

        film.appendChild(imeFilma);

        VeziFilmSaElementom(film, filmovi[i]);
        element.appendChild(film);
    }
}

export function UpisiFilmUMemoriju(film)
{
    sessionStorage.setItem("Izabranfilm", JSON.stringify(film));
}

export function VeziFilmSaElementom(element, film) {
    element.addEventListener("click", function(){
        UpisiFilmUMemoriju(film);
    });
}