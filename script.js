const clientForm = document.getElementById('clientForm');
const clientsTable = document.querySelector('#clientsTable tbody');
const photoInput = document.getElementById('photoInput');
const preview = document.getElementById('preview');

// Fonction pour changer la photo et afficher un aperçu
function uploadPhoto() {
    photoInput.click();
}

photoInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.src = e.target.result; // affiche dans le formulaire
        }
        reader.readAsDataURL(file);
    }
});

// Fonction pour ajouter un client au tableau
clientForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Récupérer les valeurs
    const nom = document.getElementById('nom').value;
    const prenom = document.getElementById('prenom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const statut = document.getElementById('statut').value;
    const profession = document.getElementById('profession').value;

    // Récupérer la photo actuelle (src de l'aperçu)
    const photoSrc = preview.src;

    // Créer une nouvelle ligne
    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td><img src="${photoSrc}" alt="Photo" width="50"></td>
        <td>${nom}</td>
        <td>${prenom}</td>
        <td>${email}</td>
        <td>${telephone}</td>
        <td>${statut}</td>
        <td>
            <button class="edit">Modifier</button>
            <button class="delete">Supprimer</button>
        </td>
    `;
clientsTable.addEventListener('click', function(e) {
    if (e.target.classList.contains('delete')) {
        const row = e.target.closest('tr');
        row.remove();
    }
});
clientsTable.addEventListener('click', function(e) {

    // SUPPRIMER
    if (e.target.classList.contains('delete')) {
        const row = e.target.closest('tr');
        row.remove();
    }

    // MODIFIER
    if (e.target.classList.contains('edit')) {
        const row = e.target.closest('tr');
        const cells = row.querySelectorAll('td');

        preview.src = cells[0].querySelector('img').src;
        document.getElementById('nom').value = cells[1].textContent;
        document.getElementById('prenom').value = cells[2].textContent;
        document.getElementById('email').value = cells[3].textContent;
        document.getElementById('telephone').value = cells[4].textContent;
        document.getElementById('statut').value = cells[5].textContent;

        row.remove(); // supprime l'ancienne ligne
    }

});

    clientsTable.appendChild(tr);

    // Réinitialiser le formulaire
    clientForm.reset();
    preview.src = "https://via.placeholder.com/100"; // remettre la photo par défaut
});
