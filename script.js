document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (!menuToggle || !navigation) return;

    function closeMenu() {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        menuToggle.textContent = "☰";
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label",
            isOpen ? "Fermer le menu" : "Ouvrir le menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) closeMenu();
    });

});

/* =====================================
   MEL SERVICES - CALCULATEUR DE TARIFS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const quartierSelect = document.getElementById("quartier-select");
    const quartierList = document.getElementById("quartier-list");
    const zoneLabel = document.getElementById("zone-label");
    const tarifPrice = document.getElementById("tarif-price");
    const tarifLocation = document.getElementById("tarif-location");
    const whatsappButton = document.getElementById("tarif-whatsapp");
    const zoneCards = document.querySelectorAll(".zone-card");

    /* TARIFS OFFICIELS */

        const zones = window.melDeliveryZones = {

        A: {
            price: 1000,
            quartiers: [
                "Mairie Centrale",
                "Trésor public",
                "OCH",
                "CHU",
                "CCF",
                "Plateau ville",
                "Marché Poto-Poto",
                "Rond-point Moungali",
                "Loutassi",
                "Batignole",
                "Préfecture",
                "La poudrière",
                "Diata",
                "Ouenzé",
                "Mpila"
            ]
        },

        B: {
            price: 1500,
            quartiers: [
                "Château d’eau",
                "Talangaï",
                "Makeleke",
                "Moukondo",
                "Bacongo",
                "Bifouiti",
                "La glacière",
                "Mpissa",
                "Mayité",
                "Rond-point Mouhoumi",
                "Matour"
            ]
        },

        C: {
            price: 2000,
            quartiers: [
                "La Base",
                "Pont du Djoué",
                "OMS",
                "Mansimou",
                "Mafouta",
                "Madibou",
                "Kinsoundi",
                "PK",
                "Mairie de Mfilou",
                "Nkombo",
                "Massengo",
                "Cité de 17",
                "Petit Chose"
            ]
        },

        D: {
            price: 2500,
            quartiers: [
                "Kombé",
                "Mbono",
                "Mayanga B52",
                "Sadelmi",
                "Manianga",
                "Makaba Ndilou",
                "Soprogie",
                "Ngamakoso"
            ]
        },

        E: {
            price: null,
            quartiers: [
                "Mayanga Agri Congo",
                "Nganga Lingolo",
                "Académie",
                "Domaine",
                "Djiri",
                "Kintélé",
                "Igné"
            ],

            individualPrices: {
                "Mayanga Agri Congo": 3000,
                "Nganga Lingolo": 3500,
                "Académie": 3500,
                "Domaine": 3000,
                "Djiri": 3500,
                "Kintélé": 3500,
                "Igné": 5000
            }
        }

    };
    if (!quartierSelect || !quartierList || !tarifPrice ||
        !tarifLocation || !whatsappButton || !zoneLabel) return;
    let currentZone = "A";
    let currentQuartier = "";

    /* FORMAT DU PRIX */

    function formatPrice(price) {
        return new Intl.NumberFormat("fr-FR")
            .format(price) + " FCFA";
    }

    /* CALCUL DU TARIF */

    function getPrice() {

        const zone = zones[currentZone];

        if (currentZone === "E") {
            return zone.individualPrices[currentQuartier] ?? null;
        }

        return zone.price;
    }

    /* AFFICHAGE DU RÉSULTAT */

    function updatePrice() {

        const price = getPrice();

        tarifPrice.textContent = price === null
            ? "3 000 à 5 000 FCFA"
            : formatPrice(price);

        tarifLocation.textContent = currentQuartier
            ? `Zone ${currentZone} · ${currentQuartier}`
            : `Zone ${currentZone}`;

        whatsappButton.disabled = !currentQuartier || price === null;

        quartierList.querySelectorAll("button").forEach(button => {

            const selected = button.dataset.quartier === currentQuartier;

            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));

        });

        const resultNote = whatsappButton.parentElement.querySelector("small");

        if (resultNote) {
            resultNote.textContent = currentQuartier
                ? "Votre tarif est prêt. Commandez via WhatsApp."
                : "Sélectionnez votre quartier pour commander.";
        }

    }

    /* CHOIX DU QUARTIER */

    function selectQuartier(quartier) {

        if (!zones[currentZone].quartiers.includes(quartier)) {
            quartier = "";
        }

        currentQuartier = quartier;
        quartierSelect.value = quartier;

        updatePrice();

    }

    /* AFFICHAGE DES QUARTIERS */

    function loadQuartiers() {

        quartierSelect.innerHTML = "";
        quartierList.innerHTML = "";

        const defaultOption = document.createElement("option");

        defaultOption.value = "";
        defaultOption.textContent = "Sélectionner un quartier";

        quartierSelect.appendChild(defaultOption);

        zoneLabel.textContent =
            `Quartiers desservis — Zone ${currentZone}`;

        zones[currentZone].quartiers.forEach(quartier => {

            const option = document.createElement("option");

            option.value = quartier;
            option.textContent = quartier;

            quartierSelect.appendChild(option);

            const button = document.createElement("button");

            button.type = "button";
            button.dataset.quartier = quartier;
            button.textContent = quartier;
            button.setAttribute("aria-pressed", "false");

            button.addEventListener("click", () => {
                selectQuartier(quartier);
            });

            quartierList.appendChild(button);

        });

        updatePrice();

    }

    /* CHANGEMENT DE ZONE */

    zoneCards.forEach(card => {

        card.addEventListener("click", () => {

            const selectedZone = card.dataset.zone;

            if (!zones[selectedZone]) return;

            currentZone = selectedZone;
            currentQuartier = "";

            zoneCards.forEach(item => {

                const selected = item.dataset.zone === currentZone;

                item.classList.toggle("active", selected);
                item.setAttribute("aria-pressed", String(selected));

            });

            loadQuartiers();

        });

    });

    /* MENU DÉROULANT */

    quartierSelect.addEventListener("change", () => {

        selectQuartier(quartierSelect.value);

    });

    /* COMMANDE WHATSAPP */

    whatsappButton.addEventListener("click", () => {

        const price = getPrice();

        if (!currentQuartier || price === null) return;

        const phone = "242067260980";

        const message = [
            "Bonjour MEL Services Livraison,",
            "",
            "Je souhaite commander une livraison.",
            "",
            `Zone : ${currentZone}`,
            `Quartier : ${currentQuartier}`,
            `Tarif : ${formatPrice(price)}`,
            "",
            "Adresse de départ : ",
            "Adresse de destination : ",
            "Type de colis : ",
            "",
            "Merci."
        ].join("\n");

        const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");

    });

    /* INITIALISATION */

    loadQuartiers();

});
                          

