/* ════════════════════════════════════════════════════════
   MORANGO & ALECRIM — Application Logic
   ════════════════════════════════════════════════════════ */

// ─── PRODUTO DATABASE ───────────────────────────────────────────────────────
let products = [
    {
        id: 1,
        name: "Morango com Brie",
        category: "autoral",
        price: 69.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
        description: "Mussarela artesanal, morangos frescos fatiados, queijo brie cremoso, redução de aceto balsâmico e folhas de rúcula selvagem.",
        suggestion: "🍷 Harmoniza perfeitamente com nosso <strong>Vinho Tinto da Casa</strong>",
        badges: ["autoral", "top"],
        enabled: true,
        upsell: "size"
    },
    {
        id: 2,
        name: "Alecrim Trufado",
        category: "gourmet",
        price: 79.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
        description: "Base de azeite trufado, mussarela de búfala importada, cogumelos portobello, alecrim fresco e parmesão envelhecido ralado na hora.",
        suggestion: "✦ Experimente adicionar <strong>borda de catupiry</strong> — um upgrade irresistível",
        badges: ["gourmet", "top"],
        enabled: true,
        upsell: "border"
    },
    {
        id: 3,
        name: "Margherita Autoral",
        category: "top",
        price: 54.90,
        oldPrice: 64.90,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
        description: "Tomates San Marzano importados, mussarela fior di latte, manjericão colhido na hora, azeite extra virgem e flor de sal.",
        suggestion: "🔥 A favorita do cardápio! <strong>Peça tam. Grande e economize R$ 15</strong>",
        badges: ["top"],
        enabled: true,
        upsell: "size"
    },
    {
        id: 4,
        name: "Morango Nutella Especial",
        category: "autoral",
        price: 72.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600&q=80",
        description: "Calda de Nutella artesanal, morangos macerando no açúcar demerara, cream cheese batido, granola crocante e mel silvestre.",
        suggestion: "🍓 Combine com nosso <strong>Milkshake de Morango</strong> — combo especial",
        badges: ["autoral", "new"],
        enabled: true,
        upsell: "combo"
    },
    {
        id: 5,
        name: "Calabresa da Casa",
        category: "top",
        price: 49.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&q=80",
        description: "Fatias generosas de calabresa artesanal defumada, mussarela dupla, cebola roxa caramelizada e orégano seco na brasa.",
        suggestion: "🍺 Peça junto o <strong>Combo Calabresa + Cerveja Artesanal</strong> e economize R$ 8",
        badges: ["top"],
        enabled: true,
        upsell: "combo"
    },
    {
        id: 6,
        name: "Quatro Queijos Gourmet",
        category: "gourmet",
        price: 74.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80",
        description: "Blend exclusivo de mussarela premium, provolone defumado, gorgonzola suave e parmesão envelhecido 24 meses sobre base de azeite.",
        suggestion: "✦ Adicione <strong>borda recheada de cheddar</strong> para a experiência completa",
        badges: ["gourmet"],
        enabled: true,
        upsell: "border"
    },
    {
        id: 7,
        name: "Frango com Catupiry",
        category: "top",
        price: 52.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&q=80",
        description: "Frango desfiado temperado com ervas frescas, catupiry original cremoso, mussarela artesanal e milho selecionado.",
        suggestion: "🔝 A #2 mais pedida! <strong>Tamanho Grande sai com frete grátis</strong>",
        badges: ["top"],
        enabled: true,
        upsell: "size"
    },
    {
        id: 8,
        name: "Veggie Mediterrâneo",
        category: "gourmet",
        price: 64.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1548369937-47519962c11a?w=600&q=80",
        description: "Abobrinha grelhada, pimentão assado, azeitonas gregas, tomate cereja confitado, ricota fresca e pesto de manjericão artesanal.",
        suggestion: "🌿 Harmonize com nosso <strong>Suco de Limão Siciliano</strong> prensado na hora",
        badges: ["gourmet", "new"],
        enabled: true,
        upsell: "combo"
    },
    {
        id: 9,
        name: "Água Mineral San Pellegrino",
        category: "bebidas",
        price: 12.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80",
        description: "Água mineral com gás italiana importada. Efervescência delicada que limpa o paladar entre cada fatia.",
        suggestion: "💧 Ideal para acompanhar qualquer <strong>pizza gourmet</strong>",
        badges: [],
        enabled: true,
        upsell: null
    },
    {
        id: 10,
        name: "Vinho Tinto da Casa",
        category: "bebidas",
        price: 48.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
        description: "Seleção mensal de vinhos tintos com uvas Malbec e Cabernet Sauvignon. Harmonização perfeita com pizzas autorais.",
        suggestion: "🍷 Pefeito com <strong>Morango com Brie</strong> ou <strong>Alecrim Trufado</strong>",
        badges: ["top"],
        enabled: true,
        upsell: null
    },
    {
        id: 11,
        name: "Milkshake Artesanal",
        category: "bebidas",
        price: 22.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80",
        description: "Milkshake cremoso nos sabores morango, chocolate belga ou baunilha madagáscar. Finalizado com chantilly fresco.",
        suggestion: "🍓 Combo especial com <strong>Morango Nutella</strong> — peça junto!",
        badges: ["new"],
        enabled: true,
        upsell: null
    },
    {
        id: 12,
        name: "Cerveja Artesanal IPA",
        category: "bebidas",
        price: 18.90,
        oldPrice: null,
        image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=600&q=80",
        description: "IPA artesanal local com notas cítricas e amargor equilibrado. Perfeita com pizzas de calabresa e cogumelos.",
        suggestion: "🍺 Melhor com <strong>Calabresa da Casa</strong> — combo favorito",
        badges: [],
        enabled: true,
        upsell: null
    }
];

