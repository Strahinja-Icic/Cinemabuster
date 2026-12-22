import { Film, Termin } from './module.js';

export function PronadjiFilm(id_ime)
{
    if (typeof id_ime == "string")
    {
        for (let i = 0; i < filmovi.length; i++)
        {
            if (filmovi[i].ime == id_ime)
                return filmovi[i];

            return null;
        }
    }
    else if (typeof id_ime == "number")
        {
        for (let i = 0; i < filmovi.length; i++)
        {
            if (filmovi[i].id == id_ime)
                return filmovi[i];

            return null;
        }
    }
}

export const filmovi = [
    new Film(0, "./img/MacakUSesiru.jpg", "Mačak u Šeširu", 115, 2026, "USA", "Animirani", "The Cat in the Hat",
        ["Alessandro Carloni", "Erica Rivinoja"],
        "Animirana savremena interpretacija klasika dr. Seusa donosi sasvim novu epsku avanturu u kojoj vladaju nestašluk, čarolija i razigranost. Kada u dom dvoje dece neočekivano uđe ekscentrični i šarmantno nepredvidivi Mačak u šeširu, njihov miran dan se pretvara u živahnu avanturu ispunjenu čudesima, haosom i maštovitim iznenađenjima. Svojim nepodopštinama i neiscrpnom domišljatošću preokreće svet naglavačke, a usred šarenog meteža deca otkrivaju snagu kreativnosti, hrabrosti i zajedništva.",
        [new Termin(new Date(2026, 11, 19, 15, 30), 3), new Termin(new Date(2025, 11, 19, 15, 30), 1), new Termin(new Date(2027, 11, 19, 15, 30), 1), new Termin(new Date(2026, 11, 26, 15, 30), 1), new Termin(new Date(2026, 11, 26, 13, 0), 2)],
        "pocetna"
    ),

    new Film(1, "./img/Hokus.jpg", "Hokus: Magično Kraljevstvo", 110, 2026, "USA", "Fantazija", "Hexed",
        ["Jason Hand", "Josie Trinidad", "Fawn Veerasunthorn"],
        "Impulsivna i neobična tinejdžerka po imenu Bili otkriva tajne magične moći koje je, jednom kada se oslobode, odvode na avanturu punu spektakularnih prizora, iz mirnog predgrađa u prostrano kraljevstvo veštica zvano Hokus. Prinuđena da udruži snage sa svojom opreznom majkom Alis, zajedno otkrivaju porodične tajne koje mogu zauvek promeniti svet veštica.",
        [new Termin(new Date(2026, 11, 19, 17, 0), 3), new Termin(new Date(2026, 11, 22, 9, 0), 1)],
        "pocetna"
    ),

    new Film(2, "./img/Minotaur.jpg", "Minotaur", 141, 2026, "FRA, DEU", "Drama", "Minotaur",
        ["Dmitriy Mazurov", "Iris Lebedeva", "Boris Kudrin", "Yuriy Zavalnyouk", "Varvara Shmykova"],
        "Život visokopozicioniranog direktora, koji je pažljivo držao pod kontrolom, počinje da se raspada kada se profesionalne krize, globalni haos i bračna izdaja udruže, gurajući ga ka opasnoj tački pucanja.",
        [new Termin(new Date(2026, 11, 19, 17, 0), 1), new Termin(new Date(2026, 11, 22, 9, 0), 2)],
        "pocetna"
    ),

    new Film(3, "./img/Osvetnici.jpg", "Osvetnici: Uspon Doktora Duma", 150, 2026, "USA", "Avantura", "Avengers: Doomsday",
        ["Anthony Russo", "Joe Russo"],
        "Nekoliko superheroja Marvelovog univerzuma udružuje se kako bi se suočili sa jednom od najvećih pretnji do sada, Doktorom Dumom.",
        null,
        "pocetna"
    ),

    new Film(4, "./img/VelikiZliLisac.jpeg", "Veliki zli lisac i druge priče", 83, 2017, "FRA", "Animirani", "The Big Bad Fox and Other Tales...",
        ["Patrik Imber", "Benžamen Rener"],
        "Luda praznična pustolovina! Ko misli da je selo mirno i spokojno mesto, grdno se vara. Tu žive naročito uznemirene životinje: Lisac koji misli da je kokoška, Zec koji se ponaša kao roda i Patak koji želi da zameni Deda Mraza. Ako želite miran odmor, bolje je da ga zaobiđete.",
        null,
        "pocetna"
    ),

    new Film(5, "./img/Vukodlak.jpg", "Vukodlak", 120, 2026, "USA", "Horror", "Werwulf",
        ["Robert Eggers"],
        "Doživite najintenzivnije i najjezivije ostvarenje Roberta Egersa do sada. Fokus Fičers predstavlja film VUKODLAK, potresnu priču o odanosti, prokletstvu i đavolu koji čuči u svakome od nas.",
        null,
        "pocetna"
    ),

    new Film(6, "./img/Dina.jpg", "Dina: Treći Deo", 150, 2026, "USA", "Naučna fantastika", "Dune: Part Three",
        ["Denis Villeneuve"],
        "Finale trilogije donosi snažniji, brži i vizuelno impresivniji spektakl. Radnja se odvija 17 godina nakon prethodnog poglavlja i vodi nas pravo u sudbonosni uspon Pula Atreida – čoveka koji više nije samo naslednik, već arhitekt sopstvene, gotovo božanske sudbine. Drevni plan prerasta u opsesiju, a put prema vladaru-nadčoveku postaje nemilosrdan, brutalan i neizbežan. Ovo je priča koja pulsira tamom i tenzijom – oštrija, surovija i opasnija nego ikad pre. Čisti spektakl koji više naginje trileru gde svaka odluka prodire duboko, a svaka izdaja odjekuje poput eksplozije. Finale trilogije - grandiozno, epsko i beskompromisno, obećava veće razmere, žešći intenzitet i eksploziju događaja koja menjaju sve što smo mislili da znamo. Novo poglavlje sage ne samo da nastavlja priču – ono je uzdiže na nivo mita.",
        null,
        "pocetna"
    ),

    new Film(7, "./img/Asteriks.jpg", "Asteriks: Kraljevstvo Nubije", 86, 2026, "FRA", "Animirani", "Astérix: Le Royaume de Nubie",
        ["Alexandre Heboyan"],
        "Najhrabriji galski junaci ponovno kreću u nezaboravnu avanturu – samo što su ovog puta neustrašivi ratnici pretvoreni u nestašnu decu! Kada redak eliksir mladosti slučajno završi u čarobnom napitku, nepokorivi Gali pretvore se u bezopasne mališane. Kako bi pronašli protivotrov i spasili svoje selo, Asteriks i Obeliks kreću na urnebesno putovanje u daleko Kraljevstvo Nubije. Pred njima je avantura ispunjena opasnostima, neočekivanim susretima i prepoznatljivim galskim humorom za celu porodicu.",
        null,
        "pocetna"
    ),

    new Film(8, "./img/CudovisnaMia.jpg", "Čudovišna Mia", 81, 2026, "DEU", "Animirani", "Monster Mia",
        ["Verena Fels"],
        "U naizgled savršenom gradiću Primrouzu, nestašnu devojčicu Miju izbacuju iz škole i šalju u tajanstvenu Akademiju Rotvud, gde su svi njeni školski drugovi čudovišta. Uz pomoć svog odanog, pomalo čupavog pacova Kventina i pod budnim okom zamenika direktora Van Vlada, koji ne podnosi ljude, Mija će morati da pronađe svoje mesto, preživi školsku svakodnevicu i otkrije da je upravo ono po čemu se razlikuje njena najveća snaga. Ovaj kompjuterski animirani film nastao je prema popularnom serijalu knjiga Monstrous Maud autorke A. B. Sedlvik.",
        null,
        "pocetna"
    ),

    new Film(9, "./img/Dzumandzi.jpg", "Džumandži: Otvoreni svet", 121, 2026, "USA", "Komedija", "Jumanji: Open World",
        ["Jake Kasdan"],
        "Ovog decembra, Dvejn Džonson, Kevin Hart, Džek Blek i Karen Gilan ponovo se okupljaju u filmu Džumandži: Otvoreni svet. Urnebesno završno poglavlje globalno omiljene akciono-avanturističke trilogije. Naši junaci su već uspevali da pobegnu iz opasnih džungli Džumandžija, ali ovoga puta Džumandži izlazi iz svoje konzole i oslobađa potpuni haos u našem svetu.",
        null,
        "pocetna"
    ),

    new Film(10, "./img/Pepeljuga.jpg", "Pepeljuga", 81, 2026, "RUS", "Animirani", "Zolushka. Tayna Tryokh Zhelaniy",
        ["Vladimir Sakov"],
        "U ovoj magičnoj i duhovitoj verziji Pepeljuge, uz pomoć začaranog drvoseče pretvorenog u vevericu, čudesnog drveta koje ispunjava želje i snage prave ljubavi, ona ipak uspeva da izmakne prisilnom kraljevskom venčanju.",
        null,
        "pocetna"
    ),

    new Film(11, "./img/IgreGladi.jpg", "Igre gladi: Osvit dana žetve", 158, 2026, "USA", "Filmovi, Avantura", "The Hunger Games: Sunrise on the Reaping",
        ["Francis Lawrence"],
        "Franšiza Igre gladi, započeta 2012. godine, do danas je zaradila više od 3,3 milijarde dolara na svetskim bioskopskim blagajnama, a „Osvit dana žetve” predstavlja novo poglavlje jedne od najuspešnijih filmskih saga modernog doba. Reditelj franšize Frensis Lorens donosi adaptaciju bestselera Suzan Kolins, smeštenu 24 godine pre događaja iz filma „Igre gladi”. Radnja se odvija tokom jutra izvlačenja za 50. Igre gladi, u vreme kada se rađa legenda koja će zauvek promeniti tok istorije Panema. Film donosi novi pogled na brutalni sistem Igara i političke sile koje njime upravljaju. U glumačkoj postavi su Dženifer Lorens, koja će ponovno tumačiti lik Katnis Everdin, dok se Hačerson vraća u ulozi Pita Melarka, Ralf Fajns je predsednik Snou, Džesi Plemons kao Plutarh Hevensbi, Kelvin Harison Jr. kao Biti Latier, Kieran Kalkin kao Cezar Flikerman i Ela Faning kao Efi Trinket. ",
        null,
        "pocetna"
    ),





    new Film(12, "./img/AngryBirds.jpg", "Angry Birds film 3", 98, 2026, "USA", "Animirani", "The Angry Birds Movie 3",
        ["John Rice"],
        "Ove zime, jedna ljutita ptica imaće najveći izazov do sada, da preživi roditeljstvo a usput i spasi svet! Glasovi SINHRONIZACIJA: Petar Strugar, Boris Milivojević, Stefan Bundalo, Nikola Todorović, Ivona Rambosek…",
        null,
        "uskoro"
    ),

    new Film(13, "./img/LedenoDoba.jpg", "Ledeno doba: Tačka ključanja", 103, 2026, "USA", "Animirani", "Ice Age: Boiling Point",
        ["John C. Donkin"],
        "Divlja avantura kroz dinosauruse i lavu, u kojoj Mani, Sid, Dijego, Eli, Skrat i čopor istražuju neistražene predele opasnog Izgubljenog sveta.",
        null,
        "uskoro"
    ),

    new Film(14, "./img/MisijaBozic.jpg", "Misija Božić: Jojo spašava stvar", 91, 2025, "DEU", "Animirani", "Mission Santa: Yoyo to the Rescue",
        ["Ricard Cussó", "Damjan Mitrevski"],
        "Kad se Božić nađe u opasnosti, jedan mali vilenjak pokazaće da pravo čudo leži u dobroti i hrabrosti. Radionica Deda Mraza doživela je preobražaj: čaroliju i starinske običaje zamenile su mašine i hladna efikasnost. Deda Mraz se povukao, a sve je povereno vilenjacima koji poznaju nove veštine. Takvu sudbinu nije mogao ni da nasluti Jojo, dobroćudni i pomalo lakoverni vilenjak, kada je prvog dana kročio u čudesni svet Božićne radionice. Ali kad zlokobni haker iznenada preuzme nadzor nad radionicom, a Božić se nađe u opasnosti ako se Deda Mraz ne preda bez oklevanja, Jojo odlučuje da krene putem hrabrosti. Zajedno sa svojim dedom vilenjakom, prijateljicom Koko, irvasom i vernim dronom, Snežnom Pahuljicom, započinje dirljiva avantura ispunjena nadom, prijateljstvom i verom u čaroliju Božića.",
        null,
        "uskoro"
    ),

    new Film(15, "./img/Cocomelon.jpg", "Cocomelon - Film", 99, 2027, "USA", "Animirani", "Cocomelon: The Movie",
        ["Kat Good"],
        "Cocomelon, globalni fenomen porodične zabave studija Munbag Entertejnment, stiže na velika platna u potpuno novoj, bioskopskoj avanturi Cocomelon - Film. Ova topla, duhovita i muzički razigrana priča donosi novi prikaz preslatkih likova koje porodice širom sveta obožavaju. To je priča o pronalaženju hrabrosti, otkrivanju sopstvenog glasa i saznanju da je svako novo putovanje lepše kada uz sebe imate prijatelje.",
        null,
        "uskoro"
    ),

    new Film(16, "./img/Tabloid.jpg", "Tabloid", 116, 2026, "FRA, USA", "Drama", "Ink",
        ["Danny Boyle"],
        "Smešten u London 1969. godine, „Tabloid“ donosi bučnu, buntovnu i gotovo faustovsku sagu o Lariju Lembu i Rupertu Mardoku i njihovoj transformaciji lista The Sun od drugorazrednih novina do najprodavanijeg tabloida na svetu. Na tom putu su zauvek promenili medije, politiku i popularnu kulturu, oblikujući ih po sopstvenoj meri. Ovo je priča o usponu čoveka koji je spreman da učini sve zarad uspeha, ali i o briljantnim, moralno kompromitovanim ljudima oko njega koji su pomogli da se izgradi novi svetski poredak.",
        null,
        "uskoro"
    ),

    new Film(17, "./img/Pcelar2.jpg", "Pčelar 2", 116, 2027, "Japan", "Akcija", "The Beekeeper 2",
        ["Timo Tjahjanto"],
        "Džejson Stejtam vraća se u ulozi Adama Kleja, bivšeg tajnog operativca i nemilosrdnog borca za pravdu. Ovoga puta suočava se sa najopasnijim neprijateljem do sada – organizacijom koja ga je stvorila. Kada tajna organizacija „Pčelari” izmakne kontroli i pokuša da preuzme vlast nad američkom vladom, Klej je ponovo primoran da krene u akciju. Kao čovek za kojim se traga, mora da se suprotstavi svojim bivšim saveznicima i zaustavi opasnu zaveru koja preti samom vrhu države.",
        null,
        "uskoro"
    ),
    



    new Film(18, "./img/JujutsuKaisen.jpg", "Džudžutcu Kaisen: Pogubljenje", 110, 2025, "JPN", "Animirani, Akcija", "Gekijô-ban Jujutsu Kaisen Kaigyoku / Gyokusetsu",
        ["Šota Gosozono"],
        "Priča prati nekadašnje prijatelje i moćne čarobnjake — Satorua Gođa i Sugurua Geta — dok su još bili učenici druge godine. Njihov zadatak je da zaštite Riko Amanai, učenicu određenu da bude žrtvovana kao „Posuda zvezdane plazme“, od verskog kulta i korisnika kletvi koji je love. Misija stavlja njihove granice na test i nepovratno oblikuje njihovu budućnost.",
        null,
        "uskoro"
    ),
    
    new Film(19, "./img/Kum.webp", "Kum (remasterizovana verzija)", 137, 2022, "USA", "Akcija", "The Godfather (remastered)",
        ["Frensis Ford Kopola"],
        "Priča prati nekadašnje prijatelje i moćne čarobnjake — Satorua Gođa i Sugurua Geta — dok su još bili učenici druge godine. Njihov zadatak je da zaštite Riko Amanai, učenicu određenu da bude žrtvovana kao „Posuda zvezdane plazme“, od verskog kulta i korisnika kletvi koji je love. Misija stavlja njihove granice na test i nepovratno oblikuje njihovu budućnost.",
        null,
        "uskoro"
    ),

    new Film(20, "./img/BorilackiKlub.jpg", "Borilački klub", 99, 1999, "USA", "Psihološki triler", "Fight Club",
        ["Frensis Ford Kopola"],
        "Film prati kancelarijskog radnika sa teškom nesanicom koji je nezadovoljan potrošačkim životom. Nakon što upozna Marlu Singer i harizmatičnog prodavca sapuna Tajlera Dardena, zajedno pokreću podzemni klub za tuču koji postepeno prerasta u mnogo radikalniji projekat. U fokusu su otuđenje, konzumerizam, muški identitet i nepouzdana naracija.",
        null,
        "uskoro"
    ),
    
    new Film(21, "./img/Terminator2.jpg", "Terminator 2: Sudnji dan", 134, 1991, "USA", "Naučna fantastika, Akcija", "Terminator 2: Judgement Day",
        ["Džejms Kameron"],
        "Jedanaest godina nakon prvog filma, Sara Konor je zatvorena u psihijatrijskoj ustanovi nakon pokušaja da napadne računarsku fabriku, dok Džon živi u hraniteljskoj porodici. Skajnet šalje T-1000 da eliminiše Džona pre nego što postane vođa otpora, dok otpor šalje Terminatora da ga sačuva. Zajedno pokušavaju da spreče nuklearni rat zakazan za 29. avgust 1997. godine, što vodi do konačnog obračuna u čeličani.",
        null,
        "uskoro"
    ),

    new Film(22, "./img/RatoviZvezda1.jpg", "Ratovi zvezda 1: Fantomska pretnja", 93, 1999, "USA", "Naučna fantastika", "Star Wars 1: The Phantom Menace",
        ["Džordž Lukas"],
        "Jedi Master Qui-Gon Jinn (Liam Neeson) and his apprentice Obi-Wan Kenobi (Ewan McGregor) get pulled into a planetary crisis when they rescue Queen Amidala (Natalie Portman) from Naboo's invasion. Detoured to Tatooine, they meet nine-year-old slave Anakin Skywalker (Jake Lloyd), whose unusually strong connection to the Force sparks debate over Jedi prophecies while Darth Maul (Ray Park) and the Sith move in the shadows. Supporting cast includes Ian McDiarmid, Ahmed Best, Pernilla August, Anthony Daniels, Kenny Baker, and Frank Oz.",
        null,
        "uskoro"
    ),
];