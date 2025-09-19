(() => {
  const grid = document.getElementById('galleryGrid');
  const input = document.getElementById('galleryInput');
  if(!grid) return;
  const { read, write, uid, toast } = window.AdminUtils;

  function render(){
    const db = read(); const items = db.gallery||[];
    grid.innerHTML = items.map(it=>`<figure class="card" style="padding:.3rem"><img src="${it.src}" alt="" style="width:100%;border-radius:8px"><figcaption style="display:flex;justify-content:flex-end"><button class="btn btn-secondary" data-del="${it.id}">Delete</button></figcaption></figure>`).join('') || '<div class="muted">No images yet.</div>';
    grid.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=> del(b.dataset.del)));
  }

  async function addFiles(files){
    if(!files?.length) return; const db = read(); db.gallery = db.gallery||[];
    for(const f of files){
      const src = await AdminUtils.imageToBase64(f);
      db.gallery.unshift({ id: uid(), src });
    }
    write(db); toast('Images added'); render();
  }

  function del(id){ const db = read(); db.gallery = (db.gallery||[]).filter(x=>x.id!==id); write(db); toast('Deleted'); render(); }

  input?.addEventListener('change', (e)=> addFiles(e.target.files));
  document.addEventListener('DOMContentLoaded', render);
})();