// ─── STATE ──────────────────────────────────────────────────────────────────
let cart = [];
let activeCategory = 'all';
let pendingCartItem = null;
let selectedUpsell = null;

// ─── DOM REFS ────────────────────────────────────────────────────────────────
const productsGrid = document.getElementById('productsGrid');
const cartPanel = document.getElementById('cartPanel');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartBadge = document.getElementById('cartBadge');
const cartBadgePanel = document.getElementById('cartBadgePanel');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDelivery = document.getElementById('cartDelivery');
const cartTotal = document.getElementById('cartTotal');
const freeShipBar = document.getElementById('freeShipBar');
const freeShipText = document.getElementById('freeShipText');

// ─── HELPERS ────────────────────────────────────────────────────────────────
const fmt = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;

function showToast(msg, icon = '✓') {
    const tc = document.getElementById('toastContainer');
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span>${icon}</span>${msg}`;
    tc.appendChild(t);
    setTimeout(() => {
        t.classList.add('toast-out');
        t.addEventListener('animationend', () => t.remove());
    }, 2800);
}

// ─── PARTICLES ───────────────────────────────────────────────────────────────
function initParticles() {
    const container = document.getElementById('heroParticles');
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 3 + 1;
        p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      --dur:${6 + Math.random() * 8}s;
      --delay:${-Math.random() * 10}s;
      --op:${0.15 + Math.random() * 0.5};
    `;
        container.appendChild(p);
    }
}

// ─── BADGE HTML ───────────────────────────────────────────────────────────────
function badgeHTML(badges) {
    const map = {
        top: ['badge-top', '⭐ Mais Pedida'],
        gourmet: ['badge-gourmet', '✦ Gourmet'],
        autoral: ['badge-autoral', '◆ Autoral'],
        new: ['badge-new', '✦ Novidade'],
    };
    return badges.map(b => map[b] ? `<span class="badge ${map[b][0]}">${map[b][1]}</span>` : '').join('');
}

