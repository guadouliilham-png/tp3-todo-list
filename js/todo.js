// Étape 6
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");
if (!username) {
    window.location.href = "login.html";
}

const bienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const nouvelleTacheInput = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");
const btnDeconnexion = document.querySelector("#deconnexion");
const btnSupprimer = document.querySelector("#supprimer-terminees");

bienvenue.textContent = `Bienvenue, ${username} !`;

let taches = [];
let filtreActuel = "toutes";

// Étape 7 : fetch
async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");
        if (!reponse.ok) throw new Error("Erreur chargement");
        taches = await reponse.json();
        afficherTaches();
    } catch (erreur) {
        message.textContent = "Impossible de charger les tâches.";
        message.classList.add("erreur");
    } finally {
        chargement.hidden = true;
    }
}

// Étape 8 + 11 + 12
function afficherTaches() {
    liste.innerHTML = "";
    let tachesAffichees = taches.filter(tache => {
        if (filtreActuel === "afaire") return !tache.terminee;
        if (filtreActuel === "terminees") return tache.terminee;
        return true;
    });

    tachesAffichees.forEach(tache => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        checkbox.type = "checkbox";
        checkbox.checked = tache.terminee;
        checkbox.dataset.index = taches.indexOf(tache);
        span.textContent = tache.texte;
        if (tache.terminee) li.classList.add("terminee");
        li.appendChild(checkbox);
        li.appendChild(span);
        liste.appendChild(li);
    });

    // Étape 11 : reduce
    const nbTerminees = taches.reduce((total, t) => total + (t.terminee ? 1 : 0), 0);
    compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// Étape 9 : Ajouter
formTache.addEventListener("submit", (e) => {
    e.preventDefault();
    const texte = nouvelleTacheInput.value.trim();
    if (!texte) return;

    const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    taches.push({ texte: texte, terminee: false });
    nouvelleTacheInput.value = "";
    message.textContent = "Tâche ajoutée ✔";
    message.classList.remove("erreur");
    afficherTaches();
    setTimeout(() => { message.textContent = ""; }, 2000);
});

// Étape 10 : Cocher (délégation + change)
liste.addEventListener("change", (e) => {
    if (e.target.type === "checkbox") {
        const index = e.target.dataset.index;
        taches[index].terminee = e.target.checked;
        afficherTaches();
    }
});

// Étape 12 : Filtres
boutonsFiltre.forEach(bouton => {
    bouton.addEventListener("click", () => {
        filtreActuel = bouton.dataset.filtre;
        boutonsFiltre.forEach(b => b.classList.remove("actif"));
        bouton.classList.add("actif");
        afficherTaches();
    });
});

// BONUS 1 : Supprimer terminées
btnSupprimer.addEventListener("click", () => {
    taches = taches.filter(t => !t.terminee);
    afficherTaches();
});

// BONUS 2 : Déconnexion
btnDeconnexion.addEventListener("click", () => {
    message.textContent = `À bientôt, ${username} !`;
    setTimeout(() => {
        window.location.href = "login.html";
    }, 1000);
});

chargerTaches();