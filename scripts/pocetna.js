import { Slajd, PocetnaIUskoroStranica } from "../module.js";
import { filmovi } from '../filmovi.js';

// Informacije za slajdove
let slajdovi = [
    new Slajd(null, 9, './img/Desktop/Dzumandzi.jpg', './img/Mobile/Dzumandzi.jpg'),
    new Slajd(null, 1, './img/Desktop/Hokus.jpg', './img/Mobile/Hokus.jpg'),
    new Slajd(null, 2, './img/Desktop/Minotaur.jpg', './img/Mobile/Minotaur.jpg'),
    new Slajd(null, 10, './img/Desktop/Pepeljuga.jpg', './img/Mobile/Pepeljuga.jpg'),
    new Slajd(null, 6, './img/Desktop/Dina.jpg', './img/Mobile/Dina.jpg'),
    new Slajd(null, 3, './img/Desktop/Osvetnici.jpg', './img/Mobile/Osvetnici.jpg')
];

let prikazaniFilmovi = [];

for (let i = 0; i < filmovi.length; i++)
{
    if (filmovi[i].stranica.toLowerCase() == 'pocetna'.toLowerCase())
        prikazaniFilmovi.push(filmovi[i]);
}

PocetnaIUskoroStranica(slajdovi, prikazaniFilmovi);