/* =====================================
   MEL SERVICES - COMMANDE DE LIVRAISON
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("commande-form");

    if (!form) return;

    const zones = window.melDeliveryZones;

    if (!zones) {
        form.addEventListener("submit", event => {
            event.preventDefault();
            alert("Le calculateur est indisponible. Veuillez nous contacter.");
        });
        return;
    }

    const zoneSelect = document.getElementById("delivery-zone");
    const quartierSelect = document.getElementById("delivery-quartier");
    const priceDisplay = document.getElementById("commande-price");
    const locationDisplay = document.getElementById("commande-location");
    const dateInput = document.getElementById("delivery-date");
    const submitButton = form.querySelector('button[type="submit"]');

    /* DATE MINIMALE - BRAZZAVILLE */

    const today = new Intl.DateTimeFormat("fr-CA", {
        timeZone: "Africa/Brazzaville",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());

    dateInput.min = today;

    /* FORMAT DU TARIF */

    function formatPrice(price) {

        return new Intl.NumberFormat("fr-FR")
            .format(price) + " FCFA";

    }

    /* CALCUL DU PRIX */

    function getPrice() {

        const zone = zoneSelect.value;
        const quartier = quartierSelect.value;

        if (!zones[zone] || !quartier) return null;

        if (!zones[zone].quartiers.includes(quartier)) {
            return null;
        }

        if (zone === "E") {
            return zones.E.individualPrices[quartier] ?? null;
        }

        return zones[zone].price;

    }

    /* AFFICHAGE DU TARIF */

    function updatePrice() {

        const price = getPrice();

        submitButton.disabled = price === null;

        if (price === null) {

            priceDisplay.textContent = "— FCFA";

            locationDisplay.textContent =
                "Sélectionnez votre destination.";

            return;

        }

        priceDisplay.textContent = formatPrice(price);

        locationDisplay.textContent =
            `Zone ${zoneSelect.value} · ${quartierSelect.value}`;

    }

    /* CHARGEMENT DES QUARTIERS */

    function loadQuartiers() {

        const zone = zoneSelect.value;

        quartierSelect.innerHTML = "";

        const placeholder = document.createElement("option");

        placeholder.value = "";

        placeholder.textContent = zones[zone]
            ? "Sélectionner un quartier"
            : "Choisissez d'abord une zone";

        quartierSelect.appendChild(placeholder);

        quartierSelect.disabled = !zones[zone];

        if (zones[zone]) {

            zones[zone].quartiers.forEach(quartier => {

                const option = document.createElement("option");

                option.value = quartier;
                option.textContent = quartier;

                quartierSelect.appendChild(option);

            });

        }

        updatePrice();

    }

    zoneSelect.addEventListener("change", loadQuartiers);

    quartierSelect.addEventListener("change", updatePrice);

    /* RÉCUPÉRATION DES INFORMATIONS */

    function getValue(id) {

        return document.getElementById(id).value.trim();

    }

    /* ENVOI DE LA COMMANDE */

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const price = getPrice();

        if (price === null) {

            alert("Veuillez sélectionner votre zone et votre quartier.");

            return;

        }

        const phone = "242067260980";

        const message = [

            "*MEL SERVICES LIVRAISON*",
            "*NOUVELLE DEMANDE DE LIVRAISON*",
            "",

            "*01 — INFORMATIONS CLIENT*",
            `Nom : ${getValue("client-name")}`,
            `Téléphone : ${getValue("client-phone")}`,
            "",

            "*02 — RÉCUPÉRATION*",
            `Adresse : ${getValue("pickup-address")}`,
            "",

            "*03 — DESTINATION*",
            `Zone : ${zoneSelect.value}`,
            `Quartier : ${quartierSelect.value}`,
            `Adresse : ${getValue("delivery-address")}`,
            `Destinataire : ${getValue("recipient-name") || "Non renseigné"}`,
            `Téléphone : ${getValue("recipient-phone") || "Non renseigné"}`,
            "",

            "*04 — MARCHANDISE*",
            `Type : ${getValue("delivery-type")}`,
            `Description : ${getValue("parcel-description")}`,
            "",

            "*05 — DATE ET HEURE*",
            `Date souhaitée : ${getValue("delivery-date")}`,
            `Heure souhaitée : ${getValue("delivery-time") || "Flexible"}`,
            `Instructions : ${getValue("delivery-notes") || "Aucune"}`,
            "",

            "*TARIF DE LIVRAISON*",
            `Montant : ${formatPrice(price)}`,
            "",

            "Colis déclaré sans argent en espèces ni marchandises interdites.",
            "",
            "Merci de confirmer ma demande de livraison."

        ].join("\n");

        const url =
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener,noreferrer");

    });

    /* INITIALISATION */

    loadQuartiers();

});
