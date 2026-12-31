const coffees = [

{
    id: "espresso",
    name: "Espresso",
    category: "espresso",
    cardImage: "images/espresso.png",
    detailImage: "images/espresso_1.jpg",
    description: "Espresso je majhen, koncentriran, sirupasti kavni napitek z bogato kremo. Izraz espresso izvira iz italijanščine in pomeni »izstisnjen«. Italijanska beseda espresso se nanaša tudi na hitro pripravo in postrežbo posamezne porcije kave po naročilu, v nasprotju s počasnejšimi načini priprave, pri katerih se kava pogosto pripravlja vnaprej za več ljudi.Razmerje med fino mleto kavo in vodo je 1:2. Običajna količina napitka znaša med 25 mL in 30 mL, količina samega kofeina pa 64 mg. Napitek se postreže vroč, pogosto v majhni skodelici (demitasse). Okus espresso-ta je odvisen od vrste kave, stopnje praženja, finosti mletja in samega postopka priprave. Pravilno pripravljen espresso ima praviloma polno telo, bogato teksturo in izrazit grenko-sladek okus. Na površini se oblikuje značilna plast kavne pene, imenovana crema, ki je običajno zlate do temno rjave barve. Napitek se je razvil v začetku 20. stoletja in danes predstavlja enega najpomembnejših temeljev sodobne kavne kulture. Leta 1901 je italijanski izumitelj Luigi Bezzera patentiral zasnovo enega prvih espresso aparatov. Njegov sistem je temeljil na uporabi parnega tlaka, ki je vročo vodo potisnil neposredno skozi mleto kavo v skodelico.",
    preparation: "Za pripravo espresso-ta uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Čas ekstrakcije je nekoliko krajši od 30 sekund. Tako pripravimo okoli 30 mL napitka.",
    caffeine: 1.5,
    alternativeNames: "Un caffè, espresso normale (Italija), café solo (Španija), bica (Lizbona, Portugalska), cimbalino (Porto, Portugalska), café express (Francija).",
    origin: "Turin in Milan, Italija, konec 19. in začetek 20. stoletja."
},
    
{
    id: "ristretto",
    name: "Ristretto",
    category: "espresso",
    cardImage: "images/ristretto.png",
    detailImage: "images/ristretto_1.jpg",
    description: "Ristretto je majhen (manjši kot espresso), koncentriran, sirupasti kavni napitek z bogato kremo. Izraz ristretto izvira iz italijanščine in pomeni skrajšan oz. omejen. Ristretto je torej »omejena« italijanska različica espresso-ta, pripravljena z enako količino mlete kave, vendar s približno dvakrat manj vode (razmerje kava:voda je od 1:1 do 1:1,5), kar znese približno 20 mL napitka. Zaradi krajše ekstrakcije je okus slajši, bolj sirupast in intenzivnejši. Kljub slovesu in mišljenju, da je močnejši od espresso-ta (višja koncentracija kot neposredna posledica manjše količine vode in enake količine kave), prav zaradi manjše količine vode vsebuje nekoliko manj kofeina kot običajen espresso (zaradi zgodnejšega padca koncentracijskega gradienta med kavo in vodo, hitrost difuzije med ekstrakcijo hitreje pade. Svoj prispevek k temu doda tudi krajši ekstrakcijski čas). Njegova moč torej izvira iz večje intenzivnosti okusa (večje koncentracije kofeina), ki zamaskira nekoliko nižjo količino kofeina. Količina samega kofeina znaša od 55 mg do 60 mg. Napitek se postreže vroč, pogosto v zelo majhni skodelici.",
    preparation: "Za pripravo ristretto-ta uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Ekstrakcija traja okoli 20 sekund. Tako pripravimo okoli 20 mL napitka.",
    caffeine: 1,
    alternativeNames: "Caffè ristretto, caffè corto (Italija), café serré (Francija), short shot, restricted shot (angleško govoreče države).",
    origin: "Italija, začetek 20. stoletja."
},

{
    id: "lungo",
    name: "Lungo",
    category: "espresso",
    cardImage: "images/lungo.png",
    detailImage: "images/lungo_1.png",
    description: "Lungo je italijanski dolgi espresso, pripravljen z enako količino mlete kave kot espresso, vendar s približno dvakrat do trikrat več vode (razmerje kava:voda približno od 1:3 do 1:4). Napitek se postreže vroč, pogosto v zelo majhni skodelici. Izraz lungo izvira iz italijanščine in pomeni »dolg«. Po navadi je količina napitka od 50 mL do 60 mL. Zaradi daljše ekstrakcije, katere trajanje je odvisno od vrste oziroma sestave mešanice kavnih zrn, se razvije izrazitejša grenkoba in višja vsebnost kofeina kot pri espresso-tu (med 75 mg in 90 mg). Ko se količina vode glede na običajni espresso povečuje ali zmanjšuje, se spreminja tudi sestava napitka. Različne aromatične in druge topne spojine v kavi se namreč izločajo z različno hitrostjo. Ristretto tako ni preprosto dvakrat intenzivnejši od običajnega espresso-ta, prav tako lungo ni zgolj dvakrat manj intenziven.",
    preparation: "Za pripravo lungo-ta uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Ekstrakcija traja okoli eno minuto. Tako pripravimo okoli 60 mL napitka.",
    caffeine: 1.5,
    alternativeNames: "Caffè lungo (Italija), café allongé (Francija, Kanada), long shot (angleško govoreče države).",
    origin: "Italija, začetek 20. stoletja."
},

{
    id: "doppio",
    name: "Doppio",
    category: "espresso",
    cardImage: "images/doppio.png",
    detailImage: "images/doppio_1.webp",
    description: "Doppio je italijanski dvojni espresso – dve porciji espresso-ta, pripravljeni v eni skodelici, s skupno prostornino od 50 mL do 60 mL. Izraz izvira iz italijanske besede duplus, kar pomeni dvojno. Okus je enak običajnemu espresso-tu, saj gre preprosto za dvojno količino istega napitka. V eni skodelici vsebuje približno 128 mg kofeina. Za razliko od lunga se pri doppio-tu koncentracija glede na espresso ne poveča, zato ostane intenzivnost okusa enaka. Napitek se postreže vroč, pogosto v zelo majhni skodelici. V večini kavarn v ZDA ob naročilu espresso-ta dejansko dobiš doppio. Zunaj Italije je pogosta praksa priprave espresso-ta iz doppio-ta, saj je za espresso potrebna manjša košarica v portafiltru. Pripravi se ga tako, da se iz aparata z dvema izlivoma prestreže vsak curek posebej. Tako se dobi dve porciji espresso-ta – en se postreže, drugi pa se običajno zavrže ali uporabi za pripravo drugega kavnega napitka.",
    preparation: "Za pripravo doppio-ta uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Ekstrakcija traja okoli 30 sekund. Tako pripravimo okoli 60 mL napitka.",
    caffeine: 2.5,
    alternativeNames: "Double espresso (angleško govoreče države), espresso (deli ZDA).",
    origin: "Italija, začetek 20. stoletja."
},

{
    id: "americano",
    name: "Caffè americano",
    category: "espresso",
    cardImage: "images/americano.jpg",
    detailImage: "images/americano_1.webp",
    description: "Caffè americano je kavni napitek, pripravljen iz ene ali dveh porcij espresso-ta, ki se mu/jima dolije vroča voda v približnem razmerju od 1:2 do 1:4. Po priljubljeni zgodbi njegov izvor sega v čas druge svetovne vojne, ko so ameriški vojaki v Italiji espresso redčili z vročo vodo, da bi bil bolj podoben filtriranemu kavnemu napitku, ki so je bili vajeni. Rezultat je napitek s čistejšim in bolj aromatičnim okusom. Odvisno od količine dodanega espresso-ta ima napitek lahko od 64 mg do 128 mg kofeina. Postreže se ga vročega v veliki skodelici, saj ga običajno znese od 150 mL do 240 mL. Po predlogih ameriškega predsednika Donalda Trumpa za priključitev Kanade leta 2025 so nekatere kavarne v Kanadi na svojih menijih caffè americano preimenovale v canadiano. Gre za simbolično preimenovanje, ki izraža kanadsko identiteto in predstavlja odziv na politične razprave.",
    preparation: "Pri pripravi caffè americano-ta najprej s pomočjo espresso aparata pripravimo dve porciji espresso-ta – doppio – (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar je 60 mL, nato pa dolijemo vročo vodo (180 mL), kar je glavna razlika v primerjavi z napitkom long black.",
    caffeine: {min: 1.5, max: 2.5},
    alternativeNames: "Americano (globalno).",
    origin: "Italija, med 1939 in 1945."
},

{
    id: "long black",
    name: "Long black",
    category: "espresso",
    cardImage: "images/long_black.jpg",
    detailImage: "images/long_black_1.jpg",
    description: "Long black (slo. dob. dolgo črno) je avstralski in novozelandski kavni napitek, ki sestoji iz dvojnega esspresa (doppio) in vroče vode v približnem razmerju 3:5. Z okoli 160 mL je manjši in močnejši od caffè americana, z značilno aromo ohranjene kreme na vrhu napitka. Napitek vsebuje 128 mg kofeina. Postreže pa se ga vročega v veliki skodelici. Podoben je napitku caffè americano, pri katerem prav tako uporabimo vročo vodo in espresso. Razlika je v razmerju komponent in vrstnem redu dodajanja. Zaradi razmerja med količino vode in espresso-ta bogatejšega na kavni komponenti ima long black izrazitejši in močnejši okus kot caffè americano. Po javnomnenjski raziskavi časopisa The Guardian iz leta 2023 je bil long black peti najpogosteje naročeni kavni napitek v Londonu.",
    preparation: "Napitek long black je pripravljen ravno obratno kot caffè americano. Dvojni espresso (doppio), 60 mL, ki ga pripravimo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), namreč prelijemo čez 100 mL vroče vode, kar ohrani plast kreme na površini.",
    caffeine: 2.5,
    alternativeNames: "-",
    origin: "Avstralija in Nova Zelandija, 6. in 7. desetletje 20. stoletja."
},

{
    id: "red eye",
    name: "Red eye",
    category: "espresso",
    cardImage: "images/red_eye.jpg",
    detailImage: "images/red_eye_1.webp",
    description: "Red eye (slo. dob. rdeče oko) je ameriški kavni napitek, ki združuje filtriran kavni napitek in eno porcijo espresso-ta. Ime je dobil po nočnih letih od zahodne do vzhodne obale Severne Amerike, ki so potnike tako izmučili, da so dobili rdeče oči. Ta napitek naj bi pomagal premagovati to utrujenost. Ena skodelica vsebuje 300 mL napitka s približno 160 mg kofeina. Obstajajo tudi različice red eye-a, ki vsebujejo več espresso-ta. Ti sta black eye (dve porciji espresso-ta) in dead eye ali green eye (tri porcije espresso-ta). Obstaja pa tudi različica z imenom lazy eye, ki vsebuje eno porcijo espresso-ta in dekofeiniziran filtriran kavni napitek. Napitek se postreže vroč v veliki skodelici.",
    preparation: "Napitek red eye pripravimo tako, da eno porcijo espresso-ta (30 mL), ki ga pripravimo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), prelijemo čez 270 mL drip coffee-ja, ki ga pripravimo s pomočjo kavnega aparata.",
    caffeine: 3,
    alternativeNames: "Shot in the dark, depth charge, eye opener, sludge cup, hammerhead, foglifter, devil’s crowbar, oil spill, turbo hot coffee, wellard coffee, stink eye, train wreck, mondo (ZDA), double drip (Kanada).",
    origin: "ZDA, konec 20. stoletja."
},

{
    id: "crema",
    name: "Caffè crema",
    category: "espresso",
    cardImage: "images/crema.jpg",
    detailImage: "images/crema_1.png",
    description: "Caffè crema (slo. dob. kavni napitek s kremo) je alpski evropski kavni napitek, pripravljen kot podaljšani espresso z razmerjem med grobo mleto kavo in vodo približno 1:6 do 1:7, kar znese od 120 mL do 180 mL napitka, prekritega z debelo plastjo kreme. Ime izvira iz izraza, ki ga je že leta 1948 za espresso uporabljalo podjetje Gaggia (proizvajalec kavnih aparatov). Caffè crema lahko razumemo kot različico polne skodelice kavnega napitka, pripravljenega z espresso aparatom. Je daljši celo od lunga, a še vedno ohrani značilno plast kreme na površini. Vsebnost kofeina v napitku je od 90 mg do 120 mg. Postreže se ga vročega v majhni skodelici. Priljubljen je predvsem v Švici ter alpskih obmejnih območjih. V Belgiji pa se običajno streže kot standardna različica tradicionalne kave (café traditionnel). Nekatere različice priprave vključujejo tudi manj intenzivno potlačenje mlete kave v ročki aparata ali nekoliko daljši čas ekstrakcije, približno (do 40 sekund). Ker pri bolj grobem mletju v enako veliko sito običajno spravimo manjšo maso mlete kave, nekateri za pripravo uporabljajo sita za trojni odmerek (angl. triple-shot baskets), da zagotovijo zadostno količino kave.",
    preparation: "Za pripravo napitka caffè crema uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče bolj grobo mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Čas ekstrakcije je nekoliko krajši od 30 sekund. Tako pripravimo cca. 180 mL napitka.",
    caffeine: 2,
    alternativeNames: "Kaffee crème, schümli (Območje Alp), cream coffee (angleško govoreče države).",
    origin: "Območje Alp (Švica, Italija), 9. desetletje 20. stoletja."
},

{
    id: "romano",
    name: "Espresso Romano",
    category: "espresso",
    cardImage: "images/espresso_romano.png",
    detailImage: "images/espresso_romano_1.jpg",
    description: "Espresso Romano (slo. dob. rimski espresso) je espresso, postrežen z rezino limone ali zvitkom njenega olupka na robu skodelice. Njegov izvor ni povsem jasen, vendar najverjetneje ne izvira iz Rima, temveč iz italijansko-ameriške tradicije. Enako kot espresso gre za majhen koncentriran, sirupasti kavni napitek z bogato kremo. Razmerje med fino mleto kavo in vodo je 1:2. Običajna količina napitka znaša med 25 mL in 30 mL, količina samega kofeina pa 64 mg. Napitek se postreže vroč, pogosto v majhni skodelici. Eterična olja iz limoninega olupka poudarijo aromo espresso-ta in prvemu požirku dodajo svežo citrusno noto.",
    preparation: "Za pripravo napitka espresso Romano uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Čas ekstrakcije je nekoliko krajši od 30 sekund. V skodelico nalijemo cca. 30 mL espresso-ta, nato pa na rob dodamo še rezino limone ali zvitek njenega olupka.",
    caffeine: 1.5,
    alternativeNames: "Caffè al limone, caffè Romano, caffè canarino (Italija).",
    origin: "Trilema med Rimom, Italija, drugim italijanskim mestom in italijansko-ameriškim izvorom, 5. in 6. desetletje 20. stoletja."
},
    
{
    id: "con guillermo",
    name: "Café con Guillermo",
    category: "espresso",
    cardImage: "images/con_guillermo.png",
    detailImage: "images/con_guillermo_1.jpg",
    description: "Café con Guillermo (slo dob. kavni napitek z Williamom) je kavni napitek, ki je običajno pripravljen iz dveh porcij espresso-ta (doppio), pogosto postreženih v majhnem kozarcu z dvema rezinama limete. Limeta napitku doda osvežilno citrusno aromo in prijetno kislost, ki dopolnjuje bogat okus espresso-ta. Volumen napitka znaša cca. 60 mL, vsebnost kofeina pa okoli 128 mg. Postrežemo ga lahko vročega ali z ledom.",
    preparation: "Za pripravo napitka café con Guillermo uporabimo espresso aparat. Napitek je pripravljen z ekstrakcijo trdno-tekoče fino mlete kave z vročo vodo (do 96 °C) pri relativnem tlaku cca. 9 bar. Čas ekstrakcije je nekoliko krajši od 30 sekund. V kozarec najprej položimo dve rezini limete, nato pa ju prelijemo z dvojnim espressom (doppiom, 60 mL). Po želji lahko dodamo tudi kocke ledu.",
    caffeine: 2.5,
    alternativeNames: "Café Guillermo (Italija), Guillermo coffee (angleško govoreče države).",
    origin: "Ni znan, 1. in 2. desetletje 21. stoletja."
},

{
    id: "latte",
    name: "Caffè latte",
    category: "milk",
    cardImage: "images/latte.jpg",
    detailImage: "images/latte_1.jpg",
    description: "Caffè latte (slo. dob. kavni napitek in mleko) je kavni napitek, pripravljen iz ene ali dveh porcij espresso-ta in parjenega mleka v približnem razmerju od 1:3 do 1:5, na vrhu pa ga prekriva tanka plast mlečne pene. V 9. desetletju 20. stoletja je po zaslugi kavarn v Seattlu postal eden najbolj priljubljenih kavnih napitkov v ZDA. Značilen je po blagem, mlečnem okusu in številnih možnostih prilagoditve. Od cappuccino-ta se razlikuje predvsem po tanjši plasti mlečne pene, ki je običajno debela približno en centimeter. Količina napitka po navadi znaša 300 mL, vsebnost kofeina pa od 64 mg do 128 mg. Postreže se ga vročega v veliki, tradicionalno stekleni, skodelici. Globalno je napitek znan tudi kot zgolj latte, a v Italiji bi ob tem naročilu dobili le kozarec mleka. V Italiji mlečne kavne napitke, kot je caffè latte, pogosto pripravljajo predvsem za zajtrk.",
    preparation: "Za pripravo osnove napitka caffè latte, tj. ene (espresso, 30 mL) ali dveh porcij espresso-ta (doppio, 60 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo cca. 240 mL parjenega mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), s katere večino prekrijemo osnovo. Na koncu preostanek parjenega mleka s pomočjo penilnika mleka pretvorimo v mlečno peno in jo položimo čez napitek.",
    caffeine: {min: 1.5, max: 2.5},
    alternativeNames: "Caffellatte, caffelatte, caffè e latte (Italija), café crème (Paris, Francija), milchkaffee (Nemčija), latte (globalno).",
    origin: "Italija, začetek 20. stoletja."
},

{
    id: "cappuccino",
    name: "Cappuccino",
    category: "milk",
    cardImage: "images/cappuccino.jpg",
    detailImage: "images/cappuccino_1.jpg",
    description: "Cappuccino je italijanski kavni napitek na osnovi espresso-ta, pripravljen po klasičnem pravilu tretjin, tj. espresso, parjeno mleko in gosta mlečna pena v razmerju 1:1:1. Ime izvira iz dunajskega napitka kapuziner, pri katerem so kavni napitek in smetano prilagodili barvi oblačil kapucinskih menihov Habsburške monarhije v 18. stoletju. Običajno se ga postreže od 150 mL do 180 mL. Gosta plast pene na vrhu ohranja napitek majhen, topel in uravnotežen. Je dvakrat manjši in ima izrazitejši okus kot Caffè latte. Vsebnost kofeina znaša 64 mg, postreže pa se ga vročega v veliki skodelici. V Italiji kapučino pijejo izključno dopoldne, naročanje tega napitka po kosilu ali večerji te tiho označi kot turista. Američani so razvili tudi »suho« (večji delež goste mlečne pene) ali »mokro« različico (večji delež parjenega mleka) cappuccina, pogosto večjo od 350 mL. V Italiji cappuccino pijejo izključno dopoldne, nikoli po kosilu. V Sloveniji pa je postal univerzalna pijača, od jutranje rutine do popoldanskega razvajanja.",
    preparation: "Za pripravo osnove napitka cappuccino, tj. dveh porcij espresso-ta (doppio), kar znese 60 mL, uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo parjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), okoli 60 mL, s katerim prekrijemo osnovo. Na koncu pa celotno tekočino prekrijemo še s 60 mL goste mlečne pene, ki jo pripravimo s penilnikom mleka.",
    caffeine: 1.5,
    alternativeNames: "-",
    origin: "Italija, začetek 20. stoletja."
},

{
    id: "flat white",
    name: "Flat white",
    category: "milk",
    cardImage: "images/flat_white.jpg",
    detailImage: "images/flat_white_1.jpg",
    description: "Flat white (slo. dob. čista bela) je avstralsko-novozelandski kavni napitek na osnovi espresso-ta, običajno vsebuje dvojni espresso (doppio), ki ga dopolnjuje žametno gladka mikro pena v približnem razmerju 1:2 (espresso : parjeno mleko). Na vrhu nima debele plasti mlečne pene kot cappuccino, postreže pa se v količini od 150 mL do 165 mL. Je manjši in močnejšega okusa kot caffè latte, saj espresso pride bolj do izraza (manjši delež mleka), hkrati pa napitek ohranja svilnato gladko teksturo. Vsebnost kofeina v napitku znaša okoli 128 mg. Napitek se postreže vroč pogosto v majhni skodelici in z narisanim vzorcem na površini (angl. latte art). Ta način priprave kavnega napitka se je iz Avstralije in Nove Zelandije v začetku 21. stoletja razširil v Združeno kraljestvo. Do leta 2010 so flat white prodajali tudi v tamkajšnjih poslovalnicah ameriške verige Starbucks. Do leta 2013 je bil flat white na voljo tudi v kavarnah New Yorka, eno od njih pa je imel v solastništvu igralec Hugh Jackman, ki je napitek tudi promoviral. Zanimivo je tudi, da se v Združenem kraljestvu izraz flat white economy uporablja za opis londonske mreže internetnih, medijskih in kreativnih podjetij. Izraz izhaja iz knjige Douglasa McWilliamsa The Flat White Economy: How the Digital Economy Is Transforming London and Other Cities of the Future, ki je izšla leta 2015. Poimenovanje se navezuje na priljubljenost napitka flat white med zaposlenimi v teh panogah.",
    preparation: "Za pripravo osnove napitka flat white, kar sta dve porciji espresso-ta (doppio, 60 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo 100 mL parjenega mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), s katerim prekrijemo osnovo.",
    caffeine: 2.5,
    alternativeNames: "Flattie, flat white coffee (angleško govoreče države).",
    origin: "Dilema med Avstralijo in Novo Zelandijo, 9. desetletje 20. stoletja."
},

{
    id: "cortado",
    name: "Cortado",
    category: "milk",
    cardImage: "images/cortado.jpg",
    detailImage: "images/cortado_1.jpg",
    description: "Cortado (slo. dob. rez) je španski kavni napitek, pripravljen iz enakih deležev espresso-ta in parjenega mleka (1:1) ter postrežen vroč v majhnem kozarcu s prostornino približno 120 mL. Ime izhaja iz španskega glagola cortar, ki pomeni prerezati oziroma razredčiti. Mleko ublaži intenzivnost espresso-ta, ne da bi prekrilo njegov značilen okus. Vsebnost kofeina v napitku znaša od 64 mg do 128 mg. Kubanci so z dodatkom sladkorja prišli do svoje različice cortada z imenom cortadito, na Kanarskim otokih pa z dodatkom kondenziranega mleka do napitka poimenovanega leche y leche. V katalonščini se za opis napitka, pri katerem je espresso razredčen z mlekom, uporablja izraz tallat. Najbližji izraz v baskovščini je ebaki, v portugalščini pa pingado ali garoto. Na Češkem ga veriga kavarn Costa Coffee trži pod imenom corto classic. Poznamo pa tudi napitek z imenom gibraltar, ki je enak napitek kot cortado, vendar je postrežen v posebnem 135-mililitrskem kozarcu Libbey Gibraltar.",
    preparation: "Za pripravo osnove napitka cortado, kar je ena (espresso, 30 mL) ali dve porciji espresso-ta (doppio, 60 mL), se uporablja espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo 30 mL ali 60 mL parjenega mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), s katerim prekrijemo osnovo.",
    caffeine: {min: 1.5, max: 2.5},
    alternativeNames: "Gibraltar (San Francisco, ZDA), leche y leche (Kanarski otoki), tallat (Katalonija, Španija), ebaki (Baskija, Španija), pingado, garoto (Portugalska), corto classic (deli Češke) cortado coffee (angleško govoreče države).",
    origin: "Baskija, Španija, začetek 20. stoletja."
},

{
    id: "espresso macchiato",
    name: "Espresso macchiato",
    category: "milk",
    cardImage: "images/espresso_macchiato.png",
    detailImage: "images/espresso_macchiato_1.jpg",
    description: "Espresso macchiato (slo. dob. obarvan espresso) je italijanski espresso, ki je »obarvan« z majhno količino mlečne pene, postrežen vroč običajno v zelo majhni skodelici v količini približno 35 mL. Beseda macchiato dobesedno pomeni obarvan oziroma označen. Gre za najmanjši odmik od čistega espresso-ta, s čimer se ohrani vsa njegova intenzivnost, majhna količina mlečne pene pa okus le nekoliko zmehča. Vsebnost kofeina v napitku znaša okoli 64 mg. Verjetno gre za enega najbolj zavajajočih imen v svetu kave: na primer pri Starbucks macchiato pomeni velik, inverzen latte s sirupom, kar sploh ni podobno originalu. V Avstraliji imajo tudi svojo različico z imenom long macchiato, ki je običajno pripravljen iz dvojnega espresso-ta z dodatkom majhne količine teksturiranega mleka (teksturirano mleko je mleko, ki se speni pred segrevanjem, medtem ko se parjeno mleko peni in segreva hkrati). Kozarec pri tem večinoma ostane prazen.",
    preparation: "Za pripravo osnove napitka espresso macchiato, kar je ena porcija espresso-ta (30 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Preko osnove nato prelijemo kanček (5 mL) mlečne pene, ki jo pripravimo s pomočjo penilnika mleka.",
    caffeine: 1.5,
    alternativeNames: "Caffè macchiato, macchiato (Italija).",
    origin: "Italija, 9. desetletje 20. stoletja."
},

{
    id: "latte macchiato",
    name: "Latte macchiato",
    category: "milk",
    cardImage: "images/latte_macchiato.jpg",
    detailImage: "images/latte_macchiato_1.jpg",
    description: "Latte macchiato (slo. dob. obarvano mleko) je italijanski večplastni kavni napitek, pri katerem je parjeno mleko »obarvano« s porcijo espresso-ta. Postreže se vročega v velikem kozarcu, ponavadi okoli 300 mL. Vsebnost kofeina v napitku znaša okoli 64 mg. Gre za nekakšen inverz od caffè latte – najprej se doda mleko, nato espresso – kar ustvari izrazite plasti mleka, kavne komponente in mlečne pene. Čeprav je videti izrazit, je okus precej blag, saj je ena porcija espresso-ta razporejena v polnem kozarcu mleka.",
    preparation: "Za pripravo osnove napitka latte macchiato, kar je ena porcija espresso-ta (30 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). V visoko stekleno skodelico najprej dodamo 270 mL parjenega mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), ki ga ponavadi pripravimo s pomočjo espresso aparata. Nato pa dodamo porcijo espresso-ta in pazimo, da se sloji ohranijo.",
    caffeine: 1.5,
    alternativeNames: "-",
    origin: "Italija, 9. desetletje 20. stoletja."
},

{
    id: "caffè mocha",
    name: "Caffè Mocha",
    category: "milk",
    cardImage: "images/mocha.jpg",
    detailImage: "images/mocha_1.jpg",
    description: "Caffè Mocha (slo. dob. kavni napitek iz Moche) je ameriški kavni napitek na osnovi dvojnega espresso-ta (doppio), ki združuje espresso, čokolado in parjeno mleko v razmerju 1:2:7 ter je včasih prelit s stepeno smetano. Ime izhaja iz mesta Mokha v Jemnu, zgodovinskega pristanišča, povezanega s trgovino s kavo. Po okusu je podoben kombinaciji latteja in vroče čokolade. Čokolada poleg okusa prispeva tudi nekaj kofeina in teobromina, zato ima napitek nekoliko več stimulativnih snovi kot običajni latte. Vsebnost kofeina napitka je tako od 90 mg do 130 mg. Napitek se pogosto postreže vroč v večjem kozarcu, saj ga običajno znese 300 mL. Različica napitka je white caffè Mocha, pri kateri se namesto mlečne ali temne čokolade uporablja bela čokolada. Obstajajo tudi različice, pri katerih se kombinirata obe vrsti čokoladnega sirupa. Ta mešanica je poznana pod različnimi imeni, med drugim kot black-and-white Mocha, marble Mocha, tan Mocha, tuxedo Mocha in zebra Mocha. Druga različica je mochaccino, ki je pripravljena iz dvojnega espresso-ta (doppio) ter kombinacije parjenega mleka in kakava v prahu ali čokoladnega mleka. Tako mochaccino kot tudi caffè Mocha sta lahko obogatena s čokoladnim sirupom, stepeno smetano ter dodatki, kot so cimet, muškatni orešček ali čokoladni posipi. French White Mocha je drugo ime za mochaccino, vendar brez cimeta v prahu. Tretja različica caffè Mocha pa je pripravljena iz drip coffee-ja, parjenega mleka in dodane čokolade. V bistvu gre za kombinacijo skodelice kavnega napitka in vroče čokolade.",
    preparation: "Za pripravo napitka caffè Mocha najprej v visok kozarec nalijemo čokoladni sirup ali staljeno čokolado (30 mL). Nato dodamo dve porciji espresso-ta (60 mL), ki ga pripravimo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg) in premešamo. Na koncu dodamo še cca. 210 mL parjene mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), ki ga ponavadi pripravimo s pomočjo espresso aparata.",
    caffeine: {min: 2, max: 2.5},
    alternativeNames: "Mocha, mocaccino, mochachino, mochaccino (globalno).",
    origin: "Evropa in ZDA, začetek 20. stoletja."
},

{
    id: "caffè breve",
    name: "Caffè breve",
    category: "milk",
    cardImage: "images/breve.jpg",
    detailImage: "images/breve_1.webp",
    description: "Caffè breve (slo. dob. kratki kavni napitek) je ameriški kavni napitek na osnovi dvojnega espresso-ta (doppio), podoben caffè latte-ju, vendar je pripravljen s parjeno mešanico polnomastnega mleka in smetane (angl. half-and-half) v razmerju 1:1 namesto običajnega mleka. Zaradi tega velja za enega najbogatejših napitkov na osnovi espresso-ta in mleka. Večja vsebnost mlečne maščobe ustvari gostejšo in bolj sladko skodelico kavnega napitka ter ublaži morebitno grenkobo dodanega espresso-ta. Izraz breve izvira iz italijanščine in pomeni “kratek”. Količina napitka običajno znaša 300 mL, vsebnost kofeina pa okoli 128 mg. Postreže se ga vročega v veliki skodelici.",
    preparation: "Za pripravo caffè breve najprej segrejemo in spenimo mešanico polnomastnega mleka in smetane, narejene s pomočjo aparata za stepanje (angl. half-and-half), v razmerju 1:1. Nato s pomočjo espresso aparata pripravimo dvojno porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg) oziroma doppio, kar je približno 60 mL in jo nalijemo v veliko skodelico. Dodamo cca. 240 mL vročega half-and-half-a, pri tem pa zadržimo mlečno peno. Na koncu peno z žlico zajamemo in jo razporedimo po vrhu napitka.",
    caffeine: 2.5,
    alternativeNames: "Breve, breve latte (globalno), breve coffee, half-and-half latte (angleško govoreče države).",
    origin: "ZDA, 7. desetletje 20. stoletja."
},

{
    id: "piccolo latte",
    name: "Piccolo latte",
    category: "milk",
    cardImage: "images/piccolo_latte.jpg",
    detailImage: "images/piccolo_latte_1.jpg",
    description: "Piccolo latte (slo. dob. majhen kavni napitek in mleko) je avstralski kavni napitek na osnovi porcije ristretta s parjenim mlekom v razmerju od 1:3 do 1:4. Postreže se ga vročega pogosto v zelo majhni skodelici, saj napitka znese zgolj približno 90 mL. Ime piccolo izhaja iz italijanščine in pomeni “majhen”. Lahko ga razumemo kot nekakšen baristov degustacijski latte – ponuja teksturo in kremastost mleka, vendar v manjši količini. Vsebnost kofeina napitka znaša cca. 55 mg.",
    preparation: "Za pripravo osnove napitka piccolo latte, kar je ena porcija ristretta (20 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 20 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo parjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), 70 mL, s katerim prekrijemo osnovo.",
    caffeine: 1,
    alternativeNames: "Piccolo (globalno), piccolo coffee, mini latte (angleško govoreče države), macchiato largo (Španija, Portugalska).",
    origin: "Sydney, Avstralija, začetek 21. stoletja."
},

{
    id: "magic",
    name: "Magic",
    category: "milk",
    cardImage: "images/magic.jpg",
    detailImage: "images/magic_1.jpg",
    description: "Magic je kavni napitek iz Melbourna, pripravljen iz dvojnega ristretta in flat white mleka v razmerju okoli 1:2, pri čemer je količina napitka od 120 mL do 150 mL. Vsebnost kofeina v napitku znaša cca. 110 mg. Dve porciji ristretta in manjša količina mleka ustvarita intenzivnejši okus kot pri flat white-u. Tekstura ostaja enako svilnata in kremasta zaradi fine mikro-pene, vendar je razmerje nekoliko bolj usmerjeno v okus kave. Napitek se postreže vroč v majhni skodelici. Do začetka 3. desetletja 21. stoletja je bil magic v melbournskih kavarnah večinoma napitek, ki ni bil naveden na meniju. Poznavanje napitka med prebivalci mesta je bilo različno, nekateri zanj sploh niso vedeli, drugi pa so ga dojemali kot že dolgo uveljavljeno pijačo. V drugih avstralskih mestih je bil precej manj poznan.",
    preparation: "Za pripravo osnove napitka magic, kar sta dve porciji ristretta (40 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 20 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo flat white mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro, tako da nastane pena), 80 mL, s katerim prekrijemo osnovo.",
    caffeine: 2,
    alternativeNames: "Magic coffee (angleško govoreče države).",
    origin: "Melbourne, Avstralija, začetek 21. stoletja."
},

{
    id: "café con leche",
    name: "Café con leche",
    category: "milk",
    cardImage: "images/con_leche.jpg",
    detailImage: "images/con_leche_1.jpg",
    description: "Café con leche (slo. kavni napitek z mlekom) je klasičen španski in latinskoameriški napitek, pripravljen iz močnega napitka drip coffee ali espresso-ta in poparjenega mleka v razmerju 1:1. Pogosto je tudi sladkan. Poparjeno mleko napitku zagotavlja gladko in toplo teksturo brez mlečne pene, enako razmerje kavne komponente in mleka pa ustvari uravnotežen okus. Gre za preprost in nasiten zajtrkovalni napitek, popularen v Španiji, Latinski Ameriki in drugih diasporičnih latinskoameriških skupnostih, katerega korenine segajo v evropske države 17. stoletja. Običajno ga znese 200 mL, postreže pa se ga vročega v veliki skodelici. Vsebnost kofeina se giblje med 64 mg (v primeru, da uporabimo espresso) in 95 mg (v primeru, da uporabimo filtriran kavni napitek). Obstajata tudi dve različici napitka café con leche z imeni café con leche en vaso (slo. kavni napitek z mlekom v kozarcu) in café con leche de desayuno (slo. kavni napitek z mlekom za zajtrk – večja količina napitka).",
    preparation: "Za pripravo osnove napitka café con leche, kar so dobre tri porcije espresso-ta (100 mL), uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo poparjeno mleko (mleko, segreto do 83 °C), 100 mL, s katerim prekrijemo osnovo in premešamo.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "-",
    origin: "Španija, 20. stoletje."
},

{
    id: "café au lait",
    name: "Café au lait",
    category: "milk",
    cardImage: "images/au_lait.jpg",
    detailImage: "images/au_lait_1.jpg",
    description: "Café au lait (slo. kavni napitek z mlekom) je francoska klasika, pripravljena iz napitka drip coffee in vročega mleka v razmerju 1:1. Napitek se postreže vroč v veliki in široki skodelici oziroma skledi brez ročaja, imenovani bol, tradicionalno ob zajtrku. Drip coffee daje napitku blažji in bolj zaokrožen okus kot napitki na osnovi espresso-ta. Napitka ponavadi znese okoli 240 mL, ki vsebuje med 60 mg in 95 mg kofeina. V številnih ameriških kavarnah je café au lait napitek iz močnega kavnega napitka, pripravljenega s kapljičnim načinom (angl. drip coffee), ali s francosko stiskalnico (angl. french press), ki ji je dodano parjeno mleko. V New Orleans-u namesto vročega mleka uporabijo poparjeno mleko in napitku primešajo cikorijo, kar izvira iz pomanjkanja kave v času ameriške državljanske vojne. V kavarnah Starbucks je napitek znan pod imenom caffè misto in namesto vročega mleko vključuje spenjeno mleko. V nemško govorečih državah pa boste ob naročilu napitka milchkaffee dobili napitek iz drip coffee-ja in poparjenega mleka. Bela kava kot jo poznamo v Sloveniji ni enačica Café au lait-u, saj se pri beli kavi kavni osnovi doda hladno (nesegreto) mleko.",
    preparation: "Café au lait pripravimo tako, da najprej pripravimo napitek drip coffee s pomočjo kavnega aparata (120 mL), pri čemer voda perkolira skozi kavni sloj in poteče ekstrakcija trdno-tekoče. Nato zagrejemo mleko in ga cca. 120 mL prelijemo čez kavno osnovo.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Koffie verkeerd (Nizozemska).",
    origin: "Francija, 17. stoletje."
},

{
    id: "galão",
    name: "Galão",
    category: "milk",
    cardImage: "images/galao.jpg",
    detailImage: "images/galao_1.webp",
    description: "Galão je portugalski kavni napitek z veliko mleka – vsebuje eno porcijo espresso-ta in spenjeno mleko v razmerju približno 1:3. Postreže se vroč ponavadi v velikem kozarcu s prostornino približno 250 mL. Vsebnost kofeina napitka znaša cca. 128 mg. Gre za standardno naročilo v portugalskih kavarnah in slaščičarnah. Lahko ga razumemo kot portugalskega sorodnika latte-ja, vendar je priprava preprostejša. Manjša različica se imenuje garoto (slo. majhen fant), ki se postreže v majhni skodelici. Če pa je razmerje espresso-ta in spenjenega mleka 1:1, se napitek imenuje meia de leite (slo. pol mleka) in se običajno postreže v skodelici. Ob naročilu napitka galão escuro, dobimo različico z nekoliko večjim delež espresso-ta, ob naročilu napitka galão claro, pa različico z nekoliko večjim deležem spenjenega mleka.",
    preparation: "Za pripravo osnove napitka galão, tj. dobrih dveh porcij espresso-ta (doppio), 60 mL, uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Prav tako z njim pogosto pripravimo spenjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro, vsebuje več zraka in večje zračne mehurčke kot parjeno mleko), slabih 190 mL, s katerim prekrijemo osnovo.",
    caffeine: 2.5,
    alternativeNames: "Portuguese latte (globalno).",
    origin: "Lizbona, Portugalska, 3. desetletje 20. stoletja."
},

{
    id: "café bombón",
    name: "Café bombón",
    category: "milk",
    cardImage: "images/bombon.jpg",
    detailImage: "images/bombon_1.jpg",
    description: "Café bombón je valencijski kavni napitek, pri katerem se espresso v razmerju 1:1 prelije čez sladkano kondenzirano mleko. Običajno ga znese okoli 60 mL z vsebnostjo kofeina cca. 64 mg. Postreže se vroč v zelo majhnem kozarcu, tako da ostaneta obe plasti vidno ločeni. Za razporeditev plasti poskrbi razlika v gostoti – gostejše kondenzirano mleko ostane na dnu, espresso pa se zadrži nad njim. Pred pitjem napitek premešamo. Café bombón ima po svetu tudi razne različice, med drugim azijska različica (pripravljena je iz mlete kave namesto espresso-ta), café bombón con hielo (napitek se postreže z ledom), čokoladni bombón (med kondenzirano mleko in espresso se doda plast čokoladnega sirupa ali kakava), café bombón crema (na vrhu se doda majhna plast mlečne pene ali stepene smetane), café bombón po valencijsko (občasno vključuje zvitek pomarančnega olupka ali aromatiziran sirup).",
    preparation: "Café bombón pripravimo tako, da najprej pripravimo sladkano kondenzirano mleko. Polnomastnemu mleku dodamo sladkor v razmerju od 1:2 do 1:3. Mešamo in počasi segrevamo, dokler ne izhlapi cca. 60 % vode. 30 mL sladkanega kondenziranega mleka nato prelijemo v kozarec in previdno (pogosto preko žlice) dolijemo eno porcijo espresso-ta (30 mL), za katerega pripravo uporabimo espresso aparat (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Napitek mora ostati razslojen.",
    caffeine: 1.5,
    alternativeNames: "Café con leche condensada (Španija in Latinska Amerika).",
    origin: "Valencija, Španija, 6. desetletje 20. stoletja."
},

{
    id: "wiener melange",
    name: "Wiener melange",
    category: "milk",
    cardImage: "images/wiener_melange.jpg",
    detailImage: "images/wiener_melange_1.jpg",
    description: "Wiener melange je avstrijski kavni napitek, značilen za dunajsko kavarniško kulturo, ki je od leta 2011 vpisana na avstrijski nacionalni seznam kulturne dediščine pri UNESCO. Pripravljen je iz blažjega espresso-ta (espresso, ki se mu doda vroča voda), enake količine parjenega mleka in plasti mlečne pene na vrhu (1:1) – lahko ga razumemo kot nežnejšega dunajskega sorodnika cappuccina. V primerjavi s cappuccinom je vse pri njem nekoliko blažje – od manj intenzivnega espresso-ta do nežnejše mlečne pene. Količinsko napitka običajno znese okoli 200 mL z vsebnostjo kofeina okoli 50 mg. Postreže se ga vročega v majhni skodelici. Čeprav se tudi na samem Dunaju lahko zgodi, da ko naročiš Wiener melange, postrežejo espresso con panna.",
    preparation: "Za pripravo napitka Wiener melange najprej s pomočjo espresso aparata pripravimo eno porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), ki znese 30 mL in jo razredčimo z vročo vodo do okoli 80 mL. S pomočjo istega aparata pripravimo tudi parjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), 80 mL, s katerim prekrijemo osnovo. Na koncu napitek prekrijemo še s cca. 40 mL mlečne pene, ki jo pripravimo s penilnikom mleka.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Café Vienna, Vienna coffee, melange (globalno).",
    origin: "Dunaj, Avstrija, 19. stoletje."
},

{
    id: "spanish latte",
    name: "Spanish latte",
    category: "milk",
    cardImage: "images/spanish_latte.jpg",
    detailImage: "images/spanish_latte_1.jpg",
    description: "Spanish latte je sodoben kavni napitek iz espresso-ta, parjenega mleka in sladkanega kondenziranega mleka v približnem razmerju 2:5:1. Kljub imenu ga Španija ni izumila – napitek se je kot sodoben kavni trend pojavil predvsem v kavnih verigah v Združenih arabskih emiratih, Savdski Arabiji in na Filipinih. Postreže se lahko vroč ali z ledom v veliki skodelici ali kozarcu. Znese ga okoli 240 mL in vsebuje do 128 mg kofeina. Za sladkost poskrbi kondenzirano mleko, ki napitku daje bolj zaokrožen in izrazito sladek okus kot pri latte-ju. Navdih črpa iz španskega café con leche in napitka leche y leche iz Kanarskih otokov.",
    preparation: "Za pripravo Spanish latte-ja najprej pripravimo sladkano kondenzirano mleko. Polnomastnemu mleku dodamo sladkor v razmerju od 1:2 do 1:3. Mešamo in počasi segrevamo, dokler ne izhlapi cca. 60 % vode. 30 mL sladkanega kondenziranega mleka nato prelijemo velik kozarec ali skodelico. Nato s pomočjo espresso aparata pripravimo dve porciji espresso-ta oz. doppio (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese 60 mL. Tega prilijemo sladkanemu kondenziranemu mleku. Na koncu s pomočjo istega aparata pripravimo tudi parjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), 150 mL in ga dodamo v kozarec oz. skodelico.",
    caffeine: 2.5,
    alternativeNames: "-",
    origin: "ZAE, 2. desetletje 21. stoletja."
},

{
    id: "butter coffee",
    name: "Butter coffee",
    category: "milk",
    cardImage: "images/butter.jpg",
    detailImage: "images/butter_1.jpg",
    description: "Butter coffee je pripravljen kavni napitek (način priprave ni pomemben), zmešan z neslanim maslom in MCT (angl. medium-chain triglyceride, slo. srednjeverižni trigliceridi) ali kokosovim oljem. Pri mešanju komponent se maščobe emulgirajo, zato nastane penast in kremast napitek. Količina napitka je običajno do 300 mL, zato se ga postreže vročega v veliki skodelici, vsebnost kofeina pa sega do 95 mg. Gre za ameriški trend 21. stoletja, povezan z blagovno znamko Bulletproof, ki jo je populariziral podjetnik Dave Asprey. Navdih za znamko je predstavljal tradicionalni tibetanski čaj z maslom iz jakovega mleka, imenovan po cha. Butter coffee se pogosto uživajo ljudje pri zajtrku, ki sledijo keto dieti, za katero je značilen visok vnos maščob in nizek vnos ogljikovih hidratov. Domnevne zdravstvene trditve, povezane z napitkom, so predmet razprav. Mnogi zagovorniki butter coffee-ja trdijo, da zagotavlja dolgotrajnejšo energijo, izboljšuje mentalno jasnost in pomaga pri izgubi telesne mase, predvsem z zmanjševanjem občutka lakote. Ker neposrednih raziskav o zdravstvenih koristih in tveganjih napitka ni veliko, lahko njegove učinke ocenjujemo predvsem na podlagi raziskav posameznih sestavin. V eni od raziskav so moški, ki so štiri tedne uživali zajtrk z 22 g MCT-olja, pri kosilu zaužili približno 220 kcal manj in izgubili več telesne maščobe kot skupina, ki je pri zajtrku uživala predvsem dolgoverižne maščobe. Ni pa dokazov, da bi samo dodajanje MCT olja brez drugih sprememb prehrane povzročilo izgubo telesne mase. MCT se lahko neposredno uporabijo kot vir energije ali pa jih telo pretvori v ketone, ki nastajajo v jetrih iz maščobnih kislin in lahko služijo kot energijski vir. To nakazuje na morebitni energijski učinek napitka. Butter coffee se na račun energijskega učinka pogosto oglašuje tudi kot napitek, ki izboljšuje mentalno jasnost in kognitivne sposobnosti (več energije za možgane). Čeprav je uporaba ketonov kot vira energije za možgane raziskana pri nekaterih nevrodegenerativnih boleznih, ni dokazov, da MCT oziroma ketoni pri zdravih ljudeh izboljšujejo mentalno jasnost. Bolj verjetno je, da občutek večje zbranosti in budnosti po uživanju napitka izvira predvsem iz kofeina v kavi, za katerega obstajajo precej boljši dokazi o izboljšanju budnosti in pozornosti.",
    preparation: "Za napitek butter coffee najprej pripravimo cca. 270 mL kavne osnove, ki je lahko na katerikoli način pripravljen kavni napitek, bodisi drip coffee, french press coffee, itd. Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Kavni osnovi nato dodamo par žlic neslanega masla in 15 mL MCT ali kokosovega olja ter premešamo.",
    caffeine: 2,
    alternativeNames: "Bulletproof coffee, fat coffee, oily coffee (angleško govoreče države), keto coffee (globalno).",
    origin: "ZDA, 1. desetletje 21. stoletja."
},
    
{
    id: "dirty chai",
    name: "Dirty chai",
    category: "milk",
    cardImage: "images/dirty_chai.jpg",
    detailImage: "images/dirty_chai_1.webp",
    description: "Dirty chai (slo. umazan čajni napitek) je chai latte (začinjen črni čajni napitek, pogosto masala chai, s parjenim mlekom), ki je “umazan” z od eno do dvema porcijama espresso-ta (doppio). Napitek se postreže vroč ali z ledom pogosto v veliki skodelici, saj ga znese okoli 300 mL. Začinjeni čaj in espresso skupaj povečata vsebnost kofeina, ki znaša med 100 mg in 160 mg na skodelico. Napitek združuje tople in sladke začimbe, kot so cimet, kardamom, klinčki, ingver in črni poper, z bogatim in izrazitim okusom kave. Obstaja anekdota, da je napitek nastal po nesreči, ko je barista v londonski kavarni pomotoma v chai latte gostu dodal espresso.",
    preparation: "Za pripravo napitka dirty chai najprej pripravimo sam čajni napitek iz ustreznega čaja in začimb, tako za čaj in začimbe namakamo v vrečki ali proste v vroči vodi (ekstrakcija trdno-tekoče). 85 mL čajnega napitka natočimo v veliko skodelico in dodamo 170 mL parjenega mleka (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro), ki ga pripravimo s pomočjo espresso aparata. Z isto napravo pripravimo še cca. 45 mL espresso-ta, ki ga na koncu dodamo na vrh napitka.",
    caffeine: {min: 2, max: 3},
    alternativeNames: "Java chai (Evropa), red-eye chai, or turbo-charger chai, tough-guy chai, (ZDA, Združeno kraljestvo), dirty chai latte, espresso chai (globalno).",
    origin: "Združeno kraljestvo in ZDA, 10. desetletje 20. stoletja."
},

{
    id: "drip coffee",
    name: "Drip coffee",
    category: "methods",
    cardImage: "images/drip.jpg",
    detailImage: "images/drip_1.webp",
    description: "Drip coffee (slo. kapljični kavni napitek, slo. pog. filter kava) je način priprave kavnega napitka, izveden s pomočjo gravitacije, pri čemer vroča voda prehaja skozi mleto kavo (čemur pravimo perkolacija), ki je v papirnatem ali kovinskem filtru. Ta način priprave sega do Nemke Melitte Bentz, ki je patentirala papirnati filter za kavo. Rezultat je čist in uravnotežen kavni napitek, ki ga je mogoče pripraviti v večjih količinah. Za standardno količino 240 mL znese vsebnost kofeina od 95 mg. Ima pa drip coffee problem, da je tekočina, ki priteče skozi filter na začetku močnejša (višja koncentracija) kot ta, ki priteče kasneje. Razlog je v tem, da je z napredovanjem ekstrakcije iz kavne usedline na voljo vedno manj snovi. Tako se pojavi problem, kako narediti dve enako močni skodelici iz ene šarže. Matematično je bilo pokazano, da je mogoče primerljivo moč oziroma koncentracijo dveh skodelic doseči z uporabo Thue–Morseovega zaporedja prelivanja močnejše in šibkejše tekočine med seboj. Gre za najpogostejši način priprave kavnega napitka v Severni Ameriki. Če je v Severni Ameriki in Skandinaviji na meniju naveden samo »kavni napitek«, bodo skoraj vedno postregli prav to. V kavarnah tretjega sveta se isti način priprave pogosto trži pod imenom batch brew.",
    caffeine: 2,   
    alternativeNames: "Regular coffee (Severna Amerika, Skandinavija), filter coffee, drip-brew, brewed coffee (globalno).",
    origin: "Francija, 19. stoletje (koncept). ZDA, 1908 (moderni način)."
},

{
    id: "pour-over",
    name: "Pour-over",
    category: "methods",
    cardImage: "images/pour-over.jpg",
    detailImage: "images/pour-over_1.jpg",
    description: "Pour-over (slo. prelito čez) je ročni način priprave kavnega napitka (podobno kot filtriran kavni napitek), pri kateri vročo vodo postopoma prelivamo čez mleto kavo. Gre za počasen in natančen gravitacijsko gnan način priprave, ki se je izpopolnil v japonskih kavarnah kissaten, pozneje pa ga je standardiziral predvsem oprema Hario V60, predstavljena leta 2005. V primerjavi z drip coffee način pour-over običajno proizvede čistejši in svetlejši napitek, pri katerem bolje pridejo do izraza značilnosti izvora kavnih zrn. Priprava pour-over se običajno začne tako, da papirnati filter prelijemo z majhno količino vroče vode, s čimer odstranimo morebiten okus po papirju. Nato dodamo mleto kavo in jo enakomerno poravnamo. Na kavo zlijemo manjšo količino vroče vode in počakamo približno 40 sekund, preden nadaljujemo s prelivanjem. To predhodno omočenje, imenovano “blooming” (slo. cvetenje), povzroči sproščanje ogljikovega dioksida (CO₂) iz kavne usedline v obliki mehurčkov ali pene ter lahko izboljša okus napitka. Preostalo odmerjeno količino vode nato počasi in enakomerno dolivamo s krožnimi gibi čez kavo, kar omogoča počasnejšo perkolacijo in ekstrakcijo trdno-tekoče. Prehitro dolivanje lahko povzroči bolj vodeno napitek, medtem ko lahko počasnejše prelivanje ustvari bogatejši okus. Za standardno količino 240 mL znese vsebnost kofeina od 95 mg. V nasprotju s pripravo v francoski stiskalnici (french press), kjer je kavna usedlina ves čas potopljena v vodi, pour-over omogoča natančnejši nadzor nad ekstrakcijo. Tudi dodatno mešanje oziroma premikanje kavne usedline, na primer z rahlim vrtenjem, lahko izboljša ekstrakcijo.",
    caffeine: 2, 
    alternativeNames: "Hand-drip coffee, manual drip (angleško govoreče države), filter coffee (globalno).",
    origin: "ZDA in Japonska, začetek 20. stoletja."
},
    
{
    id: "french press",
    name: "French press",
    category: "methods",
    cardImage: "images/french_press.jpg",
    detailImage: "images/french_press_1.webp",
    description: "French press (slo. francoska stiskalnica) je način priprave kavnega napitka, pri katerem je mleta kava približno štiri minute popolnoma potopljena v vročo vodo, nato pa se ročno stisne skozi kovinsko mrežico. Sodobna oblika naprave je bila prvič patentirana v Italiji leta 1929, leta 1958 pa jo je izpopolnil Faliero Bondanini. Ker kovinska mrežica ne zadrži kavnih olj tako kot papirnati filter, je kavni napitek polnejši, težji in bogatejši kot pri načinih priprave, ki vključujejo papirnati filter. Gre za enega najbolj polnih kavnih napitkov v tem vodniku. Kavni napitek se pripravi tako, da v aparat damo grobo mleto kavo in vročo vodo pri temperaturi do 96 °C. Običajno se uporabi približno 30 g kave na 500 ml vode. Po okoli 4 minutah namakanja bat počasi potisnemo navzdol, s čimer ločimo usedlino od tekočine. Tekočino nato postrežemo. Za french press je najprimernejša groba pomletje (kot kuhinjska sol). Drobneje mleta kava ima manjšo prepustnost, zato je za potisk bata potrebne več sile, drobni delci pa lahko tudi preidejo skozi filter v napitek. Poleg tega se drobneje mleta kava hitreje ekstrahira, kar lahko povzroči neželen grenak okus. Za standardno količino 240 mL znese vsebnost kofeina od 107 mg. Ena od različic french press-a, imenovana tudi french pull ali reverse french press, kot filter uporablja mrežasto košarico, ki se povleče proti pokrovu in tako loči kavno usedlino od napitka. Druga različica, pri kateri se za kavno usedlino uporablja košarica, se imenuje american press. Pri tem se najprej v posodo doda vroča voda, nato pa se košarica z mleto kavo počasi potisne skozi vodo navzdol.",
    caffeine: 2, 
    alternativeNames: "Coffee press (angleško govoreče države), cafetière (Združeno kraljestvo, Francija, Nizozemska), coffee plunger (Nova Zelandija, Avstralija, Južna Afrika), cafetière à piston (Francija), caffettiera a stantuffo (Italija), pressstempelkanne, stempelkanne, stabfilterkanne, kaffeepresse, bistrokanne (nemško govoreče države).",
    origin: "Francija, 1852 (koncept). Francija, 1958 (moderni način)."
},

{
    id: "aeropress",
    name: "Aeropress",
    category: "methods",
    cardImage: "images/aeropress.jpg",
    detailImage: "images/aeropress_1.webp",
    description: "Aeropress je naprava za pripravo kavnega napitka, ki podobno kot french press združuje namakanje in uporabo pritiska. Leta 2005 ga je v ZDA izumil inženir Alan Adler. Kava se običajno namaka v vroči vodi eno do dve minuti, nato pa se s pritiskom bata (kot pri brizgi) potisne skozi papirnati ali kovinski filter. Tako najprej poteče ekstrakcijo trdno-tekoče v stacionarni vodi, nato pa še pri perkoliranju skozi kavni sloj. Nastali kavni napitek je po intenzivnosti okusa nekje med drip coffee in espressom – je bolj koncentriran, gladek in manj grenak. Za standardno količino 240 mL znese vsebnost kofeina od 95 mg do 110 mg. Alan Adler, inženir s Stanforda, je sicer izumil tudi leteči obroč Aerobie, zato ni naključje, da je pri zasnovi Aeropressa posebno pozornost namenil fiziki bata in pritiska. Leta 2019 je podjetje AeroPress Inc. predstavilo AeroPress Go, potovalno različico z manjšo prostornino in manjšimi dodatki, ki se zložijo v plastično skodelico s pokrovom. Avgusta 2021 je kanadska družba Tiny Capital pridobila večinski delež v podjetju AeroPress Inc. V naslednjih letih je podjetje predstavilo še več različic in dodatkov, med drugim: AeroPress XL (različica z dvojno prostornino, ki vključuje plastično karafo), AeroPress Premium in AeroPress Steel (naprednejša modela z dvojno steno iz stekla oziroma kovine), AeroPress Go Plus (prenovljena različica modela Go z izolirano potovalno skodelico) ter različne prozorne in barvne različice obstoječih modelov.",
    caffeine: 2,
    alternativeNames: "-",
    origin: "ZDA, 2005."
},

{
    id: "moka pot coffee",
    name: "Moka pot coffee",
    category: "methods",
    cardImage: "images/moka_pot.jpg",
    detailImage: "images/moka_pot_1.webp",
    description: "Moka pot coffee (slo. kavni napitek iz moka kavnika) je močan kavni napitek, pripravljen na štedilniku s pomočjo tlaka vodne pare, ki znaša približno 1,5 barg. Voda se na dnu kavnika segreje, kar povzroči, da se tlak v prekatu dvigne (višji parni tlak vode in ekspanzija ujetega zraka) in potisne vodo navzgor skozi sloj mlete kave. Ekstrakt gre nato skozi filter in v zgornji prekat, kjer se zbira končni napitek. Napitka običajno znese okoli 60 mL (tradicionalna velikost moka kavnika) in vsebuje cca. 100 mg kofeina. Rezultat naprave je temna in intenzivna tekočina, podobna espresso-tu, vendar je tlak precej nižji od cca. 9 barg, ki se uporablja pri pripravi espresso-ta, zato jo poznavalci praviloma označujejo kot močan kavni napitek in ne kot pravi espresso. Kavnik je znan po značilni osmerokotni obliki, ki ga je Alfonso Bialetti v sodelovanjju z inženirjem Luigijem Di Pontijem leta 1933 začel izdelovati v Italiji. Ime izhaja iz mesta Mokha v Jemnu, ki je bilo zgodovinsko pomembno središče svetovne trgovine s kavo. Izvirnik in številni sodobni modeli so izdelani iz aluminija z ročajem iz bakelita, obstajajo pa tudi izvedbe iz nerjavnega jekla in drugih zlitin. Nekateri modeli imajo zgornji del iz toplotno odpornega stekla. Med različicami moka kavnika, ki so se pojavile od 4. desetletja 20. stoletja, so tudi modeli, ki imajo v spodnjem delu vgrajen električni grelni element, omogočajo hitrejšo pripravo napitka (vgrajen regulacijski ventil, ki omogoča hitrejši porast tlaka, višji tlak in temperaturo v kavniku, kar pomeni hitrejšo ekstrakcijo), pripravo mlečne pene in pripravo kavnega napitka tudi z mikrovalovi.",
    caffeine: 2,
    alternativeNames: "Moka, macchinetta, la macchinetta, caffettiera (Italija), stovetop espresso (angleško govoreče države).",
    origin: "Območje Nemčije, Prusija, 1818 (koncept). Italija, 1933 (moderni način)."
},

{
    id: "percolator coffee",
    name: "Percolator coffee",
    category: "methods",
    cardImage: "images/percolator.jpg",
    detailImage: "images/percolator_1.jpg",
    description: "Percolator coffee (slo. kavni napitek iz perkolatorja) je kavni napitek, ki se pripravi v posebni posodi imenovani perkolator. Princip priprave sledeč. Voda se na dnu prekolatorja segreje neposredno z električno energijo ali preko štedilnika. Voda se privede do vretja, kar povzroči porast tlaka v prekatu z vodo (nastajanje vodne pare in širjenje zraka nad gladino). Ta tlak potisne vodo po vertikalni cevi na vrh perkolatorja, da zadane spodnji del pokrova. Voda nato teče nazaj navzdol v spodnji prekat in spotoma preide sloj grobo mlete kave (čemur pravimo perkolacija), ki je imobilizirana  na filtru in držalu med spodnjim in zgornjim prekatom. Ta proces se večkrat ponovi. Obratovanje je podobno kot pri Moka kavniku (Moka pot), le da pri njem voda le enkrat preide skozi sloj mlete kave. Večkratno pretakanje vrele vode ustvari močno, izrazit tradicionalni kavni napitek, vendar brez nežnosti in prefinjenosti, značilne za sodobnejše načine priprave. To lahko privede tudi do prekomerne ekstrakcije (preveč grenak napitek), a strokovnjaki vedo na kateri točki proces ustaviti, da dobijo želeni rezultat. Za standardno količino 240 mL znese vsebnost kofeina med 95 mg do 140 mg. Ta način priprave izvira iz Pariza leta 1819, pozneje pa so ga izpopolnili v ZDA, kjer je Hanson Goodrich leta 1889 patentiral različico za pripravo na štedilniku. Kasneje pa so se razvile različice na električno energijo. Veliki perkolatorji, imenovani kavne žare, se pogosto uporabljajo v pisarnah, menzah, na skupnostnih in cerkvenih srečanjih ter drugih dogodkih, kjer je treba naenkrat pripraviti večje količine napitka.",
    caffeine: {min: 2, max: 2.5},
    alternativeNames: "-",
    origin: "München, kraljevina Bavarska, med 1810 in 1814 (koncept). ZDA, sredina 20. stoletja (moderni način)."
},

{
    id: "siphon coffee",
    name: "Siphon coffee",
    category: "methods",
    cardImage: "images/siphon.jpg",
    detailImage: "images/siphon_1.jpeg",
    description: "Siphon coffee (slo. sifonski kavni napitek) je napitek, pripravljen z vakuumsko metodo, pri kateri parni tlak potisne vodo navzgor iz spodnje komore v mleto kavo, nato pa vakuum pripravljen napitek potegne nazaj v spodnjo komoro. Pri segrevanju vode (običajno s plamenom gorilnika) v spodnji posodi se poveča parni tlak vode in volumen zraka nad njeno gladino. To privede do porasta tlaka v spodnji posodi in, ko ta preseže atmosferski tlak, voda steče po vertikalni sifonski cevi v zgornjo odprto posodo, kamor takrat ročno dodamo žlico mlete kave. Med kavo in vodo poteka ekstrakcija trdno-tekoče pod minuto. Celoten napitek se zadržuje v zgornji posodi zaradi razlike tlakov med obema posodama (višji tlak od spodaj). Kavni napitek se pripravlja pri temperaturi nekoliko pod 100 °C. Ko prekinemo segrevanje, se spodnja posoda začne ohlajati. Tlak v njej se zmanjša, zato kombinacija gravitacije in atmosferskega tlaka potisne oziroma povleče pripravljen napitek nazaj v spodnjo posodo. Kavna usedlina ostane ujeta v zgornji posodi zaradi vmesnega filtra. Moka kavnik deluje na podoben princip, vendar se voda pri njem iz spodnje posode potiska navzgor skozi srednji prostor z mleto kavo v zgornjo posodo in tam ostane. Za standardno količino 240 mL znese vsebnost kofeina cca. 95 mg. Napravo je izumil fizik Johann Nörrenberg v Nemčiji leta 1827. Rezultat naprave je izjemno čist in jasen kavni napitek, skoraj podoben čaju, pri čemer izgled naprave in način priprave ustvarita tudi svojevrsten vizualni spektakel. Od njegovega izuma so se vakuumski kavni aparati uporabljali v različnih delih sveta. Čeprav so bili za vsakodnevno uporabo precej zapleteni, so bili cenjeni in priljubljeni približno do sredine 20. stoletja. Še danes so precej razširjeni v nekaterih delih Azije, zlasti na Japonskem (kavarne kissaten) in Tajvanu. Zasnova vakuumskih kavnih aparatov se razlikuje. Posode so ponavadi izdelane iz borosilikatnega stekla, kovine ali plastike (pogosto je, da je material transparenten). Zgodnja različica aparata se imenuje ravnotežni sifon ali belgijski kuhar (angl. belgian brewer). Pri njem sta posodi nameščeni druga ob drugi na napravi, podobni tehtnici, ogrevana posoda pa ima pritrjeno protiutež. Ko parni tlak potisne vročo vodo iz ogrevane posode, protiutež sproži vzmetni mehanizem, ki ugasne plamen. Posoda se nato začne ohlajati, tlak v njej pade in nastali vakuum povzroči, da pripravljena kavni napitek steče nazaj v spodnjo posodo. Obstajajo pa tudi moderne različice, ki se segrevajo neposredno z električno energijo.",
    caffeine: 2,
    alternativeNames: "Syphon coffee (Združeno kraljestvo, Azija), vacuum pot coffee, vac pot coffee, vacuum brewer coffee, vacuum coffee (globalno).",
    origin: "Nemčija, 1827 (koncept). ZDA, začetek 20. stoletja (moderni način)."
},

{
    id: "cowboy coffee",
    name: "Cowboy coffee",
    category: "methods",
    cardImage: "images/cowboy.jpg",
    detailImage: "images/cowboy_1.jpg",
    description: "Cowboy coffee je kavni napitek, pri čigar pripravi ne potrebujemo filtra, značilna za ameriški zahod. Pripravimo ga tako, da najprej v loncu zavremo vodo (na plamenu ali štedilniku). Vodo nato odstavimo od vira toplote in dodamo grobo mleto kavo. Nato vse skupaj dobro premešamo in pustimo stati 5 minut, da med kavo in vodo poteče ekstrakcija trdno-tekoče. Za lažje usedanje kave lahko tradicionalno uporabimo prš hladne vode ali jajčno lupino. Jajčna lupina ni zgolj mit – njena alkalnost lahko dejansko zmanjša kislost napitka. Na koncu se napitek dekantira v skodelico. Rezultat je močan, poln in precej robusten kavni napitek z leseno-dimnim priokusom (v primeru tredicionalne uporabe tabornega ognja) in brez kavne kreme. Za standardno količino 240 mL znese vsebnost kofeina med 95 mg do 120 mg. Cowboy coffee ima tudi skandinavskega sorodnika, imenovanega kokekaffe. Gre za skoraj enak način priprave – mleta kava se zavre neposredno v vodi, nato pa se kavna usedlino pusti, da se usede.",
    caffeine: 2,
    alternativeNames: "Campfire coffee, boiled coffee, camping coffee (ZDA).",
    origin: "ZDA, 19. stoletje."
},

{
    id: "instant coffee",
    name: "Instant coffee",
    category: "methods",
    cardImage: "images/instant.jpg",
    detailImage: "images/instant_1.jpg",
    description: "Instant coffee (slo. takojšnji kavni napitek oz. instantni kavni napitek, slo. pog. instant kava) je napitek, pripravljen iz pripravka z istim imenom (instant coffee, slo. instant kava) in mrzlo ali vročo vodo. Pripravek je izdelan tako, da se surova kavna zrna najprej pražijo, da se razvijeta njihov okus in aroma. Praženje poteka v vrtljivih bobnastih pečeh, ki dosežejo do 165 °C od 8 minut do 15 minut. Nato se zrna ohladijo in zmeljejo na delce velikosti med 0,5 mm in 1,1 mm. Nato sledi ekstrakcija trdno-tekoče, ki se lahko izvede na različne načine (kot drip coffee, siphon coffee, percolator coffee itd.) s pomočjo industrijskih naprav. Tako se pridobi tekoči ekstrakt in glavni stranski produkt – osiromašena kavna usedlina. Slednjo je mogoče uporabiti kot biomaso, na primer za proizvodnjo toplote, potrebne v samem proizvodnem procesu. Ekstraktu se nato s pomočjo vakuumskega izparevanja odstrani večina vode, da nastane viskozni ekstrakt. V končni produkt (pripravek za instant kavni napitek) pa dobljen viskozni ekstrakt posušijo z razprševanjem ali z zamrzovanjem (liofilizacija). Glede na način priprave je lahko pripravek za napitek instant coffee v različnih oblikah, kot so granule, prah ali viskozna kapljevina. Za standardno količino 240 mL znese vsebnost kofeina okoli 62 mg. Prednosti pripravka vključujejo hitro pripravo, manjšo maso in prostornino pri transportu v primerjavi s celimi ali mletimi kavnimi zrni in dolgi rok uporabe. Kljub temu se lahko pripravek instant coffee pokvari oziroma poslabša, če ni shranjen na suhem. Prvi patent zanjo je bil podeljen na Novi Zelandiji leta 1890, razvoj pa so med letoma 1901 in 1910 nadaljevali z ameriškimi patenti. Leta 1938 pa je podjetje Nestlé z znamko Nescafé instant coffee razširilo po svetu. Instant coffee predstavlja približno četrtino trenutne svetovne porabe kave.",
    caffeine: 1.5,
    alternativeNames: "Soluble coffee, coffee crystals, coffee granules, coffee powder, powdered coffee, coffee extract, coffee concentrate, freeze-dried coffee (angleško govoreče države).",
    origin: "Nova Zelandija, 1890 (koncept). ZDA, 1938 (moderni način)."
},

{
    id: "iced",
    name: "Iced coffee",
    category: "cold",
    cardImage: "images/iced.png",
    detailImage: "images/iced_1.jpg",
    description: "Iced coffee (slo. pog. ledena kava) je z ledom ohlajen kavni napitek, pripravljen na katerikoli način. Ponavadi se pripravi nekoliko močneje, da ga voda ob taljenju ledenih kock razredči na običajno jakost. Gre za značilen ameriški poletni kavni napitek. Ponavadi se ga streže v večjih količinah, cca. 480 mL, v velikem kozarcu. Vsebnost kofeina v napitku je med 95 mg in 165 mg. Priprava je ena najpreprostejših, vendar je prav zato tehnika pomembna – šibek napitek, razredčen s staljenim ledom, hitro postane vodenega okusa. Mleko ali sladilo sta neobvezna dodatka, ki se lahko dodata pred ohlajanjem, saj se pri višji temperaturi sladilo hitreje raztopi. Ledena kava v današnjem pomenu se je na jedilnikih in v receptih pojavila proti koncu 19. stoletja. V ZDA jo je leta 1920 popularizirala marketinška kampanja Joint Coffee Trade Publicity Committee. V Španiji café con hielo postrežejo kot vroč espresso z dodatnim kozarcem ledu, tako da si je treba napitek pripraviti sam. Japonski flash brew pa je različica, značilna za specialty kavarne – gre za vročo pour-over kavni napitek, pripravljen z prelivanjem neposredno na led. Tako ohrani značilen okus sveže pripravljenega kavnega napitka.",
    preparation: "Priprava napitka iced coffee se začne s pripravo osnove kavnega napitka, ki je lahko na katerikoli način pripravljen kavni napitek, bodisi drip coffee, french press coffee, itd. Priprava vsake posamezne osnove je opisana v rubriki »« tega vodnika. 480 mL osnove ponavadi prelijemo neposredno na led, ki je v velikem kozarcu.",
    caffeine: {min: 2, max: 3},
    alternativeNames: "-",
    origin: "ZDA in Evropa, konec 19. stoletja."
},

{
    id: "cold brew",
    name: "Cold brew",
    category: "cold",
    cardImage: "images/cold_brew.png",
    detailImage: "images/cold_brew_1.webp",
    description: "Cold brew je kavni napitek, pripravljen z namakanjem mletih kavnih zrn v hladni vodi. Pri cold brew-ju čas nadomesti toploto, zato je napitek običajno bolj gladek, manj kisel in opazno močnejši. Napitka se običajno pripravi okoli 480 mL, postreže pa se ga hladnega v velikem kozarcu. Porcija vsebuje približno 200 mg kofeina. Ker mleta kava pri cold brew-ju ni v stiku z vročo vodo, se iz nje izločijo drugačne spojine kot pri običajnih načinih priprave. Nekatere spojine v kavnih zrnih, med njimi kofein, olja in maščobne kisline, so namreč pri višjih temperaturah bolj topne. Zanimivo je, da lahko 24-urno hladno namakanje pri enaki prostornini napitka povzroči večjo vsebnost kofeina kot šestminutna priprava pri 98 °C. Čeprav imata hladno in vroče pripravljena kavna napitka lahko podobno pH vrednost, ima cold brew običajno nižjo titrabilno kislost, kar pomembno vpliva na zaznavo okusa. Ta način priprave je bil prvič dokumentiran na Japonskem, in sicer stoletja pred razmahom cold brew-a v ZDA v 2. desetletju 21. stoletja. Pogosto pripovedovana zgodba, da izvira iz nizozemskih trgovcev, je bolj zgodovinska legenda kot zanesljivo potrjeno dejstvo.",
    preparation: "Napitek cold brew pripravimo tako, da mleto kavo dlje časa namakamo v vodi. Običajno priprava traja med 12 ur in 24 ur, pri čemer namakanje (in s tem ekstrakcija trdno-tekoče) poteka pri sobni ali nižji temperaturi. Usedlino pred postrežbo ločimo od tekočine z dekantiranjem, s papirnim filtrom, finim kovinskim sitom ali na primer s pomočjo french press-a. Na koncu ga po potrebi razredčimo z vodo do nekoliko manj kot 480 mL in prelijemo čez led.",
    caffeine: 3.5,
    alternativeNames: "Cold water extraction, cold pressing (angleško govoreče države), cold brew coffee (globalno).",
    origin: "Japonska, 17. stoletje."
},

{
    id: "nitro cold brew",
    name: "Nitro cold brew",
    category: "cold",
    cardImage: "images/nitro_cold_brew.png",
    detailImage: "images/nitro_cold_brew_1.webp",
    description: "Napitek nitro cold brew je cold brew, obogaten z dušikom, ki se natoči iz pipe, podobno kot točeno pivo. Dušik ustvari značilno kremasto teksturo brez dodajanja mleka. Napitek se običajno postreže brez sladkorja in brez ledu ter vsebuje precej kofeina – približno od 200 mg do 280 mg na približno 480 mL. Postreže se ga hladnega običajno v velikem kozarcu. Medtem ko se pri večini piv in brezalkoholnih pijač uporablja ogljikov dioksid, se dušik uporablja tudi pri nekaterih temnih pivih, kot je stout, kjer prispeva k bolj gladkemu zaključku. Gre za ameriško craft inovacijo iz začetka 2. desetletja 21. stoletja, katere izvor si pripisujeta tako mesto Portland (kavarna Stumptown Coffee Roasters) kot Austin (kavarna Cuvee Coffee). Danes je nitro cold brew na nekaterih trgih na voljo tudi v sodih, namenjenih točenju v kavarnah in drugih gostinskih obratih.",
    preparation: "Priprava nitro cold brew-ja se začne s pripravo cold brew-ja (namakanje kave v hladni vodi in s tem ekstrakcija trdno-tekoče od 12 ur do 24 ur). Ko se je mleta kava dovolj dolgo namakala, pripravljen napitek prelijemo v steklenico ali sod pri sobni temperaturi. Pri točenju v velik kozarec mu dodamo dušik (analogno kot pri dodajanju ogljikovega dioksida), ki ustvari bogato, kremasto plast pene (mikromehurčki), podobno peni pri točenem pivu. S tem postopkom tudi reguliramo končno količino napitka, po navadi postrežemo 480 mL.",
    caffeine: 5,
    alternativeNames: "Nitrogen-infused cold brew (angleško govoreče države), nitro brew, nitro coffee (globalno).",
    origin: "Dilema med Austinom, Teksas in Portlandom, Oregon, ZDA, 2. desetletje 21. stoletja."
},

{
    id: "kyoto-style slow drip",
    name: "Kyoto-style slow drip",
    category: "cold",
    cardImage: "images/kyoto-style_slow_drip.png",
    detailImage: "images/kyoto-style_slow_drip_1.webp",
    description: "Kyoto-style slow drip je hladen kavni napitek, pripravljen tako, da ledena voda od 8 ur do 12 ur počasi kaplja skozi mleto kavo v visokih steklenih stolpih. Ta način priprave so izpopolnili v Kyotu na Japonskem. Gre za najpočasneje pripravljen napitek v tem vodniku – in prav v tem je njegov čar. Napitka običajno znese 240 mL, z vsebnostjo kofeina med 120 mg in 150 mg. Postreže se ga hladnega v velikem kozarcu. Visoki stekleni stolpi niso le oprema za pripravo napitka, temveč so tudi del doživetja in vizualna atrakcija. Drugo ime zanj, dutch coffee oz. nizozemski kavni napitek, ki se še danes uporablja na Japonskem in v Južni Koreji, se nanaša na trgovce nizozemske vzhodnoindijske družbe (VOC oz. Vereenigde Oostindische Compagnie), ki so prvi prinesli kavna zrna na trgovsko postojanko Dejima.",
    preparation: "Priprava napitka poteka enako kot za filtriran kavni napitek (drip coffee), le mnogo počasneje, od 8 ur do 12 ur in z uporabo mrzle vode (počasna perkolacija, ekstrakcija trdno-tekoče). Napitka tradicionalno pripravimo 240 mL v posebni stekleni napravi, imenovani stolp Yama.",
    caffeine: 2.5,
    alternativeNames: "Dutch coffee (Japonska), cold drip, slow drip, slow drip coffee, Kyoto-style coffee, Kyoto coffee, Kyoto drip (globalno).",
    origin: "Japonska, 17. stoletje."
},

{
    id: "iced latte",
    name: "Iced latte",
    category: "cold",
    cardImage: "images/iced_latte.png",
    detailImage: "images/iced_latte_1.jpg",
    description: "Iced latte je kavni napitek iz espresso-ta, hladnega mleka in ledu. Espresso se prelije neposredno čez hladno mleko in led, mleko se torej ne segreva in ne speni. Zato je napitek brez izrazite mlečne pene. Iced Latte je zelo prilagodljiv napitek, pri katerem lahko okus enostavno prilagodimo svojim željam. Namesto običajnega mleka lahko uporabimo mandljevo, sojino ali ovseno mleko oziroma dodamo malo aromatiziranega sirupa, na primer vaniljevega ali karamelnega. Za nekoliko drugačen okus lahko dodamo tudi začimbe, kot sta cimet ali muškatni orešček. Napitka običajno znese 480 mL, njegova vsebnost kofeina pa se giblje med 64 mg in 128 mg. Ponavadi se ga postreže v velikem kozarcu. Je eden najbolj razširjenih poletnih kavnih napitkov in standardna izbira v kavarnah po vsem svetu. V Španiji in na Portugalskem ob naročilu café con leche con hielo postrežejo različico iced latte-ja.",
    preparation: "Za pripravo napitka iced latte v veliki kozarec najprej nalijemo hladno mleko, nekoliko manj kot 450 mL. Nato s pomočjo espresso aparata pripravimo eno porcijo espresso-ta, ki znaša 30 mL (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Za na konec espresso prelijemo čez mleko in dodamo led.",
    caffeine: {min: 1.5, max: 2.5},
    alternativeNames: "Chilled latte (Azija, Evropa), frosty latte (ZDA, Azija), cafè latte iced, latte on the rocks (ZDA).",
    origin: "ZDA, 9. desetletje 20. stoletja."
},

{
    id: "iced americano",
    name: "Iced americano",
    category: "cold",
    cardImage: "images/iced_americano.png",
    detailImage: "images/iced_americano_1.jpg",
    description: "Iced Americano je kavni napitek iz espresso-ta, hladne vode in ledu – preprost način priprave, ki ga je Južna Koreja tako množično sprejela, da je danes postal skoraj njen kulturni simbol. Tradicionalno je črn, čist in brez sladkorja. Napitka ponavadi znese 480 mL, postreže pa se ga v velikem kozarcu. Vsebnost kofeina na porcijo se giblje okoli 128 mg. V Koreji ga naročajo skozi vse leto pod kratkim imenom ah-ah, tudi pri temperaturah okoli −10 °C. Korejski sleng dobro ponazarja to predanost z naslednjim izrazom: 얼죽아 (eoljuk-a). Kar lahko približno prevedemo kot: »raje zmrznem do smrti, kot da se odpovem svojemu iced americano-tu.«",
    preparation: "Za iced americano najprej s pomočjo espresso aparata pripravimo osnovo, tj. dve porciji espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese 60 mL (doppio). Nato še dolijemo nekoliko manj kot 420 mL mrzle vode ter dodamo led.",
    caffeine: 2.5,
    alternativeNames: "Ah-ah (Južna Koreja).",
    origin: "Italija, med 1939 in 1945."
},

{
    id: "greek frappé",
    name: "Greek frappé",
    category: "cold",
    cardImage: "images/greek_frappe.png",
    detailImage: "images/greek_frappe_1.png",
    description: "Greek frappé je hladen kavni napitek, pripravljena iz instant kavnega pripravka, sladkorja in vode, ki ga z močnim stresanjem spenimo v gosto peno ter postrežemo z ledom. Dodatek mleka je neobvezen, glavna je gosta pena. Napitka običajno znese okoli 300 mL z vsebnostjo kofeina med 60 mg in 120 mg. Postreže se hladno v velikem kozarcu. Ime frappé izvira iz francoščine (slo. udarjen, slo. pren. pretresen), kjer se izraz uporablja za opis pijač, ohlajenih z ledom. Napitek se je domnevno iznašel po naključju na sejmu v Solunu. Predstavnik podjetja Nestlé, Giannis Dritsas, je tam predstavljal nov izdelek za otroke – čokoladni napitek, ki se je pripravil tako, da se ga je zmešalo z mlekom in pretreslo v stresalniku. Njegov sodelavec Dimitris Vakondios je med odmorom želel pripraviti svoj običajni instant coffee, vendar ni našel vroče vode. Zato je kavo zmešal s hladno vodo in ledenimi kockami v stresalniku in tako Grčiji podaril njeno nacionalno poletno pijačo. Sicer pa obstajajo dokazi o oglaševanju frappe-ja že prej s strani podjetja Nestlé kot Nescafé frappe (bodisi kot kavni napitek z ledenimi kockami bodisi kot hladno pretreseno ali mešano pijačo). Poleg tega se v filmu Pro pantós psykhaimía iz leta 1951 pojavi neposredna omemba frappe-ja. V Grčiji naročanje napitka temelji na lestvici sladkosti: sketos (slo. brez sladkorja), metrios (slo. srednje sladek, 2 žlički) in glykos (slo. sladek, 4 žličke). Ob dodatku mleka (ponavadi uparjenega mleka) poznajo tudi različico z imenom frapógalo. V nekaterih lokalih, zlasti v priobalnih barih, greek frappéjem dodajajo alkoholne likerje, kot sta Kahlúa ali Baileys irish cream. Druge restavracije namesto mleka dodajo vanilijev sladoled.",
    preparation: "Greek frappé lahko pripravimo s koktajlskim stresalnikom, danes pa pogosteje s penilnikom mleka ali napravo za pripravo mlečnih napitkov. Najprej okoli dve žlički instant kavnega pripravka (tradicionalno Nescafé), sladkor (po želji) in malo vode (cca. 30 mL) stresamo oz. zmešamo, dokler ne nastane gosta pena. To traja okoli 30 sekund. Nato pa penasto mešanico prelijemo v veliki kozarec, napolnjen z ledenimi kockami in dodamo nekoliko manj kot 270 mL hladne vode. dodatek mleka (tradicionalno uparjenega mleka) na koncu je opcionalen. Pijačo skoraj vedno postrežejo s slamico, saj mnogi menijo, da ima gosta pena na vrhu neprijetno grenak okus.",
    caffeine: {min: 1.5, max:2},
    alternativeNames: "Frappé coffee, frappe coffee, cold coffee (angleško govoreče države), frappé, frappe (globalno).",
    origin: "Švica, 6. desetletje 20. stoletja."
},

{
    id: "freddo espresso",
    name: "Freddo espresso",
    category: "cold",
    cardImage: "images/freddo_espresso.png",
    detailImage: "images/freddo_espresso_1.jpg",
    description: "Freddo espresso je grški hladni espresso napitek, ki se je pojavil v 10. desetletju 20. stoletja. Priprava je podobna kot pri greek frappé-ju, le da instantni kavni napitek nadomesti dvojni espresso. Pripravi se torej z dvojnim espressom (doppio, 60 mL), ki se ga strese z ledom, nato pa postreže okoli 300 mL v velikem kozarcu. Vsebnost kofeina napitka običajno znese cca. 128 mg. V začetku 21. stoletja se je napitek začel širiti zunaj Grčije. V številnih italijanskih kavarnah strežejo caffè freddo, ki je klasičen espresso, ohlajen v zamrzovalniku in postrežen v obliki ledenke (angl. slushy). Njegov vpliv so začele prepoznavati tudi velike mednarodne kavne verige. Freddo se pojavlja tudi v sodobnih barističnih tekmovanjih in drugih oblikah eksperimentalne priprave hladnih kavnih napitkov. Zaradi svoje značilne teksture in načina priprave ponuja baristom veliko možnosti za ustvarjanje novih različic.",
    preparation: "Za freddo espresso najprej s pomočjo espresso aparata pripravimo osnovo, tj. dve porciji espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese 60 mL (doppio). Osnovo nato s koktajlskim stresalnikom skupaj z ledom pretresemo, da se osnova ohladi in ustvari peno. S tem procesom se volumen napitka znatno poveča.",
    caffeine: 2.5,
    alternativeNames: "Freddo (Grčija).",
    origin: "Atene, Grčija, 10. desetletje 20. stoletja."
},

{
    id: "freddo cappuccino",
    name: "Freddo cappuccino",
    category: "cold",
    cardImage: "images/freddo_cappuccino.png",
    detailImage: "images/freddo_cappuccino_1.webp",
    description: "Freddo cappuccino je grški hladni espresso napitek, ki se je pojavil v 10. desetletju 20. stoletja. Pripravi se z dvojnim espressom (doppio, 60 mL), ki se ga strese z ledom in doda hladno spenjeno mleko z imenom afrógala. Pogosto se uporabi posneto mleko namesto polnomastnega. Pri počasnem pitju freddo cappuccina hladno spenjeno mleko postopoma izgublja svojo čvrstost in se začne povezovati z espressom. Tako se med pitjem spreminjata tekstura in občutek napitka. Postreže se ga okoli 300 mL v velikem kozarcu. Vsebnost kofeina napitka običajno znese cca. 128 mg. Leta 2018 je Starbucks na izbranih evropskih trgih predstavil svojo različico freddo cappuccina, imenovano Cold foam blonde iced cappuccino, pri čemer je navedel, da je navdih zanjo prišel iz Grčije.",
    preparation: "Za napitek freddo cappuccino najprej s pomočjo espresso aparata pripravimo osnovo, tj. dve porciji espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese 60 mL (doppio). Osnovo nato s koktajlskim stresalnikom skupaj z ledom pretresemo, da se osnova ohladi in ustvari peno. S tem procesom se volumen napitka znatno poveča. Na koncu pripravimo še hladno spenjeno mleko (mleko, ohlajeno na približno 3 °C – 5 °C, stepamo, dokler ne nastane gladka, sijoča in stabilna pena). Ko je pripravljeno, je približno enak volumen kot ekspandirana osnova (150 mL) previdno prelijemo čez spenjeno peno, tako da na vrhu nastane ločena plast. Napitka ne mešamo, saj mora mlečna pena ostati na vrhu napitka.",
    caffeine: 2.5,
    alternativeNames: "-",
    origin: "Atene, Grčija, 10. desetletje 20. stoletja."
},

{
    id: "espresso tonic",
    name: "Espresso tonic",
    category: "cold",
    cardImage: "images/espresso_tonic.png",
    detailImage: "images/espresso_tonic_1.webp",
    description: "Espresso tonic je skandinavski hladni napitek, pripravljen iz espresso-ta, ki ga prelijemo čez tonik in led. Pri tem je približno razmerje med espressom in tonikom 1:3. Prvič naj bi ga pripravili v Oslu leta 2007, pozneje pa je postal znan kot kaffe & tonic v švedski pražarni Koppi. Grenkoba kinina in svežina citrusov poudarita značaj espresso-ta ter ustvarita vtis deviškega kavnega koktajla. Napitek lahko pijemo po plasteh ali ga pred pitjem premešamo – tudi med baristi glede tega ni enotnega mnenja. Na običajno 300 mL porcijo, ki je postrežena v velikem kozarcu, je vsebnost kofeina od 64 mg do 128 mg. Napitek lahko vsebuje tudi sladkorni sirup in dekorativno rezino limone, dodamo pa mu lahko tudi druge modifikatorje okusa, na primer češnjo, limeto ali med. Zasluge za prve različice z dodatnimi aromami pripisujejo japonskim baristom. Po zgodbi naj bi espresso tonic nastal jutro po zabavi zaposlenih, ko so iz preostalega tonika pripravili nov napitek. Zgodba o njegovem nastanku je že zdavnaj prerasla svoje skromne začetke. Danes je namreč napitek bolj priljubljen v tujini kot v domovini in je postal stalnica poletnih menijev v kavarnah od Osla do Seula.",
    preparation: "Priprava napitka espresso tonic se začne s pripravo osnove. Ta je dvojna porcija espresso-ta (doppio), ki znese 60 mL. Pripravimo jo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Nato v veliki kozarec nasujemo led in prilijemo okoli 180 mL tonika. Čez ohlajen tonik na koncu počasi dodamo doppio, da ohranimo sloje.",
    caffeine: {min:1.5, max:2.5},
    alternativeNames: "Kaffe & tonic, kaffetonic (Švedska), espresso and tonic, coffee & tonic (globalno).",
    origin: "Oslo, Švedska, 2007."
},

{
    id: "coffee soda",
    name: "Coffee soda",
    category: "cold",
    cardImage: "images/soda.png",
    detailImage: "images/soda_1.jpg",
    description: "Coffee soda je splošen izraz za gazirane kavne napitke, torej espresso ali cold brew, kombiniran z gazirano pijačo, hišno kavno limonado ali ustekleničenim gaziranim kavnim napitkom. Pogosti opcionalni dodatki vključujejo osnovni sirup, vanilijin sirup in pomarančni ali limonin olupek. Odvisno od izbire kavne komponente ima napitek običajno med 50 mg in 120 mg kofeina. Postreže se ga hladnega običajno 350 mL v velikem kozarcu. Brooklyn je bil med prvimi, kjer se je ta vrsta napitka uveljavila – podjetje Manhattan Special v Williamsburgu že od leta 1895 proizvaja ustekleničen espresso soda. Napitek ima osvežujoč, izrazito svež okus, ki nekoliko spominja na kolo, vendar z opazno vsebnostjo kofeina. Različice tega napitka se lepo razlikujejo po osnovni sestavini. Kot primer, cold brew tonic namesto espresso-ta uporablja koncentrat cold brewa, medtem ko coffee lemonade tonik nadomesti s citrusi. V Južni Koreji in na Japonskem je koncept gaziranih kavnih napitkov tako priljubljen, da na njem temeljijo celotni poletni meniji kavarn. Italijanski coffee soda je priljubljen že desetletja in je vplival na številne sodobne gazirane kavne napitke na osnovi espresso-ta. Tradicionalni italijanski coffee soda običajno združuje espresso z mineralno gazirano vodo, občasno pa tudi z okusi citrusov.",
    preparation: "Za pripravo napitka coffee soda najprej pripravimo kavno osnovo. Če gre za espresso oz. doppio (60 mL), jo pripravimo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). Potem, jo moramo najprej ohladiti do cca. sobne temperature preden jo uporabimo. V primeru, da je osnova cold brew (priprava – namakanje kave v hladni vodi in s tem ekstrakcija trdno-tekoče od 12 ur do 24 ur), je ta že ohlajena in jo lahko kar uporabimo. Običajno ga nalijemo okoli 120 mL. V veliki kozarec nato nasujemo led in cca. 290 mL (v primeru doppio kavne osnove) oz. 230 mL (v primeru cold brew kavne osnove) izbrane gazirane pijače. Na koncu dodamo še pripravljeno kavno osnovo.",
    caffeine: {min:1, max:2},
    alternativeNames: "Sparkling coffee, carbonated coffee, fizzy coffee (angleško govoreče države), gazzosa al caffè, gassosa al caffè (Italija), espresso soda (globalno).",
    origin: "New York, ZDA, 1895."
},

{
    id: "mazagran",
    name: "Mazagran",
    category: "cold",
    cardImage: "images/mazagran.png",
    detailImage: "images/mazagran_1.jpg",
    description: "Mazagran je hladen, sladkan kavni napitek z limono, ki naj bi nastal proti koncu 19. stoletja v Alžiriji. Navaja se, da ime napitka verjetno izvira iz trdnjave Mazagran v obalnem mestu Mostaganem na severozahodu Alžirije, ki je bila leta 1837 s Tafnaškim sporazumom dodeljena Franciji. V trdnjavi so francoske kolonialne enote uživale napitek, pripravljen iz kavnega sirupa in hladne vode. Po drugi različici zgodbe naj bi ime in nastanek napitka izvirala od vojakov francoske tujske legije, ki so med obleganjem Mazagrana leta 1840 zaradi pomanjkanja mleka ali žganja svojemu kavnemu napitku dodajali vodo in ga pili hladnega, da bi se lažje spopadli z vročino. Ko so se vojaki vrnili v Pariz, so tamkajšnjim kavarnam predlagali strežbo tega napitka, tudi v visokih kozarcih. V Franciji se kavni napitek, postrežen v kozarcu, še danes označuje tudi z izrazom mazagrin. Mazagran velja za eno prvih dokumentiranih oblik hladnih kavnih napitkov z ledom, od drugih podobnih napitkov pa ga loči predvsem dodatek limone. Brez mleka, brez pene – le kava, voda, citrusi in čas. Vsebnost kofeina napitka po navadi znese okoli 95 mg. Običajno se ga postreže v velikem kozarcu v količino cca. 250 mL. Napitek so pozneje prevzeli tudi na Portugalskem in v Avstriji. (pri portugalski različici se lahko dodaja limona, meta ali rum, pri avstrijski, pa rum ali maraschino – liker iz višenj maraska). V Kataloniji in Valenciji se napitek pripravlja tako, da se kavnemu napitku doda led in limonina lupinica. Imenuje se café del temps v katalonščini oziroma café del tiempo v španščini, kar lahko prevedemo kot kavni napitek časa oziroma vremenska kavni napitek.",
    preparation: "Za mazagran najprej pripravimo kavno osnovo. Če gre za espresso oz. doppio (60 mL), jo pripravimo s pomočjo espresso aparata (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg). V primeru, da je osnova močan na katerikoli način pripravljen kavni napitek, bodisi drip coffee, french press coffee, itd., je razlaga priprave vsake posamezne osnove opisana v rubriki »Načini priprave« tega vodnika. Med pripravo kavne osnove ali tik po njej jo po želji sladkamo s sladkorjem, osnovnim sirupom ali medom. Običajno je uporabimo okoli 120 mL. Pred uporabo moramo osnovo ohladiti do cca. sobne temperature (razen v primeru uporabe cold brew osnove). Nato v velik kozarec nasujemo led in čez prelijemo kavno osnovo. Na koncu pa dodamo še nekaj limoninih rezin.",
    caffeine: 2,
    alternativeNames: "Portuguese iced coffee (Portugalska), café mazagran, masagran (globalno).",
    origin: "Mostaganem, Alžirija, dilema med 1837 in 1840."
},

{
    id: "eiskaffee",
    name: "Eiskaffee",
    category: "cold",
    cardImage: "images/eiskaffee.png",
    detailImage: "images/eiskaffee_1.webp",
    description: "Eiskaffee je nemško-avstrijska klasika, pripravljena iz ohlajenega kuhanega kavnega napitka, ki jo prelijemo čez vaniljev sladoled in obložimo s stepeno smetano. Je stalnica ponudbe sladolednih kavarn (nem. eiscafé) v obeh državah. Napitek namerno zabriše mejo med pijačo in sladico. Običajno se ga postreže cca. 300 mL v velikem kozarcu. Vsebnost kofeina napitka se giblje 90 mg. V Avstriji napitku včasih dodajo tudi kanček ruma. V supermarketih je Eiskaffee najpogosteje v pločevinki na voljo v različicah z okusi, kot sta cappuccino in espresso. Ta vrsta Eiskaffee-ja je zelo podobna inačici, ki jo prodajajo v Združenem kraljestvu, pri nekaterih blagovnih znamkah, zlasti Nestlé, pa gre dejansko za isti izdelek.",
    preparation: "Priprava napitka eiskaffe se začne s pripravo kavne osnove, ki je lahko na katerikoli način pripravljen filtriran kavni napitek, bodisi drip coffee, french press coffee, itd. Razlaga priprave vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Kavno osnovo je potrebno pred uporabo ohladiti v hladilniku. V veliki kozarec nato odmerimo par kepic vanilijevega sladoleda in ga prelijemo s cca. 240 mL kavne osnove. Na koncu še vse skupaj prekrijemo s stepeno smetano, narejeno s pomočjo aparata za stepanje. Poljubno lahko vrh posujemo s čokoladnim sirupom ali mrvicami.",
    caffeine: {min:1.5, max:2},
    alternativeNames: "-",
    origin: "Nemčija, sredina 20. stoletja."
},

{
    id: "türk kahvesi",
    name: "Türk kahvesi",
    category: "regional",
    cardImage: "images/türk.jpg",
    detailImage: "images/türk_1.jpg",
    description: "Türk kahvesi (slo. turški kavni napitek, slo. pog. turška kava) je nefiltriran kavni napitek iz zelo fino mletih kavnih zrn, ki jo počasi kuhamo v majhni posodi, imenovani džezva, pri tem pa ohranimo kremo na površini. Napitek običajno vsebuje od 50 mg do 65 mg kofeina. Tradicionalno se ga cca. 75 mL postreže vročega v majhni skodelici. Opcionalno se lahko napitku doda tudi sladkor, tako dobimo izraze sade (brez sladkorja), orta (srednje sladko) in şekerli (sladko). Krema ostane na vrhu, kavna usedlina pa se usede na dno in tam tudi ostane. Turški kavni napitek je namenjen počasnemu uživanju. Isti način priprave se po različnih lokacijah ponaša z različnimi imeni – grški ellinikós, armenski sourj in bosanski bosanska kahva. Kavna usedlina, ki ostane na dnu skodelice, se uporablja tudi za vedeževanje, prakso, znano kot taseografija. Čeprav ima kava še vedno pomembno mesto v turški tradiciji, danes Turki pijejo več čajnih kot kavnih napitkov. Türk kahvesi ni le vsakdanji napitek, temveč je pomemben del tradicionalnih turških poročnih običajev. Kot uvod v poroko morajo starši ženina – če očeta ni, mati in starejši član njegove družine – obiskati družino mlade ženske, da zaprosijo za njeno roko in za blagoslov njenih staršev pred prihajajočo poroko. Med tem obiskom mora bodoča nevesta gostom pripraviti in postreči türk kahvesi. Pri pripravi napitka za ženina nevesta včasih namesto sladkorja doda sol, da bi preizkusila njegov značaj. Če ženin popije napitek brez kakršnega koli znaka nejevolje, nevesta sklepa, da je dobrosrčen in potrpežljiv. V nekaterih regijah ima pomemben pomen tudi pena; če je napitek pripravljen brez pene, naj bi to pomenilo: »Nimaš možnosti!« Gre za način priprave iz 16. stoletja iz obdobja Osmanskega cesarstva, ki je od leta 2013 vpisan na Unescov seznam nesnovne kulturne dediščine. Prva kavarna v Istanbulu je bila po nekaterih virih odprta leta 1554, po drugih že leta 1551. Število kavarn je od tedaj začelo rasti, oblasti pa so želele omejiti zbiranje ljudi v kavarnah, saj so se bale, da bi te postale središča političnega nasprotovanja. Že pred tem, leta 1543, so v istanbulskem pristanišču ukazali potopiti več ladij, ki so prevažale kavo.",
    preparation: "Za pripravo napitka Türk kahvesi najprej z majhno skodelico odmerimo hladno vodo in jo prelijemo v džezvo. Za vsako skodelico dodane vode dodamo eno zvrhano čajno žličko (cca. 6,5 g) fino mlete kave. Po želji lahko dodamo sladkor. Mešanico na kratko in nežno premešamo. Džezvo nato postavimo na štedilnik in segrevamo na nizki do srednje nizki temperaturi. Počasno segrevanje je namreč ključno za pravilno nastanek kreme (tur. köpük). V času segrevanja med kavo in vodo poteče ekstrakcija trdno-tekoče. Tik preden mešanica zavre in se začne dvigovati, džezvo odstavimo ter nekaj pene enakomerno porazdelimo v vsako servirno majhno skodelico. Džezvo za na konec za nekaj sekund ponovno postavimo na štedilnik, da se mešanica še enkrat speni. Nato pa jo počasi nalijemo v skodelice (po cca. 75 mL) skupaj s preostalo peno. Napitek pustimo stati par minut, da se drobna kavna usedlina usede na dno.",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Turkish coffee, cezve coffee, ibrik coffee (globalno).",
    origin: "Osmansko cesarstvo, 16. stoletje."
},

{
    id: "qahwa",
    name: "Qahwa",
    category: "regional",
    cardImage: "images/qahwa.jpg",
    detailImage: "images/qahwa_1.avif",
    description: "Qahwa (arab. قهوة) je napitek iz rahlo praženih kavnih zrn (tradicionalno Coffea arabica), začinjen s kardamomom, pogosto pa tudi z žafranom ali klinčki. Na Arabskem polotoku ga iz tradicionalne posode dallah nalivajo v zelo majhne skodelice, imenovane finjan. Postreže se ga vročega (cca. 60 mL) z datlji in se ga gostom doliva, dokler ne nakažejo, da imajo dovolj. To storijo tako, da prazno skodelico rahlo zazibajo. Napitek običajno vsebuje med 30 mg in 60 mg kofeina. Tradicija ima korenine v 15. stoletju, ko so jo v Jemnu uživali sufistični mistiki, da so lahko zdržali nočne molitve. Leta 2015 je bil qahwa skupaj s kulturo in tradicijo njene priprave vpisan na Unescov reprezentativni seznam nesnovne kulturne dediščine človeštva. Beseda qahwa je izvor besede, iz katere se je sčasoma razvila angleška beseda coffee (slo. kava oz. kavni napitek). Na Arabskem polotoku se postopek tradicionalno začne s praženjem zelenih zrn v mihmasu (ploskem železnem ali bronastem pekaču z dolgim ročajem). Nato se zdrobijo v mihbaju , velikem lesenem, kamnitem ali medeninastem terilniku s pestičem. Ritmični zvok udarca mihbaja ob terilnik se je v preteklosti uporabljal kot signal sosedom, da se pripravlja kavni napitek in da so gostje dobrodošli. V severni Arabiji pripravljajo temnejšo različico, znano kot qahwah shamāliyya (slo. dob. severni kavni napitek), z daljšim praženjem zrn. V zalivskih državah ima qahwa khaleeji (slo. dob. zalivski kavni napitek) običajno svetlo rumeno barvo zaradi uporabe velike količine žafrana in kardamoma ter lahkega praženja. V Levantu pa je qahwa podoben turkish coffee, vendar je običajno začinjen s kardamomom. Stopnja sladkosti se odraža v uporabljeni terminologiji: sada (slo. nesladko), wasat (zmerno sladko) ali hilwe (sladko). Posebna vrsta kavnega napitka, imenovana qahwa murra (slo. grenki kavni napitek), se pogosto streže med beduinskimi in podeželskimi skupnostmi, predvsem ob posebnih priložnostih. Kuha se do nekaj ur z grobo mletimi kavnimi zrni in celimi semeni kardamoma, včasih z dodatkom kvasnega pripravka, imenovanega khamira. V Jordaniji se pogosto streže qahwah sādah z okusom kardamoma, pogosto imenovan tudi kavni napitek dobrodošlice. Tako kot pri turkish coffee je tudi za qahwa-o značilna praksa taseografije.",
    preparation: "Priprava napitka qahwa je odvisna od lokacije. Na območju Arabskega polotoka se za pripravo uporablja posodo z dolgim kljunom, znana kot dallah, na območju Levanta pa v loncu z dolgim ročajem, znanem kot rakwa. Na podeželju, med beduinskimi skupnostmi in pri kuhanju večjih količin se pogosto uporablja večji kovinski lonec z dolgim ustjem, znan kot bakraj. Kakorkoli, v tradicionalno posodo najprej nalijemo vodo in jo pristavimo na vir toplote in pustimo, da zavre. Ko voda zavre, zmanjšamo ogenj na nizko do srednjo moč in vsujemo mleto kavo. Premešamo in pustimo, da lahkotno vre od 10 minut do 15 minut. V tem času med kavo in vodo poteče ekstrakcija trdno-tekoče. Prav tako se bo kava usedla, tekočina pa bo dobila bledo zlato barvo. Za tem dodamo kardamom, ščepec žafrana in klinčke. Nato pustimo, da mešanica skupaj z začimbami vre še dodatnih 3 minute – 5 minut. Posodo umaknemo z ognja in pustimo pokrito počivati par minut, da se vsi delci kave in začimb usedejo na dno. Nato napitek postrežemo v skodelice, finjan (cca. 60 mL).",
    caffeine: 1,
    alternativeNames: "Qahwa sada, qahwa, gahwa, qahwah arabiyya (Bližnji vzhod), Saudi coffee (angleško govoreče države), Arabic coffee (globalno).",
    origin: "Mokha, Jemen, 15. stoletje."
},

{
    id: "cà phê sữa đá",
    name: "Cà phê sữa đá",
    category: "regional",
    cardImage: "images/cà_phê_sữa_đá.jpg",
    detailImage: "images/cà_phê_sữa_đá_1.jpg",
    description: "Cà phê sữa đá (slo. dob. ledeni mlečni kavni napitek) je napitek, pripravljen s počasnim kapljičnim precejanjem kave (Coffea canephora var. robusta) skozi tradicionalni kovinski filter phin neposredno na sladkano kondenzirano mleko. Razmerje med filtratom in mlekom je med 2:1 in 4:1. Po navadi se postreže ohlajen z ledom v količini 180 mL v veliki skodelici. Kofeina znese med 100 mg in 130 mg na skodelico. V hladnejših dneh se ga lahko naroči tudi vročega – cà phê sữa nóng. Cà phê sữa đá je nastal v Vietnamu v času francoske kolonialne oblasti, kot priredba francoskega napitka café au lait, ko so zaradi omejene dostopnosti svežega mleka začeli uporabljati kondenzirano mleko. Ugotovili so, da se s kondenziranim mlekom najbolje ujema temno pražena kava vrste Coffea canephora var. robusta. Počasno kapljanje zahteva potrpežljivost, vendar ustvari intenziven, grenko-sladek napitek z gosto, skoraj sirupasto teksturo. Na območju severnega Vietnama mu pravijo cà phê nâu đá (slo. dob. ledeni rjavi kavni napitek). Obstaja tudi bolj mlečna različica z imenom bạc xỉu.",
    preparation: "Napitek cà phê sữa đá pripravimo s pomočjo posebnega kovinskega filtra z imenom phin. Najprej pripravimo sladkano kondenzirano mleko. Polnomastnemu mleku dodamo sladkor v razmerju od 1:2 do 1:3. Mešamo in počasi segrevamo, dokler ne izhlapi cca. 60 % vode. Sladkano kondenzirano mleko prelijemo v novo skodelico in nanj postavimo phin. V slednjega nato nasujemo mleto kavo in čez prelijemo vročo vodo. Ob počasnem prehajanju vode skozi kavo (čemur pravimo perkolacija) poteka ekstrakcija trdno-tekoče. Močan kavni napitek tako kaplja neposredno na sladkano kondenzirano mleko. Kavnega filtrata natočimo okoli 135 mL, sladkanega kondenziranega mleka pa 45 mL. Na koncu ga dobro zmešamo in prelijemo čez led.",
    caffeine: {min: 2, max: 2.5},
    alternativeNames: "Phin coffee (angleško govoreče države), cà phê sữa nóng (Vietnam), cà phê nâu đá (severni Vietnam), Vietnamese coffee (globalno).",
    origin: "Vietnam, 19. stoletje."
},

{
    id: "cà phê trứng",
    name: "Cà phê trứng",
    category: "regional",
    cardImage: "images/cà_phê_trứng.jpg",
    detailImage: "images/cà_phê_trứng_1.webp",
    description: "Cà phê trứng (slo. dob. jajči kavni napitek) je specialiteta iz Hanoja, Vietnam, pri kateri vročo kavo Coffea canephora var. robusta prekrijejo s stepenimi jajčnimi rumenjaki in kondenziranim mlekom. Po okusu spominja na tekoči tiramisu – grenka robusta pod toplo, kremasto plastjo. Volumen napitka ponavadi znaša 120 mL, postreže pa se vročega v majhni skodelici (napitek se lahko postreže tudi z ledom). Skodelico včasih postrežejo v posodi s toplo vodo ali jo postavijo nad majhno svečo, da napitek ohrani temperaturo. Kofeina običajno nanese od 60 mg do 100 mg. Nastal je leta 1946 kot rešitev ob pomanjkanju mleka. Izumil ga je Nguyễn Văn Giảng, ko je delal kot barman v hanojski hotelski restavraciji Metropole. Kmalu zatem je odprl kavarno Café Giảng, kjer še danes po izvirnem receptu pripravljajo to specialiteto (opcionalno dodajo tudi sir), vodenje lokala pa ostaja v rokah njegove družine. Lipidi v rumenjaku pomagajo stabilizirati emulzijo s kavo in ublažijo zaznavo grenkobe robuste, s čimer nastane gosta, aromatična pena. Z leti so se pojavile mnoge različice z dodatkom kakava, belega fižola in matche (zelenega čaja v prahu).",
    preparation: "Cà phê trứng pripravimo s pomočjo posebnega kovinskega filtra z imenom phin. V slednjega nasujemo mleto kavo in čez prelijemo vročo vodo. Ob počasnem prehajanju vode skozi kavo (čemur pravimo perkolacija) poteka ekstrakcija trdno-tekoče. Nato pripravimo sladkano kondenzirano mleko. Polnomastnemu mleku dodamo sladkor v razmerju od 1:2 do 1:3. Mešamo in počasi segrevamo, dokler ne izhlapi cca. 60 % vode. Nazadnje pripravimo še jajčno kremo. Le-to pripravimo tako, da s pomočjo aparata za stepanje stepemo sladkano kondenzirano mleko (cca. 20 mL) in jajčne rumenjake (enega ali dva) in mešanico nežno segrejemo. 60 mL Jajčne kreme na koncu prenesemo na okoli 60 mL kavne komponente.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Café Giảng (Vietnam), liquid tiramisu, egg cappuccino, egg coffee (globalno).",
    origin: "Hanoi, Vietnam, 1946."
},

{
    id: "café de olla",
    name: "Café de olla",
    category: "regional",
    cardImage: "images/de_olla.jpg",
    detailImage: "images/de_olla_1.jpg",
    description: "Café de olla (slo. kavni napitek iz lonca) je tradicionalni mehiški kavni napitek, ki ga v glinenem loncu (olla oz. olla de barro, slo. lonec oz. glineni lonec) počasi kuhajo s cimetom in nerafiniranim trsnim sladkorjem piloncillo. Glinen lonec je ključnega pomenu, saj napitku nudi edinstven okus. Med neobvezne dodatke sodijo tudi pomarančni olupek, janež in klinčki. Volumen napitka je običajno cca. 240 mL, postreže pa se ga vročega v veliki skodelici. Vsebnost kofeina se giblje med 80 mg in 95 mg. Po izročilu njeni začetki segajo v čas mehiške revolucije, ko naj bi jo pripravljale ženske, ki so spremljale revolucionarne čete.",
    preparation: "Za pripravo napitka café de olla najprej v glinenem loncu (olla de barro) v vodi raztopimo piloncillo in cimet. Zmes nato počasi segrevamo na srednjem ognju dokler ne začne rahlo vreti in se vse popolnoma ne raztopi. Raztopino nato odstavimo z ognja in vmešamo mleto kavo. Lonec pokrijemo s pokrovko in pustimo kavo namakati približno od 4 minute do 5 minut, da poteče ekstrakcija trdno-tekoče. Napitek na koncu precedimo skozi fino cedilo ali kavni filter in postrežemo cca. 240 mL.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Café de la olla (Mehika), Mexican spiced coffee, clay-pot coffee (angleško govoreče države).",
    origin: "Mehika, med 1910 in 1920."
},

{
    id: "cafezinho",
    name: "Cafezinho",
    category: "regional",
    cardImage: "images/cafezinho.png",
    detailImage: "images/cafezinho_1.jpg",
    description: "Cafezinho (slo. majhen kavni napitek) je majhen, močan brazilski kavni napitek, ki ga že med pripravo sladkajo s sladkorjem ali rapaduro (nerafinirani trsni sladkor, značilen za Brazilijo) in precedijo skozi tkaninski filter. Gostom jo praviloma ponudijo kot nekaj samoumevnega. Pričakovati je sladek napitek, ki ga popijemo v treh požirkih, saj ga znese le okoli 50 mL. Zanj je značilno gostoljubje, ki je tudi pomembnejše od samega napitka. Ponudbo je namreč skoraj nevljudno zavrniti. Postreže se ga vročega v zelo majhni skodelici. Vsebnost kofeina napitka pa znaša od 40 mg do 60 mg. Kot za največjo proizvajalko kave na svetu je za Brazilijo cafezinho nadvse pomemben del kulture. Po vsej Braziliji cafezinho včasih obogatijo tudi z dodatnimi aromami, na primer z vaniljevim ekstraktom, lešnikovim kavnim dodatkom ali celo z malo čokoladnega sirupa. Ponekod v Braziliji kavnemu napitku dodajo tudi začinjen liker, npr. cachaço – alkoholno pijačo iz fermentiranega soka sladkornega trsa.",
    preparation: "Priprava cafezinho-ta je enostavna. V lonec najprej dodamo vodo in sladkor oz. rapaduro. Tekočino nato zmešamo in jo postavimo na močan ogenj, da zavre. Ko se to zgodi, jo odstavimo z ognja in ji dodamo mleto kavo. Nato še cca. 20 sekund mešamo (v tem času med kavo in vodo poteče ekstrakcija trdno-tekoče) in jo precedimo čez tkaninski filter. Tako pripravljen napitek postrežemo v približni količini 50 mL.",
    caffeine: 1,
    alternativeNames: "-",
    origin: "Brazilija, 18. stoletje."
},

{
    id: "tinto",
    name: "Tinto",
    category: "regional",
    cardImage: "images/tinto.png",
    detailImage: "images/tinto_1.jpg",
    description: "Tinto (slo. dob. obarvan) ali café tinto je majhen kavni napitek, ki ga ulični prodajalci (šp. tinteros) po vsej Kolumbiji točijo iz termovk. Pogosto ga sladkajo s do, lokalnim nerafiniranim trsnim sladkorjem. Gre za čisti kavni napitek, brez mleka ali smetane. Postreže se ga vročega v majhni skodelici. Običajni volumen napitka znaša cca. 90 mL, vsebnost kofeina pa med 40 mg in 60 mg. Pije se na ulicah, v pisarnah in ob najrazličnejših opravkih – kot del vsakdanjega življenja in nacionalne navade. Ponuditi tinto je v Kolumbiji izraz gostoljubnosti in naklonjenosti, tako v družinskem krogu kot v širši skupnosti. Z njim goste sprejmejo v dom ali na delovno mesto. Pozor pri prevodu: V Kolumbiji beseda tinto pomeni opisani kavni napitek, v španščini in portugalščini pa se nanaša na rdeče vino. V Kolumbiji se je razvila tudi različice napitka tinto z imenom tinto campesino. Gre za tinto, ki mu za okus dodamo še cimet ali klinčke.",
    preparation: "Za pripravo napitka tinto najprej v manjšo kozico ali tradicionalni kovinski lonec (olleta) nalijemo vodo in panelo. Nato segrevamo, dokler voda ne začne rahlo vreti in se panela popolnoma ne raztopi. Nato zmešamo mleto kavo neposredno v vročo raztopino. Zmes pustimo rahlo vreti še približno 4 minute. V tem času med kavo in vodo poteče ekstrakcija trdno-tekoče. Kozico odstavimo z ognja in počakamo približno minuto, da se večina kavne usedline usede na dno. Okoli 90 mL tekočine previdno nalijemo v majhno skodelico ali pa jo za čistejši napitek precedimo skozi tradicionalni tkaninski filter (colador) oziroma fino cedilo.",
    caffeine: 1,
    alternativeNames: "Tintico (Medellín, Kolumbija), café tinto (Kolumbija).",
    origin: "Kolumbija, sredina 19. stoletje."
},

{
    id: "café cubano",
    name: "Café Cubano",
    category: "regional",
    cardImage: "images/cubano.png",
    detailImage: "images/cubano_1.jpg",
    description: "Café Cubano je močan kavni napitek, podoben espresso-tu, pripravljen v moka kavniku, ki ga z demerara sladkorjem (delno rafiniran rjavi trsni sladkor) stepajo v svetlo peno, imenovano espumita ali espuma. Vsebnost kofeina skodelice napitka ponavadi znese med 60 mg in 75 mg. Napitek se postreže vroč v zelo majhni skodelici (60 mL). Kubanci pogosto pijejo café Cubano zgodaj zjutraj, po obrokih in ob druženjih. Gre za kubansko tradicijo, ki je danes močno zasidrana tudi v Miamiju. V nekaterih krogih je sprejemljiv zaključek kubanskega kavnega obreda tudi ta, da konico kubanske cigare na kratko pomočijo v ostanek kave na dnu majhne skodelice, nato pa cigaro prižgejo. Za od štiri do šest oseb lahko naročimo tudi colado – napitek v skupni posodi, iz katere se toči v majhne skodelice. Za ublažitev sladkosti café Cubano-ta pa lahko izberemo cortadito, različico z parjenim mlekom.",
    preparation: "Za pripravo napitka café Cubano potrebujemo moka kavnik. Vanj najprej nalijemo vodo na filtrski del pa mleto kavo. Med delovanjem kavnika med vodo in kavo poteče ekstrakcija trdno-tekoče. Ko začne na vrhnjem delu pritekati napitek, ga za volumen žlice prestrežemo in ga zmešamo v zelo majhni skodelici, v katero smo odmerili do štiri žličke demerara sladkorja. Mešanico sladkorja in začetnega ekstrakta stepemo s pomočjo žlice med 60 sekund in 90 sekund. Tako dobimo kremasto pastozno mešanico – espuma oz. espumita. Ko se preostal kavni napitek v moka kavniku pripravi, ga cca. 60 mL prilijemo espumi in nežno premešamo. V primeru priprave več skodelic napitka, preostali kavni napitek prelijemo v ustrezno število skodelic in vsaki z žlico dodamo espumo ter premešamo.",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Cafecito (Kuba), Cuban coffee, Cuban espresso, Cuban pull, Cuban shot (angleško govoreče države).",
    origin: "Kuba, 18. stoletje."
},

{
    id: "kaapi",
    name: "Kaapi",
    category: "regional",
    cardImage: "images/kaapi.png",
    detailImage: "images/kaapi_1.jpg",
    description: "Kaapi je močan kavni napitek, pripravljen v medeninastem filtru z dvema komorama, ki ga zmešajo z vročim, spenjenim mlekom (tradicionalno razmerje med mlekom in kavnim napitkom je 1:1) in sladkorjem. Pogosto v mleto kavo mešajo tudi cikorijo v razmerju 7:3 v prid kave. Tradicionalno se kaapi pripravlja iz oprane arabike razreda Plantation A (indijski standard kvalitete in velikosti kavnih zrn; zrna morajo biti večja ali enaka 6,75 mm, v šarži pa mora biti manj kot 2 % nepravilnosti, strtih zrn in zrn tipa peaberry) ali tipa peaberry (redka kavna zrna z enim semenom namesto dvema). Kot sladilo so tradicionalno uporabljali jaggery (nerafiniran sladkor iz soka sladkornega trsa ali palmovega soka) ali med. Od sredine 20. stoletja pa se vse pogosteje uporablja beli sladkor. Volumen napitka običajno znese cca. 150 mL. Postreže se vroč v majhni skodelici, značilna poteza pri postrežbi pa je prelivanje z višine: kavo z razdalje prelivajo med posodicama dabarah in tumbler. Tako jo hkrati ohladijo in spenijo. Vsebnost kofeina se giblje med 60 mg in 90 mg na skodelico, odvisno tudi od količine dodane cikorije. Izvira iz indijskih zveznih držav Tamil Nadu in Karnataka. Do 17. stoletja je bila trgovina s kavo pod močnim arabskim nadzorom. Pridelava je bila omejena na Etiopijo, Tanzanijo in Jemen, izvoz pa predvsem na pražena oziroma toplotno obdelana kavna zrna, s čimer so arabski trgovci varovali svoj trgovski monopol. Po legendi naj bi indijski sufijski romar Baba Budan med romanjem v Meko odkril kavo in v Indijo pretihotapil sedem surovih kavnih zrn. Posadil naj bi jih na hribovju Chikmagalur v današnji zvezni državi Karnataka. Tamkajšnje ugodne razmere so omogočile uspešno rast kavovcev, območje pa je pozneje dobilo ime Baba Budangiri (slo. hribi Babe Budana).",
    preparation: "Za pripravo kaapi-ja uporabimo poseben valjast kovinski filter, običajno iz nerjavnega jekla, sestavljen iz dveh posodic, ki se namestita ena nad drugo. Zgornja posodica ima perforirano dno, spodnja pa zbira kavni filtrat. V zgornjo posodico stresemo mleto kavo s cikorijo in jo rahlo stisnemo s priloženim kovinskim batom. Nato čeznjo prelijemo vrelo vodo, filter pokrijemo s pokrovčkom in pustimo, da voda počasi pronica (perkolira) skozi kavno mešanico. V tem času med kavo in vodo poteče ekstrakcija trdno-tekoče. Tako nastane močan in koncentriran kavni ekstrakt. Ko je proces zaključen, 75 mL ekstrakta zmešamo s 75 mL vročega spenjenega mleka (vroče mleko, do 65 °C, ki mu ob površini vnesemo zrak), ki ga pripravimo bodisi s pomočjo espresso aparata bodisi penilnika mleka, in po želji sladkamo.",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Madras filter coffee, Madras kaapi, Kumbakonam degree coffee, Mylapore filter coffee (Tamil Nadu, Indija), Mysore filter coffee (Karnataka, Indija), south Indian filter coffee (angleško govoreče države).",
    origin: "Tamil Nadu in Karnataka, Indija, 17. stoletje."
},

{
    id: "kopi",
    name: "Kopi",
    category: "regional",
    cardImage: "images/kopi.png",
    detailImage: "images/kopi_1.webp",
    description: "Kopi (kit. 㗝呸 oziroma 咖啡) je nepogrešljiv del ponudbe tradicionalnih singapurskih in malezijskih kavarn, imenovanih kopitiam. Pripravlja se iz kavnih zrn C. canephora var. robusta, praženih z margarino in sladkorjem, nato pa se prefiltrira skozi poseben filter iz muslina v obliki nogavice. Na koncu ji dodajo sladkano kondenzirano mleko v razmerju s kavnim filtratom med 1:4 do 1:3. Praženje v Nanyang stilu mu daje izrazito temno, karamelizirano aromo, ki se dobro ujame s sladkim mlekom. Postrežejo ga vročega ali z ledom v majhni skodelici okoli 200 mL, tako na Kitajskem kot v Singapurju pa je nepogrešljiv del zajtrka. V uličnih prehrambnih središčih (hawker centres) kavni napitek za s seboj pogosto postrežejo kar v plastični vrečki. Skodelica kopi vsebuje približno od 100 mg do 130 mg kofeina. Pri naročanju kopi-ja se uporablja poseben sistem izrazov, s katerimi določimo vrsto mleka, sladkost, jakost in temperaturo napitka: kopi-C – z uparjenim mlekom in sladkorjem, kopi-O – s sladkorjem, brez mleka, kosong – brez sladkorja, gao – močan napitek, poh – šibek napitek, peng – ledeni napitek, siew dai – s sladkanim kondenziranim mlekom in manj sladkorja, gah dai – z dodatno količino sladkorja, di lo – nerazredčen napitek, cham oz. yuanyang – napitek iz mešanice kave in čaja. Izraze lahko poljubno kombiniramo, npr. kopi-C kosong peng pomeni ledeno kavo z uparjenim mlekom, brez sladkorja. V začetku 20. stoletja so kopi običajno stregli v porcelanastih skodelicah, okrašenih z motivi ali logotipi dobaviteljev kave. V 4. desetletju 20. stoletja so nekateri pražarji pri praženju kavnih zrn uporabljali vodo, prepojeno z opijem, da bi pri kupcih povzročili odvisnost od njihove kave. Obstajala je tudi praksa pogrevanja ohlajene napitka v keramičnih skodelicah na žerjavici, s čimer so ustvarili vtis, da je bila pravkar pripravljena.",
    preparation: "Za pripravo kavnega napitka kopi najprej zmleto kavo stresemo v poseben muslinski filter. Čeznjo nato prelijemo vrelo vodo, nato pa mešanico premešamo z dolgo paličico. V času pronicanja (perkoliranja) vode skozi kavo med njima poteče ekstrakcija trdno-tekoče. Kavni napitek nato večkrat prelivamo med dvema večjima kovinskima posodama z dolgim izlivom. S tem se napitek prezrači in nekoliko ohladi. Po pripravi k cca. 150 mL filtrata dodamo 50 mL sladkanega kondenziranega mleka (priprava: polnomastnemu mleku dodamo sladkor v razmerju od 1:2 do 1:3. Mešamo in počasi segrevamo, dokler ne izhlapi cca. 60 % vode) ter sladkor, odvisno od naročene različice.",
    caffeine: {min: 2, max: 2.5},
    alternativeNames: "Kopitiam coffee (Indonezija, Malezija, Singapur, Brunej in Tajska), Nanyang coffee (Kitajska).",
    origin: "Britanska Malaja, konec 19. stoletja."
},

{
    id: "oliang",
    name: "Oliang",
    category: "regional",
    cardImage: "images/oliang.png",
    detailImage: "images/oliang_1.jpg",
    description: "Oliang (taj. โอเลี้ยง) je tajski ledeni kavni napitek, pripravljen s precejanjem skozi bombažni filter v obliki nogavice na držalu z imenom tungdom. Ime oliang izhaja iz teochewskega kitajskega izraza o͘-liâng (kit. 烏涼) in pomeni črno–hladno. Napitek se običajno postreže brez dodatkov, prelit čez led, v velikem kozarcu. Volumen napitka ponavadi znese okoli 480 mL, njegova vsebnost kofeina pa približno  od 60 mg do 90 mg. Kavna zrna zanj se predhodno pražijo skupaj s koruzo, sojo in sezamom. Kombinacija žit in semen mu daje izrazito praženo, polno aromo, ki je ni mogoče doseči zgolj s praženjem kavnih zrn. Če mu dodamo kondenzirano mleko, dobimo različico kafae yen (taj. กาแฟเย็น) in oliang yok lor (taj. โอเลี้ยงยกล้อ), če dodamo sveže mleko.",
    preparation: "Za pripravo Oliang-a potrebujemo poseben bombažni filter, imenovan tungdtom. V filter nasujemo mešanico za oliang in skoznjo prelijemo vrelo vodo. Napitek nato pustimo približno 10 minut. V času pronicanja (perkoliranja) vode skozi kavo med njima poteče ekstrakcija trdno-tekoče. Na koncu še cca. 480 mL filtrata prelijemo čez led in napitek je pripravljen. Po želji ga lahko sladkamo z rjavim trsnim sladkorjem ali z osnovnim sirupom.",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Oleang, olieng, o-liang (Tajska), thai iced coffee (globalno).",
    origin: "Tajska, konec 19. in začetek 20. stoletja."
},

{
    id: "yuanyang",
    name: "Yuanyang",
    category: "regional",
    cardImage: "images/yuanyang.jpg",
    detailImage: "images/yuanyang_1.jpg",
    description: "Yuanyang (kit. 鸳鸯) je hongkonška kombinacija kavnega napitka in mlečnega čajnega napitka, običajno pripravljena v razmerju približno 3:7. Postreže se lahko vroč ali hladen v veliki skodelici. Običajen volumen yuanyang-a je okoli 240 mL, vsebnost kofeina pa med 70 mg in 100 mg. Z dodatkom uparjenega mleka se preplet čajnih in kavnih arom zaokroži v svilnato gladek napitek, ki je bolj nežen od obeh izvornih pijač. Yuanyang je nastal več desetletij pred dirty chaijem – srečanje vzhodne in zahodne tradicije v enem kozarcu se je zgodilo že dolgo pred njegovo poznejšo zahodno različico. Napitek je značilen predvsem za mestne restavracije cha chaan teng. Njegovo ime se nanaša na vrsti race z imenom mandarinki (Aix galericulata). Znak 鴛 (yuān) označuje samca, znak 鴦 (yāng) pa samico. V kitajski kulturi sta mandarinki simbol povezanega, neločljivega para. Prav tako je za mandarinko značilna spolna dvoličnost, kar pomeni da sta samec in samica zelo različna, kar se lepo zrcali pri kombinaciji kave in čaja. Obstaja tudi brezkofeinska različica, imenovana otroški yuanyang (兒童鴛鴦). Namesto kavnega in čajnega napitka se le-ta pripravi iz napitkov v prahu Horlicks in Ovaltine, ki temeljita na sladnem mleku (angl. malted milk), kar je prašek, pripravljen iz mešanice slajenega ječmena, moke in mleka.",
    preparation: "Za pripravo napitka yuanyang najprej pripravimo čajni napitek. Liste ali čajne vrečke črnega cejlonskega čaja prelijemo z vročo vodo in pustimo namakati približno 5 minut. Nato pripravimo še drugo komponento – kavno komponento. Le-to lahko pripravimo bodisi s pomočjo espresso aparata bodisi na kateri koli drugi način, ki je opisan v rubriki »Načini priprave« tega vodnika. Komponenti zmešamo skupaj in dodamo uparjeno mleko. Tako da imamo na koncu razmerje kavni napitek proti mlečno-čajnemu 72 mL proti 168 mL. Postrežemo ga lahko vročega ali ohlajenega z ledom.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Yuenyeung, yinyeung, yinyong, yuānyāng (Kitajska), coffee with tea (globalno).",
    origin: "Hong Kong, Kitajska, 5. in 6. desetletje 20. stoletja."
},

{
    id: "café Touba",
    name: "Café Touba",
    category: "regional",
    cardImage: "images/touba.png",
    detailImage: "images/touba_1.jpg",
    description: "Café Touba je sladkan senegalski kavni napitek, poimenovan po mestu Touba, z izrazito pikantnim značajem. Kavna zrna se pražijo skupaj z začimbo djar (Xylopia aethiopica), običajno v razmerju 4:1, včasih tudi z nageljnovimi žbicami. Sam napitek pa se pripravi s precejanjem skozi tekstilni filter. Postreže se vroč v majhni skodelici, običajno 150 mL. Vsebnost kofeina napitka znaša med 80 mg in 110 mg. Njegovi začetki segajo v leto 1902 in so povezani s sufijsko bratovščino muridov ter njenim ustanoviteljem, šejkom Ahmadoujem Bambom. Tradicionalno ga postrežejo ob verskih slovesnostih, obletnicah in med velikim romanjem Grand Magal of Touba. Uživanje café Touba se je sčasoma razširilo zunaj verske skupnosti in danes je napitek priljubljen v različnih delih Senegala. Posebej močno se je uveljavil tudi v Gvineji Bissau, kjer je postal eden najbolj priljubljenih napitkov.",
    preparation: "Priprava café Touba-ja je relativno preprosta. Najprej zavremo vodo in jo prelijemo čez kavno mešanico z začimbami, na tekstilnem filtru. Ko vroča voda pronica (perkolira) skozi sloj kavne mešanice, med njima poteče ekstrakcija trdno-tekoče. Na koncu v skodelico natočimo 150 mL filtrata in dodamo sladkor. Kavo lahko prelivamo med dvema skodelicama, da ustvarimo značilno peno na vrhu.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "The people's coffee of Senegal (angleško govoreče države), sufi coffee (globalno).",
    origin: "Touba, Senegal, 1902."
},

{
    id: "buna",
    name: "Buna",
    category: "regional",
    cardImage: "images/buna.png",
    detailImage: "images/buna_1.webp",
    description: "Buna je tradicionalni etiopski kavni obred, med katerim zelena kavna zrna sproti pražijo v ponvi, jih zmeljejo in skuhajo v posebni glineni posodi z ozkim vratom, imenovani jebena. Kavni napitek nato postrežejo vroč v majhni skodelici brez ročaja v treh zaporednih rundah, imenovanih abol, tona in baraka. Napitek običajno sladkajo s sladkorjem, na podeželju pa ji včasih dodajo sol ali tradicionalno začinjeno maslo, imenovano niter kibbeh. Obred spremljata dišeče kadilo in postrežba pokovke. Zanj si je treba vzeti vsaj eno uro – bistvo ni zgolj v pitju kave, temveč v druženju in ohranjanju tradicije v deželi, kjer se je začela zgodba kave. Napitka pogosto znese okoli 80 mL na skodelico z vsebnostjo kofeina od 60 mg do 80 mg. Povabilo »buna tetu«, kar pomeni »pridi na kavo«, pa v etiopski kulturi pomeni veliko več kot zgolj povabilo na napitek – je izraz gostoljubnosti in povabilo, da postaneš del družine.",
    preparation: "Napitek buna pripravimo v naslednjih korakih. Zelena kavna zrna najprej spražimo v ponvi nad odprtim ognjem. Pražena zrna zmeljemo v tradicionalnem lesenem možnarju in s tolkačem, imenovanem mukecha. Mleto kavo tudi presejemo, da odstranimo globe delce. Napitek pripravimo v tradicionalnem glinenem loncu z ozkim vratom, imenovanem jebena. V njem najprej zavremo vodo, nato dodamo mleto kavo in lonec za nekaj minut postavimo nad odprt ogenj. V tem času med kavo in vodo poteče ekstrakcija trdno-tekoče. 80 mL napitka postrežemo brez filtriranja. ",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Bun, bunna (Etiopija), jebena coffee (globalno).",
    origin: "Kaffa, Etiopija, 9. stoletje."
},

{
    id: "scandinavian egg coffee",
    name: "Scandinavian egg coffee",
    category: "regional",
    cardImage: "images/scandinavian_egg.jpg",
    detailImage: "images/scandinavian_egg_1.webp",
    description: "Scandinavian egg coffee (slo. skandinavski jajčni kavni napitek) je tradicionalni kavni napitek, pri katerem se mleta kava zmeša s celim jajcem, vključno z lupino. Metodo so v ameriški srednji zahod prinesli norveški in švedski priseljenci. Jajce pomaga vezati drobne delce kavne usedline in tanine. Rezultat je presenetljivo gladka kava jantarne barve, ki je kljub kuhanju bistra in skoraj brez usedline. Običajen volumen napitka je 240 mL z vsebnostjo kofeina cca. 95 mg. Postreže se ga vročega v veliki skodelici. Napitek je popularen v dobršnem delu Minnesote, Nebraske, Illinoisa in Wisconsina predvsem na srečanjih v luteranskih cerkvah.",
    preparation: "Za pripravo napitka Scandinavian egg coffee najprej zmešamo mleto in jajce (skupaj z lupino). To mešanico nato prelijemo z vrelo vodo in počakamo do pet minut, da med kavo in vodo poteče ekstrakcija trdno-tekoče. Po preteku tega časa zraven vlijemo malo hladne vode. To bo povzročilo, da se penasta gmota skupaj z vso usedlino in kavnimi zrni hitro sesede na dno posode. Mešanico nato pustimo stati približno 10 minut. Na koncu še cca. 240 mL napitka precedimo preko kavnega filtra v želeno skodelico.",
    caffeine: 2,
    alternativeNames: "church-basement coffee (ZDA), Swedish egg coffee, Norwegian coffee (globalno).",
    origin: "ZDA, konec 19. stoletja."
},

{
    id: "kaffeost",
    name: "Kaffeost",
    category: "regional",
    cardImage: "images/kaffeost.png",
    detailImage: "images/kaffeost_1.jpg",
    description: "Kaffeost je tradicionalni kavni napitek ljudstva Sámi iz pokrajine Sápmi, ki obsega dele Švedske, Finske, Norveške in Rusije. Napitek se ponavadi postreže vroč v količini 200 mL v majhni skodelici. Vsebnost kofeina znese okoli 95 mg. Vroči kavni napitek prelijejo čez kocke posebnega sira leipäjuusto ali juustoleipä (slo. dob. krušni sir), ki je tradicionalno izdelan iz mleka samice severnega jelena, danes pa pogosto iz kozjega ali kravjega mleka. Kocke sira se v kavi segrejejo in zmehčajo, vendar ohranijo svojo značilno prožno teksturo. Opcionalno se lahko doda tudi meso severnega jelena. Kombinacija se morda sliši nenavadno, vendar ponuja presenetljivo prijetno, domačno kulinarično izkušnjo. Običaj dodajanja sira in mesa v kavni napitek naj bi nastal iz praktične potrebe po pripravi hrane v ostrem podnebju severne Skandinavije. Živila so pogosto zamrznila, zato so jih pred zaužitjem odtajali s segrevanjem oziroma kuhanjem. Tako so nastali topli obroki iz sira, kruha in mesa. Ko se je v 18. stoletju v regiji uveljavila kava, so napitke začeli pripravljati v istem loncu kot druga živila. Združevanje kave, sira in mesa je bilo predvsem praktično: omogočalo je pripravo toplega obroka in napitka hkrati.",
    preparation: "Za pripravo napitka kaffeost najprej potrebujemo sir leipäjuusto, ki ga narežemo na majhne kocke in ga nekaj kosov prenesemo v skodelico. Nato pripravimo kavni napitek, ki je lahko na katerikoli način pripravljen filtriran kavni napitek npr. drip coffee. Načini priprave kavnih napitkov so opisani v rubriki »Načini priprave« tega vodnika. Kavni napitek prelijemo čez kose sira in napitek je pripravljen. Dodatek tanko narezanega sušenega mesa severnega jelena je opcionalen.",
    caffeine: 2,
    alternativeNames: "Coffee cheese (angleško govoreče države).",
    origin: "Švedska, Finska, Norveška in Rusija, konec 18. stoletja."
},

{
    id: "kopi joss",
    name: "Kopi joss",
    category: "regional",
    cardImage: "images/kopi_joss.jpg",
    detailImage: "images/kopi_joss_1.jpg",
    description: "Kopi joss je posebnost indonezijskega mesta Yogyakarta. Pripravijo ga iz močnega pogosto sladkanega kavnega napitka kopi tubruk, v katerega neposredno potopijo kos razžarjenega oglja. Postreže se ga vročega v majhni kozarcu, saj ga običajno znese okoli 200 mL. Vsebnost kofeina na skodelico napitka se giblje okoli 100 mg. Napitek naj bi nastal v 7. desetletju prejšnjega stoletja na majhni stojnici ob železniški postaji Tugu, imenovani angkringan. Tam se je običajno stregel napitek kopi tubruk, ki pa ga vodja stojnice Lek Man ni znak pripraviti, zato je improviziral z dodatkom oglja. Nato se je napitek populariziral po celotni Indoneziji. Po pripovedovanju domačinov naj bi oglje ublažilo kislost kave. Kopi joss je zanimiv tako zaradi svojega okusa kot zaradi nenavadnega načina priprave – žareče oglje ob stiku s kavo povzroči značilno sikanje in mehurčke, od koder izvira tudi njegovo ime. Beseda joss je onomatopoija, saj posnema značilno sikanje oziroma cvrčanje, ki nastane, ko razžarjen kos oglja pride v stik z napitkom.",
    preparation: "Priprava napitka kopi joss sledi navodilom priprave napitka kopi tubruk. Najprej v ustrezno posodo nasujemo mleto kavo in sladkor ter mešanico prelijemo z vrelo vodo. Nato počakamo okoli 5 minut, da med kavo in vodo poteče ekstrakcija trdno-tekoče in da se sladkor raztopi. Nato sledi korak, ki je unikaten za kopi joss, kar je dodatek vročega kosa oglja. Le-tega pustimo v napitku okoli 5 minut, nato ga pred pitjem odstranimo, napitek premešamo in ga postrežemo v kozarcu okoli 200 mL.",
    caffeine: 2,
    alternativeNames: "Kopi Jos (Indonezija), charcoal coffee (globalno).",
    origin: "Yogyakarta, Indonezija, 7. desetletje 20. stoletja."
},

{
    id: "kopi tubruk",
    name: "Kopi tubruk",
    category: "regional",
    cardImage: "images/kopi_tubruk.jpg",
    detailImage: "images/kopi_tubruk_1.jpg",
    description: "Kopi tubruk je tradicionalni indonezijski kavni napitek, katerega ime bi lahko prevedli kot kavni napitek trčenja. Gre za sladkan nefiltriran kavni napitek z vsebnostjo kofeina med 95 mg in 120 mg. Postreže se vroč v majhnem kozarcu, volumen pa po navadi znaša cca. 200 mL. Brez filtrov, kavnih aparatov ali zapletene opreme – potrebna je le vroča voda in nekaj potrpežljivosti. Kopi tubruk naj bi v Indonezijo prinesli trgovci z Bližnjega vzhoda v 17. stoletju. Danes gre za eno najpogostejših oblik vsakodnevnega pitja kavnih napitkov v Indoneziji. Zaradi kavne usedline, ki se nabere na dnu skodelice, jo pogosto imenujejo tudi mud coffee (slo. dob. blatni kavni napitek). Po načinu priprave je sorodna turški kavi, le da se pripravlja v džezvi.",
    preparation: "Za pripravo kopi tubruk-a najprej v ustrezno posodo nasujemo mleto kavo in sladkor ter mešanico prelijemo z vrelo vodo. Nato počakamo okoli 5 minut, da med kavo in vodo poteče ekstrakcija trdno-tekoče in da se sladkor raztopi. Na koncu napitek premešamo in ga postrežemo v kozarcu okoli 200 mL.",
    caffeine: 2,
    alternativeNames: "Kopi selem (Bali, Indonezija), mud coffee (angleško govoreče države).",
    origin: "Bali in Java, Indonezija, 17. stoletje."
},

{
    id: "café lágrima",
    name: "Café lágrima",
    category: "regional",
    cardImage: "images/lagrima.png",
    detailImage: "images/lagrima_1.jpg",
    description: "Café lágrima je argentinska kavna specialiteta iz Buenos Airesa, sestavljena iz parjenega mleka, ki ga zaznamuje le »solzica« (šp. lágrima) kavne komponente, podobno kot latte macchiato. Vsebuje med 10 mg 15 mg kofeina, kar je najmanj med vsemi kavnimi napitki v tem vodniku. Postreže se ga vročega v majhni skodelici, cca. 150 mL. Izvor napitka sega v čas, ko je bila kava, uvožena v Argentino, precej slabe kakovosti. Država je večinoma uvažala manj kakovostno kavo iz sosednje Brazilije, ki so ji med praženjem pogosto dodajali celo sladkor, da bi prikrili njen pomanjkljiv okus. Takšen napitek je bilo seveda težko piti samostojno, zato so začeli dodajati veliko mleka. Tako se je razvil café lágrima. Danes imajo Argentinci dostop tudi do kakovostne kave, vendar se je veliko spremenilo tudi v priljubljenosti samega napitka. Café lágrima je namreč postal priljubljena navada, ki se ji mnogi ne nameravajo odpovedati.",
    preparation: "Za pripravo café lágrima-ja najprej pripravimo parjeno mleko (toplo mleko, ki ga segrejemo in kremasto prezračimo z vročo vodno paro) s pomočjo espresso aparata. V skodelico nalijemo približno 135 mL parjenega mleka, nato pa dodamo 15 mL espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg) – razmerje med parjenim mlekom in espressom približno 9:1.",
    caffeine: 0.5,
    alternativeNames: "-",
    origin: "Beunos Aires, Argentina, sredina 20. stoletja."
},

{
    id: "café chorreado",
    name: "Café chorreado",
    category: "regional",
    cardImage: "images/chorreado.jpg",
    detailImage: "images/chorreado_1.jpg",
    description: "Café chorreado je kostariška različica filtriranega kavnega napitka, pri katerem vročo vodo prelivamo skozi majhno platneno vrečko (bolsita), obešeno na lesenem stojalu, imenovanem chorreador. Počasno prelivanje vode skozi platneni filter je bistveni del celotnega postopka priprave. Postreže se ga vročega, običajno okoli 240 mL v veliki skodelici. Vsebnost kofeina v skodelici napitka znaša cca. 95 mg. Gre za tradicionalen način priprave kavnega napitka, ki izvira iz podeželskega življenja in kmečkega okolja ter se je ohranil vse do danes. Še danes ga lahko naročimo v kateri koli gorski sodi (kot v Kostariki pravijo manjšim preprostim restavracijam), kjer je lesen chorreador še vedno nepogrešljiv del opreme. Beseda chorreador izhaja iz španskega glagola chorrear, ki pomeni kapljati oziroma curljati. Ime se torej nanaša na način priprave, pri katerem vroča voda pronica skozi mleto kavo in nato kaplja v posodo.",
    preparation: "Za pripravo napitka café chorreado najprej v platneno vrečko z imenom bolsita nasujemo fino ali srednje fino mleto kavo in vrečko vpnemo v stojalo (chorreador). Spodaj postavimo skodelico in čez kavo prelijemo vročo vodo. Voda počasi pronica skozi kavo in s tem poteče ekstrakcija trdno-tekoče. Napitka običajno postrežemo 240 mL.",
    caffeine: 2,
    alternativeNames: "Cafecito chorreado (Kostarika).",
    origin: "Kostarika, začetek 19. stoletja."
},

{
    id: "new orleans-style chicory coffee",
    name: "New Orleans-style chicory coffee",
    category: "regional",
    cardImage: "images/chicory.jpg",
    detailImage: "images/chicory_1.webp",
    description: "New Orleans-style chicory coffee je kavni napitek iz temno praženih kavnih zrn, ki mu dodajo praženo korenino cikorije. Navada dodajanja cikorije izvira iz obdobij pomanjkanja kave v Franciji, nato pa se je v New Orleansu uveljavila kot trajna tradicija. Sestavlja ga kavna komponenta (drip coffee) in mlečna komponenta (mleko) v razmerju 1:1. Napitek se postreže vroč v veliki skodelici. Njegov volumen je običajno 240 mL, vsebnost kofeina pa nekoliko nižja, med 50 mg in 70 mg. Blokade med ameriško državljansko vojno so prisilile prebivalce, da so kavo razredčili oziroma »podaljšali« s cikorijo, vendar je njen značilni okus poskrbel, da se je navada ohranila tudi po koncu pomanjkanja. Cikorija ne vsebuje kofeina, zato klasični café au lait s cikorijo, ki ga v New Orleansu pogosto postrežejo s pecivom beignets, vsebuje nekoliko manj kofeina, kot bi pričakovali glede na njegov izrazit okus. Kavarna Café du Monde je cikorijo uveljavila kot značilen okus New Orleansa, po drugi strani pa južnoindijski napitek kaapi prav tako vključuje to sestavino v svojo tradicionalen filtriran kavni napitek.",
    preparation: "New Orleans-style chicory coffee pripravimo tako, da najprej pripravimo drip coffee s pomočjo kavnega aparata (120 mL), pri čemer voda perkolira skozi kavni sloj in poteče ekstrakcija trdno-tekoče. Pri tem uporabimo mešanico kave in cikorije. Nato zagrejemo mleko in ga cca. 120 mL prelijemo čez kavno osnovo.",
    caffeine: {min: 1, max: 1.5},
    alternativeNames: "Café au lait à la NOLA, café chicorée, chicorée à café (ZDA, Francija), NOLA coffee, NOLA, chicory au lait, chicory royale (ZDA), New Orleans coffee, chickory coffee, chikory coffee, chicorie coffee (globalno).",
    origin: "New Orleans, Louisiana, ZDA, 19. stoletje."
},

{
    id: "double-double",
    name: "Double-double",
    category: "regional",
    cardImage: "images/double-double.jpg",
    detailImage: "images/double-double_1.avif",
    description: "Double-double (slo. dvojno-dvojno) je kanadsko naročilo kavnega napitka, ki pomeni filtriran kavni napitek z dvema porcijama smetane in dvema porcijama sladkorja. Postreže se vroč pogosto 295 mL, v veliki skodelici. Vsebnost kofeina napitka znaša med 140 mg in 205 mg. Izraz double-double je popularizirala veriga Tim Hortons, dokler ni postal skoraj sinonim s kanadsko identiteto. Leta 2004 je bil celo uvrščen v Canadian Oxford Dictionary (slo. Kanadski Oxfordov slovar). Tim Hortons zagotavlja doslednost okusa pri različnih velikostih skodelic s pomočjo dveh namenskih avtomatov: eden dozira smetano in mleko, drugi pa beli kristalni sladkor. Oba imata gumbe za izbiro velikosti skodelice in količine dodatkov. Kavo vedno nalijejo čez smetano in sladkor, da zagotovijo ustrezno razmerje sestavin. Napitek je mogoče pripraviti s smetano ali mlekom. Poleg napitka Double-double v Kanadi poznajo tudi različice kot so: regular (ena porcija smetane in ena porcija sladkorja), triple-triple (tri porcije smetane in tri porcije sladkorja), four-by-four  (štiri porcije smetane in štiri porcije sladkorja) ter Wayne Gretzky (devet porcij smetane in devet porcij sladkorja) poimenovano po hokejistu Waynu Gretzkyju in njegovi številki dresa 99.",
    preparation: "Za pripravo napitka double-double najprej s pomočjo kavnega aparata pripravimo drip coffee, pri čemer voda perkolira skozi kavni sloj in poteče ekstrakcija trdno-tekoče. Nato 295 mL filtrata dodamo dve žlički sladkorja in premešamo. Sledi dodatek dveh porcij smetane (narejenih s pomočjo aparata za stepanje), da se napitek obarva v karamelno rjavo. Napitek dodatno premešamo in postrežemo.",
    caffeine: {min: 2.5, max: 3.5},
    alternativeNames: "Double double (Kanada), two cream, two sugar (angleško govoreče države).",
    origin: "Hamilton, Ontario, Kanada, 1964."
},

{
    id: "affogato",
    name: "Affogato",
    category: "dessert",
    cardImage: "images/affogato.png",
    detailImage: "images/affogato_1.jpg",
    description: "Affogato je italijanski kavni napitek oziroma sladica, ki nastane tako, da vroč espresso prelijemo čez kepico gelata z okusom fior di latte ali vanilije. Ime v italijanščini pomeni utopljen, kar slikovito opisuje, kaj se zgodi s sladoledom, ko ga prelijemo s kavo. V njem se prepletajo vroče in hladno, grenko in sladko. Običajen volumen napitka znaša cca. 120 mL, vsebnost kofeina pa okoli 64 mg. Postreže se vroč (kavna komponenta je vroča) v majhni skodelici. Če napitku dodamo malo likerja Kahlúa (kavni liker), grappa (italijanski tropinovec) ali amaretto (italijanski liker iz mareličnih koščic, grenkih mandljev, breskovih koščic ali mandljev, odvisno od proizvajalca), nastane napitek affogato corretto. Pri različici afragato pa sta združena karamelni espresso in vanilijev sladoled.",
    preparation: "Za pripravo napitka affogato s pomočjo espresso aparata pripravimo dve porciji espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese okoli 60 mL. Vanj za na konec odmerimo še kepico fior di latte ali vanilijevega gelata.",
    caffeine: 1.5,
    alternativeNames: "Affogato al caffè, caffè affogato (Italija).",
    origin: "Italija, sredina 20. stoletja."
},

{
    id: "espresso con panna",
    name: "Espresso con panna",
    category: "dessert",
    cardImage: "images/espresso_con_panna.png",
    detailImage: "images/espresso_con_panna_1.jpg",
    description: "Espresso con panna (slo. kavni napitek s smetano) je odmerek espresso-ta, prelit s približno enako količino hladne stepene smetane. Napitek, ki izvira iz italijanske in dunajske kavne tradicije, ima skupno prostornino približno 40 mL. Postreže se ga vročega v zelo majhni skodelici. Njegova vsebnost kofeina pa znaša cca. 64 mg. Smetana ublaži izrazito grenkobo espresso-ta, ne da bi ga razredčila, zato vsak požirek ponuja ravnovesje med značajem črnega kavnega napitka in sladkostjo sladice.",
    preparation: "Za pripravo napitka espresso con panna najprej s pomočjo espresso aparata pripravimo porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), ki znese cca. 30 mL. Nato pa na vrh dodamo stepeno smetano, ki jo pripravimo s pomočjo aparata za stepanje.",
    caffeine: 1.5,
    alternativeNames: "Café viennois (Francija, Združeno kraljestvo), mini-einspänner (Dunaj, Avstrija).",
    origin: "Dilema med Italijo in Dunajem, Avstrija, začetek 20. stoletja."
},

{
    id: "einspänner",
    name: "Einspänner",
    category: "dessert",
    cardImage: "images/einspanner.png",
    detailImage: "images/einspanner_1.jpg",
    description: "Einspänner (slo. enovprega) je tradicionalen dunajski kavni napitek, sestavljen iz espresso-ta, prekritega z debelo plastjo stepene smetane. Tradicionalno se ga postreže v veliki stekleni skodelici. Gre za napitek, ki združuje izrazit okus črnega kavnega napitka in razkošno kremasto teksturo sladice. Zunaj Avstrije ga na jedilnikih pogosto najdemo pod imenom Vienna coffee. Napitka znese okoli 200 mL, njegova vsebnost kofeina pa se giblje med 95 mg in 125 mg. Einspänner bi naj bil prvotno namenjen kočijažem. Plast stepene smetane je namreč domnevno služila kot toplotna izolacija, saj je pomagala ohranjati temperaturo kave, stekleni ročaj pa je kočijažu omogočal, da je kozarec držal z eno roko, medtem ko je z drugo upravljal vajeti. Različica napitka, ki vključuje tudi žganje – pogosto rum, češnjev vinjak, konjak ali slivovica – je na Dunaju poznana kot fiaker (slo. kočija oz. kočijaž). Če zgolj obrnemo vrstni red dodajanja dveh komponent, pa dobimo napitek z imenom überstürzter neumann.",
    preparation: "Einspänner pripravimo tako, da v skodelico s pomočjo espresso aparata pripravimo dva odmerka espresso-ta oz. doppio (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese 60 mL, nato pa skodelico do vrha napolnimo s stepeno smetano, ki nadomesti mleko in sladkor. Smetano lahko po želji posujemo s čokoladnimi ostružki ali naribano čokolado.",
    caffeine: {min: 2, max: 2.5},
    alternativeNames: "Caffè Einspänner (nemško govoreče države), Vienna coffee (globalno).",
    origin: "Dunaj, Avstrija, 19. stoletje."
},

{
    id: "dalgona coffee",
    name: "Dalgona coffee",
    category: "dessert",
    cardImage: "images/dalgona.jpg",
    detailImage: "images/dalgona_1.jpg",
    description: "Dalgona coffee je kitajski kavni napitek iz instant kavnega pripravka, sladkorja in vode, ki jih v enakih deležih (1:1:1) stepemo v gosto, penasto kremo, podobno moussu, ki lebdi na hladnem mleku. Kavna pena je gosta, z izrazitim grenko-sladkim okusom, z mešanjem pa se poveže z mlekom in ustvari sladek, kremast kavni napitek. Volumen napitka je običajno 300  mL z vsebnostjo kofeina od 105 mg do 190 mg. Postreže se vroč/mrzel v veliki skodelici. Večjo prepoznavnost je dosegel leta 2004, ko ga je avtor Leong Kam Hon ponudil hongkonškemu igralcu Chow Yun-fatu in njegovemu spremstvu, ki so obiskali kavarno. Igralčeva pohvala je pritegnila prve mednarodne obiskovalce, ki so začeli naročati tako imenovan Chow Yun-fat coffee. Leong svoj napitek na jedilniku imenuje shǒu dǎ kāfēi (手打咖啡), kar pomeni ročno stepen kavni napitek. Ime dalgona coffee je nastalo precej pozneje. Leta 2020 je južnokorejski igralec Jung Il-woo med obiskom iste kavarne v televizijski oddaji napitek primerjal s korejsko sladkarijo dalgona, ki ima značilen okus in videz karameliziranega sladkorja. Primerjava se je prijela in napitek je v Južni Koreji dobil novo ime in svetovno priljubljenost (predvsem med zaprtji zaradi pandemije covida-19). Za razliko od številnih kratkotrajnih spletnih trendov pa se je njegova priljubljenost ohranila tudi po koncu pandemije. Priprava je zelo sorodna indijski in pakistanski pripravi napitka phenti hui. Lahko bi rekli, da je dalgona coffee vizualni sorodnik greek frappé-ja.",
    preparation: "Za pripravo napitka dalgona coffee v skupno posodo vnesemo enake količine instant kavnega pripravka, sladkorja in vroče vode (skupaj cca. 50 mL). Vse sestavine stepemo s pomočjo aparata za stepanje cca. 5 min, da nastane kavna pena. V veliko skodelico najprej nalijemo 250 mL mrzlega (ali vročega) mleka ter ga s pomočjo žlice prekrijemo s kavno peno. Po želji lahko napitek okrasimo s posipom instant kavnega pripravka, kakava, zdrobljenimi piškoti ali medom. Pred pitjem je treba napitek premešati.",
    caffeine: {min: 2, max: 3.5},
    alternativeNames: "Whipped coffee, quarantine coffee, frothy coffee, fluffy coffee, Macau-style coffee (angleško govoreče države).",
    origin: "Makav, Kitajska, 1997."
},

{
    id: "marocchino",
    name: "Marocchino",
    category: "dessert",
    cardImage: "images/marocchino.png",
    detailImage: "images/marocchino_1.webp",
    description: "Marocchino je majhen italijanski kavni napitek, sestavljen iz espresso-ta, kakava in mlečne pene v značilnih plasteh, ki ga postrežemo vročega v zelo majhnem steklenem kozarcu. Izvira iz Alessandrije na severu Italije. S prostornino približno 60 mL predstavlja priljubljeno popoldansko razvajanje z okusom čokolade, značilno za severnoitalijansko kavno kulturo. Marocchino, kot espresso, vsebuje cca. 64 mg kofeina. Lahko bi ga opisali kot mlajšega in »hitrejšega« sorodnika napitka bicerin – z izrazitim okusom espresso-ta, ki ga dopolni ravno pravšnja količina kakava. Ime se navezuje na maroško usnje, s katerim so bili okrašeni trakovi na klobukih znamke Borsalino, katere klobučarja domači kraj je bila ravno Alessandrija. Če nekoliko povečamo delež mlečne pene v napitku dobimo različivo z imenom macchiatone.",
    preparation: "Za pripravo napitka marocchino najprej v zelo majhen stekleni kozarec posujemo kakav. Nato s pomočjo espresso aparata pripravimo porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), ki znese okoli 30 mL, in ga prelijemo čez kakav. Nato s penilnikom mleka pripravimo cca. 30 mL mlečne pene, s katero prekrijemo espresso. Na koncu napitek še malce posujemo s kakavom.",
    caffeine: 1.5,
    alternativeNames: "Espressino (Apulija, Italija), vetrino (Kampanija, Italija), venezia (Reggio Calabria).",
    origin: "Alessandrija, Italija, sredina 20. stoletja."
},

{
    id: "bicerin",
    name: "Bicerin",
    category: "dessert",
    cardImage: "images/bicerin.png",
    detailImage: "images/bicerin_1.jpg",
    description: "Bicerin je večplasten italijanski kavni napitek iz vroče čokolade (ganaš), espresso-ta in hladne smetane, ki ga tradicionalno postrežejo v kavarni Caffè Al Bicerin v Torinu, ustanovljeni leta 1763. Napitek postrežejo vroč v ločenih plasteh v majhni skodelici. Pije se ga plast po plast. Običajen volumen napitka znaša 150 mL, vsebnost kofeina pa cca. 64 mg. Njegov izvor sega v 18. stoletje, ko se je razvil iz napitka bavareisa, priljubljene kombinacije kave, čokolade, mleka in sladkorja. Bicerin danes pogosto omenjajo tudi kot enega od predhodnikov sodobnega napitka mocha. Ime bicerin v piemontskem narečju pomeni majhen kozarec in se nanaša na posodo, v kateri napitek tradicionalno postrežejo. Družinska destilarna Vincenzi iz Torina pod istim imenom proizvaja tudi čokoladno-lešnikov liker.",
    preparation: "Za pripravo napitka bicerin moramo pripraviti tri plasti. Spodnja plast je ganaš, ki ga pripravimo tako da majhnem ognju segrevamo zmes nasekljane čokolade in smetane (masno razmerje med njima 1:1), dokler ne dobimo gladke, goste snovi. V skodelico jo prelijemo cca. 50 mL. Nato s pomočjo espresso aparata pripravimo dvojni espresso oz. doppio (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), ki znese okoli 60 mL. To je druga plast napitka. Za zadnjo (zgornjo) plast pa s pomočjo aparata za stepanje pripravimo rahlo stepeno smetano in s cca. 50 mL le-te previdno prekrijemo prvi dve plasti. Sloji morajo ostati izraziti.",
    caffeine: 1.5,
    alternativeNames: "-",
    origin: "Torino, Piemont, Italija, 1763."
},

{
    id: "babyccino",
    name: "Babyccino",
    category: "dessert",
    cardImage: "images/babyccino.png",
    detailImage: "images/babyccino_1.jpg",
    description: "Babyccino je otroški napitek, sestavljen iz pene parjenega mleka, posute s kakavom, čokolado, cimetom ali penicami. Napitek je primeren za otroke, saj ne vsebuje kave (tj. kofeina). Postreže se ga vročega v majhni skodelici, saj ga običajno znese okoli 90 mL. Nastal je v devetdesetih letih prejšnjega stoletja. Čeprav priprava takšnih napitkov med baristi ni vedno najbolj priljubljena naloga, je babyccino postal stalnica marsikatere kavarne. Leta 2016 pa je bil izraz babyccino celo vključen v avstralski nacionalni slovar kot del kulturne dediščine njihove kavarniške scene.",
    preparation: "Priprava napitka babyccino vključuje eno komponento, kar je pena parjenega mleka. Pripravimo jo tako da toplo mleko segrejemo in kremasto prezračimo z vročo vodno paro. Vsebuje enakomerno velike mehurčke zraka in na splošno več zraka kot parjeno mleko in manj kot spenjeno mleko. V skodelico je prenesemo cca. 90 mL. Vse skupaj na koncu še potrosimo s sladkim posipom kot sta na primer kakav in penice.",
    caffeine: 0,
    alternativeNames: "Bubaccino, albinoccino, fluffy (Avstralija in Nova Zelandija), steamer (Severna Amerika), baby chino, babycino, babychino (globalno).",
    origin: "Avstralija in Nova Zelandija, 10. desetletje 20. stoletja."
},

{
    id: "irish coffee",
    name: "Irish coffee",
    category: "alcohol",
    cardImage: "images/irish.jpg",
    detailImage: "images/irish_1.webp",
    description: "Irish coffee je vroč koktajl iz kavnega napitka, irskega viskija in rjavega sladkorja, ki ga dopolnjuje rahlo stepena smetana. Običajen volumen napitka znaša cca. 200 mL, postreže pa se ga v majhni skodelici, ki vsebuje okoli 95 mg kofeina. Nastal je leta 1942 v kraju Foynes na Irskem, kjer ga je kuhar Joe Sheridan pripravil za ogrevanje premraženih potnikov transatlantskega leta, ki se je moral zaradi slabega vremena prekiniti in obrniti. Leta 1952 ga je sloviti lokal Buena Vista v San Franciscu predstavil ameriškemu občinstvu in pripomogel k njegovi svetovni prepoznavnosti. Posebnost napitka je način uživanja: vroč kavni napitek se pije skozi plast hladne smetane, ki mora ostati na površini in se ne sme vmešati v napitek. Da bi zagotovili pristnost in kakovost sestavin Irish coffee-ja, je irski nacionalni organ za standardizacijo NSAI leta 1988 izdal nacionalni standard I.S. 417, ki določa zahteve za pripravo napitka Irish coffee, a je bil najpozneje do leta 2020 razveljavljen. V Španiji Irish coffee (šp. café irlandés) včasih postrežejo v treh ločenih plasteh: na dnu je viski, nad njim kava, na vrhu pa smetana. Za pripravo takšne različice so na voljo tudi posebni pripomočki. V nekaterih barih jugovzhodne Azije pod imenom Irish coffee strežejo koktajl iz ohlajenega kavnega napitka in viskija, včasih tudi brez smetane.",
    preparation: "Za pripravo Irish coffee-ja najprej na katerikoli način pripravimo filtrirano kavno osnovo, cca. 130 mL. Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Vanjo nato vlijemo približno 40 mL irskega viskija in dodamo najmanj eno zvrhano čajno žličko rjavega sladkorja. Mešamo, dokler se sladkor popolnoma ne raztopi. Na koncu še previdno dolijemo okoli 30 mL goste smetane, ki jo pripravimo s pomočjo aparata za stepanje, da se smetana ne vmeša in ostane nad tekočino.",
    caffeine: 2,
    alternativeNames: "Celtic coffee (Irska), Gaelic coffee, whiskey coffee, Irish whiskey coffee (globalno).",
    origin: "Foynes, Limerick, Irska, 1942."
},

{
    id: "espresso martini",
    name: "Espresso martini",
    category: "alcohol",
    cardImage: "images/espresso_martini.png",
    detailImage: "images/espresso_martini_1.jpg",
    description: "Espresso martini je hladen koktajl iz vodke, espresso-ta in kavnega likerja, ki ga pripravimo s stresanjem v koktajlskem stresalniku. Stresanje poskrbi za gosto plast pene na površini, tradicionalno pa ga okrasimo s tremi kavnimi zrni, ki simbolizirajo zdravje, bogastvo in srečo. Postreže se ga mrzlega v značilnem koničnem kozarcu, običajno ob večerji, saj združuje značilnosti sladice in poživljajočega kavnega napitka. Espresso martini-ja znese cca. 120 mL, kozarev pa vsebuje med 64 mg in 128 mg kofeina. Leta 1983 naj bi ga na željo mlade ženske v londonskem baru Soho Brasserie ustvaril natakar Dick Bradsell. Stranka je želela namreč napitek, ki bi jo najprej prebudil, nato pa omamil. Kljub svojemu imenu espresso martini ne vsebuje ne gina ne vermuta, zato tehnično gledano ne gre za pravi martini. Kljub temu je v dvajsetih letih 21. stoletja doživel izjemno vrnitev med priljubljene koktajle. Do leta 2024 se je v ameriških barih povzpel na tretje mesto najbolje prodajanih koktajlov. Klasični recept za espresso martini-ja dopušča tudi različne izpeljanke z dodatkom drugih sestavin, ki drastično spremenijo njegov okus. Z dodatkom likerja Cointreau in čokoladnega preliva nastane različica z imenom chocolate orange espresso martini, ki združuje okuse kave, čokolade in pomaranče. Mocha martini nastane, če namesto polovice količine vodke uporabimo enako količino čokoladnega likerja, dočim espresso rumtini dobimo ob zamenjavi vodke z rumom. Z dodatkom sirupa iz penic pa lahko pripravimo različico toasted marshmallow espresso martini, ki napitku doda značilno sladkobo in aromo popečenih penic.",
    preparation: "Za pripravo napitka espresso martini najprej s pomočjo espresso aparata pripravimo porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), kar znese cca. 30 mL. V koktajlski stresalnik z dodanim ledom dodamo espresso, okoli 30 mL kavnega likerja in cca. 60 mL vodke ter 20 sekund pretresamo. Nastali napitek precedimo v predhodno ohlajen konični kozarec. Tradicionalno na vrh napitka položimo še tri kavna zrna.",
    caffeine: {min: 1.5, max: 2.5},
    alternativeNames: "Java martini (Severna Amerika), pharmaceutical stimulant (izvirno ime, Združeno kraljestvo), vodka espresso (Združeno kraljestvo), coffee martini, barista martini (globalno).",
    origin: "London, Združeno kraljestvo, 1983."
},

{
    id: "carajillo",
    name: "Carajillo",
    category: "alcohol",
    cardImage: "images/carajillo.png",
    detailImage: "images/carajillo_1.webp",
    description: "Carajillo je španski kavni napitek, ki združuje espresso in žgano pijačo. V Španiji ga tradicionalno postrežejo vročega v majhnem kozarcu, z dodatkom žganja (ruma ali vinjaka), medtem ko se je v Mehiki uveljavila sodobnejša različica, pri kateri espresso pretresejo z likerjem in ga pogosto postrežejo z ledom. V Kolumbiji in Venezueli ga pripravljajo z vinjakom, na Kubi z rumom, v Mehiki pa z mezcalom ali kavnim likerjem, kot so Kahlúa, Tía María in Licor 43. Recepti se lahko dodatno razlikujejo tudi po uporabi začimb, na primer cimeta, ali aromatičnih dodatkov, kot je limonin olupek. Običajen volumen napitka znaša cca. 90 mL, vsebnost kofeina pa okoli 64 mg. Glede na eno izmed razlag ime izvira iz besede coraje, ki pomeni pogum in naj bi bila povezana z vojaki, ki so si s takšnim napitkom vlivali pogum. Jezikovni viri pa ime povezujejo z manjšalnico bolj grobe španske besede carajo. Ne glede na izvor imena je carajillo kratek, izrazito aromatičen napitek, v katerem se prepletata okus kave in značaj izbrane žgane pijače, brez dodatka mleka. V Španiji je carajillo tradicionalen jutranji napitek, ki ga pogosto uživajo delavci ob zajtrku, medtem ko ga v Mehiki v različici z likerjem Licor 43 običajno postrežejo po večerji kot digestiv. Carajillo de Castellón pa je verzija napitka s segretim/flambiranim likerjem, sladkorjem, olupkom citrusa, kavno komponento in par celimi kavnimi zrni.",
    preparation: "Za pripravo napitka carajillo po španskem načinu najprej v majhen kozarec nalijemo okoli 30 mL ruma ali vinjaka. Nato pripravimo kavno osnovo, ki je na katerikoli način pripravljen filtriran kavni napitek (espresso, drip coffee ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Kavne osnove potrebujemo cca. 60 mL, prilijemo jo k izbranemu žganju.",
    caffeine: 1.5,
    alternativeNames: "Cigaló (Katalonija, Španija), café carajillo (globalno).",
    origin: "Dilema med Španijo in Kubo, 19. stoletje."
},
    
{
    id: "caffè corretto",
    name: "Caffè corretto",
    category: "alcohol",
    cardImage: "images/corretto.png",
    detailImage: "images/corretto_1.jpg",
    description: "Caffè corretto je italijanski napitek espresso, ki mu dodamo majhno količino žgane pijače, najpogosteje grappe (tropinovec), sambuke (janežev liker) ali vinjaka. Postrežemo ga vročega v zelo majhni skodelici. S prostornino približno 40 mL spada med najmanjše in najbolj preproste kavne napitke z alkoholom. Njegova vsebnost kofeina je okoli 64 mg. Ime corretto v italijanščini pomeni popravljeno, saj naj bi dodatek žgane pijače izboljšal oziroma dopolnil okus espresso-ta. Zgodovinarka Diana Garvin je predstavila domnevo, da bi lahko potreba po »popravljanju« kavnega napitka izvirala iz obdobja fašistične Italije. Zaradi carin in gospodarskih sankcij je bila kava namreč dražja, zato so jo pogosto nadomeščali z ječmenovimi in cikorijinimi nadomestki. Dodatek alkohola pa naj bi pomagal prikriti oziroma izboljšati okus teh nadomestkov. V italijanski deželi Benečiji je jutranji caffè corretto povsem običajen pojav. Z njim je povezana tudi posebna navada, imenovana resentin oz. rasentin: ko popijejo espresso, v prazno skodelico vlijejo še malo grappe, z njo izperejo preostanek napitka in vse skupaj popijejo. Pri naročanju lahko izberemo s katero žgano pijačo naj nam napitek pripravijo. Če bi v Italiji želeli naročiti na primer caffè corretto narejen z grappo, bi rekli: »caffè corretto alla grappa«.",
    preparation: "Priprava napitka caffè corretto je enostavna. Najprej s pomočjo espresso aparata pripravimo eno porcijo espresso-ta (fino mleta kava in do 96 °C voda, 30 sekundna ekstrakcija trdno-tekoče pri cca. 9 barg), ki znese okoli 30 mL. Le-tega prelijemo v skodelico in dodamo cca. 10 mL izbrane žgane pijače.",
    caffeine: 1.5,
    alternativeNames: "Espresso corretto, corretto (globalno).",
    origin: "Italija, 4. desetletje, 20. stoletja."
},   

{
    id: "rüdesheimer kaffee",
    name: "Rüdesheimer kaffee",
    category: "alcohol",
    cardImage: "images/rudesheimer.jpg",
    detailImage: "images/rudesheimer_1.jpg",
    description: "Rüdesheimer kaffee je nemški flambirani kavni napitek, pri katerem je vključen žgana pijača Asbach Uralt (vinjak), kocke sladkorja, kavna komponenta, vanilijina stepena smetana in čokoladni ostružki. Nastal je leta 1957 v nemškem mestu Rüdesheim ob Renu, njegov avtor pa je bil televizijski kuhar Hans Karl Adam. Za postrežbo tega napitka v omenjenem mestu uporabljajo majhno skodelico, ki spominja na obliko keliha, posebej oblikovano za ta namen. Rüdesheimer kaffee se postreže vroč, običajno 200 mL. Za svoj volumen vsebuje relativno malo kofeina, cca. 90 mg na skodelico. Zaradi značilne karamelizirane osnove iz flambiranega žganja in sladkorja je napitek bolj podoben sladici kot običajnemu jutranjemu kavnemu napitku. Pri pripravi je pomembno strokovno rokovanje z odprtim ognjem, saj je flambiranje nepogrešljiv del njegove tradicionalne priprave. Napitek je bil prvotno ustvarjen kot promocijsko sredstvo za prodajo žganja Asbach Uralt, vendar je njegova priljubljenost presegla prvotni namen in sčasoma je postal nepogrešljiv del turistične izkušnje v dolini reke Ren.",
    preparation: "Za Rüdesheimer kaffee najprej s pomočjo aparata za stepanje pripravimo stepeno smetano, ki ji umešamo malo vanilijinega sladkorja. Nato v tradicionalno majhno skodelico položimo okoli tri kocke sladkorja in jih prelijemo s 40 mL rahlo segretega vinjaka (Asbach Uralt). Mešanico z vžigalnikom ali vžigalico prižgemo in par minut počasi mešamo, da se sladkor raztopi. Temu postopku pravimo flambiranje. Sledi dodatek cca. 110 mL vroče kavne komponente, ki je na katerikoli način pripravljen filtriran kavni napitek (drip coffee, french press ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. S prilivanjem kave tudi pogasimo plamen. Na vrh položimo okoli 50 mL vanilijine stepene smetane ter jo posujemo s čokoladnimi ostružki.",
    caffeine: 1.5,
    alternativeNames: "Rüdesheim coffee (globalno).",
    origin: "Rüdesheim ob Renu, Nemčija, 1957."
},   

{
    id: "pharisäer",
    name: "Pharisäer",
    category: "alcohol",
    cardImage: "images/pharisaer.jpg",
    detailImage: "images/pharisaer_1.jpg",
    description: "Pharisäer je severnonemška (polotok Nordstrand) kavna specialiteta, sestavljena iz sladkane vroče kavne osnove in temnega ruma, ki ju prekriva debela plast stepene smetane. Volumsko razmerje med komponentami je približno 4:1:1 (kavna komponenta proti rumu proti smetani). Postrežejo ga vročega, tradicionalno brez mešanja v veliki skodelici. Prav tako – brez mešanja – naj bi se ga tudi uživalo. V nekaterih gostinskih lokalih velja celo nepisano pravilo, da mora tisti, ki napitek premeša, plačati pijačo za celotno družbo. Volumen napitka po navadi znaša okoli 250 mL, vsebnost kofeina na skodelico pa cca. 95 mg. Po legendi naj bi napitek nastal v 70. letih 19. stoletja, ko so smetano uporabljali za prikrivanje vonja po rumu pred pastorjem Georgom Bleyerjem, ki je nasprotoval uživanju alkohola. Pravilo, da se napitka ne sme mešati, se je ohranilo do danes – če namreč premešamo smetano, se razkrije skrivnost, ki se skriva pod njo. Svoje ime bi pharisäer naj dobil po človeku, ki pastorja ni uspel pretentati. Ogorčen pastor je ob odkritju alkohola namreč vzkliknil: »Farizej!« (nem. pharisäer). Zgodbo o nastanku napitka je leta 1990 v pesmi z naslovom Pharisäer predstavila tudi severnonemška glasbena skupina Godewind. Pesem je izšla na istoimenskem albumu. Leta 1981 je okrožno sodišče v Flensburgu obravnavalo nenavaden spor med gostom in gostincem iz zvezne dežele Schleswig-Holstein. Gost je namreč trdil, da dva pharisäer-ja, pripravljena z zgolj 20 mL ruma na porcijo, ne ustrezata pričakovanemu standardu napitka. Po degustaciji različnih različic je sodnik sklenil, da je pharisäer s tako majhno količino ruma »medel in brez izrazitega okusa« ter ne ustreza opisu krepkega napitka z »obilnim dodatkom ruma«, ki naj bi pogrel telo in duha. Ker je gostinec zavrnil možnost, da bi napitek popravil, je gost dobil pravico do znižanja računa za sedem nemških mark. To je bila cena dveh neustrezno pripravljenih napitkov. Tožba gostinca je bila zavrnjena.",
    preparation: "Za pripravo napitka pharisäer v izbrano skodelico najprej dodamo sladkor in cca. 45 mL temnega ruma ter mešamo, dokler se sladkor popolnoma ne raztopi. Nato dolijemo okoli 170 mL kavne komponente, ki je na katerikoli način pripravljen filtriran kavni napitek (drip coffee, pour-over ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Na koncu na vrh položimo še stepeno smetano, pripravljeno s pomočjo aparata za stepanje. Napitek postrežemo brez mešanja.",
    caffeine: 2,
    alternativeNames: "Pharisaer, pharisee coffee (angleško govoreče države).",
    origin: "Polotok Nordstrand, Nemčija, 1870."
},   

{
    id: "karsk",
    name: "Karsk",
    category: "alcohol",
    cardImage: "images/karsk.jpg",
    detailImage: "images/karsk_1.webp",
    description: "Karsk je tradicionalni skandinavski ljudski napitek iz šibkejše kuhane kavne osnove, ki ji dodajo žganje moonshine (generični izraz za žganje, ki je pridelano ilegalno, v mesečini. Iz tega izvira tudi njegovo ime – moonshine slo. mesečina) ali vodko. Najbolj je značilen za norveško pokrajino Trøndelag. Gre za eno najslabše varovanih lokalnih skrivnosti, isti napitek je namreč na drugi strani meje na Švedskem znan pod imenom kask. Ime karsk izhaja iz staronordijskega pridevnika karskr, ki pomeni zdrav, čil ali živahen. Z njegovo pripravo je povezan tudi zanimiv ljudski običaj: v skodelico najprej položijo kovanec, nato prilivajo kavo, dokler kovanec ne izgine izpred oči, zatem pa dodajajo alkohol, dokler se ponovno ne pokaže. Gre za zabavno ljudsko izročilo, čeprav se v skodelici z ravnim dnom kovanec zaradi loma svetlobe dejansko nikoli ne prikaže nazaj. Napitek se postreže vroč v majhni skodelici, saj ga običajno znese 200 mL. Njegova vsebnost kofeina pa se giblje med 60 mg in 95 mg na skodelico. Mnogo skandinavskih držav pozna ta napitek pod svojim imenom z manjšimi variacijami glede uporabljenega žganja in dodatka sladkorja (npr. kaffedoktor in rotar) ali morebitnega dodatka stepene smetane (predvsem v angleško govorečih državah – Russian coffee). Na Švedskem na primer poznajo kask, kaffeekask ali kaffegök pri katerem se uporabi brännvin (žganje iz krompirja ali žit), na Danskem pa kaffepunch, kjer se doda akvavit (žganje iz krompirja ali žit).",
    preparation: "Priprava karsk-a sestoji iz dodatka dveh komponent – kavne in žgane. Za začetek v skodelico nalijemo okoli 100 mL kavne komponente, ki je na katerikoli način pripravljen filtriran kavni napitek (drip coffee, pour-over ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Nato pa še dodamo 100 mL druge – žgane – komponente, tradicionalno moonshine in karsk je gotov.",
    caffeine: {min: 1.5, max: 2},
    alternativeNames: "Knikt (Oppland, Norveška), kaffedoktor (Hedmark, Norveška), rotar (severna Norveška), kask, kaffeekask, kaffegök (Švedska), kaffeplörö, kaffeblörö (Finska), kaffepunch (Finska), Russian coffee (angleško govoreče države).",
    origin: "Bohuslän, Švedska, začetek 19. stoletja."
},   

{
    id: "café royale",
    name: "Café royale",
    category: "alcohol",
    cardImage: "images/royale.jpg",
    detailImage: "images/royale_1.webp",
    description: "Café royale je kavni napitek s konjakom, ki ga zaključijo s flambirano kocko sladkorja. Kocko položijo na posebno žličko nad skodelico, jo prelijejo s konjakom in prižgejo. Ne vsebuje smetane ali likerja – le črno kavno osnovo, konjak in kratek, spektakularen plamen. Je nekoliko preprostejša alternativa Rüdesheimer kaffee-ju, saj ponuja podoben učinek flambiranja, vendar z manj zapleteno pripravo. Postreže se vroč v majhni skodelici. Običajen volumen napitka znaša okoli 200 mL, vsebnost kofeina pa cca. 95 mg. Izvor napitka si lastita tako francosko kot ameriško izročilo, a neglede na to, njegov pravi izvor ostaja zavit v legende. Vsekakor pa velja za enega od zgodnjih predhodnikov celotne družine kavnih napitkov z likerji, pri katerih ima flambiranje tudi pomembno vizualno vlogo.",
    preparation: "Za pripravo café royale-a najprej pripravimo okoli 160 mL kavne komponente, ki je na katerikoli način pripravljen filtriran kavni napitek (drip coffee, pour-over ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Za tem dodamo okoli 40 mL konjaka. Zadnji korak priprave pa je značilen za ta napitek. To je dodatek flambirane sladkorne kocke: kocko sladkorja položimo na kovinsko žličko, ki smo jo predhodno namočili v malo konjaka. Žličko držimo nad skodelico in sladkor previdno prižgemo. Ko se začne topiti in karamelizirati, počakamo, da plamen ugasne, nato pa vsebino žličke stresemo v kavo. Nežno premešamo in napitek takoj postrežemo.",
    caffeine: 2,
    alternativeNames: "Coffee royal, café royal, cafe royal (globalno).",
    origin: "Trilema med Francijo, Združenim kraljestvom in ZDA, 19. stoletje."
},

{
    id: "liqueur coffee",
    name: "Liqueur coffee",
    category: "alcohol",
    cardImage: "images/liqueur.png",
    detailImage: "images/liqueur_1.jpeg",
    description: "Liqueur coffee je družina vročih kavnih napitkov, pripravljenih iz kavne komponente, alkoholnega likerja (v običajnem razmerju 2:1) in plasti smetane na vrhu, nekateri pa tudi sladkor in razne začimbe. Razširjene so po vsem svetu, njihove različice pa se razlikujejo glede na lokalne običaje in uporabljene alkoholne sestavine. Med najbolj znane različice, katerih imena so praviloma povezana z vrsto uporabljene alkoholne pijače oziroma likerja: Baileys Coffee (z likerjem Baileys), Mexican Coffee (s tekilo in kavnim likerjem Kahlúa), Jamaican Coffee (z likerjem Tia Maria), Gaelic coffee (s škotskim viskijem), Calypso coffee (z rumom), Keoke coffee (z žganjem, kavnim likerjem Kahlúa in temnim kakavovim likerjem). Osnovni način priprave je pri vseh različicah podoben. Ko osvojimo osnovni postopek priprave, lahko preprosto pripravimo tudi druge različice iz te družine. Napitka običajno znese približno 200 mL z vsebnostjo kofeina okoli 95 mg na skodelico.",
    preparation: "Splošno navodilo za pripravo liqueur coffee-ja je sestavljeno iz treh korakov. Prvič, v skodelico nalijemo cca. 113 mL kavne osnove, ki je na katerikoli način pripravljen filtriran kavni napitek (aeropress, pour-over ipd.). Priprava vsake posamezne osnove je opisana v rubriki »Načini priprave« tega vodnika. Sledi dodatek cca. 57 mL alkoholne komponente, katere izbor je odvisen od samega napitka. Napitek nato premešamo in na koncu na vrh položimo še 30 mL stepene smetane, ki jo pripravimo s pomočjo aparata za stepanje.",
    caffeine: 2,
    alternativeNames: "Spiked coffee, boozy coffee (angleško govoreče države), coffee cocktail (globalno).",
    origin: "Evropa (predvsem Italija in Španija), 16. stoletje."
},

];
