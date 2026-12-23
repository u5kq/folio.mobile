(()=>{
const $=id=>document.getElementById(id),providers=window.FOLIO_PROVIDERS||[],devices=window.FOLIO_DEVICES||[],params=new URLSearchParams(location.search),money=n=>'¥'+Math.round(Number(n)||0).toLocaleString('ja-JP'),num=v=>v===''||v==null?null:Math.max(0,Number(v)||0),safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),activeProviders=providers.filter(p=>p.group!=='archive'),lineRoot=$('line-cards');
let firstPrefill=true;
const choices={usage:['〜3GB','3〜10GB','10〜30GB','30〜60GB','60GB以上','不明'],voice:['なし','5分かけ放題','10分かけ放題','完全かけ放題','従量通話'],method:['一括購入','分割購入','返却プログラム（実額入力）'],terms:['24回','36回','48回','その他']};
const option=(items,selected)=>items.map((v,i)=>'<option value="'+i+'" '+(String(i)===String(selected)?'selected':'')+'>'+safe(v)+'</option>').join('');
const providerById=id=>activeProviders.find(p=>p.id===id)||null;
const planUrl=(p,i)=>p?.plans?.[i]?.url||p?.website||'#';
function providerOptions(selected){return activeProviders.map(p=>'<option value="'+safe(p.id)+'" '+(p.id===selected?'selected':'')+'>'+safe(p.name)+' ・ '+safe(p.type)+'</option>').join('')}
function planOptions(p,selected){return (p?.plans||[]).map((x,i)=>'<option value="'+i+'" '+(Number(selected)===i?'selected':'')+'>'+safe(x.name)+'</option>').join('')||'<option value="">登録プランなし・公式ページで確認</option>'}
function deviceOptions(selected,carrier){const matched=devices.filter(d=>(d.carriers||[]).some(x=>x.id===carrier));return '<option value="">端末を購入しない</option>'+matched.map(d=>'<option value="'+safe(d.id)+'" '+(d.id===selected?'selected':'')+'>'+safe(d.maker)+' ・ '+safe(d.name)+'</option>').join('')}
function discountOptions(p,selected){return '<option value="">割引・キャンペーンを選択（自動適用しません）</option>'+(p?.discounts||[]).map((d,i)=>'<option value="'+i+'" '+(String(i)===String(selected)?'selected':'')+'>'+safe(d.name)+'</option>').join('')}
function snapshot(){return [...lineRoot.querySelectorAll('.sales-pro-line-card')].map(card=>{const o={};card.querySelectorAll('[data-key]').forEach(el=>{o[el.dataset.key]=el.value;if(el.dataset.key==='fee')o.feeAuto=el.dataset.autoPrice==='true';});return o;})}
function lineCard(i,data={}){
 const defaultProvider=data.carrier||((firstPrefill&&i===0&&providerById(params.get('provider')))?params.get('provider'):(activeProviders[0]?.id||'')),p=providerById(defaultProvider),prefillPlan=(firstPrefill&&i===0&&params.has('plan'))?params.get('plan'):data.plan,selectedDevice=data.device||((i===0&&firstPrefill)?params.get('device')||'':''),purchase=!!selectedDevice||data.purchase==='yes',usage=data.usage??choices.usage.indexOf($('usage').value);
 return '<article class="sales-pro-line-card" data-line="'+i+'"><div class="sales-pro-line-head"><div class="sales-pro-line-title"><span class="sales-pro-line-no">LINE / '+String(i+1).padStart(2,'0')+'</span><b>回線 '+(i+1)+'</b></div><strong class="sales-pro-line-total" data-role="line-total">未計算</strong><div class="sales-pro-line-tools"><button type="button" data-action="duplicate" aria-label="回線を複製">複製</button><button type="button" data-action="remove" aria-label="回線を削除">削除</button></div></div><div class="sales-pro-line-fields"><label><span>利用者区分</span><select data-key="role">'+option(['本人','家族A','家族B','家族C','家族D','その他'],data.role??i)+'</select></label><label><span>通信会社・ブランド</span><select data-key="carrier">'+providerOptions(defaultProvider)+'</select></label><label><span>料金プラン</span><select data-key="plan">'+planOptions(p,prefillPlan)+'</select></label><label><span>データ使用量</span><select data-key="usage">'+option(choices.usage,usage)+'</select></label><label><span>月間データ量（GB・段階制プラン用）</span><input data-key="usageGb" type="number" min="0" step="0.1" value="'+safe(data.usageGb||'')+'" placeholder="例：1.8"></label><label><span>現在の月額支払（円・任意）</span><input data-key="currentFee" type="number" min="0" step="1" value="'+safe(data.currentFee??'')+'" placeholder="現在の請求額"></label><label><span>月額基本料金（円）</span><input data-key="fee" type="number" min="0" step="1" value="'+safe(data.fee??'')+'" '+(data.feeAuto?'data-auto-price="true"':'')+' placeholder="登録済みプランは自動入力"></label><label><span>通話オプション・通話料（月額・円）</span><input data-key="voiceFee" type="number" min="0" step="1" value="'+safe(data.voiceFee??'')+'" placeholder="金額を入力／従量通話は分数から試算"></label><label><span>通話内容・オプション</span><select data-key="voice">'+option(choices.voice,data.voice??0)+'</select></label><label><span>従量通話時間（月・分）</span><input data-key="voiceMinutes" type="number" min="0" step="1" value="'+safe(data.voiceMinutes??'')+'" placeholder="例：25"></label><label><span>割引・キャンペーン候補</span><select data-key="discountId">'+discountOptions(p,data.discountId)+'</select><a data-role="discount-link" class="sales-pro-discount-link" href="'+safe(p?.discounts?.[Number(data.discountId)]?.url||p?.website||'#')+'" target="_blank" rel="noopener">割引条件を公式確認 ↗</a></label><label><span>確認済み月額割引合計（円）</span><input data-key="discount" type="number" min="0" step="1" value="'+safe(data.discount??'0')+'" placeholder="確認後に入力"></label><label class="field-wide"><span>割引名・適用条件／確認メモ</span><input data-key="discountName" type="text" value="'+safe(data.discountName||'')+'" placeholder="併用条件・対象回線・期間など"></label></div><div class="sales-pro-line-footer"><span data-role="plan-source">料金・条件は公式情報を確認</span><a data-role="plan-link" href="'+safe(planUrl(p,Number(prefillPlan||0)))+'" target="_blank" rel="noopener">公式プラン情報 ↗</a></div><div class="sales-pro-device-fields" data-role="device-panel" '+(purchase?'':'hidden')+'><div class="sales-pro-device-fields-head"><b>端末・購入条件</b><span>DEVICE / PAYMENT</span></div><div class="sales-pro-device-preview" data-role="device-preview"></div><div class="sales-pro-device-grid"><label><span>端末カタログ（取扱登録機種）</span><select data-key="device">'+deviceOptions(selectedDevice,defaultProvider)+'</select></label><label><span>購入方法</span><select data-key="method">'+option(choices.method,data.method??1)+'</select></label><label><span>端末販売価格・総額（円）</span><input data-key="deviceTotal" type="number" min="0" step="1" value="'+safe(data.deviceTotal??'')+'" placeholder="公式販売価格"></label><label><span>端末値引き（円）</span><input data-key="deviceDiscount" type="number" min="0" step="1" value="'+safe(data.deviceDiscount??'0')+'" placeholder="確認済み値引き"></label><label><span>分割回数</span><select data-key="terms">'+option(choices.terms,data.terms??0)+'</select></label><label><span>実際の端末月額負担（円）</span><input data-key="deviceMonthly" type="number" min="0" step="1" value="'+safe(data.deviceMonthly??'')+'" placeholder="返却プログラム等の実額"></label><label><span>端末購入時の初回支払・頭金（円）</span><input data-key="deviceUpfront" type="number" min="0" step="1" value="'+safe(data.deviceUpfront??'0')+'" placeholder="0"></label><label><span>端末関連の初期費用（円）</span><input data-key="deviceInitial" type="number" min="0" step="1" value="'+safe(data.deviceInitial??'0')+'" placeholder="0"></label></div><p class="sales-pro-footnote" data-role="device-note">端末価格・分割条件・返却時負担は公式販売ページで確認してください。</p></div></article>';
}
function renderLines(saved){
 const count=Math.min(6,Math.max(1,Number($('line-count').value)||1)),old=saved||snapshot();
 firstPrefill=old.length===0;
 lineRoot.innerHTML=Array.from({length:count},(_,i)=>lineCard(i,old[i]||{})).join('');
 firstPrefill=false;
 lineRoot.querySelectorAll('.sales-pro-line-card').forEach(card=>{updatePlanPrice(card);updateCardMeta(card);updateDeviceNote(card);});
 updateEstimate();syncLineCount();
}
function syncLineCount(){const n=lineRoot.querySelectorAll('.sales-pro-line-card').length;$('line-count').value=String(n);$('hero-line-count').textContent=n+'回線';}
function onLineChange(e){
 const card=e.target.closest('.sales-pro-line-card');if(!card)return;
 const key=e.target.dataset.key;
 if(key==='carrier'){const p=providerById(e.target.value),plan=card.querySelector('[data-key="plan"]');plan.innerHTML=planOptions(p,0);card.querySelector('[data-key="discountId"]').innerHTML=discountOptions(p,'');const fee=card.querySelector('[data-key="fee"]');fee.value='';delete fee.dataset.autoPrice;const dev=card.querySelector('[data-key="device"]');dev.innerHTML=deviceOptions('',e.target.value);card.querySelector('[data-role="device-panel"]').hidden=true;const dl=card.querySelector('[data-role="discount-link"]');if(dl){dl.href=p?.website||'#';dl.textContent='割引条件を公式確認 ↗';}updatePlanPrice(card);updateCardMeta(card);updateDeviceNote(card);}
 if(key==='plan'||key==='usageGb'){updatePlanPrice(card);updateCardMeta(card);}
 if(key==='device'){card.querySelector('[data-role="device-panel"]').hidden=!e.target.value;updateDeviceNote(card);}
 if(['method','terms','deviceTotal','deviceDiscount','deviceMonthly'].includes(key))updateDeviceNote(card);
 if(key==='fee')delete e.target.dataset.autoPrice;
 if(key==='discountId'){const p=providerById(card.querySelector('[data-key="carrier"]').value),d=p?.discounts?.[Number(e.target.value)],a=card.querySelector('[data-role="discount-link"]');if(a){a.href=d?.url||p?.website||'#';a.textContent=d?'この割引の公式条件 ↗':'割引条件を公式確認 ↗';}if(d)card.querySelector('[data-key="discountName"]').value=d.name+'：'+(d.detail||'適用条件を公式確認');}
 updateEstimate();
}
function updatePlanPrice(card){
 const p=providerById(card.querySelector('[data-key="carrier"]').value),pl=p?.plans?.[Number(card.querySelector('[data-key="plan"]').value)],fee=card.querySelector('[data-key="fee"]');
 if(!fee||(!fee.dataset.autoPrice&&fee.value!==''))return;
 let price=Number.isFinite(pl?.price)?pl.price:null;
 if(pl?.priceMode==='tiered'){const raw=card.querySelector('[data-key="usageGb"]')?.value||'',gb=Number(raw),tier=raw!==''?(pl.tiers||[]).find(t=>gb<=t.maxGB):null;price=tier?tier.price:null;}
 if(price!==null){fee.value=String(price);fee.dataset.autoPrice='true';}
 else if(fee.dataset.autoPrice==='true'){fee.value='';delete fee.dataset.autoPrice;}
}
function updateCardMeta(card){
 const p=providerById(card.querySelector('[data-key="carrier"]').value),index=Number(card.querySelector('[data-key="plan"]').value),pl=p?.plans?.[index],source=card.querySelector('[data-role="plan-source"]'),link=card.querySelector('[data-role="plan-link"]');
 source.textContent=pl?(pl.detail||'料金・条件は公式情報を確認')+(pl.verifiedAt?' ／ 情報確認 '+pl.verifiedAt:''):'このプランの料金データは未登録です。公式料金を確認して入力してください。';
 link.href=pl?planUrl(p,index):(p?.website||'#');link.textContent=pl?'公式プラン情報 ↗':'通信会社公式サイト ↗';
}
function updateDeviceNote(card){
 const d=devices.find(x=>x.id===card.querySelector('[data-key="device"]').value),note=card.querySelector('[data-role="device-note"]'),preview=card.querySelector('[data-role="device-preview"]');
 if(note)note.textContent=d?d.name+' / '+d.maker+'。メーカー仕様・販売価格・対象プラン・返却条件は各公式販売ページで確認してください。':'端末価格・分割条件・返却時負担は販売窓口・契約プラン・キャンペーンで異なります。公式見積もりの実額を入力してください。';
 if(preview){const url=d?.image&&d.image.startsWith('https://')?d.image:'';preview.innerHTML=d?'<div class="sales-pro-device-preview-inner">'+(url?'<img src="'+safe(url)+'" alt="'+safe(d.name)+'">':'<span class="device-preview-placeholder">▯</span>')+'<div><b>'+safe(d.name)+'</b><small>'+safe(d.maker)+' ・ 取扱登録端末</small><a href="'+safe(d.productUrl||d.makerUrl||'#')+'" target="_blank" rel="noopener">製品公式情報 ↗</a></div></div>':'';}
}
function calculateLine(card){
 const get=k=>card.querySelector('[data-key="'+k+'"]')?.value??'',p=providerById(get('carrier')),plan=p?.plans?.[Number(get('plan'))],baseRaw=get('fee'),voiceRaw=get('voiceFee'),discountRaw=get('discount'),base=num(baseRaw)||0,voice=voiceRaw!==''?(num(voiceRaw)||0):(Number(get('voice'))===4?Math.ceil((num(get('voiceMinutes'))||0)*2)*22:0),discount=Math.min(base+voice,num(discountRaw)||0),net=Math.max(0,base+voice-discount),deviceId=get('device'),device=devices.find(d=>d.id===deviceId),method=choices.method[Number(get('method'))]||choices.method[1],totalRaw=get('deviceTotal'),deviceTotal=num(totalRaw)||0,deviceDiscount=Math.min(deviceTotal,num(get('deviceDiscount'))||0),afterDiscount=Math.max(0,deviceTotal-deviceDiscount),monthlyOverride=num(get('deviceMonthly')),termsValue=choices.terms[Number(get('terms'))]||'24回',terms=termsValue==='36回'?36:termsValue==='48回'?48:termsValue==='その他'?0:24;
 let deviceMonthly=0,initial=0,missing=[];
 if(!plan)missing.push('料金プラン');
 if(baseRaw==='')missing.push('基本料金');
 if(deviceId){
  if(!device)missing.push('端末情報');
  if(method==='一括購入'){if(totalRaw==='')missing.push('端末価格');else initial+=afterDiscount;}
  else if(method==='分割購入'){if(get('deviceMonthly')!=='')deviceMonthly=monthlyOverride||0;else if(totalRaw!==''&&terms>0)deviceMonthly=Math.ceil(afterDiscount/terms);else missing.push('端末分割額');}
  else{if(get('deviceMonthly')==='')missing.push('返却プログラムの月額実額');else deviceMonthly=monthlyOverride||0;if(totalRaw==='')missing.push('端末総額（参考）');}
  initial+=(num(get('deviceUpfront'))||0)+(num(get('deviceInitial'))||0);
 }
 const currentFee=num(get('currentFee'));
 return{currentFee,role:get('role'),provider:p?.name||'通信会社未選択',plan:plan?.name||'プラン未選択',usage:choices.usage[Number(get('usage'))]||'不明',base,voice,discount,net,deviceMonthly,initial,missing,device:device?.name||'端末継続利用',method,discountName:get('discountName'),total:net+deviceMonthly};
}
function updateEstimate(){
 const cards=[...lineRoot.querySelectorAll('.sales-pro-line-card')],rows=cards.map(calculateLine);
 let base=0,voice=0,discount=0,device=0,currentTotal=0,currentCount=0,initial=(num($('global-initial').value)||0)+(num($('other-initial').value)||0),missing=0;
 rows.forEach((r,i)=>{if(r.currentFee!==null){currentTotal+=r.currentFee;currentCount++;}base+=r.base;voice+=r.voice;discount+=r.discount;device+=r.deviceMonthly;initial+=r.initial;missing+=r.missing.length;cards[i].querySelector('[data-role="line-total"]').textContent=r.missing.includes('基本料金')?'金額確認待ち':money(r.total)+'/月';});
 const commNet=Math.max(0,base+voice-discount),grand=commNet+device,ready=missing===0&&rows.length>0;
 $('grand-monthly').textContent=money(grand);$('monthly-all').textContent=money(commNet);$('device-monthly').textContent=money(device);$('initial-total').textContent=money(initial);$('summary-line-count').textContent=rows.length+'回線';$('first-month-total').textContent=money(grand+initial);$('annual-total').textContent=money(grand*12);
 $('estimate-before').textContent=currentCount===rows.length&&rows.length?money(currentTotal):'未入力';
 $('estimate-difference').textContent=currentCount===rows.length&&rows.length?((currentTotal-grand)>=0?money(currentTotal-grand)+' 安くなる目安':money(grand-currentTotal)+' 高くなる目安'):'比較未入力';
 $('breakdown-base').textContent=money(base+voice);$('breakdown-discount').textContent='− '+money(discount);$('breakdown-device').textContent='＋ '+money(device);$('breakdown-total').textContent=money(grand);
 $('hero-estimate-monthly').textContent=money(grand);$('hero-line-count').textContent=rows.length+'回線';$('hero-initial').textContent=money(initial);
 $('estimate-readiness').textContent=missing?'確認待ち '+missing+'項目':'入力項目を確認';$('estimate-readiness').classList.toggle('is-incomplete',missing>0);
 const status=missing?'未入力・未確認の金額があります。表示額は確定見積もりではありません。':'入力された金額を集計しています。適用条件は公式確認が必要です。';
 $('hero-estimate-status').textContent=status;$('estimate-status').textContent=status;
 $('hearing-tip').textContent=$('scenario').selectedOptions[0].text+' ／ '+$('usage').value+' ／ 重視：'+$('priority').value+'。回線ごとの利用量・通話・端末残債も確認しましょう。';
 $('global-estimate-note').textContent=$('discount-name').value?'共通メモ：'+$('discount-name').value:'';
 $('estimate-line-summary').innerHTML=rows.map(r=>'<article class="sales-pro-summary-row"><div><b>'+safe(r.role)+' ・ '+safe(r.provider)+' ／ '+safe(r.plan)+'</b><small>'+safe(r.device)+' / '+safe(r.method)+' / '+safe(r.usage)+'</small><div class="sales-pro-summary-tags">'+(r.missing.length?'<span>確認待ち：'+safe(r.missing.join('・'))+'</span>':'<span>入力金額集計済み</span>')+(r.discountName?'<span>'+safe(r.discountName)+'</span>':'')+'</div></div><div><small>通信 '+money(r.base+r.voice)+' − 割引 '+money(r.discount)+'<br>端末 '+money(r.deviceMonthly)+'/月</small></div><strong>'+money(r.total)+'/月</strong></article>').join('')||'<p class="sales-pro-empty">回線カードを作成すると、ここに内訳が表示されます。</p>';
}
lineRoot.addEventListener('input',onLineChange);lineRoot.addEventListener('change',onLineChange);
lineRoot.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const card=b.closest('.sales-pro-line-card'),saved=snapshot(),index=Number(card.dataset.line);if(b.dataset.action==='remove'){if(saved.length<=1)return;saved.splice(index,1);}else if(b.dataset.action==='duplicate'){if(saved.length>=6)return;saved.splice(index+1,0,{...saved[index]});} $('line-count').value=String(saved.length);renderLines(saved);});
$('build-lines').addEventListener('click',()=>renderLines(snapshot()));
$('line-count').addEventListener('change',()=>renderLines(snapshot()));
['scenario','usage','priority','global-initial','other-initial'].forEach(id=>$(id).addEventListener('input',updateEstimate));
$('reset-sales-side').addEventListener('click',reset);$('reset-sales').addEventListener('click',reset);
function reset(){$('scenario').value='mnp';$('line-count').value='1';$('usage').value='10〜30GB';$('priority').selectedIndex=0;$('global-initial').value='';$('other-initial').value='';$('discount-name').value='';params.delete('provider');params.delete('plan');params.delete('device');history.replaceState({},'',location.pathname);renderLines([]);}
$('print-estimate').addEventListener('click',()=>window.print());
renderLines([]);
})();