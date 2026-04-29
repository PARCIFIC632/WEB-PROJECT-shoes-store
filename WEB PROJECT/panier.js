let panier = JSON.parse(localStorage.getItem('panier')) || [];

function updateBadge() {
  const badge = document.getElementById('badge');
  if (badge) badge.textContent = '🛒 ' + panier.length;
}

document.querySelectorAll('.like').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.textContent = btn.textContent === '♡' ? '❤️' : '♡';
  });
});

document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.Q');
    const produit = {
      nom: card.dataset.nom,
      prix: card.dataset.prix
    };
    
    // Vérifier si le produit est déjà dans le panier
    const indexExistant = panier.findIndex(p => p.nom === produit.nom);
    
   
      // Produit non trouvé, l'ajouter
      panier.push(produit);
      localStorage.setItem('panier', JSON.stringify(panier));
      btn.textContent = '✓ Ajouté !';
      btn.disabled = true;
      updateBadge();
      setTimeout(() => {
        btn.textContent = 'Ajouter au panier';
        btn.disabled = false;
      }, 1500);
    
  });
});

updateBadge();

// Fonction pour afficher le panier avec bouton supprimer
function afficherPanier() {
  const container = document.getElementById('panier-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  if (panier.length === 0) {
    container.innerHTML = '<p>Votre panier est vide.</p>';
    return;
  }
  
  let total = 0;
  panier.forEach((produit, index) => {
    const prix = parseFloat(produit.prix);
    total += prix;
    
    const item = document.createElement('div');
    item.className = 'panier-item';
    item.innerHTML = `
      <span>${produit.nom} - ${prix} €</span>
      <button class="supprimer-btn" data-index="${index}">🗑️ Supprimer</button>
    `;
    container.appendChild(item);
  });
  
  // Ajouter le total
  const totalDiv = document.createElement('div');
  totalDiv.className = 'panier-total';
  totalDiv.innerHTML = `<strong>Total: ${total} €</strong>`;
  container.appendChild(totalDiv);
  
  // Ajouter les événements de suppression
  document.querySelectorAll('.supprimer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      panier.splice(index, 1);
      localStorage.setItem('panier', JSON.stringify(panier));
      updateBadge();
      afficherPanier();
    });
  });
}

// Afficher le panier au chargement
if (document.getElementById('panier-container')) {
  afficherPanier();
}


