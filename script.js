const productsData = [
    { id: 1, name: "Trionda 2026 Pro", category: "wc", price: 12999, desc: "النسخة الأصلية لبطولة كأس العالم 2026 المزودة بمستشعر حركة ذكي.", fill: "#ffffff", stroke: "#ef4444" },
    { id: 2, name: "Trionda Match Replica", category: "wc", price: 3399, desc: "نسخة الجماهير والمباريات الودية مطابقة للشكل الحقيقي تماماً.", fill: "#ffffff", stroke: "#3b82f6" },
    { id: 3, name: "Trionda Training", category: "wc", price: 2599, desc: "كرة تدريب فائقة المقاومة والتحمل لجميع الملاعب المصرّحة.", fill: "#f8fafc", stroke: "#22c55e" },
    { id: 4, name: "Trionda Mini", category: "wc", price: 1199, desc: "كرة مصغرة مخصصة لتدريب مهارات التحكم والاحتفاظ بالتذكار.", fill: "#cbd5e1", stroke: "#eab308" },
    { id: 5, name: "T-Model 1930", category: "history", price: 4500, desc: "محاكاة تاريخية لأول كرة لعب بها نهائي المنديال بالأوروغواي.", fill: "#78350f", stroke: "#451a03" },
    { id: 6, name: "Duplo T 1950", category: "history", price: 3800, desc: "النسخة التاريخية الشهيرة لمونديال البرازيل بدون أربطة خارجية.", fill: "#b45309", stroke: "#78350f" },
    { id: 7, name: "Telstar 1970", category: "history", price: 5200, desc: "التصميم الأيقوني الكلاسيكي ذو الـ 32 لوح بالأبيض والأسود.", fill: "#ffffff", stroke: "#000000" },
    { id: 8, name: "Tango 1978", category: "history", price: 4100, desc: "كرة مونديال الأرجنتين الشهيرة بالتصميم الثلاثي الهندسي الجذاب.", fill: "#f1f5f9", stroke: "#1e293b" },
    { id: 9, name: "Azteca 1986", category: "history", price: 4300, desc: "أول كرة مصنوعة بالكامل من المواد الصناعية في مونديال المكسيك.", fill: "#ffffff", stroke: "#475569" },
    { id: 10, name: "Questra 1994", category: "history", price: 3900, desc: "الكرة الرسمية لمونديال الولايات المتحدة مستوحاة من الفضاء الخارجي.", fill: "#f8fafc", stroke: "#3b82f6" },
    { id: 11, name: "Tricolore 1998", category: "history", price: 4800, desc: "النسخة الفرنسية الفاخرة وأول كرة يضاف لها الألوان في المونديال.", fill: "#ffffff", stroke: "#ef4444" },
    { id: 12, name: "Fevernova 2002", category: "history", price: 5500, desc: "التصميم الثوري الآسيوي لبطولة كوريا واليابان بألوان ذهبية وحمراء.", fill: "#fef08a", stroke: "#dc2626" },
    { id: 13, name: "Teamgeist 2006", category: "history", price: 6200, desc: "تصميم الألواح المبتكر لمونديال ألمانيا الذي غير شكل الكرة للأبد.", fill: "#e2e8f0", stroke: "#94a3b8" },
    { id: 14, name: "Jabulani 2010", category: "history", price: 7500, desc: "الكرة الأكثر جدلاً وسرعة في جنوب إفريقيا بتصميمها الدائري التام.", fill: "#ffffff", stroke: "#eab308" },
    { id: 15, name: "Brazuca 2014", category: "history", price: 6800, desc: "النسخة البرازيلية الملونة بالكامل بخطوط انسيابية مذهلة.", fill: "#ffffff", stroke: "#ec4899" },
    { id: 16, name: "Al Rihla 2022", category: "history", price: 8200, desc: "كرة مونديال قطر المتميزة بالسرعة والاستقرار الهوائي المثالي.", fill: "#f0fdfa", stroke: "#06b6d4" },
    { id: 17, name: "Nike Flight Premium", category: "leagues", price: 7400, desc: "الكرة الرسمية للدوري الإنجليزي الممتاز بتقنية الأخاديد الديناميكية.", fill: "#ffffff", stroke: "#a855f7" },
    { id: 18, name: "Puma Orbita La Liga", category: "leagues", price: 6900, desc: "الكرة الرسمية المعتمدة للدوري الإسباني الممتاز.", fill: "#ffffff", stroke: "#f97316" },
    { id: 19, name: "Futsal Pro Low-Rebound", category: "leagues", price: 2100, desc: "كرة خماسي ثقيلة مخصصة للصوالات والملاعب المغطاة والترتان.", fill: "#e2e8f0", stroke: "#22c55e" },
    { id: 20, name: "Neon Glow Street", category: "leagues", price: 1400, desc: "كرة قدم عاكسة ومضيئة مخصصة للملاعب الليلية والشوارع.", fill: "#adff2f", stroke: "#0f172a" }
];

let cart = [];
let selectedShippingCost = 0;

