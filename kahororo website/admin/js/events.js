(() => {
  const list = document.getElementById('eventList');
  const newBtn = document.getElementById('btnNewEvent');
  if(!list) return;
  const { read, uid, upsert, remove, toast, imageToBase64 } = window.AdminUtils;

  function render(){
    const db = read(); const rows = (db.events||[]).map(e=>{
      const status = new Date(e.date) > new Date() ? 'Upcoming' : 'Completed';
      return `<div class="row"><div><strong>${e.title}</strong><div class="muted">${new Date(e.date).toLocaleString()} • ${status}</div></div><div><button class="btn" data-edit="${e.id}">Edit</button> <button class="btn btn-secondary" data-del="${e.id}">Delete</button></div></div>`;
    }).join('');
    list.innerHTML = rows || '<div class="row"><div class="muted">No events.</div></div>';
    list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=> openEditor(b.dataset.edit)));
    list.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=> del(b.dataset.del)));
  }

  function openEditor(id){
    const db = read(); const existing = (db.events||[]).find(x=>x.id===id) || { id: uid(), title:'', description:'', date:new Date().toISOString(), start:'', end:'', location:'', image:'' };
    const modal = document.createElement('dialog');
    modal.innerHTML = `
      <form method="dialog" class="card" style="padding:1rem;min-width:min(90vw,700px)">
        <h3>${id?'Edit':'New'} Event</h3>
        <label> Title <input name="title" value="${existing.title||''}" required></label>
        <label> Date <input type="datetime-local" name="date" value="${existing.date? new Date(existing.date).toISOString().slice(0,16):''}" required></label>
        <label> Start <input name="start" value="${existing.start||''}" placeholder="09:00"></label>
        <label> End <input name="end" value="${existing.end||''}" placeholder="14:00"></label>
        <label> Location <input name="location" value="${existing.location||''}"></label>
        <label> Image <input type="file" name="image" accept="image/*"></label>
        <label> Description <textarea name="description" rows="5">${existing.description||''}</textarea></label>
        <div style="display:flex;gap:.5rem;justify-content:flex-end">
          <button class="btn btn-secondary" value="cancel">Cancel</button>
          <button class="btn" value="save">Save</button>
        </div>
      </form>`;
    document.getElementById('modalRoot').appendChild(modal);
    modal.showModal();
    modal.addEventListener('close', async () => {
      if(modal.returnValue !== 'save'){ modal.remove(); return; }
      const f = (n)=> modal.querySelector(`[name=${n}]`).value;
      const file = modal.querySelector('[name=image]').files[0];
      const img = file ? await imageToBase64(file) : existing.image;
      upsert('events', { ...existing, title:f('title').trim(), date:new Date(f('date')).toISOString(), start:f('start'), end:f('end'), location:f('location').trim(), description: modal.querySelector('[name=description]').value.trim(), image: img });
      toast('Event saved'); render(); modal.remove();
    });
  }

  function del(id){ if(AdminUtils.confirmDialog('Delete this event?')){ remove('events', id); toast('Deleted'); render(); } }

  newBtn?.addEventListener('click', ()=> openEditor(null));
  document.addEventListener('DOMContentLoaded', render);
})();


