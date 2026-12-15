'use strict';
// Add the approved HTTPS endpoint and optional Yandex Metrica counter before publishing.
const CONFIG={endpoint:'',metrikaId:null,privacyUrl:'',logoUrl:''};
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const params=new URLSearchParams(location.search), tracking={};
for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id','yclid']){try{const v=params.get(key);if(v)sessionStorage.setItem('cheber_'+key,v);const saved=v||sessionStorage.getItem('cheber_'+key);if(saved)tracking[key]=saved;}catch{const v=params.get(key);if(v)tracking[key]=v;}}
const track=(event)=>{if(CONFIG.metrikaId&&typeof window.ym==='function')window.ym(CONFIG.metrikaId,'reachGoal',event);};
if(CONFIG.logoUrl)$$('.brand').forEach(el=>{const img=document.createElement('img');img.src=CONFIG.logoUrl;img.alt='Курорт Чебер';el.replaceChildren(img);});
// Local images may be supplied by the editor; remote stock sources are temporary.
$$('.photo img').forEach(img=>{const fallback=()=>{img.hidden=true;img.style.display='none';img.nextElementSibling.hidden=false;};img.addEventListener('error',()=>{if(img.dataset.triedLocal!=='1'){img.dataset.triedLocal='1';img.src=img.dataset.local;}else fallback();});if(img.complete&&!img.naturalWidth)img.dispatchEvent(new Event('error'));});
const lead=$('#lead-dialog'), doc=$('#document-dialog');
function openDialog(d){if(!d.open)d.showModal();document.body.classList.add('modal-open');}
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{if(!$$('dialog[open]').length)document.body.classList.remove('modal-open');});d.addEventListener('click',e=>{if(e.target===d)d.close();});});
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
$$('[data-offer]').forEach(b=>b.addEventListener('click',()=>{const f=$('#modal-form');f.elements.offer.value=b.dataset.offer;$('.selected-offer',f).textContent=b.dataset.offer;$('.selected-offer',f).hidden=false;$('.form-status',f).textContent='';openDialog(lead);track('request_click');}));
$$('[data-document]').forEach(b=>b.addEventListener('click',()=>{if(CONFIG.privacyUrl){window.open(CONFIG.privacyUrl,'_blank','noopener,noreferrer');}else openDialog(doc);}));
function digits(value){let d=value.replace(/\D/g,'');if(d[0]==='7'||d[0]==='8')d=d.slice(1);return d.slice(0,10);}
function mask(d){let s='+7';if(d.length)s+=' ('+d.slice(0,3);if(d.length>=3)s+=')';if(d.length>3)s+=' '+d.slice(3,6);if(d.length>6)s+='-'+d.slice(6,8);if(d.length>8)s+='-'+d.slice(8,10);return s;}
$$('[name=phone]').forEach(input=>{input.addEventListener('focus',()=>{if(!input.value)input.value='+7 ';});input.addEventListener('input',()=>{input.setCustomValidity('');if(!input.value)return;input.value=mask(digits(input.value));});input.addEventListener('blur',()=>{if(!digits(input.value))input.value='';});});
$$('[data-lead]').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();const phone=f.elements.phone,status=$('.form-status',f),btn=$('button[type=submit]',f);phone.setCustomValidity(digits(phone.value).length===10?'':'Введите 10 цифр номера телефона после +7.');if(!f.reportValidity())return;track('lead_submit_attempt');if(!CONFIG.endpoint||!CONFIG.privacyUrl){status.textContent='Рабочий макет: обработчик заявок и документы ещё не подключены. Данные не отправлены.';return;}const payload={...Object.fromEntries(new FormData(f)),...tracking};btn.disabled=true;status.textContent='Отправка…';try{const response=await fetch(CONFIG.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!response.ok)throw Error('HTTP '+response.status);const result=await response.json();if(result.success!==true)throw Error('Not confirmed');status.textContent='Заявка отправлена.';track('lead_submit');const offer=f.elements.offer.value;f.reset();f.elements.offer.value=offer;}catch{status.textContent='Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.';}finally{btn.disabled=false;}}));

const siteHeader = document.querySelector('.header');
if (siteHeader && 'ResizeObserver' in window) {
  const updateHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', siteHeader.offsetHeight + 'px');
  };
  updateHeaderHeight();
  new ResizeObserver(updateHeaderHeight).observe(siteHeader);
}
