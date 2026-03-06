function updateMiniCart() {
	const itemsList = document.getElementById('mini-cart-items')
	const emptyMsg = document.getElementById('mini-cart-empty')
	const totalEl = document.getElementById('mini-total-sum')

	if (!itemsList) return

	itemsList.innerHTML = ''

	if (cart.length === 0) {
		emptyMsg.style.display = 'block'
		totalEl.textContent = '0 сум'
		return
	}

	emptyMsg.style.display = 'none'

	let total = 0

	cart.forEach((item, index) => {
		const priceStr = item.currentPrice || '0 сум'
		const price = parseInt(priceStr.replace(/\s/g, '').replace('сум', '')) || 0
		const qty = item.quantity || 1
		const itemTotal = price * qty
		total += itemTotal

		itemsList.innerHTML += `
      <div class="mini-cart-item">
        <img src="${item.image || '/ASAXIY/assets/images/placeholder.png'}" alt="${item.title || 'Mahsulot'}">
        <div class="item-info">
          <div class="item-title">${item.title || 'Noma\'lum mahsulot'}</div>
          <div class="item-price">${priceStr} × ${qty}</div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index}); event.stopPropagation();">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `
	})

	totalEl.textContent = total.toLocaleString('ru-RU') + ' сум'
}

function changeQty(index, delta) {
	let qty = (cart[index].quantity || 1) + delta
	if (qty < 1) qty = 1
	cart[index].quantity = qty
	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	updateCartPage()
}

window.removeFromCart = function (index) {
	if (!confirm('Mahsulotni savatdan o‘chirmoqchimisiz?')) return
	cart.splice(index, 1)
	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	updateCartPage()
	showToast("Mahsulot savatdan o‘chirildi")
}

function checkout() {
	alert("To‘lov sahifasiga o‘tish... soon")
}

function goToShop() {
	window.location.href = "index.html"
}

function updateUI() {
	const counts = document.querySelectorAll('.cart-count')
	const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
	counts.forEach(el => el.textContent = totalQty)
}

document.addEventListener('DOMContentLoaded', updateCartPage)
