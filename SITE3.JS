// ==============================
// DONNÉES
// ==============================

let salary = Number(localStorage.getItem("salary")) || 0;
let goal = Number(localStorage.getItem("goal")) || 0;
let saved = Number(localStorage.getItem("saved")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];


// ==============================
// FORMATAGE FCFA
// ==============================

function formatMoney(amount) {
    return new Intl.NumberFormat("fr-FR").format(amount) + " FCFA";
}


// ==============================
// SAUVEGARDE
// ==============================

function saveData() {

    localStorage.setItem("salary", salary);
    localStorage.setItem("goal", goal);
    localStorage.setItem("saved", saved);
    localStorage.setItem("history", JSON.stringify(history));

}


// ==============================
// AFFICHAGE
// ==============================

function updateDisplay() {

    // Salaire
    document.getElementById("salaryDisplay").textContent =
        formatMoney(salary);

    // Objectif
    document.getElementById("goalDisplay").textContent =
        formatMoney(goal);

    // Épargne actuelle
    document.getElementById("savedDisplay").textContent =
        formatMoney(saved);

    // Progression
    let percentage = 0;

    if (goal > 0) {
        percentage = (saved / goal) * 100;
    }

    // On bloque à 100%
    if (percentage > 100) {
        percentage = 100;
    }

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("percentageDisplay").textContent =
        Math.round(percentage) + "%";

    // Historique
    displayHistory();

}


// ==============================
// MODIFIER SALAIRE
// ==============================

function editSalary() {

    let value = prompt(
        "Entrez votre salaire mensuel en FCFA :",
        salary
    );

    if (value === null) {
        return;
    }

    value = Number(value);

    if (isNaN(value) || value < 0) {
        alert("Veuillez entrer un montant valide.");
        return;
    }

    salary = value;

    saveData();
    updateDisplay();

}


// ==============================
// MODIFIER OBJECTIF
// ==============================

function editGoal() {

    let value = prompt(
        "Quel est votre nouvel objectif d'épargne ?",
        goal
    );

    if (value === null) {
        return;
    }

    value = Number(value);

    if (isNaN(value) || value < 0) {
        alert("Veuillez entrer un montant valide.");
        return;
    }

    goal = value;

    saveData();
    updateDisplay();

}


// ==============================
// AJOUTER UNE ÉPARGNE
// ==============================

function addSaving() {

    const input = document.getElementById("savingInput");

    let amount = Number(input.value);

    if (isNaN(amount) || amount <= 0) {

        alert("Veuillez entrer un montant supérieur à 0.");

        return;
    }


    // Vérification de l'objectif

    if (goal <= 0) {

        alert(
            "Veuillez d'abord définir votre objectif d'épargne."
        );

        return;
    }


    // Ajouter à l'épargne

    saved += amount;


    // Ajouter à l'historique

    const operation = {

        amount: amount,

        date: new Date().toLocaleDateString("fr-FR", {

            day: "2-digit",
            month: "long",
            year: "numeric"

        })

    };


    history.unshift(operation);


    // Sauvegarder

    saveData();


    // Actualiser

    updateDisplay();


    // Vider le champ

    input.value = "";


    // Objectif atteint

    if (saved >= goal) {

        setTimeout(function() {

            alert(
                "🎉 Félicitations ! Vous avez atteint votre objectif d'épargne."
            );

        }, 200);

    }

}


// ==============================
// HISTORIQUE
// ==============================

function displayHistory() {

    const list = document.getElementById("historyList");

    const count = document.getElementById("historyCount");


    if (history.length === 0) {

        count.textContent = "0 opération";

        list.innerHTML = `
            <div class="empty-history">
                <span>📭</span>
                <p>Aucune épargne enregistrée.</p>
            </div>
        `;

        return;
    }


    count.textContent =
        history.length +
        (history.length > 1 ? " opérations" : " opération");


    list.innerHTML = "";


    history.forEach(function(operation) {

        const item = document.createElement("div");

        item.className = "history-item";


        item.innerHTML = `

            <div>

                <strong>Épargne ajoutée</strong>

                <div class="history-date">
                    ${operation.date}
                </div>

            </div>

            <div class="history-money">
                + ${formatMoney(operation.amount)}
            </div>

        `;


        list.appendChild(item);

    });

}


// ==============================
// RECOMMENCER UNE NOUVELLE ÉPARGNE
// ==============================

function resetSavings() {

    const confirmation = confirm(

        "⚠️ ATTENTION\n\n" +

        "Voulez-vous vraiment recommencer une nouvelle épargne ?\n\n" +

        "Votre objectif, votre épargne actuelle et tout votre historique seront supprimés."

    );


    if (!confirmation) {

        return;

    }


    // Remise à zéro

    goal = 0;

    saved = 0;

    history = [];


    // On garde le salaire
    // pour éviter de devoir le rentrer à nouveau.


    saveData();

    updateDisplay();


    alert(
        "✅ Votre nouvelle épargne est prête !"
    );

}


// ==============================
// LANCEMENT
// ==============================

updateDisplay();