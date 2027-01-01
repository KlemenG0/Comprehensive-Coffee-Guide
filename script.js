const container = document.getElementById("coffee-container");
const title = document.getElementById("category-title");

const searchInput = document.getElementById("coffee-search");
const searchButton = document.getElementById("search-button");
const suggestionsBox = document.getElementById("search-suggestions");
const luckyButton = document.getElementById("lucky-button");

let selectedCoffee = null;
let activeSuggestion = -1;

const categoryNames = {
    all: "Vsi kavni napitki",
    espresso: "Espresso",
    milk: "Espresso + mleko",
    methods: "Načini priprave",
    regional: "Regionalno",
    cold: "Ledeno in hladno",
    dessert: "Sladice",
    alcohol: "Z žganjem"
};

const categoryDescriptions = {
    espresso: "V to skupino so zajeti napitki izvirojoči bolj ali manj iz cca. 30 mL espressa, pripravljenega pri približno 9 barg tlaka. Zajete so najbolj čiste različice kavnih napitkov – brez mleka in sladkorja, le s kavno osnovo in vodo v različnih razmerjih. Espresso predstavlja eno skrajnost, medtem ko ga caffè americano in avstralsko-novozelandski long black razredčita do količine polne velike skodelice. Kakor v količini omenjenih komponent se napitki te skupine razlikujejo po načinu priprave, vrstnem redu dodajanja komponent in prisotnosti raznih posebnih dodatkov.",
    
    milk: "V tej skupini najdemo kavne napitke, ki bolj ali manj izvirajo iz espressa, ki se mu doda mleko najrazličnejših vrst. Mleko – parjeno, spenjeno, segreto, poparjeno ipd. – spremeni 30 mL espressa v celoten kavni repertoar, od klasičnih tretjin pri cappuccinu, svilnate mikro-pene pri flat white-u do latte-ja, ki je temelj ponudbe skoraj vsake ameriške kavarne. Spremenljivke so preproste: kako pripravljeno mleko, koliko mleka, koliko pene in v kakšnem vrstnem redu se komponente dodajo v skodelico.",
    
    methods: "Ta skupina zajema načine priprave kavne osnove/napitkov, saj se vsak kavni napitek ne začne z aparatom za espresso. Te načine priprave večina sveta dejansko uporablja doma: filtrirano kavo iz običajnega kavnega aparata, ročno pripravljeno pour-over kavo in kultni aeropress. Ključna razlika tukaj ni v mleku ali sirupu, temveč v načinu priprave – kako voda pride v stik z mleto kavo, kako dolgo ta stik traja in skozi kakšen filter se kava precedi. Če te tri stvari pravilno uskladimo, lahko ista kavna zrna ustvarijo vrsto povsem različnih okusov.",
    
    regional: "Ta skupina vsebuje lokalne načine priprave/postrežbe kavnih napitkov. Espresso morda danes kraljuje v sodobnih kavarnah, vendar večina sveta pije kavne napitke na svoje načine – in tako že stoletja. To je družina različnih lokalnih kavnih tradicij: turška kavni napitek, počasi kuhan in nefiltriran v džezvi; vietnamski cà phê sữa đá, ki počasi kaplja na kondenzirano mleko; ter mehiški café de olla, pripravljen z dodatkom cimeta v glinenem loncu. Nekatere od teh tradicij so uvrščene na Unescove sezname nesnovne kulturne dediščine, druge so vsakdanji običaji na uličnih vogalih, pri vsaj eni pa v kozarec dodajo celo žareč kos oglja. Skupaj pripovedujejo preprosto zgodbo: kavni napitek nikoli ni pomenil le ene same pijače. Njen način priprave in uživanja je odvisen od tega, kje se nahajate.",
    
    cold: "Ta skupina zajema kavne napitke, ki se postrežejo izključno hladni ali mrzli. Nekateri se najprej pripravijo vroče in nato ohladijo, drugi pa sploh ne pridejo v “stik z vročino”, kot na primer cold brew. Nekatere različice svojo teksturo dobijo z uvajanjem inertne snovi ali z intenzivnim stresanjem. Razpon sega od običajne ameriške poletne ledene kave do grškega, po naključju izumljenega frappéja in južnokorejskega iced americana, ki ga tam uživajo skozi vse leto. Za enega prvih zabeleženih ledenih kavnih napitkov velja mazagran iz 5. desetletja 19. stoletja. Pri tej skupini je način priprave ključnega pomena: namakanje, stresanje, počasno kapljično precejanje ali preprosto prelivanje čez led ustvarijo štiri povsem različne napitke.",
    
    dessert: "Pri napitkih te skupine se espresso prepleta s sladoledom, čokolado, karamelo, stepeno smetano in drugimi dodatki, ki običajno skodelico kavnega napitka spremenijo v sladico. Od italijanskih kavnih klasik do dunajskih specialitet in sodobnih sladkih kreacij z vsega sveta – ti napitki dokazujejo, da kavni napitek ni namenjen zgolj prebujanju, temveč je lahko tudi samostojna sladica.",
    
    alcohol: "Ta skupina vključuje kavne napitke z dodatkom žganih pijač združujejo aromatično globino kave z značilnim okusom alkohola, pri čemer lahko nastanejo presenetljivo raznolike kombinacije. Od klasičnih receptov z viskijem, rumom ali konjakom do sodobnejših različic z likerji – alkohol lahko kavi doda toplino, sladkobo, kompleksnost in povsem novo aromatično dimenzijo. Nekateri napitki so zasnovani kot ogrevalna poslastica za hladnejše dni, drugi pa bolj spominjajo na sladico ali koktajl. Ne glede na izbrano kombinacijo pa ostaja kava njihova osrednja sestavina, ki povezuje in uravnoteža različne okuse."
};

