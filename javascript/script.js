/* MENU MOBILE */
const menu = document.querySelector('.menu');
const openBtn = document.querySelector('.icon1');
const closeBtn = document.querySelector('.Fermer');
if(openBtn) openBtn.onclick = () => menu.classList.add('monter');
if(closeBtn) closeBtn.onclick = () => menu.classList.remove('monter');

/* ----------------- INSCRIPTION ----------------- */
const formInscription = document.getElementById("formInscription");
if(formInscription){
  const nomInput = document.getElementById("nom");
  const prenomInput = document.getElementById("prenom");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmInput = document.getElementById("confirm");
  const msg = document.getElementById("message");

  formInscription.addEventListener("submit", function(e){
    e.preventDefault();

    const nom = nomInput.value.trim();
    const prenom = prenomInput.value.trim();
    const email = emailInput.value.trim();
    const pass = passwordInput.value;
    const confirm = confirmInput.value;

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!nom || !prenom){
      msg.textContent = "Veuillez remplir votre nom et prénom ❌";
      msg.style.color = "red"; return;
    }

    if(!regexEmail.test(email)){
      msg.textContent = "Email invalide ❌";
      msg.style.color = "red"; return;
    }

    if(pass.length < 6){
      msg.textContent = "Mot de passe trop court ❌";
      msg.style.color = "red"; return;
    }

    if(pass !== confirm){
      msg.textContent = "Les mots de passe ne correspondent pas ❌";
      msg.style.color = "red"; return;
    }

    // Envoi des données vers inscription.php
    fetch('../php/inscription.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: `nom=${encodeURIComponent(nom)}&prenom=${encodeURIComponent(prenom)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(pass)}`
    })
    .then(res => res.json())
    .then(data => {
      if(data.success){
        msg.textContent = data.message;
        msg.style.color = "green";
        formInscription.reset();
      } else {
        msg.textContent = data.message;
        msg.style.color = "red";
      }
    })
    .catch(() => {
      msg.textContent = "Erreur serveur, veuillez réessayer ❌";
      msg.style.color = "red";
    });
  });
}

/* ----------------- CONNEXION ----------------- */
const formLogin = document.getElementById("formLogin");
if(formLogin){
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const msg = document.getElementById("message");

  formLogin.addEventListener("submit", (e)=>{
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if(!email || !password){
      msg.textContent = "Veuillez remplir tous les champs ❌";
      msg.style.color = "red"; return;
    }

    // Envoi des données vers login.php
    fetch('../php/login.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/x-www-form-urlencoded'},
      body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })
    .then(res => res.json())
    .then(data => {
      if(data.success){
        msg.textContent = data.message;
        msg.style.color = "green";
        // Redirection après connexion réussie
        setTimeout(() => window.location.href = "../content/boutique.html", 1000);
      } else {
        msg.textContent = data.message;
        msg.style.color = "red";
      }
    })
    .catch(() => {
      msg.textContent = "Erreur serveur, veuillez réessayer ❌";
      msg.style.color = "red";
    });
  });
}


/* ----------------- PANIER ----------------- */
let panier = JSON.parse(localStorage.getItem("panier")) || [];

// Ajouter au panier depuis boutique
const boutons = document.querySelectorAll(".add-panier");
boutons.forEach(btn => {
    btn.addEventListener("click", () => {
        const produit = {
            id: btn.getAttribute("data-id"),
            nom: btn.getAttribute("data-nom"),
            prix: parseFloat(btn.getAttribute("data-prix")),
            image: btn.getAttribute("data-image") || ""
        };
        panier.push(produit);
        localStorage.setItem("panier", JSON.stringify(panier));
        alert(`${produit.nom} a été ajouté au panier !`);

        // Mettre à jour le compteur en haut
        updatePanierCount();
    });
});

// Fonction pour afficher le panier
function afficherPanier() {
    panier = JSON.parse(localStorage.getItem("panier")) || [];
    const panierDetails = document.getElementById("panier-container");
    const totalElement = document.getElementById("total");
    if (!panierDetails) return;

    panierDetails.innerHTML = "";
    let total = 0;

    if (panier.length === 0) {
        panierDetails.innerHTML = "<p>Votre panier est vide.</p>";
        if(totalElement) totalElement.textContent = "0 DA";
        return;
    }

    panier.forEach((produit, index) => {
        total += produit.prix;
        const div = document.createElement("div");
        div.classList.add("produit-panier");
        div.innerHTML = `
            <div class="img-cover"><img src="${produit.image}" alt="${produit.nom}"></div>
            <p>${produit.nom}</p>
            <div class="prix">${produit.prix} DA</div>
            <button class="btn-supprimer" data-index="${index}">Supprimer</button>
        `;
        panierDetails.appendChild(div);
    });

    if(totalElement) totalElement.textContent = `${total} DA`;

    // Supprimer un produit
    document.querySelectorAll(".btn-supprimer").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = parseInt(e.target.dataset.index);
            panier.splice(idx, 1);
            localStorage.setItem("panier", JSON.stringify(panier));
            afficherPanier();
            updatePanierCount(); // <-- mise à jour compteur
        });
    });
}

// Vider le panier
const viderPanierBtn = document.getElementById("vider-panier");
if (viderPanierBtn) {
    viderPanierBtn.addEventListener("click", () => {
        panier = [];
        localStorage.setItem("panier", JSON.stringify(panier));
        afficherPanier();
        updatePanierCount(); // <-- mise à jour compteur
    });
}

// Fonction compteur en haut
function updatePanierCount() {
    const compteur = document.getElementById("panier-count");
    panier = JSON.parse(localStorage.getItem("panier")) || [];
    if (compteur) compteur.textContent = panier.length;
}

// Appel initial pour afficher le panier et le compteur
afficherPanier();
updatePanierCount();


/* ----------------- FILTRE HOMME/FEMME ----------------- */
const btnFiltres = document.querySelectorAll('.filtre-btn');
const produits = document.querySelectorAll('.produit');

btnFiltres.forEach(btn => {
    btn.addEventListener('click', () => {
        const filtre = btn.dataset.filter; // "all", "homme", "femme"

        // Afficher / masquer les produits
        produits.forEach(prod => {
            if (filtre === "all" || prod.dataset.category === filtre) {
                prod.style.display = "block";
            } else {
                prod.style.display = "none";
            }
        });

        // Mettre à jour le bouton actif
        btnFiltres.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});



/* ----------------- RECHERCHE PRODUITS ----------------- */
const rechercheInput = document.getElementById('recherche');

if (rechercheInput) {
    rechercheInput.addEventListener('input', () => {
        const texte = rechercheInput.value.toLowerCase();

        produits.forEach(prod => {
            const nomProduit = prod.dataset.nom.toLowerCase();
            const categorieProduit = prod.dataset.category.toLowerCase();
            const boutonActif = document.querySelector('.filtre-btn.active');
            const filtre = boutonActif ? boutonActif.dataset.filter : 'all';

            // Vérifie si le produit correspond au texte ET au filtre
            const correspondTexte = nomProduit.includes(texte);
            const correspondFiltre = (filtre === 'all' || categorieProduit === filtre);

            if (correspondTexte && correspondFiltre) {
                prod.style.display = 'block';
            } else {
                prod.style.display = 'none';
            }
        });
    });
}





