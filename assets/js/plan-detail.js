(()=>{
const q=new URLSearchParams(location.search),providerId=q.get('provider'),raw=q.get('plan'),index=raw===null?-1:Number(raw);
const providers=window.FOLIO_PROVIDERS||[],p=providers.find(x=>x.id===providerId),plan=p&&Array.isArray(p.plans)?p.plans[index]:null;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'¥'+Number(n||0).toLocaleString('ja-JP');
const put=(id,value)=>{const el=$(id);if(el)el.textContent=value??'公式確認待ち';};
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'');}catch(e){return '';}};
if(!p||!plan||!Number.isInteger(index)||index<0){put('plan-name','プランが見つかりません');put('plan-intro','通信会社一覧からプランを選び直してください。');if($('official-link'))$('official-link').hidden=true;return;}
const colors={docomo:['#cc0033','#fff1f4'],au:['#eb5500','#fff3e9'],softbank:['#e60012','#fff0f0'],rakuten:['#bf0000','#fff1f1'],ahamo:['#008bd2','#edf8ff'],povo:['#5b3cc4','#f3efff'],linemo:['#00a99d','#eafffc'],ymobile:['#e5007e','#fff0f7'],uqmobile:['#009fe8','#edf8ff'],iijmio:['#1c3865','#eef3fa'],mineo:['#00a95f','#eaf8f0']};
const color=colors[p.id]||['#353535','#f4f4f1'];
document.documentElement.style.setProperty('--plan-accent',color[0]);document.documentElement.style.setProperty('--plan-soft',color[1]);document.body.classList.add('plan-brand-'+p.id);
document.title=plan.name+' | '+p.name+' | folio.mobile';
put('provider-crumb',p.name);put('plan-brand-mark',p.brand||p.name);put('plan-name',plan.name);put('plan-intro',plan.detail||'料金・条件の詳細は公式情報をご確認ください。');
put('plan-status',plan.status||'受付状況は公式情報を確認');
put('plan-capacity',plan.capacity||'プラン詳細を確認');put('plan-data',plan.capacity||'公式確認待ち');
put('plan-voice',plan.voice||'公式情報で確認');
put('plan-sim',plan.sim||'音声SIM／eSIM等、提供条件を公式確認');
put('plan-initial',plan.initial||'公式確認待ち');
put('plan-addons',plan.addons||'公式確認待ち');
put('plan-extra',[plan.extra||plan.notes,p.planNotes].filter(Boolean).join(' / ')||'公式確認待ち');put('plan-data-policy',plan.extra||plan.notes||'公式確認待ち');
put('plan-cancel',plan.cancel||'契約約款・解約条件を公式確認');
put('plan-conditions',plan.conditions||'割引・キャンペーン・併用条件は公式情報の確認待ちです。');
put('plan-features',plan.detail||'公式確認待ち');
put('plan-eligibility',plan.conditions||'公式確認待ち');
let priceText='条件を入力して算出／公式確認';
if(plan.priceMode==='tiered'&&Array.isArray(plan.tiers))priceText=plan.tiers.map(t=>money(t.price)).join('〜')+'／月（段階制）';
else if(Number.isFinite(plan.price))priceText=money(plan.price)+'／月';
else if(plan.priceMode==='usage')priceText='利用量・購入内容により変動';
else if(plan.priceMode==='capacity'&&plan.capacityOptions?.length){const vals=plan.capacityOptions.map(x=>x.price);priceText='容量別 '+money(Math.min(...vals))+'〜'+money(Math.max(...vals))+'／月（割引前）';}
put('plan-price',priceText);put('plan-price-hero',priceText);
put('plan-capacity-hero',plan.capacity||'容量は公式確認');put('plan-status',plan.status||'現行プラン・公式情報掲載');
put('plan-source-date','最終確認日：'+(plan.verifiedAt||'未確認'));
put('plan-source-hero','確認日：'+(plan.verifiedAt||'未確認'));
put('source-note',host(plan.url||p.website)+' の公式案内を参照。掲載情報は確認日時点の内容です。');
const tier=$('plan-tier-table');
if(tier){
 if(plan.capacityOptions?.length)tier.innerHTML='<h3>データ容量別の月額基本料金</h3><div class="plan-capacity-grid">'+plan.capacityOptions.map(t=>'<div><span>'+esc(t.capacity)+'</span><b>'+money(t.price)+'</b><small>／月・割引前</small></div>').join('')+'</div><p class="plan-detail-caption">容量ごとの基本料金です。家族シェア・容量増量・カード特典・キャンペーンなどの適用後金額は、対象条件を公式料金表で確認してください。</p>';
 else if(plan.tiers?.length)tier.innerHTML='<h3>データ使用量ごとの月額基本料金</h3><div class="plan-tier-grid">'+plan.tiers.map((t,i)=>'<div><span>'+esc(i===0?'〜'+t.maxGB+'GB':plan.tiers[i-1].maxGB+'GB超〜'+t.maxGB+'GB')+'</span><b>'+money(t.price)+'</b><small>／月・割引前</small></div>').join('')+'</div><p class="plan-detail-caption">実際の料金判定単位・境界値・割引適用後の金額は公式料金表をご確認ください。</p>';
 else if(plan.toppings?.length)tier.innerHTML='<h3>代表的なトッピング料金</h3><p>都度購入型のため固定月額ではありません。購入時点の販売内容が優先されます。</p>';
}
const discounts=$('plan-discount-list');
if(discounts){
 const ds=(p.discounts||[]).map(d=>({name:d.name,detail:d.detail||'適用条件・併用可否を公式確認',url:d.url||p.website}));
 discounts.innerHTML=ds.length?ds.map(d=>'<a class="plan-detail-row" href="'+esc(d.url||'#')+'" target="_blank" rel="noopener"><b>'+esc(d.name)+'</b><span>'+esc(d.detail)+'</span><i>公式条件 ↗</i></a>').join(''):'<p class="plan-detail-caption">このプランに紐づく割引データは未登録です。割引が存在しないことを意味しません。</p>';
}
const toppings=$('plan-topping-list');
if(toppings)toppings.innerHTML=(plan.toppings||[]).map(t=>'<div class="plan-detail-row"><b>'+esc(t.name)+'</b><span>'+esc(t.validity||'')+'</span><strong>'+money(t.price)+'</strong></div>').join('');
const estimate=$('estimate-plan-link');
if(estimate){estimate.href='../sales.html?provider='+encodeURIComponent(p.id)+'&plan='+index;estimate.hidden=false;}
const a=$('official-link');
if(a){a.href=plan.url||p.website||'#';a.hidden=!a.href||a.href==='#';}
const devices=(window.FOLIO_DEVICES||[]).filter(d=>(d.carriers||[]).some(c=>c.id===p.id)),list=$('plan-device-list'),note=$('plan-device-note');
if(list)list.innerHTML=devices.slice(0,12).map(d=>{const c=d.carriers.find(x=>x.id===p.id);return '<a class="plan-device-row" href="../devices/detail.html?id='+encodeURIComponent(d.id)+'"><span><b>'+esc(d.name)+'</b><small>'+esc(d.kind||'端末')+'</small></span><span><b>'+esc(c.program||'購入条件確認')+'</b><small>'+esc(c.status||'取扱状況確認')+'</small></span><i>↗</i></a>';}).join('')||'<p class="muted">取扱機種の登録準備中です。SIMのみ契約で利用できる端末は、動作確認情報を別途確認してください。</p>';
if(note)note.textContent='この一覧は通信会社単位の取扱登録機種です。プランごとの購入可否・在庫・カラー・容量は個別に異なります。';
const back=$('back-provider');if(back)back.href='../providers/detail.html?id='+encodeURIComponent(p.id);
})();