const buttons = document.querySelectorAll(".category-buttons button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        filterCoffee(button.dataset.category);

    });

});

function createCard(coffee) {

    const card = document.createElement("div");

    card.className = "coffee-card";

    card.innerHTML = `

    <img src="${coffee.cardImage}"
    alt="${coffee.name}"
    class="coffee-image">

        <h3>${coffee.name}</h3>

    `;

    card.onclick = () => {

        history.pushState({}, "", "?coffee=" + coffee.id);

        showCoffee(coffee);

    };

    return card;

}

function showSkeletonCards(count = 8) {

    container.innerHTML = "";

    for (let i = 0; i < count; i++) {

        const card = document.createElement("div");

        card.className = "skeleton-card";

        card.innerHTML = `
            <div class="skeleton skeleton-image"></div>
            <div class="skeleton skeleton-title"></div>
        `;

        container.appendChild(card);

    }

}

function displayCoffees(list, category = null) {

    container.innerHTML = "";

    // Prikaz opisa izbrane rubrike
    if (category && categoryDescriptions[category]) {

        const description = document.createElement("p");

        description.className = "category-description";
        description.textContent = categoryDescriptions[category];

        container.appendChild(description);

    }

    // Prikaz kartic napitkov
    list.forEach(coffee => {

        container.appendChild(createCard(coffee));

    });

}


function filterCoffee(category) {

    console.log(category);

    history.pushState({}, "", window.location.pathname);

    title.textContent = categoryNames[category];

    const filtered = category === "all"
        ? coffees
        : coffees.filter(coffee => coffee.category === category);

    showSkeletonCards();

    setTimeout(() => {

        displayCoffees(filtered, category);

    }, 350);

}


function showSkeletonDetail(coffee) {

    container.innerHTML = `

        <div class="skeleton-detail">

            <div class="skeleton skeleton-detail-title"></div>

            <div class="skeleton skeleton-detail-image"></div>

            <section class="skeleton-section">

                <div class="skeleton skeleton-heading"></div>

                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>

            </section>

            ${coffee.preparation ? `
            <section class="skeleton-section">

                <div class="skeleton skeleton-heading"></div>

                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>

            </section>
            ` : ""}

            ${coffee.caffeine !== undefined ? `
            <section class="skeleton-section">

                <div class="skeleton skeleton-heading"></div>

                <div class="skeleton skeleton-beans"></div>

            </section>
            ` : ""}

            <section class="skeleton-section">

                <div class="skeleton skeleton-heading"></div>

                <div class="skeleton skeleton-text short"></div>

            </section>

            <section class="skeleton-section">

                <div class="skeleton skeleton-heading"></div>

                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>

            </section>

        </div>

    `;

}


