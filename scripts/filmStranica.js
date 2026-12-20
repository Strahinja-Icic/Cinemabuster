let film = JSON.parse(sessionStorage.getItem("Izabranfilm"));

let filmSlika = document.getElementById("filmImage");
let filmIme = document.getElementById("filmName");
let filmGodina = document.getElementById("filmYear");
let filmDrzava = document.getElementById("filmCountry");
let filmZanr = document.getElementById("filmGenre");
let filmOGIme = document.getElementById("filmOGTitle");
let filmReditelji = document.getElementById("filmDirectors");

let filmOpis = document.getElementById("filmDescription");

console.log(film);

setTimeout(function () {
    filmSlika.src = film.slika;
    filmIme.innerHTML = film.ime;
    filmGodina.innerHTML = film.godina;
    filmDrzava.innerHTML = film.zemlja;
    filmZanr.innerHTML = film.zanr;
    filmOGIme.innerHTML = film.ogNaslov;
    filmOpis.innerHTML = film.opis;

    if (film.reditelji != null)
    {
        filmReditelji.innerHTML = "";

        for (let i = 0; i < film.reditelji.length; i++)
        {
            filmReditelji.innerHTML += film.reditelji[i];
            
            if (i != film.reditelji.length - 1)
                filmReditelji.innerHTML += ', ';
        }
    }

}, 50);
