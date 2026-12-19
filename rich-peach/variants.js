(function(){
'use strict';
// Load the existing shared module synchronously before this adapter (see index.html).
var A=window.App,V=A&&A.Variants;if(!V)return;
var render=V.renderPickers;V.renderPickers=function(){render.apply(this,arguments);document.querySelectorAll('.product-item[data-id]').forEach(function(el){var p=A.State.products.find(function(p){return String(p.id)===el.dataset.id});if(!p||p.variantKind!=='сорт')return;var picker=el.nextElementSibling;if(picker&&picker.classList.contains('variant-picker'))picker.querySelector('.variant-picker-heading').textContent='Выберите сорт:';});};
var draw=V.drawEditor;V.drawEditor=function(options,kind){draw.call(this,options,kind);var s=document.getElementById('productVariantKind');if(s){s.add(new Option('Сорт','сорт'));if(kind==='сорт')s.value=kind;}};
var editor=V.renderEditor;V.renderEditor=function(){editor.apply(this,arguments);var p=A.State.products.find(function(p){return p.id===A.State.editingId});var s=document.getElementById('productVariantKind');if(s&&p&&p.variantKind==='сорт')s.value='сорт';};
var card=A.Message.generateProductCard;A.Message.generateProductCard=function(t,fields,context,p){var f=Object.assign({},fields);var v=V.picked(p);if(v&&String(context).startsWith('delivery_')){f.name=(f.name||p.name)+' · '+v.label;}var result=card.call(this,t,f,context,p);if(p&&p.variantKind==='сорт'&&context==='catalog')result=result.replace(/желаемый цвет/g,'желаемый сорт');return result;};
})();
