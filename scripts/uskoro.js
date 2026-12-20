import { Slajd, UcitajFilmoveUElement, PomeriSlajdove, KreirajSlajdove } from "../module.js";
import { filmovi } from '../filmoviUskoro.js';

const dugmeLevo = document.getElementById("levoHero");
const dugmeDesno = document.getElementById("desnoHero");

const filmDrzac = document.getElementById("films");
const slajdDrzac = document.getElementById("hero-banner");

// Informacije za slajdove
let slajdovi = [
    new Slajd(null, 0, filmovi[0], './img/Desktop/AngryBirds.jpg', './img/Mobile/AngryBirds.jpg'),
    new Slajd(null, 100, filmovi[2], './img/Desktop/MisijaBozic.jpg', './img/Mobile/MisijaBozic.jpg'),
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