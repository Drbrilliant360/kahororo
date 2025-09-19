(() => {
  const list = document.getElementById('annList');
  const newBtn = document.getElementById('btnNewAnnouncement');
  if(!list) return;
  const { read, uid, upsert, remove, toast } = window.AdminUtils;

  function render(){
    const db = read(); const rows = (db.announcements||[]).map(a=>`<div class="row"><div><strong>${a.title}</strong><div class="muted">${new Date(a.date).toLocaleDateString()} • ${a.published?'Published':'Draft'}</div></div><div><button class="btn" data-edit="${a.id}">Edit</button> <button class="btn btn-secondary" data-del="${a.id}">Delete</button></div></div>`).join('');
    list.innerHTML = rows || '<div class="row"><div class="muted">No announcements.</div></div>';
    list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=> openEditor(b.dataset.edit)));
    list.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=> del(b.dataset.del)));
  }

  function openEditor(id){
    const db = read(); const existing = (db.announcements||[]).find(x=>x.id===id) || { id: uid(), title:'', desc:'', date:new Date().toISOString(), published:false };
    const modal = document.createElement('dialog');
    modal.innerHTML = `
      <form method="dialog" class="card" style="padding:1rem;min-width:min(90vw,600px)">
        <h3>${id?'Edit':'New'} Announcement</h3>
        <label> Title <input name="title" value="${existing.title||''}" required></label>
        <label> Date <input type="date" name="date" value="${existing.date? existing.date.slice(0,10):''}" required></label>
        <label> Description <textarea name="desc" rows="4">${existing.desc||''}</textarea></label>
        <label> Published <input type="checkbox" name="published" ${existing.published?'checked':''}></label>
        <div style="display:flex;gap:.5rem;justify-content:flex-end">
          <button class="btn btn-secondary" value="cancel">Cancel</button>
          <button class="btn" value="save">Save</button>
        </div>
      </form>`;
    document.getElementById('modalRoot').appendChild(modal);
    modal.showModal();
    modal.addEventListener('close', () => {
      if(modal.returnValue !== 'save'){ modal.remove(); return; }
      const title = modal.querySelector('[name=title]').value.trim();
      const dateVal = modal.querySelector('[name=date]').value;
      const desc = modal.querySelector('[name=desc]').value.trim();
      const published = modal.querySelector('[name=published]').checked;
      upsert('announcements', { ...existing, title, desc, date: new Date(dateVal).toISOString(), published });
      toast('Announcement saved'); render(); modal.remove();
    });
  }

  function del(id){ if(AdminUtils.confirmDialog('Delete this announcement?')){ remove('announcements', id); toast('Deleted'); render(); } }

  newBtn?.addEventListener('click', ()=> openEditor(null));
  document.addEventListener('DOMContentLoaded', render);
})();