function createBeans(value) {


function createBeans(value) {
    let html = "";

    const fullBeans = Math.floor(value);
    const hasHalfBean = value % 1 >= 0.5;

    for (let i = 0; i < fullBeans; i++) {
        html += `
            <img src="icons/coffee-bean.svg"
                 class="bean-icon"
                 alt="Kavno zrno">
        `;
    }

    if (hasHalfBean) {
        html += `
            <img src="icons/coffee-bean-half.svg"
                 class="bean-icon"
                 alt="Polovično kavno zrno">
        `;
    }

    return html;
}


function showCoffee(coffee) {

    title.textContent = categoryNames[coffee.category];

    showSkeletonDetail(coffee);

    setTimeout(() => {

        let beans = "";

        if (typeof coffee.caffeine === "number") {

            if (coffee.caffeine === 0) {
                beans = "-";
            } else {
                beans = createBeans(coffee.caffeine);
            }

        } else if (coffee.caffeine) {

            beans =
                createBeans(coffee.caffeine.min) +
                `<span class="bean-range">–</span>` +
                createBeans(coffee.caffeine.max);

        }

        container.innerHTML = `

            <div class="coffee-detail">

                <h6>${coffee.name}</h6>

                <img
                    src="${coffee.detailImage}"
                    alt="${coffee.name}"
                    class="detail-image">

                <section>

                    <h5>Opis</h5>

                    <p>${coffee.description}</p>

                </section>

                ${coffee.preparation ? `
                <section>

                    <h5>Priprava</h5>

                    <p>${coffee.preparation}</p>

                </section>
                ` : ""}

                ${coffee.caffeine !== undefined ? `
                <section>

                    <h5>Kofeinska moč</h5>

                    <div class="beans">

                        ${beans}

                    </div>

                </section>
                ` : ""}

                <section>

                    <h5>Alternativna imena</h5>

                    <p>${coffee.alternativeNames}</p>

                </section>

                <section>

                    <h5>Izvor</h5>

                    <p>${coffee.origin}</p>

                </section>

            </div>

        `;

        requestAnimationFrame(() => {

            const coffeeTitle = container.querySelector(".coffee-detail h6");

            if (coffeeTitle) {
                coffeeTitle.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

        });

    }, 350);

}

// Pretvorba besedila za iskanje brez razlikovanja med velikimi
// in malimi črkami ter naglašenimi znaki.
function normalizeText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}


// Prikaz predlogov med tipkanjem
searchInput.addEventListener("input", () => {

    const query = normalizeText(searchInput.value);

    selectedCoffee = null;
    activeSuggestion = -1;

    suggestionsBox.innerHTML = "";

    if (!query) {
        suggestionsBox.classList.remove("active");
        return;
    }

    const matches = coffees.filter(coffee =>
        normalizeText(coffee.name).startsWith(query)
    );

    if (matches.length === 0) {
        suggestionsBox.classList.remove("active");
        return;
    }

    matches.forEach(coffee => {

        const suggestion = document.createElement("button");

        suggestion.type = "button";
        suggestion.className = "search-suggestion";
        suggestion.textContent = coffee.name;

        suggestion.addEventListener("click", () => {

            selectedCoffee = coffee;

            searchInput.value = coffee.name;

            openSelectedCoffee();

        });

        suggestionsBox.appendChild(suggestion);

    });

    suggestionsBox.classList.add("active");

});


// Odpri izbrani napitek
function openSelectedCoffee() {

    if (!selectedCoffee) {
        return;
    }

    history.pushState(
        {},
        "",
        "?coffee=" + encodeURIComponent(selectedCoffee.id)
    );

    showCoffee(selectedCoffee);

    suggestionsBox.classList.remove("active");

    searchInput.value = selectedCoffee.name;

}


// Enter ne sproži iskanja
searchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        event.preventDefault();
    }

    if (event.key === "Escape") {
        suggestionsBox.classList.remove("active");
    }

});


// Klik na lupo brez izbranega predloga ne naredi ničesar
searchButton.addEventListener("click", () => {

    const firstSuggestion = suggestionsBox.querySelector(".search-suggestion");

    if (firstSuggestion) {
        firstSuggestion.click();
    }

});

// Klik na srečo – odpri naključno izbran kavni napitek
luckyButton.addEventListener("click", () => {

    if (!Array.isArray(coffees) || coffees.length === 0) {
        return;
    }

    selectedCoffee = coffees[
        Math.floor(Math.random() * coffees.length)
    ];

    openSelectedCoffee();

});

// Zapiranje predlogov ob kliku zunaj iskalnika
document.addEventListener("click", event => {

    if (!event.target.closest(".search-wrapper")) {
        suggestionsBox.classList.remove("active");
    }

});

function openFromQR() {

    const params = new URLSearchParams(window.location.search);

    const coffeeID = params.get("coffee");

    if(coffeeID){

        const coffee = coffees.find(c => c.id === coffeeID);

        if(coffee){

            showCoffee(coffee);

            return;

        }

    }

    displayCoffees(coffees);

}

openFromQR();
