(() => {
  const list = document.getElementById('msgList');
  const exportBtn = document.getElementById('btnExportMessages');
  if(!list) return;

  function readMessages(){ try{ return JSON.parse(localStorage.getItem('kahororo_contact_messages')||'[]'); }catch{return [];} }

  function render(){
    const rows = readMessages().map(m=>`<div class="row"><div><strong>${m.subject||'(No subject)'}</strong><div class="muted">${m.name} • ${m.email} • ${new Date(m.date).toLocaleString()}</div><div>${m.message}</div></div></div>`).join('');
    list.innerHTML = rows || '<div class="row"><div class="muted">No messages yet.</div></div>';
  }

  function exportCSV(){
    const msgs = readMessages(); if(msgs.length===0) return;
    const headers = ['name','email','subject','message','date'];
    const csv = [headers.join(',')].concat(msgs.map(m=> headers.map(h=> JSON.stringify((m[h]||'').toString().replaceAll('\n',' '))).join(','))).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type:'text/csv' }));
    a.download = 'messages.csv'; a.click(); URL.revokeObjectURL(a.href);
  }

  exportBtn?.addEventListener('click', exportCSV);
  document.addEventListener('DOMContentLoaded', render);
})();


