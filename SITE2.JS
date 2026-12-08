const CATALOG = [
    {id:"tee-noir",name:"T-shirt Oversize Noir",category:"T-shirts",price:15000,image:"vetement-tshirt.jpg",badge:"NOUVEAU",colors:[["Noir","#171717"],["Blanc cassé","#e8e2d7"],["Olive","#65694a"]]},
    {id:"tee-blanc",name:"T-shirt Essential Blanc",category:"T-shirts",price:12000,image:"vetement-tshirt.jpg",badge:"ESSENTIEL",colors:[["Blanc","#f3f0e9"],["Noir","#171717"],["Sable","#cbb99b"]]},
    {id:"polo-sable",name:"Polo Signature Sable",category:"T-shirts",price:18000,image:"vetement-mode.jpg",badge:"NOUVEAU",colors:[["Sable","#cbb99b"],["Marine","#253447"],["Noir","#171717"]]},
    {id:"sweat-urban",name:"Sweat Urban Confort",category:"T-shirts",price:24000,image:"vetement-tshirt.jpg",badge:"CONFORT",colors:[["Charbon","#343332"],["Crème","#e7ddca"],["Kaki","#646851"]]},
    {id:"chemise-casual",name:"Chemise Casual",category:"Chemises",price:20000,image:"vetement-chemise.jpg",badge:"BEST-SELLER",colors:[["Bleu ciel","#9db6c7"],["Blanc","#f3f0e9"],["Rayures","#bec9d0"]]},
    {id:"chemise-lin",name:"Chemise en Lin Naturel",category:"Chemises",price:26000,image:"vetement-chemise.jpg",badge:"LIN",colors:[["Naturel","#cbb99b"],["Blanc cassé","#e8e2d7"],["Bleu","#8197a8"]]},
    {id:"chemise-oxford",name:"Chemise Oxford Marine",category:"Chemises",price:28000,image:"vetement-chemise.jpg",badge:"CLASSIQUE",colors:[["Marine","#253447"],["Blanc","#f3f0e9"],["Gris","#8c8c89"]]},
    {id:"surchemise",name:"Surchemise Texturée",category:"Chemises",price:29000,image:"vetement-mode.jpg",badge:"NOUVEAU",colors:[["Cacao","#70574a"],["Olive","#65694a"],["Sable","#cbb99b"]]},
    {id:"veste-premium",name:"Veste Premium",category:"Vestes",price:35000,image:"vetement-veste.jpg",badge:"PREMIUM",colors:[["Noir","#171717"],["Camel","#aa8357"],["Marine","#253447"]]},
    {id:"veste-denim",name:"Veste Denim Moderne",category:"Vestes",price:39000,image:"vetement-veste.jpg",badge:"NOUVEAU",colors:[["Denim clair","#8da6b4"],["Denim brut","#334b60"],["Noir","#171717"]]},
    {id:"blazer-urbain",name:"Blazer Urbain",category:"Vestes",price:42000,image:"vetement-veste.jpg",badge:"ÉLÉGANT",colors:[["Noir","#171717"],["Sable","#cbb99b"],["Gris","#8c8c89"]]},
    {id:"veste-overshirt",name:"Veste Overshirt",category:"Vestes",price:32000,image:"vetement-mode.jpg",badge:"POLYVALENT",colors:[["Kaki","#646851"],["Cacao","#70574a"],["Noir","#171717"]]},
    {id:"ensemble-street",name:"Ensemble Streetwear",category:"Ensembles",price:30000,image:"vetement-mode.jpg",badge:"POPULAIRE",colors:[["Noir","#171717"],["Gris","#8c8c89"],["Olive","#65694a"]]},
    {id:"ensemble-weekend",name:"Ensemble Weekend",category:"Ensembles",price:34000,image:"vetement-mode.jpg",badge:"NOUVEAU",colors:[["Sable","#cbb99b"],["Marine","#253447"],["Noir","#171717"]]},
    {id:"ensemble-essentiel",name:"Ensemble Essential",category:"Ensembles",price:28000,image:"vetement-tshirt.jpg",badge:"DUO",colors:[["Crème","#e7ddca"],["Charbon","#343332"],["Kaki","#646851"]]},
    {id:"ensemble-soiree",name:"Ensemble Soirée",category:"Ensembles",price:46000,image:"vetement-veste.jpg",badge:"SIGNATURE",colors:[["Noir","#171717"],["Cacao","#70574a"],["Marine","#253447"]]}
];