// ─── RENDER PRODUCTS ─────────────────────────────────────────────────────────
function renderProducts(category = 'all') {
    productsGrid.innerHTML = '';
    const filtered = products.filter(p =>
        (category === 'all' || p.category === category)
    );

    filtered.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = `product-card${p.enabled ? '' : ' disabled'}`;
        card.dataset.id = p.id;
        card.style.transitionDelay = `${idx * 60}ms`;

        card.innerHTML = `
      <div class="card-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80'" />
        <div class="card-shine"></div>
        <div class="card-badges">${badgeHTML(p.badges)}</div>
      </div>
      <div class="card-body">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-suggestion">${p.suggestion}</div>
        <div class="card-footer">
          <div class="card-price-wrap">
            ${p.oldPrice ? `<span class="card-price-old">${fmt(p.oldPrice)}</span>` : ''}
            <div class="card-price">${fmt(p.price)}</div>
          </div>
          <button class="btn-add" data-id="${p.id}" id="btn-add-${p.id}" aria-label="Adicionar ${p.name}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Adicionar
          </button>
        </div>
      </div>
    `;

        productsGrid.appendChild(card);

        // Intersection Observer for scroll animation
        setTimeout(() => {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        obs.unobserve(e.target);
                    }
                });
            }, { threshold: 0.1 });
            obs.observe(card);
        }, 50);
    });

    // Event delegation for add buttons
    productsGrid.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            if (product && product.enabled) triggerUpsell(product);
        });
    });
}

// ─── CATEGORIES ──────────────────────────────────────────────────────────────
document.getElementById('categoryPills').addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.category;
    renderProducts(activeCategory);
});

// ─── UPSELL SYSTEM ────────────────────────────────────────────────────────────
const UPSELL_DATA = {
    border: {
        title: "Escolha sua borda! 🍕",
        options: [
            { icon: '🧀', name: 'Borda de Catupiry', desc: 'Cremosa e irresistível', price: 8.00, savings: null, id: 'b1' },
            { icon: '🔥', name: 'Borda de Cheddar', desc: 'Derretido e encorpado', price: 8.00, savings: null, id: 'b2' },
            { icon: '✨', name: 'Borda de Cream Cheese', desc: 'Suave e aveludado', price: 9.00, savings: null, id: 'b3' },
        ]
    },
    size: {
        title: "Que tal um tamanho maior? 📏",
        options: [
            { icon: '📐', name: 'Tamanho Médio', desc: '8 fatias — perfeito pra 2 pessoas', price: 0, savings: null, id: 's1', default: true },
            { icon: '🔝', name: 'Tamanho Grande', desc: '12 fatias — economize no pedaço', price: 15.00, savings: 'Economize R$ 12 vs. 2 médias', id: 's2' },
            { icon: '👑', name: 'Tamanho Família', desc: '16 fatias — festa completa!', price: 25.00, savings: 'Economize R$ 20 vs. tamanhos médios', id: 's3' },
        ]
    },
    combo: {
        title: "Monte seu combo! 🎉",
        options: [
            { icon: '🍺', name: 'Combo + Cerveja Artesanal', desc: 'Cerveja IPA 500ml gelada', price: 10.00, savings: 'Économie de R$ 8,90', id: 'c1' },
            { icon: '🍷', name: 'Combo + Vinho da Casa', desc: 'Taça de vinho Malbec selecionado', price: 22.00, savings: 'Économie de R$ 26,90', id: 'c2' },
            { icon: '🥤', name: 'Combo + Milkshake Artesanal', desc: 'Milkshake de sua escolha', price: 14.00, savings: 'Économie de R$ 8,90', id: 'c3' },
        ]
    }
};

