// Extend the existing product form and category list; there is no second catalog.
function updateKeepingForm() {
  const on=document.getElementById('f-keeping').checked;
  const amazon=document.getElementById('f-source').value==='amazon';
  document.getElementById('keeping-fields').hidden=!on;
  document.getElementById('amazon-guidance').hidden=!amazon;
  document.getElementById('affiliate-check').hidden=!amazon;
  // Hide checkout fields only for Amazon recommendations.
  for (const id of ['f-description','f-price','f-stripe-account','f-stripe-price','f-download','f-type']) document.getElementById(id).closest('.form-field').hidden=on && amazon;
  if(on && amazon) document.getElementById('f-type').value='link';
  document.getElementById('f-destination').oninput=()=>{document.getElementById('f-affiliate-verified').checked=false;};
}
function openRecommendation() {
  openForm();
  document.getElementById('f-keeping').checked=true;
  document.getElementById('f-source').value='amazon';
  document.getElementById('f-status').value='live';
  document.getElementById('form-title').textContent='Add a recommendation';
  updateKeepingForm();
  document.getElementById('f-title').focus();
}
function renderKeepingCollections() {
  document.getElementById('keeping-collections').innerHTML=allCategories.filter(c=>c.keeping_collection).sort((a,b)=>a.sort_order-b.sort_order).map(c=>'<div class="keeping-collection-row"><div><strong>'+Keeping.escape(c.name)+'</strong><p>'+Keeping.escape(c.description || '')+'</p><small>Order '+c.sort_order+(c.featured?' · Collection of the week':'')+'</small></div><button class="btn-edit" data-edit-collection="'+Keeping.escape(c.id)+'">Edit collection</button></div>').join('');
  document.querySelectorAll('[data-edit-collection]').forEach(b=>b.onclick=()=>editCollection(b.dataset.editCollection));
}
const collectionDialog=document.createElement('dialog');
collectionDialog.id='collection-dialog';
collectionDialog.innerHTML='<form id="collection-form"><h2>Collection</h2><input id="c-id" type="hidden"><label for="c-name">Collection name</label><input class="form-input" id="c-name" required maxlength="100"><label for="c-description">A few words about this shelf</label><textarea class="form-textarea" id="c-description" maxlength="1200"></textarea><label for="c-order">Display order</label><input class="form-input" id="c-order" type="number" value="0" required><label><input type="checkbox" id="c-featured"> Feature this collection</label><p id="collection-error" role="alert"></p><div class="form-actions"><button type="button" class="btn-secondary" id="c-cancel">Cancel</button><button class="btn-primary" id="c-save">Save collection</button></div></form>';
document.body.append(collectionDialog);
document.getElementById('c-cancel').onclick=()=>collectionDialog.close();
function editCollection(id) {
  const c=allCategories.find(c=>c.id===id);
  document.getElementById('c-id').value=c?.id || '';
  document.getElementById('c-name').value=c?.name || '';
  document.getElementById('c-description').value=c?.description || '';
  document.getElementById('c-order').value=c?.sort_order || 0;
  document.getElementById('c-featured').checked=!!c?.featured;
  document.getElementById('collection-error').textContent='';
  collectionDialog.showModal();
}
document.getElementById('collection-form').onsubmit=async e=>{
  e.preventDefault(); const save=document.getElementById('c-save'); save.disabled=true;
  const id=document.getElementById('c-id').value;
  const name=document.getElementById('c-name').value.trim();
  const data={name,description:document.getElementById('c-description').value.trim(),sort_order:Number(document.getElementById('c-order').value)||0,featured:document.getElementById('c-featured').checked,keeping_collection:true};
  if(!id) data.slug=slugify(name)+'-'+crypto.randomUUID().slice(0,8);
  try {await api(id?'PATCH':'POST','categories'+(id?'?id=eq.'+id:''),data); await loadData(); collectionDialog.close(); showToast('Collection saved.','success');}
  catch(e){document.getElementById('collection-error').textContent=e.message;}
  finally{save.disabled=false;}
};
// Initialize only after all form state and helper functions are available.
try { adminSession=JSON.parse(sessionStorage.getItem('kkadmin-session')); } catch { adminSession=null; }
if (!window.keepingRecoveryActive && adminSession) showAdmin().catch(e=>showToast(e.message,'error'));

// Keep keyboard focus within the product editor while it is open.
document.getElementById('form-overlay').addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeForm();return;}
  if(e.key!=='Tab')return;
  const fields=[...e.currentTarget.querySelectorAll('button,input,select,textarea,a[href]')].filter(el=>!el.disabled && el.getClientRects().length);
  const first=fields[0],last=fields[fields.length-1];
  if(e.shiftKey && document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first.focus();}
});
