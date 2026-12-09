// ==========================================================
// ANIME HAVEN - APP
// Needs data.js to be loaded first (see the <script> tags).
// ==========================================================
(function () {
    "use strict";

    const CART_KEY = "animeHavenCart";

    // Shown when a photo file is missing, so the layout never breaks
    const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">' +
        '<rect width="600" height="750" fill="#eceef1"/>' +
        '<text x="300" y="380" font-family="sans-serif" font-size="22" fill="#8a929e" text-anchor="middle">Photo coming soon</text>' +
        '</svg>'
    );


    // ------------------------------------------------------
    // HELPERS
    // ------------------------------------------------------

    function peso(amount) {
        return "₱" + amount.toLocaleString("en-PH");
    }

    function findProduct(id) {
        return PRODUCTS.find(function (p) { return p.id === id; });
    }

    function findSeries(id) {
        return SERIES.find(function (s) { return s.id === id; });
    }

    function discountOf(product) {
        if (product.oldPrice > product.price) {
            return Math.round((1 - product.price / product.oldPrice) * 100);
        }
        return 0;
    }

    // Small helper that builds an element without using innerHTML
    function el(tag, props) {
        const node = document.createElement(tag);
        const attrs = props || {};

        Object.keys(attrs).forEach(function (key) {
            const value = attrs[key];
            if (key === "class") {
                node.className = value;
            } else if (key === "text") {
                node.textContent = value;
            } else if (key.indexOf("on") === 0) {
                node.addEventListener(key.slice(2), value);
            } else {
                node.setAttribute(key, value);
            }
        });

        for (let i = 2; i < arguments.length; i++) {
            const child = arguments[i];
            if (child !== null && child !== undefined && child !== false) {
                node.append(child);
            }
        }
        return node;
    }

    function setImageSource(img, src) {
        delete img.dataset.failed;
        img.src = encodeURI(src);
    }

    // An <img> that swaps to a placeholder if the file is missing
    function picture(src, alt) {
        const img = el("img", { alt: alt || "", loading: "lazy" });
        img.addEventListener("error", function () {
            if (img.dataset.failed) { return; }
            img.dataset.failed = "1";
            img.src = FALLBACK_IMG;
        });
        setImageSource(img, src);
        return img;
    }

    function notFound(title, message, href, label) {
        return el("div", { class: "empty" },
            el("h1", { class: "page-title", text: title }),
            el("p", { class: "muted", text: message }),
            el("a", { class: "btn", href: href, text: label })
        );
    }

    function priceRow(product, big) {
        const d = discountOf(product);
        return el("div", { class: "price-row" },
            el("span", { class: big ? "price price-big" : "price", text: peso(product.price) }),
            d ? el("span", { class: "price-old", text: peso(product.oldPrice) }) : null,
            d ? el("span", { class: "discount", text: "-" + d + "%" }) : null
        );
    }


    // ------------------------------------------------------
    // CART (saved in the browser with localStorage)
    // ------------------------------------------------------

    let memoryCart = []; // used only if localStorage is blocked

    function clampQty(value) {
        const n = parseInt(value, 10);
        if (isNaN(n) || n < 1) { return 1; }
        return Math.min(n, 99);
    }

    function readCart() {
        let raw = null;
        try {
            raw = localStorage.getItem(CART_KEY);
        } catch (error) {
            return memoryCart.slice();
        }

        try {
            const data = JSON.parse(raw || "[]");
            if (!Array.isArray(data)) { return []; }

            // Keep only items that still exist in data.js
            return data
                .filter(function (item) { return item && findProduct(item.id); })
                .map(function (item) { return { id: item.id, qty: clampQty(item.qty) }; });
        } catch (error) {
            return [];
        }
    }

    function writeCart(cart) {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
        } catch (error) {
            memoryCart = cart.slice();
        }
        updateBadge();
    }

    function addToCart(id, qty) {
        const cart = readCart();
        const existing = cart.find(function (item) { return item.id === id; });

        if (existing) {
            existing.qty = clampQty(existing.qty + qty);
        } else {
            cart.push({ id: id, qty: clampQty(qty) });
        }
        writeCart(cart);
    }

    function cartCount() {
        return readCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
    }

    function updateBadge() {
        const badge = document.getElementById("cart-count");
        const link = document.getElementById("cart-link");
        if (!badge || !link) { return; }

        const count = cartCount();
        badge.textContent = count;
        badge.hidden = count === 0;
        link.setAttribute("aria-label", count === 0 ? "Cart, empty" : "Cart, " + count + (count === 1 ? " item" : " items"));
    }

    let toastTimer;
    function showToast(message) {
        let toast = document.querySelector(".toast");
        if (!toast) {
            toast = el("div", { class: "toast", role: "status", "aria-live": "polite" });
            document.body.append(toast);
        }
        toast.textContent = message;
        requestAnimationFrame(function () { toast.classList.add("show"); });

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
    }


    // ------------------------------------------------------
    // SHARED HEADER AND FOOTER
    // ------------------------------------------------------

    function navLink(href, label, isCurrent) {
        const link = el("a", { href: href, text: label });
        if (isCurrent) { link.setAttribute("aria-current", "page"); }
        return link;
    }

    function renderChrome(page) {
        const header = document.getElementById("site-header");
        const footer = document.getElementById("site-footer");

        if (header) {
            header.className = "site-header";

            const cartLink = el("a", { href: "cart.html", id: "cart-link", "aria-label": "Cart, empty" },
                "Cart",
                el("span", { class: "badge", id: "cart-count", hidden: "" })
            );
            if (page === "cart") { cartLink.setAttribute("aria-current", "page"); }

            header.append(
                el("div", { class: "container nav" },
                    el("a", { class: "logo", href: "index.html", text: "AniVault" }),
                    el("nav", { "aria-label": "Main" },
                        navLink("index.html", "Home", page === "home"),
                        navLink("index.html#collections", "Collections", false),
                        navLink("about.html", "About", page === "about"),
                        cartLink
                    )
                )
            );
        }

        if (footer) {
            footer.className = "site-footer";
            footer.append(
                el("div", { class: "container footer-inner" },
                    el("p", { text: "© 2026 AniVault" }),
                    el("nav", { "aria-label": "Footer" },
                        el("a", { href: "index.html", text: "Home" }),
                        el("a", { href: "about.html", text: "About" }),
                        el("a", { href: "cart.html", text: "Cart" })
                    )
                )
            );
        }
    }


    // ------------------------------------------------------
    // REUSABLE TILES
    // ------------------------------------------------------

    function seriesTile(series) {
        const count = PRODUCTS.filter(function (p) { return p.series === series.id; }).length;

        return el("a", { class: "tile", href: "collection.html?series=" + encodeURIComponent(series.id) },
            el("div", { class: "tile-media" }, picture(series.cover, series.name)),
            el("h3", { class: "tile-title", text: series.name }),
            el("p", { class: "tile-meta", text: count + (count === 1 ? " figurine" : " figurines") })
        );
    }

    function productTile(product) {
        return el("a", { class: "tile", href: "product.html?id=" + encodeURIComponent(product.id) },
            el("div", { class: "tile-media" }, picture(product.images[0], product.name)),
            el("h3", { class: "tile-title", text: product.name }),
            priceRow(product, false)
        );
    }


    // ------------------------------------------------------
    // PAGE: HOME
    // ------------------------------------------------------

    function renderHome() {
        const hero = document.getElementById("hero-images");
        const seriesGrid = document.getElementById("series-grid");
        const featuredGrid = document.getElementById("featured-grid");

        if (hero) {
            HERO_IDS.forEach(function (id) {
                const product = findProduct(id);
                if (product) {
                    hero.append(el("div", { class: "hero-img" }, picture(product.images[0], "")));
                }
            });
        }

        if (seriesGrid) {
            SERIES.forEach(function (series) { seriesGrid.append(seriesTile(series)); });
        }

        if (featuredGrid) {
            FEATURED_IDS.forEach(function (id) {
                const product = findProduct(id);
                if (product) { featuredGrid.append(productTile(product)); }
            });
        }
    }


    // ------------------------------------------------------
    // PAGE: COLLECTION (collection.html?series=naruto)
    // ------------------------------------------------------

    function renderCollection() {
        const root = document.getElementById("collection");
        const series = findSeries(new URLSearchParams(window.location.search).get("series"));

        if (!series) {
            root.replaceChildren(notFound(
                "Collection not found",
                "We couldn't find that collection. Pick one from the home page.",
                "index.html#collections",
                "Browse collections"
            ));
            return;
        }

        document.title = series.name + " figurines | Anime Haven";

        const items = PRODUCTS.filter(function (p) { return p.series === series.id; });
        const grid = el("div", { class: "product-grid" });
        items.forEach(function (product) { grid.append(productTile(product)); });

        root.replaceChildren(
            el("div", { class: "page-head" },
                el("a", { class: "back", href: "index.html#collections", text: "All collections" }),
                el("h1", { class: "page-title", text: series.name }),
                el("p", { class: "lead", text: series.description })
            ),
            grid
        );
    }


    // ------------------------------------------------------
    // PAGE: PRODUCT (product.html?id=gojo)
    // ------------------------------------------------------

    function renderProduct() {
        const root = document.getElementById("product");
        const product = findProduct(new URLSearchParams(window.location.search).get("id"));

        if (!product) {
            root.replaceChildren(notFound(
                "Figurine not found",
                "We couldn't find that figurine. It may have been removed.",
                "index.html#collections",
                "Browse collections"
            ));
            return;
        }

        const series = findSeries(product.series);
        document.title = product.name + " | Anime Haven";

        // ----- Gallery -----
        const mainImage = picture(product.images[0], product.name);
        const gallery = el("div", { class: "gallery" },
            el("div", { class: "main-image" }, mainImage)
        );

        if (product.images.length > 1) {
            const thumbs = el("div", { class: "thumbs" });

            product.images.forEach(function (src, index) {
                const thumbImage = picture(src, "");
                const button = el("button", {
                    type: "button",
                    class: "thumb",
                    "aria-label": "Show photo " + (index + 1)
                }, thumbImage);

                if (index === 0) { button.setAttribute("aria-current", "true"); }

                // Remove thumbnails whose photo file is missing
                if (index > 0) {
                    thumbImage.addEventListener("error", function () { button.remove(); });
                }

                button.addEventListener("click", function () {
                    setImageSource(mainImage, src);
                    thumbs.querySelectorAll(".thumb").forEach(function (t) { t.removeAttribute("aria-current"); });
                    button.setAttribute("aria-current", "true");
                });

                thumbs.append(button);
            });

            gallery.append(thumbs);
        }

        // ----- Quantity -----
        let quantity = 1;
        const quantityLabel = el("span", { class: "qty-value", text: "1", "aria-live": "polite" });

        const minus = el("button", { type: "button", "aria-label": "Decrease quantity", text: "−" });
        const plus = el("button", { type: "button", "aria-label": "Increase quantity", text: "+" });

        function refreshQuantity() {
            quantityLabel.textContent = quantity;
            minus.disabled = quantity <= 1;
            plus.disabled = quantity >= 99;
        }

        minus.addEventListener("click", function () {
            if (quantity > 1) { quantity--; refreshQuantity(); }
        });
        plus.addEventListener("click", function () {
            if (quantity < 99) { quantity++; refreshQuantity(); }
        });
        refreshQuantity();

        // ----- Add to cart -----
        let resetTimer;
        const addButton = el("button", { type: "button", class: "btn", text: "Add to cart" });

        addButton.addEventListener("click", function () {
            addToCart(product.id, quantity);
            showToast("Added " + quantity + " × " + product.name + " to your cart");

            addButton.textContent = "Added";
            clearTimeout(resetTimer);
            resetTimer = setTimeout(function () { addButton.textContent = "Add to cart"; }, 1400);
        });

        // ----- Information -----
        const info = el("div", { class: "info" },
            el("a", { class: "back", href: "collection.html?series=" + encodeURIComponent(product.series), text: series ? series.name : "Back" }),
            el("h1", { class: "page-title", text: product.name }),
            el("p", { class: "rating", text: "★ " + product.rating.toFixed(1) + " (" + product.reviews + " reviews)" }),
            priceRow(product, true),
            el("p", { class: "lead", text: product.description }),
            el("dl", { class: "facts" },
                el("div", {}, el("dt", { text: "Shipping" }), el("dd", { text: "Free shipping, delivered in 3-5 days." })),
                el("div", {}, el("dt", { text: "Returns" }), el("dd", { text: "Free and easy returns." }))
            ),
            el("div", { class: "buy-row" },
                el("div", { class: "qty" }, minus, quantityLabel, plus),
                addButton
            ),
            el("a", { class: "text-link", href: "cart.html", text: "View cart" })
        );

        root.replaceChildren(el("div", { class: "product" }, gallery, info));
    }


    // ------------------------------------------------------
    // PAGE: CART
    // ------------------------------------------------------

    function changeQuantity(id, change) {
        const cart = readCart();
        const item = cart.find(function (i) { return i.id === id; });
        if (!item) { return; }

        item.qty = clampQty(item.qty + change);
        writeCart(cart);
        renderCart();
    }

    function removeItem(id) {
        writeCart(readCart().filter(function (i) { return i.id !== id; }));
        renderCart();
    }

    function renderCart() {
        const root = document.getElementById("cart");
        const cart = readCart();

        if (cart.length === 0) {
            root.replaceChildren(
                el("h1", { class: "page-title", text: "Your cart" }),
                el("div", { class: "empty" },
                    el("p", { class: "muted", text: "Your cart is empty. Add a figurine and it will show up here." }),
                    el("a", { class: "btn", href: "index.html#collections", text: "Browse collections" })
                )
            );
            return;
        }

        const list = el("div", { class: "cart-list" });
        let subtotal = 0;
        let itemCount = 0;

        cart.forEach(function (item) {
            const product = findProduct(item.id);
            const lineTotal = product.price * item.qty;
            const series = findSeries(product.series);
            subtotal += lineTotal;
            itemCount += item.qty;

            const minus = el("button", { type: "button", "aria-label": "Decrease quantity of " + product.name, text: "−" });
            const plus = el("button", { type: "button", "aria-label": "Increase quantity of " + product.name, text: "+" });
            minus.disabled = item.qty <= 1;
            plus.disabled = item.qty >= 99;
            minus.addEventListener("click", function () { changeQuantity(item.id, -1); });
            plus.addEventListener("click", function () { changeQuantity(item.id, 1); });

            list.append(
                el("article", { class: "cart-item" },
                    el("a", { class: "cart-thumb", href: "product.html?id=" + encodeURIComponent(product.id) },
                        picture(product.images[0], product.name)
                    ),
                    el("div", { class: "cart-info" },
                        el("h3", {}, el("a", { href: "product.html?id=" + encodeURIComponent(product.id), text: product.name })),
                        el("p", { class: "muted", text: (series ? series.name + ": " : "") + peso(product.price) + " each" }),
                        el("div", { class: "cart-actions" },
                            el("div", { class: "qty" }, minus, el("span", { class: "qty-value", text: item.qty }), plus),
                            el("button", {
                                type: "button",
                                class: "text-button",
                                text: "Remove",
                                "aria-label": "Remove " + product.name + " from cart",
                                onclick: function () { removeItem(item.id); }
                            })
                        )
                    ),
                    el("p", { class: "cart-total", text: peso(lineTotal) })
                )
            );
        });

        const summary = el("aside", { class: "summary", "aria-label": "Order summary" },
            el("h2", { text: "Summary" }),
            el("div", { class: "summary-row" },
                el("span", { text: itemCount + (itemCount === 1 ? " item" : " items") }),
                el("span", { text: peso(subtotal) })
            ),
            el("div", { class: "summary-row summary-total" },
                el("span", { text: "Subtotal" }),
                el("span", { text: peso(subtotal) })
            ),
            el("p", { class: "note", text: "Checkout isn't available yet. For now you can add figurines to your cart." }),
            el("a", { class: "btn btn-ghost", href: "index.html#collections", text: "Keep browsing" }),
            el("button", {
                type: "button",
                class: "text-button",
                text: "Clear cart",
                onclick: function () {
                    if (window.confirm("Remove everything from your cart?")) {
                        writeCart([]);
                        renderCart();
                    }
                }
            })
        );

        root.replaceChildren(
            el("h1", { class: "page-title", text: "Your cart" }),
            el("div", { class: "cart-layout" }, list, summary)
        );
    }


    // ------------------------------------------------------
    // START
    // ------------------------------------------------------

    const page = document.body.dataset.page;

    renderChrome(page);
    updateBadge();

    const pages = {
        home: renderHome,
        collection: renderCollection,
        product: renderProduct,
        cart: renderCart
    };
    if (pages[page]) { pages[page](); }

    // Keep the cart in sync if it changes in another browser tab
    window.addEventListener("storage", function (event) {
        if (event.key === CART_KEY) {
            updateBadge();
            if (page === "cart") { renderCart(); }
        }
    });
})();
