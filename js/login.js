const formulaire = document.querySelector("#formulaire");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Étape 1
const longueurValide = password => password.length >= 8;

// Étape 2 : validation en direct
passwordInput.addEventListener("input", () => {
    if (!longueurValide(passwordInput.value)) {
        erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});

// Étape 3 : throw
function verifierSaisie(username, password) {
    if (!username.trim() || !password.trim()) {
        throw new Error("Veuillez remplir tous les champs.");
    }
    if (!longueurValide(password)) {
        throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
    }
}

// Étape 4 : Promise + setTimeout 1.5s
function verifierConnexion(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === MOT_DE_PASSE) {
                resolve();
            } else {
                reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
            }
        }, 1500);
    });
}

// Étape 5 : async / await
formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    try {
        verifierSaisie(username, password);
        bouton.disabled = true;
        bouton.textContent = "Connexion...";
        message.textContent = "";
        message.classList.remove("erreur");

        await verifierConnexion(username, password);
        window.location.href = `todo.html?username=${username}`;
    } catch (erreur) {
        message.textContent = erreur.message;
        message.classList.add("erreur");
    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});