function triggerUpsell(product) {
    pendingCartItem = product;
    selectedUpsell = null;

    if (!product.upsell) {
        addToCart(product);
        return;
    }

    const data = UPSELL_DATA[product.upsell];
    const modal = document.getElementById('upsellModal');
    const title = document.getElementById('upsellTitle');
    const content = document.getElementById('upsellContent');

    title.textContent = data.title;
    content.innerHTML = data.options.map(opt => `
    <div class="upsell-option${opt.default ? ' selected' : ''}" data-upsell-id="${opt.id}" data-price="${opt.price}">
      <div class="upsell-opt-icon">${opt.icon}</div>
      <div class="upsell-opt-info">
        <div class="upsell-opt-name">${opt.name}</div>
        <div class="upsell-opt-desc">${opt.desc}</div>
      </div>
      <div class="upsell-opt-price">
        ${opt.price === 0 ? '<span style="color:var(--text-muted)">incluído</span>' : '+' + fmt(opt.price)}
        ${opt.savings ? `<span class="upsell-savings">↓ ${opt.savings}</span>` : ''}
      </div>
    </div>
  `).join('');

    // Select default
    const defaultOpt = data.options.find(o => o.default);
    if (defaultOpt) selectedUpsell = defaultOpt;

    // Click to select
    content.querySelectorAll('.upsell-option').forEach(el => {
        el.addEventListener('click', () => {
            content.querySelectorAll('.upsell-option').forEach(o => o.classList.remove('selected'));
            el.classList.add('selected');
            const optId = el.dataset.upsellId;
            selectedUpsell = data.options.find(o => o.id === optId);
        });
    });

    modal.classList.add('open');
}

document.getElementById('upsellSkip').addEventListener('click', () => {
    if (pendingCartItem) addToCart(pendingCartItem);
    document.getElementById('upsellModal').classList.remove('open');
});

document.getElementById('upsellConfirm').addEventListener('click', () => {
    if (pendingCartItem) {
        addToCart(pendingCartItem, selectedUpsell);
    }
    document.getElementById('upsellModal').classList.remove('open');
});

document.getElementById('upsellClose').addEventListener('click', () => {
    document.getElementById('upsellModal').classList.remove('open');
});

// ─── CART LOGIC ───────────────────────────────────────────────────────────────
function addToCart(product, upsell = null) {
    const extraPrice = upsell && upsell.price > 0 ? upsell.price : 0;
    const extraLabel = upsell && upsell.price > 0 ? upsell.name : null;
    const totalPrice = product.price + extraPrice;

    const existing = cart.find(i =>
        i.id === product.id &&
        i.extraLabel === extraLabel
    );

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: totalPrice,
            basePrice: product.price,
            extraPrice,
            extraLabel,
            image: product.image,
            qty: 1
        });
    }

    updateCartUI();
    openCart();
    showToast(`${product.name} adicionado!`, '🍕');
}

function updateCartUI() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const deliveryFee = subtotal >= 60 ? 0 : 8;
    const total = subtotal + deliveryFee;
    const freeAt = 60;
    const pct = Math.min((subtotal / freeAt) * 100, 100);

    // Badges
    [cartBadge, cartBadgePanel].forEach(el => {
        el.textContent = totalQty;
        el.style.display = totalQty ? 'flex' : 'none';
    });

    // Free ship bar
    freeShipBar.style.width = pct + '%';
    if (subtotal >= freeAt) {
        freeShipText.innerHTML = '🎉 Você ganhou <strong>frete grátis</strong>!';
        freeShipBar.style.background = 'linear-gradient(90deg,#22c55e,#16a34a)';
    } else {
        const remaining = freeAt - subtotal;
        freeShipText.innerHTML = `Adicione <strong>${fmt(remaining)}</strong> para frete grátis 🚀`;
        freeShipBar.style.background = 'linear-gradient(90deg, var(--wine-light), var(--gold))';
    }

    // Summary
    cartSubtotal.textContent = fmt(subtotal);
    cartDelivery.textContent = deliveryFee === 0 ? 'Grátis 🎉' : fmt(deliveryFee);
    cartTotal.textContent = fmt(total);

    // Items list
    if (cart.length === 0) {
        cartEmpty.style.display = 'flex';
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';
    }

    renderCartItems();
}