function renderProducts(filter = "all") {
    const container = document.getElementById("products-container");
    container.innerHTML = "";
    const filtered = filter === "all" ? productsData : productsData.filter(p => p.category === filter);

    filtered.forEach(product => {
        const isWc = product.category === 'wc' ? 'wc-item' : '';
        const card = document.createElement("div");
        card.className = `product-card ${isWc}`;
        card.innerHTML = `
            <span class="product-tag">${product.category === 'wc' ? 'كأس العالم 2026' : product.category === 'history' ? 'إرث كروي' : 'دوريات وملاعب'}</span>
            <div class="card-ball-visual">
                <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="40" fill="${product.fill}" stroke="#334155" stroke-width="1"/>
                    <path d="M 25 30 Q 50 50 75 30 M 25 70 Q 50 50 75 70 M 50 10 L 50 90" fill="none" stroke="${product.stroke}" stroke-width="2"/>
                    <circle cx="50" cy="50" r="3" fill="${product.stroke}"/>
                </svg>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.desc}</p>
            </div>
            <div class="card-footer">
                <span class="price">${product.price.toLocaleString('ar-EG')} ج.م</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})"><i class="fa-solid fa-plus"></i></button>
            </div>
        `;
        container.appendChild(card);
    });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        renderProducts(e.target.dataset.filter);
    });
});

window.addToCart = function(id) {
    const item = productsData.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
    document.getElementById("cart-sidebar").classList.add("open");
}

window.removeItem = function(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cart-count").innerText = cart.length;
    const container = document.getElementById("cart-items-container");
    const summaryContainer = document.getElementById("summary-items");
    container.innerHTML = "";
    summaryContainer.innerHTML = "";

    if(cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-msg">العربة فارغة حالياً.. أضف بعض الكرات!</div>';
        summaryContainer.innerHTML = '<p style="color: #64748b; text-align: center;">العربة فارغة، الرجاء إضافة الكرات أولاً.</p>';
        document.getElementById("cart-total-price").innerText = "0 ج.م";
        calculateFinalInvoice(0);
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        subtotal += item.price;
        const row = document.createElement("div");
        row.className = "cart-item-row";
        row.innerHTML = `
            <div class="cart-item-info"><h4>${item.name}</h4><span>${item.price.toLocaleString('ar-EG')} ج.م</span></div>
            <button class="remove-item-btn" onclick="removeItem(${index})"><i class="fa-solid fa-trash-can"></i></button>
        `;
        container.appendChild(row);

        const sumLine = document.createElement("div");
        sumLine.className = "summary-item-line";
        sumLine.innerHTML = `<span>${item.name}</span><span>${item.price.toLocaleString('ar-EG')} ج.م</span>`;
        summaryContainer.appendChild(sumLine);
    });

    document.getElementById("cart-total-price").innerText = `${subtotal.toLocaleString('ar-EG')} ج.م`;
    calculateFinalInvoice(subtotal);
}

function calculateFinalInvoice(subtotal) {
    document.getElementById("subtotal-val").innerText = `${subtotal.toLocaleString('ar-EG')} ج.م`;
    document.getElementById("shipping-val").innerText = `${selectedShippingCost.toLocaleString('ar-EG')} ج.م`;
    const finalTotal = subtotal + selectedShippingCost;
    document.getElementById("final-total-val").innerText = `${finalTotal.toLocaleString('ar-EG')} ج.م`;
}

document.getElementById("governorate").addEventListener("change", (e) => {
    const val = e.target.value;
    if(val === "cairo" || val === "giza") selectedShippingCost = 50;
    else if(val === "alex" || val === "mansoura" || val === "tanta") selectedShippingCost = 80;
    else selectedShippingCost = 0;
    updateCartUI();
});

document.getElementById("cart-toggle").addEventListener("click", () => document.getElementById("cart-sidebar").classList.toggle("open"));
document.getElementById("cart-close").addEventListener("click", () => document.getElementById("cart-sidebar").classList.remove("open"));
document.getElementById("go-to-checkout").addEventListener("click", () => document.getElementById("cart-sidebar").classList.remove("open"));

document.querySelectorAll('input[name="payment_opt"]').forEach(radio => {
    radio.addEventListener("change", (e) => {
        document.querySelectorAll(".payment-method-card").forEach(c => c.classList.remove("active"));
        e.target.closest(".payment-method-card").classList.add("active");
        const ccFields = document.getElementById("credit-card-fields");
        if(e.target.value === "card") ccFields.classList.add("show");
        else ccFields.classList.remove("show");
    });
});

document.getElementById("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if(cart.length === 0) { alert("خطأ: يرجى إضافة كورة واحدة على الأقل!"); return; }
    const randId = Math.floor(100000 + Math.random() * 900000);
    document.getElementById("rand-order-id").innerText = randId;
    const fullname = document.getElementById("fullname").value;
    document.getElementById("success-msg-text").innerText = `شكراً لك يا كابتن ${fullname}، تم استلام بياناتك وتأكيد عملية الشراء وجاري شحن طلبك فوراً.`;
    document.getElementById("success-modal").classList.add("show");
});

document.getElementById("close-modal-btn").addEventListener("click", () => {
    document.getElementById("success-modal").classList.remove("show");
    cart = [];
    document.getElementById("order-form").reset();
    document.getElementById("credit-card-fields").classList.remove("show");
    document.querySelectorAll(".payment-method-card").forEach(c => c.classList.remove("active"));
    document.querySelectorAll(".payment-method-card")[0].classList.add("active");
    selectedShippingCost = 0;
    updateCartUI();
});

renderProducts();