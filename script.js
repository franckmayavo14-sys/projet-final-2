// attendre que le html soit completement chargé
document.addEventListener("DOMContentLoaded", function(){
    // ===========================================
    // 1. GESTION DES BOUTONS "acheter"
    // ===========================================
    // récupérer tous les boutons "acheter"
    const Buttons = document.querySelectorAll(".card .btn-dark");
    let compteur = 0;


   Buttons.forEach(function(button){
        button.addEventListener("click", function(event){
            // Empecher le comportement par défaut du lien '#'
            event.preventDefault();

            // recuperer le nom du produit (le titre h5 dqns la carte)
            const carte = button.closest(".card");
            const nomproduit = carte.querySelector(".card-title h5").textContent;
            const prixproduit = carte.querySelector("p:nth-of-type(2)").textContent;

            compteurPanier++;

            // Alerte dynamique pour l'utilisateur
            alert(`Vous avez ajouté "${nomproduit}" au panier. Prix : ${prixproduit}. Total dans le panier : ${compteurPanier} article(s).`);

        });
    });

    // ===========================================
    // 2. VALIDATION DU FORMULAIRE DE CONTACT 
    // ===========================================
    const formulaire = document.getElementById("contactForm");

    // on s'assure de ne cible que le formulaire de contact ( pas ala barre de recherche)
    if(formulaire && formulaire .classList.contains("contact-form")){
        formulaire.addEventListener("submit", function(event){
            // Empêcher le rechargement automatique de la page
            event.preventDefault();

            // Récupérer les valeurs des champs du formulaire
            const nom = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // verification basique
            if(nom === "" || email === "" || message === ""){
                alert("Veuillez remplir tous les champs du formulaire.");
                return;
            }

            // si tout est bon, on simule l'envoi
            alert(`Merci ${nom} pour votre message, nous vous répondrons à l'adresse ${email} dans les plus brefs délais.`);
            // réinitialiser le formulaire
            formulaire.reset();
        });