function renderCartItems() {
    // Remove existing items (but not empty div)
    const existing = cartItems.querySelectorAll('.cart-item');
    existing.forEach(el => el.remove());

    cart.forEach((item, idx) => {
        const el = document.createElement('div');
        el.className = 'cart-item';
        el.dataset.idx = idx;
        el.innerHTML = `
      <img class="ci-img" src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80'" />
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        ${item.extraLabel ? `<div class="ci-extras">+ ${item.extraLabel}</div>` : ''}
        <div class="ci-price">${fmt(item.price)}</div>
      </div>
      <div class="ci-controls">
        <button class="ci-btn" data-action="dec" data-idx="${idx}" aria-label="Diminuir">−</button>
        <span class="ci-qty">${item.qty}</span>
        <button class="ci-btn" data-action="inc" data-idx="${idx}" aria-label="Aumentar">+</button>
      </div>
    `;
        cartItems.appendChild(el);
    });

    cartItems.querySelectorAll('.ci-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.idx);
            const action = btn.dataset.action;
            if (action === 'inc') {
                cart[idx].qty++;
            } else {
                cart[idx].qty--;
                if (cart[idx].qty <= 0) cart.splice(idx, 1);
            }
            updateCartUI();
        });
    });
}

function openCart() {
    cartPanel.classList.add('open');
    cartBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartPanel.classList.remove('open');
    cartBackdrop.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('cartFloat').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartBackdrop').addEventListener('click', closeCart);

document.getElementById('btnCheckout').addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('Redirecionando para o pedido... 🚀', '✓');
    setTimeout(() => {
        alert(`🍕 Pedido enviado!\n\nTotal: ${cartTotal.textContent}\n\nEm breve entraremos em contato via WhatsApp. Obrigado, Morango & Alecrim! ❤️`);
    }, 800);
});

// ─── ADMIN SYSTEM ─────────────────────────────────────────────────────────────
const ADMIN_PASS = '0402';
let adminUnlocked = false;

document.getElementById('gearBtn').addEventListener('click', () => {
    if (adminUnlocked) {
        openAdminPanel();
    } else {
        document.getElementById('passwordModal').classList.add('open');
        document.getElementById('passwordInput').value = '';
        document.getElementById('modalError').textContent = '';
        setTimeout(() => document.getElementById('passwordInput').focus(), 300);
    }
});

document.getElementById('modalCancel').addEventListener('click', () => {
    document.getElementById('passwordModal').classList.remove('open');
});

document.getElementById('modalConfirm').addEventListener('click', checkPassword);
document.getElementById('passwordInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkPassword();
});

function checkPassword() {
    const val = document.getElementById('passwordInput').value;
    const err = document.getElementById('modalError');
    if (val === ADMIN_PASS) {
        adminUnlocked = true;
        document.getElementById('passwordModal').classList.remove('open');
        setTimeout(openAdminPanel, 200);
    } else {
        err.textContent = 'Senha incorreta. Tente novamente.';
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').style.borderColor = '#e05';
        setTimeout(() => {
            document.getElementById('passwordInput').style.borderColor = '';
        }, 1000);
    }
}

function openAdminPanel() {
    const panel = document.getElementById('adminPanel');
    const content = document.getElementById('adminContent');

    panel.classList.add('open');
    renderAdminProducts(content);

    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (tab.dataset.tab === 'products') {
                renderAdminProducts(content);
            } else {
                renderAdminNew(content);
            }
        });
    });
}

document.getElementById('adminClose').addEventListener('click', () => {
    document.getElementById('adminPanel').classList.remove('open');
});

