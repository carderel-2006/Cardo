// ==========================================
// 1. LE PANIER
// Quand on clique sur "Ajouter", le compteur augmente
// ==========================================

let nombreArticles = 0;

const boutonsAjouter = document.querySelectorAll(".ajouter"); // tous les boutons "Ajouter"
const panier = document.getElementById("panier");

boutonsAjouter.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    nombreArticles = nombreArticles + 1;
    panier.textContent = "🛒 Panier : " + nombreArticles + " article(s)";

    // Petit rebond du bouton et du panier
    bouton.classList.add("clic");
    panier.classList.add("change");
    setTimeout(function () {
      bouton.classList.remove("clic");
      panier.classList.remove("change");
    }, 300);
  });
});


// ==========================================
// 2. LE FORMULAIRE DE NEWSLETTER
// Affiche un message au lieu de recharger la page
// ==========================================

const formulaire = document.getElementById("formulaire");
const message = document.getElementById("message");

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault(); // empêche le rechargement de la page

  message.textContent = "Merci ! Vous êtes bien inscrit(e) 🌱";
  formulaire.reset();         // vide le champ e-mail
});


// ==========================================
// 3. ANIMATION DES CARTES
// Chaque carte apparaît quand on arrive dessus
// ==========================================

const cartes = document.querySelectorAll(".carte");

if ("IntersectionObserver" in window) {

  const observateur = new IntersectionObserver(function (elements) {
    elements.forEach(function (element, numero) {
      if (element.isIntersecting) {
        // Petit décalage : les cartes apparaissent l'une après l'autre
        setTimeout(function () {
          element.target.classList.add("visible");
        }, numero * 120);

        observateur.unobserve(element.target); // une seule fois
      }
    });
  }, { threshold: 0.2 }); // quand 20% de la carte est visible

  cartes.forEach(function (carte) {
    carte.classList.add("animee"); // cache la carte (invisible au départ)
    observateur.observe(carte);    // surveille quand elle entre dans l'écran
  });
}


// ==========================================
// 4. LES TÉMOIGNAGES
// Le bouton "Suivant" change l'avis affiché
// (ne fait rien tant que le HTML n'a pas
//  id="avis" et un bouton id="suivant")
// ==========================================

const avis = [
  "« AgroNet m'a permis d'avoir des légumes frais et de qualité près de chez moi. Merci pour votre engagement ! » — Marie, cliente fidèle",
  "« Grâce à la plateforme, j'écoule ma récolte plus vite et à un meilleur prix. » — Paul, agriculteur partenaire",
  "« Livraison rapide, produits frais : je recommande AgroNet ! » — Aïcha, cliente"
];

let position = 0;

const texteAvis = document.getElementById("avis");
const boutonSuivant = document.getElementById("suivant");

// On vérifie que les deux éléments existent avant de continuer
if (texteAvis && boutonSuivant) {

  boutonSuivant.addEventListener("click", function () {
    position = position + 1;

    // Si on dépasse le dernier avis, on revient au premier
    if (position >= avis.length) {
      position = 0;
    }

    texteAvis.textContent = avis[position];
  });

  // Défilement automatique toutes les 6 secondes
  setInterval(function () {
    boutonSuivant.click();
  }, 6000);
}