// The workbench theme's script: the Menu button on a phone; a list's
// filters - "Width, cm: from" and "Width, cm: to" put together under
// "Width, cm", the list following them as they change (on a phone they
// fold behind the Filters button and the Apply button sends them, with
// the number the values chosen find on it); the
// line-up's card of the piece pointed at (on a touch screen - tapped
// once: the next tap opens it); a piece's gallery, its sizes in
// order, its finish written into the order form. Without it every part
// is still there: the menu and the filters open, the photos one under
// another, the first piece's card.
(function () {
    'use strict';

    var phone = window.matchMedia('(max-width: 61.98rem)');
    var main = document.querySelector('.w-main');

    function each(sel, fn, from) {
        Array.prototype.forEach.call((from || document).querySelectorAll(sel), fn);
    }

    // ---- The Menu button on a phone. ----
    each('.w-header', function (header) {
        var button = header.querySelector('.w-menu-toggle');
        var menu = header.querySelector('.w-menu');
        if (!button || !menu || !menu.children.length) return;
        button.hidden = false;
        button.addEventListener('click', function () {
            var open = !header.classList.contains('is-open');
            header.classList.toggle('is-open', open);
            button.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    // ---- A list's filters. ----
    each('.w-catalogue', function (cat) {
        var form = cat.querySelector('#w-filters');
        if (!form) return;

        // "Width, cm: from", "Width, cm: to": one group under "Width, cm",
        // each box named by its placeholder ("from", "to").
        var items = Array.prototype.slice.call(form.querySelectorAll('.w-filter-text[data-label]'));
        var group = null, head = '';
        items.forEach(function (item) {
            var label = item.getAttribute('data-label'), at = label.lastIndexOf(': ');
            if (at < 1) {
                group = null;
                return;
            }
            var h = label.slice(0, at), tail = label.slice(at + 2);
            if (!group || h !== head || group.nextElementSibling !== item) {
                group = document.createElement('fieldset');
                group.className = 'w-filter w-filter-group';
                var legend = document.createElement('legend');
                legend.className = 'w-filter-label';
                legend.textContent = h;
                group.appendChild(legend);
                item.parentNode.insertBefore(group, item);
                head = h;
            }
            item.classList.remove('w-filter');
            group.appendChild(item);
            var input = item.querySelector('input');
            if (input && tail) input.placeholder = tail;
        });

        // Empty boxes stay out of the address: ?wood=6, not ?wood=6&wmin=&wmax=.
        form.addEventListener('submit', function () {
            var off = [];
            each('input, select', function (el) {
                if (el.type !== 'checkbox' && el.type !== 'radio' && el.name && !el.value && !el.disabled) {
                    el.disabled = true;
                    off.push(el);
                }
            }, form);
            // Back from the next page shows this one as it was left.
            setTimeout(function () {
                off.forEach(function (el) { el.disabled = false; });
            }, 0);
        });

        // The button names the number the values chosen find ("Show 12
        // items"): the engine's script asks for the form anew as they
        // change (kosatka:filters-found) - the button's of the new one.
        var show = form.querySelector('.w-filters-show');
        function found(button) {
            var text = button && button.getAttribute('data-found');
            if (show && text) show.textContent = text;
        }
        found(show);
        form.addEventListener('kosatka:filters-found', function (e) {
            if (!e.detail || !e.detail.html) return;
            found(new DOMParser().parseFromString(e.detail.html, 'text/html').querySelector('.w-filters-show'));
        });

        // The list follows the filters (not on a phone: there they are
        // sent with the Apply button).
        function send() {
            if (phone.matches) return;
            if (form.requestSubmit) form.requestSubmit();
            else form.submit();
        }
        document.addEventListener('change', function (e) {
            var el = e.target;
            if (!el || el.form !== form) return;
            // The sort is sent on a phone too: it is outside the folded form.
            if (!form.contains(el)) {
                if (form.requestSubmit) form.requestSubmit();
                else form.submit();
                return;
            }
            send();
        });

        // A phone: the filters behind the Filters button.
        var toggle = cat.querySelector('.w-filters-toggle');
        if (!toggle) return;
        var used = 0;
        each('input:checked, input[type="number"], input[type="search"], input[type="text"], select', function (el) {
            if (el.type === 'checkbox' ? el.checked : el.value) used++;
        }, form);
        var label = (main && main.getAttribute('data-filters-label')) || toggle.textContent;
        var hide = (main && main.getAttribute('data-hide-filters-label')) || label;
        function title(open) {
            toggle.textContent = open ? hide : (used ? label + ': ' + used : label);
        }
        title(false);
        toggle.hidden = false;
        toggle.addEventListener('click', function () {
            var open = !cat.classList.contains('is-open');
            cat.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            title(open);
        });
    });

    // ---- The line-up: the card of the piece pointed at or in focus;
    // on a touch screen the first tap shows it, the next opens the piece.
    each('[data-lineup]', function (line) {
        var cards = line.querySelectorAll('[data-card]');
        function show(piece) {
            var n = piece.getAttribute('data-piece');
            each('.w-lineup-piece', function (p) {
                if (p === piece) p.setAttribute('aria-current', 'true');
                else p.removeAttribute('aria-current');
            }, line);
            Array.prototype.forEach.call(cards, function (c) {
                c.hidden = c.getAttribute('data-card') !== n;
            });
        }
        each('.w-lineup-piece', function (piece) {
            // A tap brings mouseenter and focus before the click: whether
            // its card was shown is read before them.
            var tap = false, shown = false;
            piece.addEventListener('pointerdown', function (e) {
                tap = e.pointerType !== 'mouse';
                shown = piece.getAttribute('aria-current') === 'true';
            });
            piece.addEventListener('click', function (e) {
                if (tap && !shown) {
                    e.preventDefault();
                    show(piece);
                }
                tap = false;
            });
            piece.addEventListener('mouseenter', function () { show(piece); });
            piece.addEventListener('focus', function () { show(piece); });
        }, line);
    });

    // ---- A piece's gallery: a thumbnail shows its photo in the frame. ----
    each('[data-gallery]', function (gallery) {
        var pictures = gallery.querySelectorAll('.w-gallery-picture');
        var thumbs = gallery.querySelectorAll('.w-gallery-thumb');
        Array.prototype.forEach.call(thumbs, function (thumb, i) {
            thumb.addEventListener('click', function () {
                Array.prototype.forEach.call(pictures, function (p, j) {
                    p.classList.toggle('is-shown', i === j);
                });
                Array.prototype.forEach.call(thumbs, function (t, j) {
                    t.setAttribute('aria-pressed', i === j ? 'true' : 'false');
                });
            });
        });
    });

    // ---- The sizes of a series, the piece's own among them, in order. ----
    each('[data-sizes]', function (box) {
        var sizes = Array.prototype.slice.call(box.querySelectorAll('.w-size'));
        sizes.sort(function (a, b) {
            return Number(a.getAttribute('data-width')) - Number(b.getAttribute('data-width'));
        });
        sizes.forEach(function (s) { box.appendChild(s); });
        each(':scope > :not(a)', function (el) { box.removeChild(el); }, box);
    });

    // ---- The finish: its name in the legend and in the order form. ----
    each('[data-finishes]', function (set) {
        var name = set.querySelector('.w-finish-name');
        var prefix = set.getAttribute('data-line') || '';
        var order = document.getElementById('w-cta');
        function write(value) {
            if (name) name.textContent = value;
            var area = order && order.querySelector('textarea');
            if (!area || !value) return;
            var line = prefix + value, lines = area.value ? area.value.split('\n') : [];
            if (lines.length && prefix && lines[0].indexOf(prefix) === 0) lines[0] = line;
            else lines.unshift(line);
            area.value = lines.join('\n');
        }
        set.addEventListener('change', function (e) {
            if (e.target && e.target.name === 'w-finish') write(e.target.value);
        });
        // The form comes after the page (the forms module loads it): the
        // finish chosen goes in once it is there.
        function first() {
            var checked = set.querySelector('input:checked');
            var area = order && order.querySelector('textarea');
            if (!area) return false;
            if (checked && !area.value) write(checked.value);
            return true;
        }
        if (order && !first() && window.MutationObserver) {
            var watch = new MutationObserver(function () {
                if (first()) watch.disconnect();
            });
            watch.observe(order, { childList: true, subtree: true });
        }
    });
})();
