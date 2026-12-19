import { Slajd, MobilnaRezolucija, UcitajFilmoveUElement, UpisiFilmUMemoriju } from "../module.js";
import { filmovi } from '../filmoviPocetna.js';

const dugmeLevo = document.getElementById("levoHero");
const dugmeDesno = document.getElementById("desnoHero");

const filmDrzac = document.getElementById("films");

const slajdovi = [
    new Slajd(filmovi[0], './img/Desktop/AngryBirds.jpg', './img/Mobile/AngryBirds.jpg'),
    new Slajd(filmovi[1], './img/Desktop/Hokus.jpg', './img/Mobile/Hokus.jpg'),
    new Slajd(filmovi[2], './img/Desktop/Minotaur.jpg', './img/Mobile/Minotaur.jpg')
];

let htmlSlajdovi = [
    document.getElementById('slide-a'),
    document.getElementById('slide-b')
];

let trenutniIndex = 0;

// Postaviti inicijalno stanje za slajdove, prvi slajd se vidi dok je drugi van ekrana
if (MobilnaRezolucija())
    htmlSlajdovi[0].style.backgroundImage = `url('${slajdovi[0].mobilnaSlikaFilma}')`;
else
    htmlSlajdovi[0].style.backgroundImage = `url('${slajdovi[0].desktopSlikaFilma}')`;

htmlSlajdovi[0].style.transform = 'translateX(0%)';
htmlSlajdovi[1].style.transform = 'translateX(100%)';

let dozvoliPomeranje = true; // Sluzi da korisnik ne pomera stalno slajdove pre nego sto se zavrsi tranzicija

function pomeriSlajd(desno) {
    if (dozvoliPomeranje)
        dozvoliPomeranje = false;
    else
        return;

    let sledeciIndeks;

    if (desno) {
        sledeciIndeks = (trenutniIndex + 1) % slajdovi.length;
    }
    else {
        sledeciIndeks = (trenutniIndex - 1);

        if (sledeciIndeks < 0)
            sledeciIndeks = slajdovi.length - 1;
        else
            sledeciIndeks %= slajdovi.length
    }

    const trenutniSlajd = htmlSlajdovi[0];
    const sledeciSlajd = htmlSlajdovi[1];

    // Sledeci slajd stavljamo van ekrana
    sledeciSlajd.style.transition = 'none';
    if (MobilnaRezolucija())
        sledeciSlajd.style.backgroundImage = `url('${slajdovi[sledeciIndeks].mobilnaSlikaFilma}')`;
    else
        sledeciSlajd.style.backgroundImage = `url('${slajdovi[sledeciIndeks].desktopSlikaFilma}')`;

    

    if (desno)
        sledeciSlajd.style.transform = 'translateX(100%)';
    else
        sledeciSlajd.style.transform = 'translateX(-100%)';

    // Tera browser da proracuna pozicije slajdova
    void sledeciSlajd.offsetWidth;

    // Pomeramo oba slajda na levo sa tranzicijom
    const transitionStyle = 'transform 0.8s ease-in-out';
    trenutniSlajd.style.transition = transitionStyle;
    sledeciSlajd.style.transition = transitionStyle;

    sledeciSlajd.style.transform = 'translateX(0%)';
    if (desno)
        trenutniSlajd.style.transform = 'translateX(-100%)';
    else
        trenutniSlajd.style.transform = 'translateX(100%)';

    // Menjamo reference ka slajdovima za sledece pomeranje
    htmlSlajdovi = [sledeciSlajd, trenutniSlajd];
    trenutniIndex = sledeciIndeks;

    // Omogucavamo ponovo okretanje slajda nakon jedne sekunde
    setTimeout(function () {
        dozvoliPomeranje = true;
    }, 1000);
}

setInterval(pomeriSlajd, 7000, true);

dugmeDesno.addEventListener("click", function () {
    pomeriSlajd(true);
});
dugmeLevo.addEventListener("click", function () {
    pomeriSlajd(false);
});

UcitajFilmoveUElement(filmDrzac, filmovi);