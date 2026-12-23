(() => {
const grid=document.getElementById('provider-grid'),search=document.getElementById('provider-search'),filters=document.getElementById('provider-filters');
if(!grid||!window.FOLIO_PROVIDERS)return;
let active='all';
const initials={docomo:'docomo',au:'au',softbank:'SB',rakuten:'R',ahamo:'ahamo',linemo:'LINEMO',povo:'povo',ymobile:'Y!',uqmobile:'UQ',iijmio:'IIJ',mineo:'mineo',jcom:'J:'};
function render(){const q=(search.value||'').toLowerCase().trim();const rows=window.FOLIO_PROVIDERS.filter(p=>(active==='all'||p.group===active)&&(p.name+' '+p.brand+' '+p.type).toLowerCase().includes(q));grid.innerHTML=rows.map(p=>'<a class="provider-card" href="providers/detail.html?id='+encodeURIComponent(p.id)+'"><span class="provider-logo">'+(initials[p.id]||p.brand)+'</span><span class="provider-copy"><small>'+p.type+'</small><h2>'+p.name+'</h2><p>'+p.status+'</p></span><span class="provider-arrow">↗</span></a>').join('')||'<p class="data-note">該当する通信会社・ブランドがありません。</p>';}
search.addEventListener('input',render);filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;active=b.dataset.filter;filters.querySelectorAll('.pill').forEach(x=>x.classList.toggle('active',x===b));render();});render();
})();