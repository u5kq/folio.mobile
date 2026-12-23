/* Connect fixed-service suggestions to the estimate fields without inventing a quote. */
(()=> {
 const catalog=window.FOLIO_FIXED_SERVICES;
 if(!catalog)return;
 const setup=(kind,inputId,listId)=>{
  const input=document.getElementById(inputId);if(!input)return;
  const list=document.createElement('datalist');list.id=listId;
  const rows=catalog[kind]||[];
  rows.forEach(item=>item.plans.forEach(plan=>{
   const option=document.createElement('option');option.value=item.name+'｜'+plan;list.appendChild(option);
  }));
  input.insertAdjacentElement('afterend',list);
  let note=input.parentElement.querySelector('.fixed-service-source');
  if(!note){note=document.createElement('small');note.className='fixed-service-source';note.style.cssText='display:block;margin-top:5px;font-size:10px;line-height:1.6;color:#777';input.insertAdjacentElement('afterend',note);}
  const update=()=>{
   const value=input.value.trim();
   const item=rows.find(x=>value===x.name||value.startsWith(x.name+'｜'));
   if(!item){note.textContent='候補から選ぶか、サービス名を入力してください。料金は公式見積もりを確認して入力します。';return;}
   note.replaceChildren();
   const plan=value.includes('｜')?value.split('｜').slice(1).join('｜'):'';const price=(item.referencePrices||[]).find(x=>x.plan===plan);const status=document.createElement('span');status.textContent=item.status+(price?'。 公式掲載の参考価格：'+Number(price.monthly).toLocaleString('ja-JP')+'円/月（'+price.plan+'、'+(price.validFrom?'適用開始 '+price.validFrom:price.validUntil?'適用期限 '+price.validUntil:'掲載額')+'）。実際の契約条件・追加費用は公式ページで確認。':'。料金は住居タイプ・地域・使用量等で異なるため、公式見積もりの金額を入力してください。')+' ';
   const link=document.createElement('a');link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='公式情報を確認';link.style.cssText='text-decoration:underline;color:inherit';
   note.append(status,link);
  };
  input.addEventListener('input',update);update();
 };
 setup('internet','home-net-name','home-net-options');
 setup('electricity','home-power-name','home-power-options');
})();