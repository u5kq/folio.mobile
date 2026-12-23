(() => {
const id=new URLSearchParams(location.search).get('id');const p=(window.FOLIO_PROVIDERS||[]).find(x=>x.id===id);
if(!p){document.getElementById('brand-name').textContent='ブランドが見つかりません';document.getElementById('brand-summary').textContent='一覧から通信会社・ブランドを選び直してください。';return;}
document.title=p.name+' | folio.mobile';document.getElementById('brand-name').textContent=p.name;document.getElementById('crumb-name').textContent=p.name;document.getElementById('brand-mark').textContent=p.brand;document.getElementById('brand-type').textContent=p.type.toUpperCase();document.getElementById('brand-summary').textContent=p.summary;document.getElementById('brand-status').textContent=p.status;const a=document.getElementById('official-link');a.href=p.website;
})();