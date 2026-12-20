import { Slajd, UcitajFilmoveUElement, PomeriSlajdove, KreirajSlajdove } from "../module.js";
import { filmovi } from '../filmoviPocetna.js';

const dugmeLevo = document.getElementById("levoHero");
const dugmeDesno = document.getElementById("desnoHero");

const filmDrzac = document.getElementById("films");
const slajdDrzac = document.getElementById("hero-banner");

// Informacije za slajdove
let slajdovi = [
    new Slajd(null, 0, filmovi[9], './img/Desktop/Dzumandzi.jpg', './img/Mobile/Dzumandzi.jpg'),
    new Slajd(null, 100, filmovi[1], './img/Desktop/Hokus.jpg', './img/Mobile/Hokus.jpg'),
    new Slajd(null, 200, filmovi[2], './img/Desktop/Minotaur.jpg', './img/Mobile/Minotaur.jpg'),
    new Slajd(null, 300, filmovi[10], './img/Desktop/Pepeljuga.jpg', './img/Mobile/Pepeljuga.jpg'),
    new Slajd(null, 400, filmovi[6], './img/Desktop/Dina.jpg', './img/Mobile/Dina.jpg'),
    new Slajd(null, 500, filmovi[3], './img/Desktop/Osvetnici.jpg', './img/Mobile/Osvetnici.jpg')
];

KreirajSlajdove(slajdovi, slajdDrzac);

let trenutniIndex = 0;

setInterval(function () {
    trenutniIndex = PomeriSlajdove(true, trenutniIndex, slajdovi);
}, 8000);

dugmeDesno.addEventListener("click", function () {
    trenutniIndex = PomeriSlajdove(true, trenutniIndex, slajdovi);
});
dugmeLevo.addEventListener("click", function () {
    trenutniIndex = PomeriSlajdove(false, trenutniIndex, slajdovi);
});

UcitajFilmoveUElement(filmDrzac, filmovi);