function renderAdminProducts(container) {
    container.innerHTML = products.map(p => `
    <div class="admin-product-row" data-id="${p.id}">
      <img class="admin-prod-img" src="${p.image}" alt="${p.name}" onerror="this.src='https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80'" />
      <div class="admin-prod-info">
        <div class="admin-prod-name">${p.name}</div>
        <div class="admin-prod-price">${fmt(p.price)}</div>
      </div>
      <div class="admin-prod-actions">
        <button class="admin-action-btn" data-action="edit" data-id="${p.id}" id="btn-edit-${p.id}">✏️ Editar</button>
        <button class="admin-action-btn ${p.enabled ? 'toggle-off' : ''}" data-action="toggle" data-id="${p.id}" id="btn-toggle-${p.id}">${p.enabled ? '🔴 Desativar' : '🟢 Ativar'}</button>
      </div>
    </div>
  `).join('');

    container.querySelectorAll('[data-action="toggle"]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const prod = products.find(p => p.id === id);
            prod.enabled = !prod.enabled;
            renderProducts(activeCategory);
            renderAdminProducts(container);
            showToast(`${prod.name} ${prod.enabled ? 'ativado' : 'desativado'}`, prod.enabled ? '✓' : '⚠');
        });
    });

    container.querySelectorAll('[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            openEditProduct(id, container);
        });
    });
}

function openEditProduct(id, container) {
    const prod = products.find(p => p.id === id);
    container.innerHTML = `
    <button class="admin-action-btn" id="backToList" style="margin-bottom:14px;">← Voltar</button>
    <div class="admin-form">
      <div>
        <label>Nome do produto</label>
        <input type="text" id="editName" value="${prod.name}" />
      </div>
      <div>
        <label>Descrição sensorial</label>
        <textarea id="editDesc">${prod.description}</textarea>
      </div>
      <div>
        <label>Sugestão / upsell automático</label>
        <textarea id="editSuggestion">${prod.suggestion}</textarea>
      </div>
      <div>
        <label>Preço (R$)</label>
        <input type="number" id="editPrice" value="${prod.price}" step="0.01" />
      </div>
      <div>
        <label>Preço antigo (deixe 0 para não mostrar)</label>
        <input type="number" id="editOldPrice" value="${prod.oldPrice || 0}" step="0.01" />
      </div>
      <div>
        <label>URL da imagem</label>
        <input type="text" id="editImage" value="${prod.image}" />
      </div>
      <div>
        <label>Categoria</label>
        <select id="editCategory">
          <option value="top" ${prod.category === 'top' ? 'selected' : ''}>Mais Pedidas</option>
          <option value="gourmet" ${prod.category === 'gourmet' ? 'selected' : ''}>Experiência Gourmet</option>
          <option value="autoral" ${prod.category === 'autoral' ? 'selected' : ''}>Sabores Autorais</option>
          <option value="bebidas" ${prod.category === 'bebidas' ? 'selected' : ''}>Bebidas</option>
        </select>
      </div>
      <button class="btn-admin-save" id="saveEdit">💾 Salvar Alterações</button>
    </div>
  `;

    document.getElementById('backToList').addEventListener('click', () => {
        renderAdminProducts(container);
    });

    document.getElementById('saveEdit').addEventListener('click', () => {
        prod.name = document.getElementById('editName').value;
        prod.description = document.getElementById('editDesc').value;
        prod.suggestion = document.getElementById('editSuggestion').value;
        prod.price = parseFloat(document.getElementById('editPrice').value) || prod.price;
        const oldP = parseFloat(document.getElementById('editOldPrice').value);
        prod.oldPrice = oldP > 0 ? oldP : null;
        prod.image = document.getElementById('editImage').value;
        prod.category = document.getElementById('editCategory').value;

        renderProducts(activeCategory);
        renderAdminProducts(container);
        showToast(`${prod.name} atualizado!`, '✓');
    });
}

