
function verifier() {
    nom = document.getElementById("nom").value;
    prenom = document.getElementById("prenom").value;
    email = document.getElementById("email").value;
    objet = document.getElementById("objet").value;
    message = document.getElementById("message").value;

    if (nom == "" || prenom == "" || email == "" || objet == "" || message == "" || isNaN(nom)==True || isNaN(prenom)==True  {
        alert("Remplir tous les champs");
    }
    else {
        alert("Formulaire valide");
    }
}
