window.AdminUtils = (() => {
  const STORE_KEY = 'kahororo_cms_v1';
  function read(){ try{ return JSON.parse(localStorage.getItem(STORE_KEY)||'{}'); }catch{return{};} }
  function write(data){ localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  function uid(){ return (crypto?.randomUUID?.()||('id-'+Math.random().toString(36).slice(2))); }
  function toast(msg, type='info'){
    const root = document.getElementById('toastRoot');
    if(!root) return; const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; root.appendChild(el);
    setTimeout(()=>{ el.remove(); }, 3000);
  }
  function confirmDialog(message){ return window.confirm(message); }
  function imageToBase64(file){
    return new Promise((resolve,reject)=>{
      const r = new FileReader(); r.onload=()=>resolve(r.result); r.onerror=reject; r.readAsDataURL(file);
    });
  }
  function upsert(collectionName, item){
    const db = read(); const col = db[collectionName]||[];
    const idx = col.findIndex(x=>x.id===item.id);
    if(idx>=0) col[idx] = item; else col.unshift(item);
    db[collectionName] = col; write(db); return item;
  }
  function remove(collectionName, id){
    const db = read(); db[collectionName] = (db[collectionName]||[]).filter(x=>x.id!==id); write(db);
  }
  return { read, write, uid, toast, confirmDialog, imageToBase64, upsert, remove };
})();