function renderAdminNew(container) {
    container.innerHTML = `
    <div class="admin-form">
      <div>
        <label>Nome do produto</label>
        <input type="text" id="newName" placeholder="Ex: Pizza de Figo com Gorgonzola" />
      </div>
      <div>
        <label>Descrição sensorial</label>
        <textarea id="newDesc" placeholder="Descreva a experiência sensorial..."></textarea>
      </div>
      <div>
        <label>Sugestão automática</label>
        <textarea id="newSuggestion" placeholder="🍷 Harmoniza perfeitamente com..."></textarea>
      </div>
      <div>
        <label>Preço (R$)</label>
        <input type="number" id="newPrice" placeholder="0.00" step="0.01" />
      </div>
      <div>
        <label>URL da imagem</label>
        <input type="text" id="newImage" placeholder="https://..." />
      </div>
      <div>
        <label>Categoria</label>
        <select id="newCategory">
          <option value="top">Mais Pedidas</option>
          <option value="gourmet">Experiência Gourmet</option>
          <option value="autoral">Sabores Autorais</option>
          <option value="bebidas">Bebidas</option>
        </select>
      </div>
      <div>
        <label>Tipo de Upsell</label>
        <select id="newUpsell">
          <option value="">Nenhum</option>
          <option value="border">Upgrade de Borda</option>
          <option value="size">Tamanho Maior</option>
          <option value="combo">Combo Pizza+Bebida</option>
        </select>
      </div>
      <div>
        <label>Badges</label>
        <div style="display:flex;gap:10px;flex-wrap:wrap;padding:8px 0">
          <label style="display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-size:13px;color:var(--text-sub)">
            <input type="checkbox" id="badgeTop" /> ⭐ Mais Pedida
          </label>
          <label style="display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-size:13px;color:var(--text-sub)">
            <input type="checkbox" id="badgeGourmet" /> ✦ Gourmet
          </label>
          <label style="display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-size:13px;color:var(--text-sub)">
            <input type="checkbox" id="badgeAutoral" /> ◆ Autoral
          </label>
          <label style="display:flex;align-items:center;gap:6px;text-transform:none;letter-spacing:0;font-size:13px;color:var(--text-sub)">
            <input type="checkbox" id="badgeNew" /> ✦ Novidade
          </label>
        </div>
      </div>
      <button class="btn-admin-save" id="saveNew">✚ Criar Produto</button>
    </div>
  `;

    document.getElementById('saveNew').addEventListener('click', () => {
        const name = document.getElementById('newName').value.trim();
        const price = parseFloat(document.getElementById('newPrice').value);
        if (!name || !price) {
            showToast('Preencha nome e preço!', '⚠');
            return;
        }

        const badges = [];
        if (document.getElementById('badgeTop').checked) badges.push('top');
        if (document.getElementById('badgeGourmet').checked) badges.push('gourmet');
        if (document.getElementById('badgeAutoral').checked) badges.push('autoral');
        if (document.getElementById('badgeNew').checked) badges.push('new');

        const newId = Math.max(...products.map(p => p.id)) + 1;
        products.push({
            id: newId,
            name,
            category: document.getElementById('newCategory').value,
            price,
            oldPrice: null,
            image: document.getElementById('newImage').value || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
            description: document.getElementById('newDesc').value,
            suggestion: document.getElementById('newSuggestion').value,
            badges,
            enabled: true,
            upsell: document.getElementById('newUpsell').value || null,
        });

        renderProducts(activeCategory);
        showToast(`${name} criado com sucesso!`, '✓');

        // Reset form
        document.getElementById('newName').value = '';
        document.getElementById('newDesc').value = '';
        document.getElementById('newSuggestion').value = '';
        document.getElementById('newPrice').value = '';
        document.getElementById('newImage').value = '';
    });
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
initParticles();
renderProducts();
updateCartUI();

// Smooth scroll for hero CTA
document.getElementById('btnExplorar').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('cardapio').scrollIntoView({ behavior: 'smooth' });
});
