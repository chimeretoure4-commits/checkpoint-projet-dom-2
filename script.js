// Attend que tout le DOM soit chargé avant d'exécuter le code
document.addEventListener('DOMContentLoaded', () => {

    // Sélection des éléments HTML par leur id
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');

    // Fonction qui génère une couleur hexadécimale aléatoire
    function getRandomColor() {
        // Math.random() donne un nombre entre 0 et 0.999...
        // On le multiplie par 0xFFFFFF (16 777 215) puis on le convertit en hexadécimal
        const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
        return randomColor;
    }

    // Ajoute un écouteur d'événement au clic sur le bouton
    changeColorBtn.addEventListener('click', () => {
        const newColor = getRandomColor();     // Génère une nouvelle couleur
        colorBox.style.backgroundColor = newColor; // Applique la couleur à la boîte
    });
});