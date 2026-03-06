let cart = JSON.parse(localStorage.getItem('asaxiy_cart')) || []
let favorites = JSON.parse(localStorage.getItem('asaxiy_favorites')) || []

const dataSets = {
	"Телефоны_и_гаджеты": [
		{
			id: 1,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 2,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 3,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 4,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 5,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 6,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 7,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 8,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 9,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 10,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 11,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"Рассрочка_0_процентов": [
		{
			id: 12,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 13,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 13,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 13,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 13,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"ХИТ_ПРОДАЖ": [
		{
			id: 14,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 14,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 14,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 14,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 14,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"Продукция_Samsung": [
		{
			id: 15,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 15,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 15,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 15,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 15,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"Компьютерная_техника": [
		{
			id: 16,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 16,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 16,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 16,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 16,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"Топ_товары": [
		{
			id: 17,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 17,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 17,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 17,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 17,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		}
	],
	"Скидки": [
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
	],
	"Новинки": [
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
		{
			id: 19,
			title: "Смартфон HONOR X9d 5G 12/256 GB, Black",
			currentPrice: "4 199 000 сум",
			oldPrice: "4 879 000 сум",
			monthly: "510 900 сум х 12 мес",
			image: "/ASAXIY/assets/images/asaxiy-card-honor.phone.webp",
			isRamadan: true,
			rating: 5,
			reviews: 99
		},
	]
}

const allProducts = Object.values(dataSets).flat()

function showToast(message) {
	let toast = document.getElementById('toast-notification')
	if (!toast) {
		toast = document.createElement('div')
		toast.id = 'toast-notification'
		Object.assign(toast.style, {
			position: 'fixed', top: '-100px', left: '50%', transform: 'translateX(-50%)',
			backgroundColor: '#333', color: '#fff', padding: '15px 30px', borderRadius: '8px',
			zIndex: '9999', transition: 'top 0.4s ease', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
		})
		document.body.appendChild(toast)
	}
	toast.innerText = message
	toast.style.top = '20px'
	setTimeout(() => { toast.style.top = '-100px' }, 3000)
}

function updateUI() {
	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	localStorage.setItem('asaxiy_favorites', JSON.stringify(favorites))

	const cartCounts = document.querySelectorAll('.cart-count')
	const favCounts = document.querySelectorAll('.fav-count')

	const totalQty = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
	cartCounts.forEach(el => el.innerText = totalQty)
	favCounts.forEach(el => el.innerText = favorites.length)
}

window.addToCart = function (id) {
	const product = allProducts.find(p => p.id === id)
	if (!product) return

	const inCart = cart.find(item => item.id === id)
	if (inCart) {
		inCart.quantity = (inCart.quantity || 1) + 1
	} else {
		cart.push({ ...product, quantity: 1 })
	}

	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	updateUI()
	updateMiniCart()
	showToast("Mahsulot savatchaga qo'shildi!")
}

window.removeFromCart = function (index) {
	cart.splice(index, 1)
	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	updateUI()
	updateMiniCart()
	showToast("Mahsulot o'chirildi!")
}

window.toggleFavorite = function (id, el) {
	const product = allProducts.find(p => p.id === id)
	if (!product) return

	const index = favorites.findIndex(f => f.id === id)

	if (index === -1) {
		favorites.push(product)
		el.classList.remove('far')
		el.classList.add('fas')
	} else {
		favorites.splice(index, 1)
		el.classList.remove('fas')
		el.classList.add('far')
	}

	updateUI()
}

function renderProductSlider(containerSelector, products) {
	const container = document.querySelector(containerSelector + ' .swiper-wrapper')
	if (!container || !products) return

	container.innerHTML = products.map(product => {
		const isFav = favorites.some(f => f.id === product.id)
		return `
			<div class="swiper-slide product-card">
				<div class="card-top">
					<div class="badges">
						${product.isRamadan ? '<span class="badge badge-ramadan">ЩЕДРЫЙ РАМАДАН</span>' : ''}
					</div>
					<div class="action-buttons">
						<i 
							class="fa-heart ${isFav ? 'fas' : 'far'}" 
							onclick="toggleFavorite(${product.id}, this)"
						></i>
						<i class="fa-solid fa-scale-unbalanced"></i>
					</div>
				</div>
				<div class="product-image">
					<img src="${product.image}" alt="${product.title}">
				</div>
				<div class="product-info">
					<h3 class="product-title">${product.title}</h3>
					<div class="rating">
						<span class="stars">${'<i class="fa-solid fa-star"></i>'.repeat(product.rating)}</span>
						<span class="reviews">(${product.reviews} отзывов)</span>
					</div>
					<div class="price-wrapper">
						<span class="current-price">${product.currentPrice}</span>
						<span class="old-price">${product.oldPrice || ''}</span>
					</div>
					<div class="monthly-payment">${product.monthly || ''}</div>
				</div>
				<div class="card-footer">
					<button class="buy-now">Купить сейчас</button>
					<button class="add-to-cart" onclick="addToCart(${product.id})"><i class="fas fa-shopping-cart"></i></button>
				</div>
			</div>`
	}).join('')

	new Swiper(containerSelector, {
		slidesPerView: 5, spaceBetween: 20,
		navigation: { nextEl: containerSelector + ' .swiper-button-next', prevEl: containerSelector + ' .swiper-button-prev' },
		breakpoints: { 320: { slidesPerView: 1.5 }, 768: { slidesPerView: 3 }, 1024: { slidesPerView: 5 } }
	})
}

document.addEventListener('DOMContentLoaded', () => {
	updateUI()
	updateMiniCart()

	let slides = document.querySelectorAll('.slide')
	let currentSlide = 0
	let dotsWrap = document.getElementById('sliderDots')
	let slideInterval

	function renderDots() {
		if (!dotsWrap) return
		dotsWrap.innerHTML = Array.from(slides).map((_, i) =>
			`<div class="dot${i === 0 ? ' active' : ''}" data-index="${i}"></div>`
		).join('')
	}

	function goSlide(n) {
		if (!slides.length) return
		slides[currentSlide].classList.remove('active')
		let dots = document.querySelectorAll('.dot')
		if (dots[currentSlide]) dots[currentSlide].classList.remove('active')
		currentSlide = n
		slides[currentSlide].classList.add('active')
		if (dots[currentSlide]) dots[currentSlide].classList.add('active')
		startAutoSlide()
	}

	function moveSlide(dir) {
		let next = (currentSlide + dir + slides.length) % slides.length
		goSlide(next)
	}

	function startAutoSlide() {
		clearInterval(slideInterval)
		slideInterval = setInterval(() => moveSlide(1), 4000)
	}

	if (slides.length) {
		renderDots()
		goSlide(0)
		document.querySelector('.slider-arrow.next')?.addEventListener('click', () => moveSlide(1))
		document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => moveSlide(-1))
		document.addEventListener('click', (e) => {
			if (e.target.classList.contains('dot')) goSlide(parseInt(e.target.dataset.index))
		})
	}

	renderProductSlider('.Телефоны_и_гаджетыsSwiper', dataSets["Телефоны_и_гаджеты"])
	renderProductSlider('.Рассрочка_0_процентовsSwiper', dataSets["Рассрочка_0_процентов"])
	renderProductSlider('.ХИТ_ПРОДАЖsSwiper', dataSets["ХИТ_ПРОДАЖ"])
	renderProductSlider('.Продукция_SamsungsSwiper', dataSets["Продукция_Samsung"])
	renderProductSlider('.Компьютерная_техникаsSwiper', dataSets["Компьютерная_техника"])
	renderProductSlider('.Топ_товарыsSwiper', dataSets["Топ_товары"])
	renderProductSlider('.СкидкиsSwiper', dataSets["Скидки"])
	renderProductSlider('.НовинкиsSwiper', dataSets["Новинки"])

	const track = document.getElementById('ramadanTrack')
	if (track) {
		Array.from(track.children).forEach(card => track.appendChild(card.cloneNode(true)))
		let scrollAmount = 0
		function animate() {
			scrollAmount += 0.5
			if (scrollAmount >= track.scrollWidth / 2) scrollAmount = 0
			track.style.transform = `translateX(-${scrollAmount}px)`
			requestAnimationFrame(animate)
		}
		animate()
	}

	const catBtn = document.getElementById('catBtn')
	const catWrap = document.getElementById('catWrap')
	const megaMenu = document.getElementById('megaMenu')
	if (catBtn && catWrap && megaMenu) {
		catBtn.addEventListener('click', (e) => {
			e.stopPropagation()
			catWrap.classList.toggle('open')
			megaMenu.classList.toggle('active')
		})
		document.addEventListener('click', (e) => {
			if (!catWrap.contains(e.target)) {
				catWrap.classList.remove('open')
				megaMenu.classList.remove('active')
			}
		})
	}
})

document.querySelectorAll('.accordion-header').forEach(button => {
	button.addEventListener('click', () => {
		const accordionItem = button.parentElement
		accordionItem.classList.toggle('active')
	})
})

window.addEventListener('scroll', function () {
	const header = document.querySelector('.main-header')
	if (window.scrollY > 50) {
		header.classList.add('sticky')
	} else {
		header.classList.remove('sticky')
	}
})

const searchBox = document.querySelector('input[type="search"]') || document.getElementById('search-input')

if (searchBox) {
	searchBox.oninput = function () {
		console.log("Qidirilmoqda: ", this.value)
	}
}

const cartWrap = document.getElementById('cartBtnWrap')
const cartDropdown = document.getElementById('cartDropdown')

if (cartWrap && cartDropdown) {
	let hideTimeout

	cartWrap.addEventListener('mouseenter', () => {
		clearTimeout(hideTimeout)
		updateMiniCart()
		cartDropdown.classList.add('show')
	})

	cartWrap.addEventListener('mouseleave', () => {
		hideTimeout = setTimeout(() => {
			cartDropdown.classList.remove('show')
		}, 250)
	})

	cartDropdown.addEventListener('mouseenter', () => clearTimeout(hideTimeout))
	cartDropdown.addEventListener('mouseleave', () => {
		cartDropdown.classList.remove('show')
	})
}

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
		let price = 0
		if (item.currentPrice && typeof item.currentPrice === 'string') {
			price = parseInt(item.currentPrice.replace(/\s/g, '').replace('сум', '')) || 0
		}

		const qty = Number(item.quantity) || 1
		const itemTotal = price * qty
		total += itemTotal

		const imgSrc = item.image || '/ASAXIY/assets/images/placeholder.png'
		const title = item.title || 'Mahsulot nomi yo‘q'

		itemsList.innerHTML += `
			<div class="mini-cart-item">
				<img src="${imgSrc}" alt="${title}">
				<div class="item-info">
					<div class="item-title">${title}</div>
					<div class="item-price">${price.toLocaleString('ru-RU')} сум × ${qty}</div>
				</div>
				<button class="remove-btn" onclick="removeFromCart(${index}); event.stopPropagation();">
					<i class="fas fa-trash"></i>
				</button>
			</div>
		`
	})

	totalEl.textContent = total.toLocaleString('ru-RU') + ' сум'
}

function clearCart() {
	if (!confirm('Savatni tozalashni xohlaysizmi?')) return
	cart = []
	localStorage.setItem('asaxiy_cart', JSON.stringify(cart))
	updateUI()
	updateMiniCart()
	showToast("Savat tozalandi")
}