const CART_KEY = "nahinStyleCart";
const FAVORITES_KEY = "nahinStyleFavorites";
const ORDER_KEY = "nahinStyleOrder";
const WHATSAPP_NUMBER = "2250585946090";
const formatPrice = value => new Intl.NumberFormat("fr-FR").format(value) + " FCFA";
const readJSON = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
};

function initializeShop() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    document.body.classList.add("shop-ready");

    let cart = readJSON(CART_KEY, []);
    let favorites = new Set(readJSON(FAVORITES_KEY, []));
    let category = "Tout";
    let favoritesOnly = false;

    const search = document.getElementById("productSearch");
    const sort = document.getElementById("productSort");
    const toast = document.getElementById("shopToast");
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
    }

    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        renderCart();
    }

    function renderProducts() {
        const query = search.value.trim().toLocaleLowerCase("fr");
        let items = CATALOG.filter(product => {
            const matchesCategory = category === "Tout" || product.category === category;
            const matchesQuery = `${product.name} ${product.category} ${product.badge}`.toLocaleLowerCase("fr").includes(query);
            const matchesFavorites = !favoritesOnly || favorites.has(product.id);
            return matchesCategory && matchesQuery && matchesFavorites;
        });

        if (sort.value === "price-asc") items.sort((a,b) => a.price - b.price);
        if (sort.value === "price-desc") items.sort((a,b) => b.price - a.price);
        if (sort.value === "name") items.sort((a,b) => a.name.localeCompare(b.name, "fr"));

        document.getElementById("productCount").textContent = `${items.length} article${items.length > 1 ? "s" : ""}`;
        document.getElementById("emptyProducts").hidden = items.length > 0;
        grid.innerHTML = items.map(product => `
            <article class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <span class="badge">${product.badge}</span>
                    <button class="favorite-button ${favorites.has(product.id) ? "is-favorite" : ""}" data-favorite="${product.id}" aria-label="${favorites.has(product.id) ? "Retirer des favoris" : "Ajouter aux favoris"}" aria-pressed="${favorites.has(product.id)}"><i class="${favorites.has(product.id) ? "fa-solid" : "fa-regular"} fa-heart"></i></button>
                </div>
                <div class="product-info">
                    <p class="category">${product.category}</p>
                    <h3>${product.name}</h3>
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <div class="product-options">
                        <label>Taille <select class="size-select" aria-label="Taille pour ${product.name}"><option>XS</option><option>S</option><option selected>M</option><option>L</option><option>XL</option><option>XXL</option></select></label>
                        <div class="color-choices" role="group" aria-label="Couleur pour ${product.name}">${product.colors.map((color,index) => `<button type="button" class="color-swatch ${index === 0 ? "selected" : ""}" data-color="${color[0]}" style="--swatch:${color[1]}" aria-label="${color[0]}" aria-pressed="${index === 0}"></button>`).join("")}</div>
                    </div>
                    <button class="add-cart-button" data-add="${product.id}"><i class="fa-solid fa-bag-shopping"></i> Ajouter au panier</button>
                </div>
            </article>`).join("");

        grid.querySelectorAll("[data-favorite]").forEach(button => button.addEventListener("click", () => {
            const id = button.dataset.favorite;
            favorites.has(id) ? favorites.delete(id) : favorites.add(id);
            localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
            updateFavoriteCount();
            renderProducts();
        }));

        grid.querySelectorAll(".color-swatch").forEach(button => button.addEventListener("click", () => {
            const group = button.closest(".color-choices");
            group.querySelectorAll(".color-swatch").forEach(swatch => {
                swatch.classList.toggle("selected", swatch === button);
                swatch.setAttribute("aria-pressed", String(swatch === button));
            });
        }));

        grid.querySelectorAll("[data-add]").forEach(button => button.addEventListener("click", () => {
            const card = button.closest(".product-card");
            const product = CATALOG.find(item => item.id === button.dataset.add);
            const size = card.querySelector(".size-select").value;
            const color = card.querySelector(".color-swatch.selected").dataset.color;
            const existing = cart.find(item => item.id === product.id && item.size === size && item.color === color);
            existing ? existing.quantity++ : cart.push({id:product.id,size,color,quantity:1});
            saveCart();
            showToast(`${product.name} ajouté au panier`);
            button.classList.add("added");
            setTimeout(() => button.classList.remove("added"), 650);
        }));

        observeShopCards();
    }

    function updateFavoriteCount() {
        document.getElementById("wishlistCount").textContent = favorites.size;
        document.getElementById("favoritesFilter").classList.toggle("active", favoritesOnly);
        document.getElementById("wishlistToggle").classList.toggle("active", favoritesOnly);
    }

    function renderCart() {
        document.getElementById("cartCount").textContent = cart.reduce((total,item) => total + item.quantity, 0);
        const cartItems = document.getElementById("cartItems");
        if (!cart.length) {
            cartItems.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><h3>Ton panier est vide</h3><p>Choisis une pièce dans la collection pour commencer.</p><button class="continue-shopping">Explorer la collection</button></div>';
            cartItems.querySelector("button").addEventListener("click", closeCart);
        } else {
            cartItems.innerHTML = cart.map((item,index) => {
                const product = CATALOG.find(entry => entry.id === item.id);
                return `<article class="cart-line"><img src="${product.image}" alt=""><div class="cart-line-info"><b>${product.name}</b><small>${item.color} · Taille ${item.size}</small><strong>${formatPrice(product.price * item.quantity)}</strong><div class="quantity-control"><button data-decrease="${index}" aria-label="Retirer un article">−</button><span>${item.quantity}</span><button data-increase="${index}" aria-label="Ajouter un article">+</button><button class="remove-item" data-remove="${index}">Supprimer</button></div></div></article>`;
            }).join("");
            cartItems.querySelectorAll("[data-increase]").forEach(button => button.addEventListener("click", () => {cart[+button.dataset.increase].quantity++;saveCart()}));
            cartItems.querySelectorAll("[data-decrease]").forEach(button => button.addEventListener("click", () => {const i=+button.dataset.decrease;cart[i].quantity--;if(cart[i].quantity<=0)cart.splice(i,1);saveCart()}));
            cartItems.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => {cart.splice(+button.dataset.remove,1);saveCart()}));
        }
        const total = cart.reduce((sum,item) => sum + CATALOG.find(product => product.id === item.id).price * item.quantity, 0);
        document.getElementById("cartTotal").textContent = formatPrice(total);
        document.getElementById("checkoutCart").disabled = cart.length === 0;
    }

    function openCart() {
        document.body.classList.add("cart-is-open");
        document.getElementById("cartDrawer").setAttribute("aria-hidden","false");
        document.getElementById("drawerClose").focus();
    }
    function closeCart() {
        document.body.classList.remove("cart-is-open");
        document.getElementById("cartDrawer").setAttribute("aria-hidden","true");
    }

    document.querySelectorAll(".filter-chip").forEach(button => button.addEventListener("click", () => {
        category = button.dataset.category;
        document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("active", chip === button));
        renderProducts();
    }));
    search.addEventListener("input",renderProducts);
    sort.addEventListener("change",renderProducts);
    document.getElementById("favoritesFilter").addEventListener("click",() => {favoritesOnly=!favoritesOnly;updateFavoriteCount();renderProducts()});
    document.getElementById("wishlistToggle").addEventListener("click",() => {favoritesOnly=!favoritesOnly;updateFavoriteCount();renderProducts();document.getElementById("produits").scrollIntoView({behavior:"smooth"})});
    document.getElementById("cartToggle").addEventListener("click",openCart);
    document.getElementById("drawerClose").addEventListener("click",closeCart);
    document.getElementById("drawerBackdrop").addEventListener("click",closeCart);
    document.getElementById("checkoutCart").addEventListener("click",() => {
        if (!cart.length) return;
        localStorage.setItem(ORDER_KEY,JSON.stringify(cart));
        window.location.href="COMMENDE.HTML";
    });
    document.addEventListener("keydown",event => {if(event.key==="Escape")closeCart()});

    const menuToggle = document.getElementById("menuToggle");
    menuToggle.addEventListener("click",() => {
        const open = document.body.classList.toggle("menu-is-open");
        menuToggle.setAttribute("aria-expanded",String(open));
        menuToggle.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu");
    });
    document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click",() => {
        document.body.classList.remove("menu-is-open");menuToggle.setAttribute("aria-expanded","false");
    }));

    updateFavoriteCount();
    renderProducts();
    renderCart();
}

