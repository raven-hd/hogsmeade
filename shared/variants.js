/* «Под крылом ворона»: товары с вариантами цвета / факультета.
 * Подключается после shared/app.js, не изменяя прежние шаблоны и витрины.
 * На каждый вариант — своя фотография (WebP/PNG/JPEG по HTTPS).
 */
(function () {
    'use strict';

    var TEMPLATE_ID = 'template_color_variant_2026';
    var App = window.App;
    if (!App || !App.Products || !App.Message || !App.UI) {
        console.error('Модуль расцветок: сначала нужно загрузить основные модули конструктора.');
        return;
    }

    function escapeHTML(value) {
        return App.UI.escapeHtml(String(value == null ? '' : value));
    }
    function validURL(value) {
        try {
            var url = new URL(String(value));
            return url.protocol === 'https:';
        } catch (_e) { return false; }
    }
    function stripChoiceNotice(text) {
        // Поддерживаем и старые выгрузки каталога: предупреждение не должно попадать в доставку.
        return String(text || '')
            .replace(/\s*\*\s*обязательно указывайте желаемый (?:цвет|факультет)\.?/gi, '')
            .replace(/\s*Доступные варианты:[^\r\n]*/gi, '')
            .trim();
    }

    App.Variants = {
        TEMPLATE_ID: TEMPLATE_ID,
        selections: Object.create(null),

        options: function (product) {
            if (!product || product.templateId !== TEMPLATE_ID || !Array.isArray(product.variants)) return [];
            return product.variants.filter(function (variant) {
                return variant && typeof variant.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(variant.id) &&
                    typeof variant.label === 'string' && variant.label.trim() && validURL(variant.image);
            });
        },
        picked: function (product) {
            var id = this.selections[String(product?.id)] || '';
            return this.options(product).find(function (variant) { return variant.id === id; }) || null;
        },
        chosen: function (id, variantId) {
            var product = App.State.products.find(function (p) { return p.id === id && p.shop === App.State.currentShop; });
            if (!product || !App.State.selectedProducts.includes(id)) return;
            if (!this.options(product).some(function (variant) { return variant.id === variantId; })) return;
            this.selections[String(id)] = variantId;
            App.Products.render();
        },
        unchoose: function (id) {
            delete this.selections[String(id)];
        },
        missingChoices: function () {
            var self = this;
            return App.State.products.filter(function (product) {
                return product.shop === App.State.currentShop && App.State.selectedProducts.includes(product.id) &&
                    self.options(product).length > 0 && !self.picked(product);
            });
        },
        cleanDescription: stripChoiceNotice,

        installCSS: function () {
            if (document.getElementById('variantStyles2026')) return;
            var style = document.createElement('style');
            style.id = 'variantStyles2026';
            style.textContent = [
                '.variant-picker{margin:-1px 3px 8px 26px;padding:8px 10px;background:var(--surface);border:1px solid var(--line);border-radius:5px}',
                '.variant-picker-heading{font-size:12px;color:var(--muted);margin-bottom:7px}',
                '.variant-picker-buttons{display:flex;flex-wrap:wrap;gap:6px}',
                '.variant-pick{display:inline-flex;align-items:center;gap:5px;padding:5px 8px;max-width:100%;border:1px solid var(--line);border-radius:18px;cursor:pointer;background:var(--page);color:var(--accent-hover);font:inherit;font-size:12px}',
                '.variant-pick:hover{border-color:var(--accent)}',
                '.variant-pick[aria-pressed="true"]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}',
                '.variant-pick-dot{display:inline-block;width:14px;height:14px;min-width:14px;border:1px solid #98918a;border-radius:50%}',
                '.variant-picker-status{font-size:11px;color:var(--muted);margin-top:7px}',
                '.variant-edit{margin-top:15px;padding:12px;border:1px solid var(--line);border-radius:5px}',
                '.variant-edit h4{margin:0 0 6px;font-size:14px;color:var(--accent)}',
                '.variant-edit-note{font-size:12px;color:var(--muted);margin:0 0 10px}',
                '.variant-edit-row{display:grid;grid-template-columns:30px minmax(100px,1fr) 92px minmax(155px,2fr) 28px;gap:6px;align-items:center;margin:6px 0}',
                '.variant-edit-row input{min-width:0;width:100%;padding:5px;background:var(--page);border:1px solid var(--line);color:var(--text);font:inherit;font-size:12px}',
                '.variant-edit-row button{padding:5px;cursor:pointer;border:1px solid var(--line);background:var(--surface);color:var(--accent)}',
                '.variant-edit-row img{width:24px;height:24px;object-fit:contain;vertical-align:middle}',
                '.variant-edit-actions{display:flex;align-items:center;gap:12px;margin:9px 0}',
                '.variant-edit-actions button{padding:6px 9px;border:1px solid var(--line);background:var(--surface);color:var(--accent);cursor:pointer}',
                '@media(max-width:700px){.variant-edit-row{grid-template-columns:24px 1fr 85px 1fr 28px}}'
            ].join('\n');
            document.head.appendChild(style);
        },

        renderPickers: function () {
            var list = document.getElementById('productList');
            if (!list) return;
            list.querySelectorAll('.variant-picker').forEach(function (element) { element.remove(); });
            if (App.State.catalogMode !== 'delivery') return;
            this.installCSS();
            var self = this;
            App.State.products.filter(function (product) {
                return product.shop === App.State.currentShop && App.State.selectedProducts.includes(product.id) && self.options(product).length;
            }).forEach(function (product) {
                var item = list.querySelector('.product-item[data-id="' + product.id + '"]');
                if (!item) return;
                var chosen = self.picked(product);
                var kind = product.variantKind === 'факультет' ? 'факультет' : 'цвет';
                var wrap = document.createElement('div');
                wrap.className = 'variant-picker';
                var heading = document.createElement('div');
                heading.className = 'variant-picker-heading';
                heading.textContent = 'Выберите ' + kind + ':';
                wrap.appendChild(heading);
                var buttons = document.createElement('div');
                buttons.className = 'variant-picker-buttons';
                self.options(product).forEach(function (variant) {
                    var active = chosen && chosen.id === variant.id;
                    var button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'variant-pick';
                    button.setAttribute('aria-pressed', active ? 'true' : 'false');
                    button.title = variant.label;
                    var dot = document.createElement('span');
                    dot.className = 'variant-pick-dot';
                    dot.style.backgroundColor = /^#[0-9a-f]{6}$/i.test(variant.hex || '') ? variant.hex : '#999999';
                    button.appendChild(dot);
                    button.appendChild(document.createTextNode(variant.label));
                    button.addEventListener('click', function () { self.chosen(product.id, variant.id); });
                    buttons.appendChild(button);
                });
                wrap.appendChild(buttons);
                var status = document.createElement('div');
                status.className = 'variant-picker-status';
                status.textContent = chosen ? 'Выбрано: ' + chosen.label : 'Выберите вариант, чтобы сформировать доставку.';
                wrap.appendChild(status);
                item.insertAdjacentElement('afterend', wrap);
            });
        },

        // Редактор вариаций находится именно в форме товара специального шаблона.
        renderEditor: function () {
            var container = document.getElementById('dynamicFieldsContainer');
            if (!container) return;
            var old = container.querySelector('#productVariantEditor');
            if (old) old.remove();
            var templateSelect = document.getElementById('simpleTemplateSelect');
            if (!templateSelect || templateSelect.value !== TEMPLATE_ID) return;
            this.installCSS();
            var product = App.State.products.find(function (p) { return p.id === App.State.editingId; });
            var options = Array.isArray(product?.variants) ? product.variants : [];
            var kind = product?.variantKind === 'факультет' ? 'факультет' : 'цвет';
            this.drawEditor(options, kind);
        },
        drawEditor: function (options, kind) {
            var container = document.getElementById('dynamicFieldsContainer');
            var old = container.querySelector('#productVariantEditor');
            if (old) old.remove();
            var section = document.createElement('section');
            section.className = 'variant-edit';
            section.id = 'productVariantEditor';
            var rows = (options || []).map(function (v, i) {
                return '<div class="variant-edit-row" data-variant-row="' + i + '">' +
                    '<img src="' + (validURL(v.image) ? escapeHTML(v.image) : '') + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
                    '<input data-variant-field="label" value="' + escapeHTML(v.label || '') + '" placeholder="Название цвета" aria-label="Название цвета">' +
                    '<input data-variant-field="hex" value="' + escapeHTML(v.hex || '') + '" placeholder="#AABBCC" aria-label="Цвет кружочка">' +
                    '<input data-variant-field="image" value="' + escapeHTML(v.image || '') + '" placeholder="https://… .webp" aria-label="Ссылка на изображение">' +
                    '<input data-variant-field="id" type="hidden" value="' + escapeHTML(v.id || ('v' + (i + 1))) + '">' +
                    '<button type="button" title="Удалить вариант" onclick="App.Variants.removeRow(' + i + ')">×</button></div>';
            });
            section.innerHTML = '<h4>Цветовые варианты товара</h4>' +
                '<p class="variant-edit-note">Каждый цвет должен иметь собственное изображение. При доставке выбранное изображение заменит основное. Предупреждение выводится только в каталоге.</p>' +
                '<div class="form-group"><label>Тип выбора</label><select id="productVariantKind"><option value="цвет"' + (kind === 'цвет' ? ' selected' : '') + '>Цвет</option><option value="факультет"' + (kind === 'факультет' ? ' selected' : '') + '>Факультет</option></select></div>' +
                '<div id="productVariantRows">' + rows.join('') + '</div>' +
                '<div class="variant-edit-actions"><button type="button" onclick="App.Variants.addRow()">+ Добавить вариант</button><small>Название · цвет кружочка · ссылка на картинку</small></div>';
            container.appendChild(section);
        },
        readEditor: function () {
            var section = document.getElementById('productVariantEditor');
            if (!section) return null;
            var rows = Array.from(section.querySelectorAll('.variant-edit-row'));
            var choices = rows.map(function (row) {
                var get = function (field) { return row.querySelector('[data-variant-field="' + field + '"]').value.trim(); };
                return { id: get('id'), label: get('label'), hex: get('hex'), image: get('image') };
            });
            return { kind: document.getElementById('productVariantKind').value, choices: choices };
        },
        addRow: function () {
            var data = this.readEditor();
            if (!data) return;
            var used = new Set(data.choices.map(function (v) { return v.id; }));
            var n = 1;
            while (used.has('v' + n)) n++;
            data.choices.push({ id: 'v' + n, label: '', hex: '', image: '' });
            this.drawEditor(data.choices, data.kind);
        },
        removeRow: function (index) {
            var data = this.readEditor();
            if (!data) return;
            data.choices.splice(index, 1);
            this.drawEditor(data.choices, data.kind);
        },
        validateEditor: function (data) {
            if (!data || !data.choices.length) return 'Добавьте хотя бы один цветовой вариант.';
            var ids = new Set();
            for (var i = 0; i < data.choices.length; i++) {
                var v = data.choices[i];
                if (!v.label || !/^[a-zA-Z0-9_-]+$/.test(v.id)) return 'Укажите названия всех вариантов.';
                if (ids.has(v.id)) return 'У вариантов должны быть уникальные ID.';
                ids.add(v.id);
                if (!/^#[a-fA-F0-9]{6}$/.test(v.hex)) return 'Укажите цвет кружочка в формате #AABBCC.';
                if (!validURL(v.image)) return 'Каждому варианту нужна корректная HTTPS-ссылка на изображение.';
            }
            return '';
        }
    };

    // В генераторе карточек разделяем контексты каталога и доставки.
    var oldCard = App.Message.generateProductCard;
    App.Message.generateProductCard = function (template, fields, contextId, product) {
        if (!App.Variants.options(product).length) return oldCard.call(this, template, fields, contextId, product);
        var cardData = Object.assign({}, fields || {});
        cardData.description = stripChoiceNotice(cardData.description);
        if (contextId === 'catalog') {
            var isHouse = product.variantKind === 'факультет';
            var swatches = App.Variants.options(product).map(function (variant) {
                var hex = /^#[0-9a-fA-F]{6}$/.test(variant.hex || '') ? variant.hex : '#999999';
                return '[color=' + hex + ']●[/color]';
            }).join(' ');
            cardData.description += '\n\n[size=75][color=#A1817E]* обязательно указывайте желаемый ' + (isHouse ? 'факультет' : 'цвет') + '[/color][/size]\n[size=150]' + swatches + '[/size]';
        } else if (String(contextId || '').startsWith('delivery_')) {
            var choice = App.Variants.picked(product);
            if (choice) cardData.image = choice.image;
        }
        return oldCard.call(this, template, cardData, contextId, product);
    };

    // Нельзя случайно выписать доставку не выбрав нужный рисунок.
    var oldUpdate = App.Message.update;
    App.Message.update = function () {
        if (App.State.catalogMode === 'delivery') {
            var missing = App.Variants.missingChoices();
            if (missing.length) {
                var output = document.getElementById('output');
                if (output) output.textContent = 'Выберите цвет или факультет для доставки: ' + missing.map(function (p) { return p.name; }).join('; ');
                return;
            }
        }
        return oldUpdate.apply(this, arguments);
    };

    var oldRender = App.Products.render;
    App.Products.render = function () {
        var result = oldRender.apply(this, arguments);
        App.Variants.renderPickers();
        return result;
    };

    var oldToggle = App.Products.toggle;
    App.Products.toggle = function (id) {
        if (App.State.selectedProducts.includes(id)) App.Variants.unchoose(id);
        return oldToggle.apply(this, arguments);
    };

    var oldClear = App.Products.clearAllSelections;
    App.Products.clearAllSelections = function () {
        App.Variants.selections = Object.create(null);
        return oldClear.apply(this, arguments);
    };

    var oldSetMode = App.UI.setGenerationMode;
    App.UI.setGenerationMode = function () {
        var result = oldSetMode.apply(this, arguments);
        App.Variants.renderPickers();
        return result;
    };

    var oldDynamic = App.Products.renderDynamicFields;
    App.Products.renderDynamicFields = function () {
        var result = oldDynamic.apply(this, arguments);
        App.Variants.renderEditor();
        return result;
    };

    var oldSave = App.Products.saveProduct;
    App.Products.saveProduct = function () {
        var useVariants = document.getElementById('simpleTemplateSelect')?.value === TEMPLATE_ID;
        var variantData = useVariants ? App.Variants.readEditor() : null;
        if (useVariants) {
            var error = App.Variants.validateEditor(variantData);
            if (error) { App.UI.showToast(error, true); return; }
        }
        var editingId = App.State.editingId;
        var before = new Set(App.State.products.map(function (p) { return p.id; }));
        var result = oldSave.apply(this, arguments);
        if (!useVariants) return result;
        var product = editingId != null
            ? App.State.products.find(function (p) { return p.id === editingId; })
            : App.State.products.find(function (p) { return !before.has(p.id); });
        if (product && product.templateId === TEMPLATE_ID) {
            product.variantKind = variantData.kind;
            product.variants = variantData.choices;
            App.Variants.unchoose(product.id);
            App.Storage.saveProducts();
            App.Products.render();
        }
        return result;
    };
})();
