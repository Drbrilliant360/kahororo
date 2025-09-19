(() => {
  const list = document.getElementById('newsList');
  const newBtn = document.getElementById('btnNewNews');
  if(!list) return;
  const { read, uid, upsert, remove, toast } = window.AdminUtils;

  function render(){
    const db = read(); const rows = (db.news||[]).map(n=>`<div class="row"><div><strong>${n.title}</strong><div class="muted">${new Date(n.date).toLocaleString()}</div></div><div><button class="btn" data-edit="${n.id}">Edit</button> <button class="btn btn-secondary" data-del="${n.id}">Delete</button></div></div>`).join('');
    list.innerHTML = rows || '<div class="row"><div class="muted">No news yet.</div></div>';
    list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=> openEditor(b.dataset.edit)));
    list.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=> del(b.dataset.del)));
  }

  function openEditor(id){
    const db = read(); const existing = (db.news||[]).find(x=>x.id===id) || { id: uid(), title:'', body:'', image:'', date:new Date().toISOString() };
    const modal = document.createElement('dialog');
    modal.innerHTML = `
      <form method="dialog" class="card" style="padding:1rem;min-width:min(90vw,700px)">
        <h3>${id?'Edit':'New'} News</h3>
        <label> Title <input name="title" value="${existing.title||''}" required></label>
        <label> Date <input type="datetime-local" name="date" value="${existing.date? new Date(existing.date).toISOString().slice(0,16):''}" required></label>
        <label> Image <input type="file" name="image" accept="image/*"></label>
        <label> Content <div id="editor" contenteditable="true" class="card" style="min-height:160px;padding:.6rem">${existing.body||''}</div></label>
        <div style="display:flex;gap:.5rem;justify-content:flex-end">
          <button class="btn btn-secondary" value="cancel">Cancel</button>
          <button class="btn" value="save">Save</button>
        </div>
      </form>`;
    document.getElementById('modalRoot').appendChild(modal);
    modal.showModal();
    modal.addEventListener('close', async () => {
      if(modal.returnValue !== 'save'){ modal.remove(); return; }
      const title = modal.querySelector('[name=title]').value.trim();
      const dateVal = modal.querySelector('[name=date]').value;
      const file = modal.querySelector('[name=image]').files[0];
      const body = modal.querySelector('#editor').innerHTML.trim();
      let image = existing.image;
      if(file){ image = await AdminUtils.imageToBase64(file); }
      const saved = upsert('news', { ...existing, title, body, image, date: new Date(dateVal).toISOString() });
      toast('News saved'); render(); modal.remove();
    });
  }

  function del(id){ if(AdminUtils.confirmDialog('Delete this news item?')){ remove('news', id); toast('Deleted'); render(); } }

  newBtn?.addEventListener('click', ()=> openEditor(null));
  document.addEventListener('DOMContentLoaded', render);
})();


