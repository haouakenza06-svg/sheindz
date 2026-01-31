// INSCRIPTION
const formInscription = document.getElementById("formInscription");
if(formInscription){
  formInscription.addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(formInscription);

    fetch('php/inscription.php', {
      method: 'POST',
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      if(data.success) formInscription.reset();
    });
  });
}

// CONNEXION
const formLogin = document.getElementById("formLogin");
if(formLogin){
  formLogin.addEventListener("submit", e => {
    e.preventDefault();
    const formData = new FormData(formLogin);

    fetch('php/login.php', {
      method: 'POST',
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message);
      if(data.success) window.location.href = "boutique.html"; // redirection après connexion
    });
  });
}
