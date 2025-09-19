(() => {
  const root = document.getElementById('calendarRoot');
  if(!root) return;
  const store = window.KahororoStore;
  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();
  let selectedDay = today.getDate();

  function getMonthMatrix(year, month){
    const first = new Date(year, month, 1);
    const startDay = first.getDay();
    const daysInMonth = new Date(year, month+1, 0).getDate();
    const cells = [];
    for(let i=0;i<42;i++){
      const d = i - startDay + 1;
      cells.push(d>0 && d<=daysInMonth ? d : null);
    }
    return cells;
  }

  function render(){
    const events = (store?.loadAll().events || []).map(e=>({ ...e, d:new Date(e.date) }));
    const matrix = getMonthMatrix(viewYear, viewMonth);
    const monthName = new Date(viewYear, viewMonth).toLocaleString(undefined,{ month:'long', year:'numeric' });
    const asideDay = selectedDay && new Date(viewYear, viewMonth, selectedDay).getDate();
    const asideMonth = new Date(viewYear, viewMonth).toLocaleString(undefined,{ month:'long', year:'numeric' }).toUpperCase();
    root.innerHTML = `
      <div class="cal-wrap">
        <aside class="cal-aside">
          <button class="cal-today" data-today>TODAY</button>
          <div class="cal-aside-inner">
            <div class="cal-month">${asideMonth}</div>
            <div class="cal-day">${asideDay||''}</div>
          </div>
        </aside>
        <section class="cal-main card">
          <div class="cal-header">
            <button class="cal-nav" data-prev aria-label="Previous">‹</button>
            <h3 class="cal-title">${monthName}</h3>
            <button class="cal-nav" data-next aria-label="Next">›</button>
          </div>
          <div class="cal-grid cal-weeknames">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<div>${d}</div>`).join('')}</div>
          <div class="cal-grid cal-days">
            ${matrix.map((d)=>{
              if(!d) return `<div class="empty"></div>`;
              const isSelected = d===selectedDay;
              const isToday = d===today.getDate() && viewMonth===today.getMonth() && viewYear===today.getFullYear();
              const evs = events.filter(e=> e.d.getFullYear()===viewYear && e.d.getMonth()===viewMonth && e.d.getDate()===d);
              return `<button class="cal-cell ${isSelected?'is-selected':''} ${isToday?'is-today':''}" data-day="${d}"><span>${d}</span>${evs.length?'<i class="dot"></i>':''}</button>`;
            }).join('')}
          </div>
        </section>
      </div>`;

    root.querySelector('[data-prev]').addEventListener('click', ()=>{ viewMonth--; if(viewMonth<0){viewMonth=11;viewYear--;} selectedDay=1; render(); });
    root.querySelector('[data-next]').addEventListener('click', ()=>{ viewMonth++; if(viewMonth>11){viewMonth=0;viewYear++;} selectedDay=1; render(); });
    root.querySelector('[data-today]').addEventListener('click', ()=>{ viewYear=today.getFullYear(); viewMonth=today.getMonth(); selectedDay=today.getDate(); render(); });
    root.querySelectorAll('[data-day]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const d = Number(btn.getAttribute('data-day'));
        selectedDay = d; render();
        const evs = events.filter(e=> e.d.getFullYear()===viewYear && e.d.getMonth()===viewMonth && e.d.getDate()===d);
        if(evs.length){
          const lines = evs.map(e=> `${e.title} (${e.start||''}${e.end?' - '+e.end:''})\n${e.description||''}`);
          alert(lines.join('\n\n'));
        }
      });
    });
  }

  render();
})();


