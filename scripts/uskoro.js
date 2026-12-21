import { Slajd, PocetnaIUskoroStranica } from "../module.js";
import { filmovi } from '../filmovi.js';

// Informacije za slajdove
let slajdovi = [
    new Slajd(null, filmovi[12], './img/Desktop/AngryBirds.jpg', './img/Mobile/AngryBirds.jpg'),
    new Slajd(null, filmovi[14], './img/Desktop/MisijaBozic.jpg', './img/Mobile/MisijaBozic.jpg'),
];

let prikazaniFilmovi = [];

for (let i = 0; i < filmovi.length; i++)
{
    if (filmovi[i].stranica.toLowerCase() == 'uskoro'.toLowerCase())
        prikazaniFilmovi.push(filmovi[i]);
}

PocetnaIUskoroStranica(slajdovi, prikazaniFilmovi);