function observeShopCards() {
    const cards = document.querySelectorAll(".product-card");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
        cards.forEach(card => card.classList.add("is-visible"));
        return;
    }
    cards.forEach((card,index) => card.style.setProperty("--card-delay",`${(index % 4) * 55}ms`));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
    }),{threshold:.12,rootMargin:"0px 0px -20px 0px"});
    cards.forEach(card => observer.observe(card));
}

function initializeOrderPage() {
    const form = document.getElementById("orderForm");
    if (!form) return;
    const orderItems = readJSON(ORDER_KEY,[]);
    const summary = document.getElementById("orderItems");
    const total = orderItems.reduce((sum,item) => sum + CATALOG.find(product => product.id === item.id).price * item.quantity,0);

    if (orderItems.length) {
        summary.innerHTML = orderItems.map(item => {
            const product = CATALOG.find(entry => entry.id === item.id);
            return `<p><span>${product.name} · ${item.color} · ${item.size} × ${item.quantity}</span><b>${formatPrice(product.price * item.quantity)}</b></p>`;
        }).join("");
        document.getElementById("selectedPrice").textContent = formatPrice(total);
        document.getElementById("totalPrice").textContent = formatPrice(total);
    } else {
        const oldName=localStorage.getItem("selectedProduct"),oldPrice=Number(localStorage.getItem("selectedPrice"))||0;
        summary.innerHTML = `<p>${oldName || "Ton panier est vide. Retourne à la boutique pour choisir tes articles."}</p>`;
        document.getElementById("selectedPrice").textContent=formatPrice(oldPrice);
        document.getElementById("totalPrice").textContent=formatPrice(oldPrice);
    }

    form.addEventListener("submit",event => {
        event.preventDefault();
        if (!orderItems.length) {alert("Ajoute au moins un vêtement au panier avant de commander.");return}
        const name=document.getElementById("name").value.trim();
        const phone=document.getElementById("phone").value.trim();
        const location=document.getElementById("location").value.trim();
        const lines=orderItems.map(item => {const product=CATALOG.find(entry=>entry.id===item.id);return `• ${product.name} — ${item.color}, taille ${item.size} × ${item.quantity} : ${formatPrice(product.price*item.quantity)}`}).join("\n");
        const message=`Bonjour, je souhaite passer une commande chez NAHIN STYLE.\n\n${lines}\n\nTotal articles : ${formatPrice(total)}\n\nNom : ${name}\nTéléphone : ${phone}\nLieu de livraison : ${location}`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
        localStorage.removeItem(ORDER_KEY);
        localStorage.removeItem("nahinStyleCart");
        const button=form.querySelector("button[type=submit]");button.textContent="Commande préparée !";button.disabled=true;
    });
}

document.addEventListener("DOMContentLoaded",() => {initializeShop();initializeOrderPage()});
