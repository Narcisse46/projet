document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault(); // Empêche l'envoi normal

  emailjs.sendForm("service_feoswg9", "template_wisfntj", this)
    .then(function() {
      alert("Message envoyé avec succès!");
    }, function(error) {
      alert("Erreur lors de l’envoi: " + error.text);
    });
});
document.getElementById("btnProjet").addEventListener("click", function() {
  document.getElementById("pro").scrollIntoView({ behavior: "smooth" }); // fait défiler la page jusqu'à l'élément ciblé et rend le défilement fluide
});
function ouvrirModal(id) {
  const modal = document.getElementById(id);
  modal.style.display = "flex";
}
function fermerModal(id) {
  const modal = document.getElementById(id);
  modal.style.display = "none";
}
function ouvrirModal1(id) {
  const modal = document.getElementById(id);
  modal.style.display = "flex";
}
function fermerModal1(id) {
  const modal = document.getElementById(id);
  modal.style.display = "none";
}
function ouvrirModal2(id) {
  const modal = document.getElementById(id);
  modal.style.display = "flex";
}
function fermerModal2(id) {
  const modal = document.getElementById(id);
  modal.style.display = "none";
}


