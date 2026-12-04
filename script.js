
function verifier() {
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("email").value;
    let objet = document.getElementById("objet").value;
    let message = document.getElementById("message").value;
    if (nom == "" || prenom == "" || email == "" || objet == "" || message == "" ||
        !isNaN(nom) || !isNaN(prenom)) {
        alert("Remplir correctement tous les champs");
    }
    else {
        alert("Formulaire valide");
    }
}
