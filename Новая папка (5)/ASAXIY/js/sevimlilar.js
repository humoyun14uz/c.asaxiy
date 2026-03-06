let favorites = JSON.parse(localStorage.getItem('asaxiy_favorites')) || []

function updateFavoritesPage() {
	const container = document.getElementById('favorites-grid')
	container.innerHTML = ''

	if (favorites.length === 0) {
		document.getElementById('favorites-empty').style.display = 'block'
		return
	}

	document.getElementById('favorites-empty').style.display = 'none'

	favorites.forEach(item => {
		const card = document.createElement('div')
		card.className = 'fav-card'
		card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="fav-img">
      <div class="fav-info">
        <div class="fav-title">${item.title}</div>
        <div class="fav-price">${item.currentPrice}</div>
        <div class="fav-actions">
          <button class="btn-fav btn-cart" onclick="addToCart(${item.id})">
            В корзину
          </button>
          <button class="btn-fav btn-remove" onclick="removeFromFavorites(${item.id})">
            Удалить
          </button>
        </div>
      </div>
    `
		container.appendChild(card)
	})

	updateUI()
}

window.removeFromFavorites = function (id) {
	if (!confirm('Удалить из избранного?')) return

	favorites = favorites.filter(f => f.id !== id)
	localStorage.setItem('asaxiy_favorites', JSON.stringify(favorites))
	updateFavoritesPage()
	showToast("Товар удалён из избранного")
}

document.addEventListener('DOMContentLoaded', () => {
	updateFavoritesPage()
});





