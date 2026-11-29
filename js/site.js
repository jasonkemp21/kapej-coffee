/* Kapéj Coffee Roasters concept. Plain JavaScript, no build step.
   Everything a non-developer needs to edit is in the first block: HOURS, MENU and BEANS. */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     1. DATA. Edit here.
     ------------------------------------------------------------------ */

  // Minutes after midnight, Chicago time. Index 0 is Sunday. [open, close]
  // Source: kapejcoffee.com/contact-us and the Google listing, November 18, 2026.
  var HOURS = [
    [450, 930], // Sunday    7:30 am to 3:30 pm
    [420, 930], // Monday    7:00 am to 3:30 pm
    [420, 930], // Tuesday
    [420, 930], // Wednesday
    [420, 930], // Thursday
    [420, 930], // Friday
    [450, 930]  // Saturday  7:30 am to 3:30 pm
  ];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TIME_ZONE = 'America/Chicago';

  // Size helpers. H is the hot cup set, C is the cold cup set.
  function H(a, b, c) { return [['12 oz', a], ['16 oz', b], ['20 oz', c]]; }
  function C(a, b, c) { return [['16 oz', a], ['20 oz', b], ['24 oz', c]]; }
  function one(price, label) { return [[label || '', price]]; }

  // Prices copied from Kapéj's Clover menu on November 18, 2026.
  // Each item is [name, sizes, optional note].
  var MENU = [
    { id: 'coffee', name: 'Coffee and espresso', items: [
      ['House Coffee', H(3.29, 3.65, 3.95)],
      ['Pour Over', [['16 oz', 6.45], ['20 oz', 6.70]]],
      ['Americano', [['16 oz', 5.10], ['20 oz', 5.60]]],
      ['Double Espresso', one(3.70)],
      ['Macchiato', one(3.95, '4 oz')],
      ['Cortado', one(3.95)],
      ['Cappuccino', one(5.25, '12 oz')],
      ['Latte', H(5.25, 5.65, 6.10)],
      ['Flat White', H(5.75, 6.10, 6.55)],
      ['Cafe au Lait', H(4.70, 5.10, 5.60)],
      ['Joe to Go', one(26.00, '96 oz jug'), 'House coffee for a group']
    ] },
    { id: 'lattes', name: 'Flavored lattes', note: 'Hot. The iced versions are under Cold drinks.', items: [
      ['Vanilla Latte', H(5.50, 6.10, 6.50)],
      ['Caramel Latte', H(5.50, 6.10, 6.50)],
      ['Mocha Latte', H(5.50, 6.10, 6.50)],
      ['White Chocolate Latte', H(5.50, 6.10, 6.50)],
      ['Dulce de Leche Latte', H(5.50, 6.10, 6.50)],
      ['Pumpkin Spiced Latte', H(5.50, 6.10, 6.50)],
      ['Bubble Gum Latte', H(5.50, 6.10, 6.50)],
      ['Cotton Candy Latte', one(5.50, '12 oz')],
      ['Chai Latte', H(5.50, 6.10, 6.50)],
      ['Vanilla Chai Latte', H(5.75, 6.35, 6.75)],
      ['Vanilla Lavender Latte', H(5.75, 6.35, 6.75)],
      ['Nutella Latte', H(5.75, 6.35, 6.75)],
      ['Matcha Latte', H(5.75, 6.35, 6.75)]
    ] },
    { id: 'tea', name: 'Tea, chocolate and cider', items: [
      ['Hot Tea', H(5.25, 5.65, 6.10)],
      ['Tea Latte', H(5.75, 6.35, 6.75)],
      ['Hot Chocolate', H(4.70, 5.10, 5.60)],
      ['Spiced Apple Cider', H(5.25, 5.65, 6.10)]
    ] },
    { id: 'cold', name: 'Cold drinks', items: [
      ['Cold Brew', C(5.60, 6.25, 6.75)],
      ['Iced House Coffee', C(5.00, 5.80, 6.25)],
      ['Iced Americano', C(5.45, 5.95, 6.50)],
      ['Iced Latte', C(5.60, 6.25, 6.75)],
      ['Iced Vanilla Latte', C(5.90, 6.35, 6.99)],
      ['Iced Caramel Latte', C(5.90, 6.35, 6.99)],
      ['Iced Mocha Latte', C(5.90, 6.35, 6.99)],
      ['Iced White Chocolate Latte', C(5.90, 6.35, 6.99)],
      ['Iced Dulce de Leche Latte', C(5.90, 6.35, 6.99)],
      ['Iced Pumpkin Spiced Latte', C(5.90, 6.35, 6.99)],
      ['Iced Cotton Candy Latte', C(5.90, 6.35, 6.99)],
      ['Iced Bubble Gum Latte', C(6.35, 6.35, 6.99)],
      ['Iced Chai Latte', C(5.90, 6.35, 6.99)],
      ['Iced Vanilla Chai Latte', C(6.05, 6.75, 7.15)],
      ['Iced Vanilla Lavender Latte', C(6.05, 6.75, 7.15)],
      ['Iced Nutella Latte', C(6.05, 6.75, 7.15)],
      ['Iced Matcha Latte', C(6.05, 6.75, 7.15)],
      ['Iced Tea', C(5.60, 6.05, 6.65)],
      ['Iced Tea Latte', C(6.05, 6.75, 7.15)],
      ['Pink Lemonade', C(5.00, 5.80, 6.25)],
      ['Lotus Energy Drink', [['20 oz', 5.60], ['24 oz', 6.25]]],
      ['Refresher', one(5.89, '24 oz')]
    ] },
    { id: 'kids', name: 'Kids hot drinks', note: '16 oz, served at 110\u00b0F.', items: [
      ['Kids Vanilla Latte', one(4.99)],
      ['Kids Caramel Latte', one(4.99)],
      ['Kids White Chocolate', one(4.99)],
      ['Kids Dulce de Leche', one(4.99)],
      ['Kids Cotton Candy', one(4.99)]
    ] },
    { id: 'breakfast', name: 'Breakfast sandwiches', items: [
      ['Egg, Bacon and Cheese', one(9.89)],
      ['Egg, Ham and Cheese', one(9.89)],
      ['Egg, Turkey and Cheese', one(9.89)],
      ['Egg, Sausage and Cheese', one(9.89)],
      ['Egg and Cheese', one(8.75)],
      ['Egg and Bacon', one(8.75)],
      ['Egg and Ham', one(8.75)],
      ['Egg and Sausage', one(8.75)],
      ['Egg and Turkey', one(8.75)],
      ['Bacon and Cheese', one(8.75)],
      ['Ham and Cheese', one(8.75)],
      ['Sausage and Cheese', one(8.75)],
      ['Turkey and Cheese', one(8.75)],
      ['Lox Sandwich', one(13.50)],
      ['Veggie', one(12.50)],
      ['Peanut Butter and Jelly', one(5.99)],
      ['Plain Croissant', one(2.99)]
    ] },
    { id: 'lunch', name: 'Lunch sandwiches', items: [
      ['Caprese', one(12.50)],
      ['Avocado BLT', one(12.50)],
      ['Grilled Chicken Sandwich', one(12.99)],
      ['Turkey Panini', one(12.25)],
      ['Tuna Sandwich', one(12.25)],
      ['Ham Sandwich', one(12.25)],
      ['Grilled Bacon and Cheese', one(10.75)],
      ['Grilled Ham and Cheese', one(10.75)],
      ['Grilled Turkey and Cheese', one(10.75)],
      ['Grilled Sausage and Cheese', one(10.75)]
    ] },
    { id: 'bottles', name: 'Bottles and snacks', items: [
      ['Orange Juice', one(2.50)],
      ['Cranberry Juice', one(2.75)],
      ['V8', one(2.50)],
      ['Pellegrino Sparkling Water', one(2.75, '16.9 oz')],
      ['Bottled Water', one(1.50)],
      ['Gatorade', one(2.00)],
      ['Coke', one(1.75)],
      ['Diet Coke', one(1.50)],
      ['Sprite', one(1.50)],
      ['Orange Fanta', one(1.50)],
      ['Canada Dry', one(1.99)],
      ['Chips', one(2.00)]
    ] }
  ];

  // Shown on the home page. [category id, item name, index of the size to show]
  var HOME_PICKS = [
    ['coffee', 'House Coffee'], ['coffee', 'Latte'], ['lattes', 'Dulce de Leche Latte'],
    ['cold', 'Cold Brew'], ['breakfast', 'Egg, Bacon and Cheese'], ['lunch', 'Avocado BLT']
  ];

  // Coffee profiles, from the profile pages on kapejcoffee.com. Wording kept close to the shop's own.
  var REGIONS = { americas: 'The Americas', africa: 'Africa', asia: 'Asia and the Pacific' };
  var BEANS = [
    { slug: 'guatemala', origin: 'Guatemala', name: 'Guatemala Antigua', region: 'americas',
      notes: 'Bright acidity, medium body, moderately floral aroma, nuts layered with milk chocolate and bright spices.',
      facts: [['Region', 'Antigua'], ['Altitude', '4,500 to 6,000 ft'], ['Process', 'Washed, patio dried']] },
    { slug: 'costa-rica', origin: 'Costa Rica', name: 'Costa Rica Tarrazu La Pastora', region: 'americas',
      notes: 'Intense, fragrant aroma. Well rounded body and bright acidity. Flavors of citrus and tropical fruit.',
      facts: [['Region', 'Tarrazu'], ['Altitude', '1,200 to 1,800 m'], ['Process', 'Washed']] },
    { slug: 'honduras', origin: 'Honduras', name: 'Honduras', region: 'americas',
      notes: 'Balanced body, full acidity with mild citrus and floral notes. Milk chocolate, caramel and nutty, with a smooth finish.',
      facts: [['Farm', 'Finca Santa Lucia'], ['Region', 'Tres Pinos, Comayagua'], ['Altitude', '1,200 to 1,650 m'], ['Varietal', 'Caturra'], ['Process', 'Washed']],
      more: 'Grown by Raul Rodriguez, a third-generation coffee producer.' },
    { slug: 'nicaragua', origin: 'Nicaragua', name: 'Café Diego Chavarria', region: 'americas',
      notes: 'Creamy body. Clean, sweet, citric acidity with a caramel sweetness. Smooth and aromatic.',
      facts: [['Region', 'Matagalpa'], ['Process', 'Wet']],
      more: 'A direct trade coffee, grown at high altitude under old shade canopy.' },
    { slug: 'panama', origin: 'Panama', name: 'Panama Santa Clara Boquete', region: 'americas',
      notes: 'Soft, balanced body. Medium to low acidity. Citrusy brightness, clean and sweet with a caramel finish.',
      facts: [['Region', 'Boquete, Chiriqui'], ['Altitude', '1,400 m'], ['Varietal', 'Bourbon, Caturra'], ['Process', 'Fully washed, sun dried']] },
    { slug: 'dominican-republic', origin: 'Dominican Republic', name: 'Barahona', region: 'americas',
      notes: 'Balanced and well rounded with mild, clean acidity. Floral in the aroma and taste, with undertones of fresh pine and sugar cane.',
      facts: [['Altitude', '1,500 m'], ['Process', 'Washed, 100% sun dried']] },
    { slug: 'colombia', origin: 'Colombia', name: 'Colombian Supremo', region: 'americas',
      notes: 'Hints of cocoa, with soft cranberry-like acidity. Balanced, medium body. Refreshing finish reminiscent of cherries.',
      facts: [['Region', 'Farallones de Cali'], ['Process', 'Washed']],
      more: 'Supremo is the largest screen size of Colombian coffee.' },
    { slug: 'brazil', origin: 'Brazil', name: 'Bravo', region: 'americas',
      notes: 'Aroma of cedar, intense cocoa flavors, walnuts, pine nuts and a sweet finish.',
      facts: [['Farm', 'Daterra'], ['Altitude', '3,800 ft'], ['Process', 'Pulped and tree-dried natural']] },
    { slug: 'peru', origin: 'Peru', name: 'Chanchamayo Highland Coffee', region: 'americas',
      notes: 'Medium body, with a maple syrup aroma. Slightly nutty with fine acidity and a bright finish. Brown sugar and cinnamon, with notes of buttery caramel.',
      facts: [['Region', 'Chanchamayo, Junin'], ['Altitude', '4,000 to 6,500 ft'], ['Process', 'Washed']],
      more: 'Shade grown by small and medium family farms.' },
    { slug: 'ethiopia', origin: 'Ethiopia', name: 'Ethiopian Sidama Guji', region: 'africa',
      notes: 'Medium body with spicy and sweet citrus aromatics. Wild, sweet lemon and floral tones round out into a smooth, clean finish.',
      facts: [['Region', 'Sidama, Guji'], ['Altitude', '1,900 to 2,000 m'], ['Varietal', 'Heirloom'], ['Process', 'Washed']] },
    { slug: 'burundi', origin: 'Burundi', name: 'Burundi', region: 'africa',
      notes: 'A clean, delicate flavor with a well-balanced body and acidity. Sweet citrus with hints of cocoa and spice notes like clove.',
      facts: [['Region', 'Ngozi Province'], ['Altitude', '1,675 m'], ['Varietal', 'Bourbon'], ['Process', 'Wet']] },
    { slug: 'malawi', origin: 'Malawi', name: 'Malawi Peaberry', region: 'africa',
      notes: 'A balanced cup with medium acidity and body and a clean, sweet, slightly spicy finish. Smooth and citrusy.',
      facts: [['Estate', 'Ngapani, Mangochi District'], ['Altitude', '1,200 m'], ['Varietal', 'Catuai, Batian'], ['Process', 'Fully washed, sun dried']] },
    { slug: 'indonesia-sumatra', origin: 'Indonesia', name: 'Sumatra Mandheling', region: 'asia',
      notes: 'Smooth, full body and a rich, complex taste. Earthy and intense with an herbal aroma, and tones of sweet chocolate and licorice.',
      facts: [['Region', 'West-central Sumatra'], ['Process', 'Giling Basah (wet-hulled), sun dried']] },
    { slug: 'papua-new-guinea', origin: 'Papua New Guinea', name: 'Papua New Guinea', region: 'asia',
      notes: 'Bold flavor. Sweet, acidic and fruity, with a medium to strong body and a slightly creamy, smooth finish.',
      facts: [['Process', 'Washed']],
      more: 'The original seedlings were Jamaica Blue Mountain.' },
    { slug: 'india-monsoon-malabar', origin: 'India', name: 'Monsooned Malabar', region: 'asia',
      notes: 'A powerful aroma with sweet spices and black licorice. Moderate body and a lingering sweet finish.',
      facts: [['Process', 'Monsooned for three to four months']] }
  ];

  var LABELS = {
    'pickup-order': 'Pickup order',
    'bean-hold': 'Bean hold',
    'group-coffee': 'Joe to Go',
    'message': 'Message'
  };
  var ROUTES = ['home', 'menu', 'beans', 'groups', 'story', 'visit', 'admin'];

  /* ------------------------------------------------------------------
     2. Small helpers
     ------------------------------------------------------------------ */
  var doc = document;
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }
  function el(tag, attrs, kids) {
    var node = doc.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'class') node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (kid) { if (kid) node.appendChild(typeof kid === 'string' ? doc.createTextNode(kid) : kid); });
    return node;
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function money(cents) { return '$' + (cents / 100).toFixed(2); }
  function clock(mins) {
    var h = Math.floor(mins / 60), m = mins % 60, ap = h >= 12 ? 'pm' : 'am';
    h = h % 12 || 12;
    return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ap;
  }

  // Storage that never throws. Falls back to memory in private windows.
  var memory = {};
  var store = {
    get: function (key, fallback) {
      try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
      catch (e) { return key in memory ? memory[key] : fallback; }
    },
    set: function (key, value) {
      memory[key] = value;
      try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* memory only */ }
    }
  };
  var INBOX_KEY = 'kapej-concept-inbox';
  var CART_KEY = 'kapej-concept-cart';

  function chicagoNow() {
    var parts = {};
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false })
        .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
      if (day > -1) return { day: day, mins: (parseInt(parts.hour, 10) % 24) * 60 + parseInt(parts.minute, 10) };
    } catch (e) { /* fall through to local time */ }
    var d = new Date();
    return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
  }

  var toastTimer;
  function toast(msg) {
    var t = $('[data-toast]');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------------
     3. Hours and open status
     ------------------------------------------------------------------ */
  function renderHours() {
    var now = chicagoNow();
    var today = HOURS[now.day];
    var open = now.mins >= today[0] && now.mins < today[1];
    var next = (now.day + 1) % 7;
    var statusShort, stickerTop, stickerMain;
    if (open) {
      statusShort = 'Open now until ' + clock(today[1]);
      stickerTop = 'Open'; stickerMain = 'until ' + clock(today[1]);
    } else if (now.mins < today[0]) {
      statusShort = 'Closed now. Opens at ' + clock(today[0]);
      stickerTop = 'Opens'; stickerMain = clock(today[0]);
    } else {
      statusShort = 'Closed now. Opens ' + DAYS[next] + ' at ' + clock(HOURS[next][0]);
      stickerTop = 'Opens ' + DAYS[next].slice(0, 3); stickerMain = clock(HOURS[next][0]);
    }

    $$('[data-hours]').forEach(function (box) {
      var table = el('table', { class: 'hours' });
      var body = el('tbody');
      [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
        var th = el('th', { scope: 'row', text: DAYS[d] });
        if (d === now.day) th.appendChild(el('span', { class: 'today-tag', text: 'Today' }));
        body.appendChild(el('tr', d === now.day ? { class: 'is-today' } : null, [
          th, el('td', { text: clock(HOURS[d][0]) + ' to ' + clock(HOURS[d][1]) })
        ]));
      });
      table.appendChild(body);
      box.textContent = ''; box.appendChild(table);
    });
    $$('[data-today-hours]').forEach(function (n) { n.textContent = clock(today[0]) + ' to ' + clock(today[1]); });
    $$('[data-status-text]').forEach(function (n) {
      n.textContent = statusShort + '. Based on posted hours.';
      n.classList.toggle('is-open-text', open);
    });
    $$('[data-status-line]').forEach(function (n) {
      n.textContent = statusShort + '. Monday to Friday 7:00 am to 3:30 pm, Saturday and Sunday 7:30 am to 3:30 pm.';
    });
    var sticker = $('[data-sticker]');
    if (sticker) {
      sticker.classList.toggle('is-closed', !open);
      $('[data-sticker-top]').textContent = stickerTop;
      $('[data-sticker-main]').textContent = stickerMain;
    }
  }

  // 15 minute pickup slots inside posted hours. Today first, otherwise the next open day.
  function pickupSlots() {
    var now = chicagoNow(), slots = [], d = now.day, label = 'Today';
    var start = Math.max(HOURS[d][0] + 15, Math.ceil((now.mins + 10) / 15) * 15);
    if (start > HOURS[d][1] - 15) {
      d = (d + 1) % 7; label = 'Tomorrow, ' + DAYS[d]; start = HOURS[d][0] + 15;
    }
    for (var m = start; m <= HOURS[d][1] - 15; m += 15) slots.push(label + ', ' + clock(m));
    return slots;
  }

  /* ------------------------------------------------------------------
     4. Menu and pickup order
     ------------------------------------------------------------------ */
  var ITEMS = {}; // key "cat/item/sizeIndex" -> { name, size, cents }
  MENU.forEach(function (cat) {
    cat.items.forEach(function (item) {
      item[1].forEach(function (v, i) {
        ITEMS[cat.id + '/' + slug(item[0]) + '/' + i] = { name: item[0], size: v[0], cents: Math.round(v[1] * 100) };
      });
    });
  });
  var cart = store.get(CART_KEY, {});
  Object.keys(cart).forEach(function (k) { if (!ITEMS[k]) delete cart[k]; });

  function rowFor(cat, item, onlyIndex) {
    var picks = el('div', { class: 'picks' });
    item[1].forEach(function (v, i) {
      if (typeof onlyIndex === 'number' && i !== onlyIndex) return;
      var key = cat.id + '/' + slug(item[0]) + '/' + i;
      var single = item[1].length === 1 && !v[0];
      var btn = el('button', { type: 'button', class: 'pick' + (single ? ' is-single' : ''), 'data-add': key }, [
        el('span', { class: single ? 'pick-add' : 'pick-size', text: single ? 'Add' : v[0] }),
        el('span', { class: 'pick-price', text: money(Math.round(v[1] * 100)) })
      ]);
      picks.appendChild(btn);
    });
    var name = el('p', { class: 'row-name', text: item[0] });
    if (item[2]) name.appendChild(el('span', { class: 'row-note', text: item[2] }));
    return el('div', { class: 'row' + (item[1].length === 1 ? ' is-one' : '') }, [name, picks]);
  }

  function renderMenu() {
    var host = $('[data-menu]'), links = $('[data-cat-links]');
    MENU.forEach(function (cat) {
      var list = el('div', { class: 'menu-list label-card' });
      cat.items.forEach(function (item) { list.appendChild(rowFor(cat, item)); });
      host.appendChild(el('section', { class: 'menu-cat', id: 'cat-' + cat.id, 'aria-labelledby': 'cat-h-' + cat.id }, [
        el('h2', { id: 'cat-h-' + cat.id, tabindex: '-1', text: cat.name }),
        cat.note ? el('p', { class: 'menu-cat-note', text: cat.note }) : null,
        list
      ]));
      links.appendChild(el('button', { type: 'button', class: 'chip', 'data-jump': cat.id, text: cat.name }));
    });
    var picksHost = $('[data-home-picks]');
    HOME_PICKS.forEach(function (p) {
      var cat = MENU.filter(function (c) { return c.id === p[0]; })[0];
      var item = cat && cat.items.filter(function (it) { return it[0] === p[1]; })[0];
      if (item) picksHost.appendChild(rowFor(cat, item));
    });
  }

  function cartCount() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k]; }, 0); }
  function cartTotal() { return Object.keys(cart).reduce(function (n, k) { return n + cart[k] * ITEMS[k].cents; }, 0); }

  function syncCart() {
    store.set(CART_KEY, cart);
    var count = cartCount();
    $$('[data-add]').forEach(function (btn) {
      var key = btn.getAttribute('data-add'), qty = cart[key] || 0, it = ITEMS[key];
      btn.classList.toggle('in-cart', qty > 0);
      var badge = $('.pick-count', btn);
      if (qty > 0) {
        if (!badge) { badge = el('span', { class: 'pick-count', 'aria-hidden': 'true' }); btn.appendChild(badge); }
        badge.textContent = qty;
      } else if (badge) { btn.removeChild(badge); }
      btn.setAttribute('aria-label', 'Add ' + it.name + (it.size ? ', ' + it.size : '') + ', ' + money(it.cents) +
        ', to the pickup order' + (qty ? '. ' + qty + ' in the order' : ''));
    });
    var tray = $('[data-tray]');
    tray.hidden = count === 0;
    doc.body.classList.toggle('has-tray', count > 0);
    $('[data-tray-count]').textContent = count + (count === 1 ? ' item' : ' items');
    $('[data-tray-total]').textContent = money(cartTotal());
    renderOrder();
  }

  function renderOrder() {
    var lines = $('[data-order-lines]');
    lines.textContent = '';
    Object.keys(cart).forEach(function (key) {
      var it = ITEMS[key];
      var name = el('p', { class: 'order-line-name', text: it.name });
      if (it.size) name.appendChild(el('small', { text: it.size }));
      lines.appendChild(el('li', { class: 'order-line' }, [
        name,
        el('div', { class: 'stepper' }, [
          el('button', { type: 'button', 'data-qty': '-1', 'data-key': key, 'aria-label': 'Remove one ' + it.name, text: '−' }),
          el('span', { text: String(cart[key]) }),
          el('button', { type: 'button', 'data-qty': '1', 'data-key': key, 'aria-label': 'Add one ' + it.name, text: '+' })
        ]),
        el('span', { class: 'tnum', text: money(it.cents * cart[key]) })
      ]));
    });
    $('[data-order-total]').textContent = money(cartTotal());
    var dialog = $('#order-dialog');
    if (dialog.open && $('[data-order-view="done"]').hidden) showOrderView(cartCount() ? 'form' : 'empty');
  }

  function showOrderView(name) {
    $$('[data-order-view]').forEach(function (v) { v.hidden = v.getAttribute('data-order-view') !== name; });
  }

  function openOrder() {
    var select = $('[data-order-slots]');
    select.textContent = '';
    pickupSlots().forEach(function (s) { select.appendChild(el('option', { text: s })); });
    showOrderView(cartCount() ? 'form' : 'empty');
  }

  /* ------------------------------------------------------------------
     5. Coffee profiles
     ------------------------------------------------------------------ */
  function renderBeans() {
    var grid = $('[data-beans]'), filters = $('[data-bean-filters]'), select = $('[data-bean-select]');
    var all = el('button', { type: 'button', class: 'chip', 'data-region': 'all', 'aria-pressed': 'true', text: 'All 15' });
    filters.appendChild(all);
    Object.keys(REGIONS).forEach(function (r) {
      var n = BEANS.filter(function (b) { return b.region === r; }).length;
      filters.appendChild(el('button', { type: 'button', class: 'chip', 'data-region': r, 'aria-pressed': 'false', text: REGIONS[r] + ' (' + n + ')' }));
    });
    select.appendChild(el('option', { value: '', text: 'Choose a coffee' }));
    BEANS.forEach(function (b) {
      var title = b.name.indexOf(b.origin.slice(0, 6)) > -1 ? b.name : b.origin + ', ' + b.name;
      var facts = el('dl', { class: 'bean-facts' });
      b.facts.forEach(function (f) { facts.appendChild(el('div', null, [el('dt', { text: f[0] }), el('dd', { text: f[1] })])); });
      grid.appendChild(el('article', { class: 'bean label-card', 'data-bean-region': b.region }, [
        el('img', { src: 'img/bag-' + b.slug + '.webp', alt: 'Black pouch of Kapéj ' + b.origin + ' coffee with a white label.', loading: 'lazy', width: '360', height: '480' }),
        el('div', { class: 'bean-body' }, [
          el('p', { class: 'bean-origin', text: b.name === b.origin ? REGIONS[b.region] : b.origin }),
          el('h3', { text: b.name }),
          el('p', { class: 'bean-notes', text: b.notes }),
          facts,
          b.more ? el('p', { class: 'bean-more', text: b.more }) : null,
          el('button', { type: 'button', class: 'btn btn-line btn-small', 'data-hold': title, text: 'Hold a bag' })
        ])
      ]));
      select.appendChild(el('option', { text: title }));
    });
  }

  /* ------------------------------------------------------------------
     6. Demo inbox
     ------------------------------------------------------------------ */
  function inbox() { return store.get(INBOX_KEY, []); }
  function addEntry(type, data, sample) {
    var list = inbox();
    list.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), type: type, at: new Date().toISOString(), done: false, sample: !!sample, data: data });
    store.set(INBOX_KEY, list);
    renderAdmin();
  }
  var adminFilter = 'all';

  function entrySummary(e) {
    var d = e.data, lines = [], meta = [];
    if (e.type === 'pickup-order') {
      (d.lines || []).forEach(function (l) { lines.push(l.qty + ' x ' + l.name + (l.size ? ' (' + l.size + ')' : '')); });
      meta.push('Pickup: ' + d.time, 'Subtotal: ' + d.total, d.name + ', ' + d.phone);
    } else if (e.type === 'bean-hold') {
      lines.push(d.bags + ' x ' + d.coffee);
      meta.push('Pickup day: ' + d.day, d.name + ', ' + d.phone);
    } else if (e.type === 'group-coffee') {
      lines.push(d.jugs + ' x Joe to Go, 96 oz');
      meta.push('Pickup: ' + d.day + ' at ' + d.time, d.name + ', ' + d.phone);
    } else {
      lines.push(d.subject);
      meta.push(d.message, d.name + ', ' + d.email);
    }
    if (d.note) meta.push('Note: ' + d.note);
    return { lines: lines, meta: meta };
  }

  function renderAdmin() {
    var list = inbox(), host = $('[data-admin-list]'), filters = $('[data-admin-filters]');
    filters.textContent = '';
    [['all', 'All']].concat(Object.keys(LABELS).map(function (k) { return [k, LABELS[k]]; })).forEach(function (f) {
      var n = f[0] === 'all' ? list.length : list.filter(function (e) { return e.type === f[0]; }).length;
      filters.appendChild(el('button', { type: 'button', class: 'chip', 'data-admin-filter': f[0], 'aria-pressed': String(adminFilter === f[0]), text: f[1] + ' (' + n + ')' }));
    });
    host.textContent = '';
    var shown = list.filter(function (e) { return adminFilter === 'all' || e.type === adminFilter; });
    if (!shown.length) {
      host.appendChild(el('div', { class: 'label-card empty' }, [
        el('p', { text: 'Nothing here yet. Send a pickup order or any form on the site and it shows up in this list. You can also add sample entries.' })
      ]));
      return;
    }
    shown.forEach(function (e) {
      var s = entrySummary(e);
      var when = new Date(e.at);
      var top = el('div', { class: 'entry-top' }, [
        el('span', { class: 'tag', text: LABELS[e.type] || e.type }),
        e.sample ? el('span', { class: 'tag t-sample', text: 'Sample' }) : null,
        e.done ? el('span', { class: 'tag t-done', text: 'Done' }) : null,
        el('span', { class: 'entry-when', text: when.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) })
      ]);
      var lines = el('div', { class: 'entry-lines' });
      s.lines.forEach(function (l) { lines.appendChild(el('p', { text: l })); });
      var meta = el('div', { class: 'entry-meta' });
      s.meta.forEach(function (m) { meta.appendChild(el('p', { text: m })); });
      host.appendChild(el('article', { class: 'entry label-card' + (e.done ? ' is-done' : '') }, [
        top, lines, meta,
        el('div', { class: 'entry-actions' }, [
          el('button', { type: 'button', class: 'btn btn-line btn-small', 'data-entry-done': e.id, text: e.done ? 'Mark as new' : 'Mark done' }),
          el('button', { type: 'button', class: 'btn btn-line btn-small', 'data-entry-delete': e.id, text: 'Delete' })
        ])
      ]));
    });
  }

  function addSamples() {
    addEntry('message', { name: 'Sample customer', email: 'sample@example.com', subject: 'Sample message', message: 'Do you have the Ethiopia in this week?' }, true);
    addEntry('group-coffee', { jugs: '2', day: 'Sample day', time: '8:30 am', name: 'Sample customer', phone: '(312) 555-0100', note: '' }, true);
    addEntry('bean-hold', { coffee: 'Guatemala Antigua', bags: '1', day: 'Sample day', name: 'Sample customer', phone: '(312) 555-0100', note: '' }, true);
    addEntry('pickup-order', { lines: [{ qty: 2, name: 'Latte', size: '16 oz' }, { qty: 1, name: 'Egg, Bacon and Cheese', size: '' }], total: '$21.19', time: 'Sample time', name: 'Sample customer', phone: '(312) 555-0100', note: '' }, true);
  }

  /* ------------------------------------------------------------------
     7. Forms
     ------------------------------------------------------------------ */
  function validate(form) {
    var ok = true, first = null;
    $$('.field', form).forEach(function (field) {
      var input = $('input, select, textarea', field), old = $('.field-error', field);
      if (old) field.removeChild(old);
      field.classList.remove('has-error');
      if (input) input.removeAttribute('aria-invalid');
      if (input && !input.checkValidity()) {
        ok = false; first = first || input;
        field.classList.add('has-error');
        input.setAttribute('aria-invalid', 'true');
        var label = $('label', field).childNodes[0].textContent.trim();
        var msg = input.validity.valueMissing ? 'Please fill in: ' + label.toLowerCase() + '.'
          : input.validity.typeMismatch ? 'That does not look like a valid ' + label.toLowerCase() + '.'
          : 'Please check: ' + label.toLowerCase() + '.';
        field.appendChild(el('p', { class: 'field-error', text: msg }));
      }
    });
    if (first) first.focus();
    return ok;
  }
  function formData(form) {
    var out = {};
    $$('input, select, textarea', form).forEach(function (i) { if (i.name) out[i.name] = i.value.trim(); });
    return out;
  }
  var DONE_TEXT = {
    'bean-hold': 'Saved to the demo inbox. On a live site the shop would reply with what is in stock and the price. Nothing was sent to Kapéj.',
    'group-coffee': 'Saved to the demo inbox. On a live site the shop would call to confirm. Nothing was sent to Kapéj.',
    'message': 'Saved to the demo inbox. On a live site this would go to the shop email. Nothing was sent to Kapéj.'
  };

  /* ------------------------------------------------------------------
     8. Router. Plain hashes: #menu, #visit. "#/menu" works too.
     ------------------------------------------------------------------ */
  function currentRoute() {
    var name = (window.location.hash || '').replace(/^#\/?/, '').split(/[/?]/)[0];
    return ROUTES.indexOf(name) > -1 ? name : null;
  }
  var shownRoute = null;
  function showRoute(name, moveFocus) {
    name = name || 'home';
    if (name === shownRoute) return;
    shownRoute = name;
    $$('.route').forEach(function (sec) {
      var on = sec.getAttribute('data-route') === name;
      sec.hidden = !on;
      if (on) doc.title = sec.getAttribute('data-title');
    });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (name === 'admin') renderAdmin();
    window.scrollTo(0, 0);
    if (moveFocus) {
      var h = $('.route:not([hidden]) .route-h');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    }
  }
  window.addEventListener('hashchange', function () {
    var name = currentRoute();
    var raw = window.location.hash;
    if (name || raw === '' || raw === '#') showRoute(name, true);
  });

  /* ------------------------------------------------------------------
     9. Dialogs and tabs
     ------------------------------------------------------------------ */
  function openDialog(id) {
    var d = doc.getElementById(id);
    if (!d) return;
    if (id === 'order-dialog') openOrder();
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
  }
  function closeDialog(d) { if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }

  function selectTab(tab) {
    $$('[role="tab"]').forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      doc.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }

  /* ------------------------------------------------------------------
     10. Events
     ------------------------------------------------------------------ */
  doc.addEventListener('click', function (ev) {
    var t = ev.target.closest('button, a');
    if (!t) return;

    if (t.hasAttribute('data-skip')) {
      ev.preventDefault(); $('#main').focus(); return;
    }
    if (t.hasAttribute('data-add')) {
      var key = t.getAttribute('data-add');
      cart[key] = (cart[key] || 0) + 1;
      syncCart();
      toast('Added: ' + ITEMS[key].name + (ITEMS[key].size ? ', ' + ITEMS[key].size : ''));
      return;
    }
    if (t.hasAttribute('data-qty')) {
      var k = t.getAttribute('data-key');
      cart[k] = (cart[k] || 0) + parseInt(t.getAttribute('data-qty'), 10);
      if (cart[k] <= 0) delete cart[k];
      syncCart();
      return;
    }
    if (t.hasAttribute('data-jump')) {
      var head = doc.getElementById('cat-h-' + t.getAttribute('data-jump'));
      var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      head.parentNode.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      head.focus({ preventScroll: true });
      return;
    }
    if (t.hasAttribute('data-region')) {
      var region = t.getAttribute('data-region');
      $$('[data-region]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
      $$('[data-bean-region]').forEach(function (card) {
        card.hidden = region !== 'all' && card.getAttribute('data-bean-region') !== region;
      });
      return;
    }
    if (t.hasAttribute('data-hold')) {
      var select = $('[data-bean-select]');
      select.value = t.getAttribute('data-hold');
      doc.getElementById('hold-form-band').scrollIntoView({ block: 'start' });
      select.focus({ preventScroll: true });
      return;
    }
    if (t.hasAttribute('data-open')) { openDialog(t.getAttribute('data-open')); return; }
    if (t.hasAttribute('data-close')) { closeDialog(t.closest('dialog')); return; }
    if (t.hasAttribute('data-close-link')) { closeDialog(t.closest('dialog')); }
    if (t.getAttribute('role') === 'tab') { selectTab(t); return; }

    if (t.hasAttribute('data-admin-filter')) { adminFilter = t.getAttribute('data-admin-filter'); renderAdmin(); return; }
    if (t.hasAttribute('data-admin-sample')) { addSamples(); toast('Sample entries added'); return; }
    if (t.hasAttribute('data-admin-clear')) { store.set(INBOX_KEY, []); renderAdmin(); toast('Demo inbox cleared'); return; }
    if (t.hasAttribute('data-entry-done') || t.hasAttribute('data-entry-delete')) {
      var id = t.getAttribute('data-entry-done') || t.getAttribute('data-entry-delete');
      var del = t.hasAttribute('data-entry-delete');
      var list = inbox().filter(function (e) { return !(del && e.id === id); });
      list.forEach(function (e) { if (!del && e.id === id) e.done = !e.done; });
      store.set(INBOX_KEY, list);
      renderAdmin();
    }
  });

  // Arrow keys move between the concept tabs.
  doc.addEventListener('keydown', function (ev) {
    if (ev.target.getAttribute && ev.target.getAttribute('role') === 'tab' && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) {
      var tabs = $$('[role="tab"]'), i = tabs.indexOf(ev.target);
      var next = tabs[(i + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next); next.focus();
    }
  });

  // Click on the backdrop closes a dialog.
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (ev) { if (ev.target === d) closeDialog(d); });
    d.addEventListener('close', function () { if (d.id === 'order-dialog') showOrderView('form'); });
  });

  doc.addEventListener('submit', function (ev) {
    var form = ev.target;
    ev.preventDefault();
    if (form.hasAttribute('data-order-form')) {
      if (!cartCount() || !validate(form)) return;
      var data = formData(form);
      data.lines = Object.keys(cart).map(function (k) { return { qty: cart[k], name: ITEMS[k].name, size: ITEMS[k].size }; });
      data.total = money(cartTotal());
      addEntry('pickup-order', data);
      $('[data-order-done-text]').textContent = cartCount() + (cartCount() === 1 ? ' item' : ' items') + ', ' + data.total +
        ' before tax, for ' + data.name + '. Requested pickup: ' + data.time + '. Nothing was sent to Kapéj and nothing was charged.';
      cart = {};
      syncCart();
      form.reset();
      showOrderView('done');
      return;
    }
    var type = form.getAttribute('data-inbox');
    if (!type || !validate(form)) return;
    addEntry(type, formData(form));
    form.reset();
    var done = $('.form-done', form);
    done.textContent = DONE_TEXT[type];
    done.hidden = false;
    done.setAttribute('tabindex', '-1');
    done.focus();
  });

  /* ------------------------------------------------------------------
     11. Start
     ------------------------------------------------------------------ */
  doc.documentElement.classList.add('js');
  renderMenu();
  renderBeans();
  renderHours();
  syncCart();
  renderAdmin();
  // Date fields cannot be set earlier than today.
  var todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$('input[type="date"]').forEach(function (i) { i.min = todayIso; });
  showRoute(currentRoute(), false);
  setInterval(renderHours, 60000);
})();
