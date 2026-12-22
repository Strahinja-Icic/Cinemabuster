export class Slajd {
    constructor(element, idFilma, desktopSlikaFilma, mobilnaSlikaFilma) {
        this.element = element;     // Element slajda
        this.film = idFilma;

        this.desktopSlikaFilma = desktopSlikaFilma;     // Putanja do slike
        this.mobilnaSlikaFilma = mobilnaSlikaFilma;     // Putanja do slike

        if (element != null)
            VeziFilmSaElementom(element, film);
    }
}

export class Film {
    constructor(id, slika, ime, trajanje, godina, zemlja, zanr, ogNaslov, reditelji, opis, termini, stranica) {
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
        this.termini = termini;     // Niz objekata Termin
        this.stranica = stranica;    // String koji govori na kojoj stranici film treba da se nalazi
    }
}

export class Termin {
    constructor(datum, sala) {
        this.datum = datum;     // Date objekat
        this.sala = sala;   // Broj
    }

    static NadjiNajranijiTermin(nizTermina) {
        let datumIndx = 0;

        for (let i = 0; i < nizTermina.length; i++) {
            if (nizTermina[i].datum.getTime() < nizTermina[datumIndx].datum.getTime())
                datumIndx = i;
        }

        return datumIndx;
    }

    static NadjiNajkasnijiTermin(nizTermina) {
        let datumIndx = 0;

        for (let i = 0; i < nizTermina.length; i++) {
            if (nizTermina[i].datum.getTime() > nizTermina[datumIndx].datum.getTime())
                datumIndx = i;
        }

        return datumIndx;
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

        VeziFilmSaElementom(film, filmovi[i].id);
        element.appendChild(film);
    }
}

export function UpisiFilmUMemoriju(redniBRFilma) {
    sessionStorage.setItem("Izabranfilm", String(redniBRFilma));
}

export function VeziFilmSaElementom(element, redniBRFilma) {
    element.addEventListener("click", function () {
        UpisiFilmUMemoriju(redniBRFilma);
    });
}

export function KreirajSlajdove(slajdoviNiz, drzacSlajdova) {
    if (slajdoviNiz.length == 0) {
        console.error("Funkciji KreirajSlajdove je prosledjen niz slajdova koji ima duzinu 0");
        return;
    }
    else if (slajdoviNiz == null) {
        console.error("Funkciji KreirajSlajdove nije prosledjen niz slajdova");
        return;
    }

    for (let i = 0; i < slajdoviNiz.length; i++) {
        if (!slajdoviNiz[i] instanceof Slajd) {
            console.warn(slajdoviNiz[i]);
            console.warn("Nije instanca klase Slajd");
            continue;
        }

        let elSlajd = document.createElement("a");

        elSlajd.className = "bg-slide";
        elSlajd.href = "./filmStranica.html";

        elSlajd.style.transform = `translateX(${i * 100}%)`;

        if (MobilnaRezolucija())
            elSlajd.style.backgroundImage = `url(${slajdoviNiz[i].mobilnaSlikaFilma})`;
        else
            elSlajd.style.backgroundImage = `url(${slajdoviNiz[i].desktopSlikaFilma})`;

        slajdoviNiz[i].element = drzacSlajdova.appendChild(elSlajd);
        VeziFilmSaElementom(slajdoviNiz[i].element, slajdoviNiz[i].film);
    }

}

export function PogledajSlajd(indeks, nizSlajdova) {
    if (sessionStorage.getItem("dozvoliPomeranjeSlajda") == "false")
        return;

    sessionStorage.setItem("dozvoliPomeranjeSlajda", "false");

    nizSlajdova[indeks].element.style.transform = `translateX(0%)`;
    nizSlajdova[indeks].transX = 0;

    for (let i = 0; i < nizSlajdova.length; i++) {
        if (i == indeks)
            continue;

        nizSlajdova[i].element.style.transform = `translateX(${(i - indeks) * 100}%)`;
        nizSlajdova[i].transX = (i - indeks) * 100;
    }

    setTimeout(function () {
        sessionStorage.setItem("dozvoliPomeranjeSlajda", "true");
    }, 900);
}

export function PomeriSlajdove(desno, trenutniIndeks, nizSlajdova) {
    if (sessionStorage.getItem("dozvoliPomeranjeSlajda") == "false")
        return trenutniIndeks;

    let sledeciIndeks;

    if (desno)
        sledeciIndeks = (trenutniIndeks + 1) % nizSlajdova.length;
    else {
        sledeciIndeks = trenutniIndeks - 1;

        if (sledeciIndeks < 0)
            sledeciIndeks = nizSlajdova.length - 1;
        else
            sledeciIndeks %= nizSlajdova.length;
    }

    PogledajSlajd(sledeciIndeks, nizSlajdova);
    return sledeciIndeks;
}

export function PocetnaIUskoroStranica(nizSlajdova, filmovi) {
    const dugmeLevo = document.getElementById("levoHero");
    const dugmeDesno = document.getElementById("desnoHero");

    const filmDrzac = document.getElementById("films");
    const slajdDrzac = document.getElementById("hero-banner");

    sessionStorage.setItem("trenutniIndex", "0");
    sessionStorage.setItem("dozvoliPomeranjeSlajda", "true");

    KreirajSlajdove(nizSlajdova, slajdDrzac);

    if (nizSlajdova.length == 1)
        document.getElementById("dugmiciHero").style.display = "none";
    else {
        setInterval(function () {
            sessionStorage.setItem("trenutniIndex", String(PomeriSlajdove(true, parseInt(sessionStorage.getItem("trenutniIndex")), nizSlajdova)));
        }, 8000);

        dugmeDesno.addEventListener("click", function () {
            sessionStorage.setItem("trenutniIndex", String(PomeriSlajdove(true, parseInt(sessionStorage.getItem("trenutniIndex")), nizSlajdova)));
        });
        dugmeLevo.addEventListener("click", function () {
            sessionStorage.setItem("trenutniIndex", String(PomeriSlajdove(false, parseInt(sessionStorage.getItem("trenutniIndex")), nizSlajdova)));
        });
    }

    UcitajFilmoveUElement(filmDrzac, filmovi);
}