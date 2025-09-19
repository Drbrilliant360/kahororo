// Demo data access layer using localStorage with export/import helpers
(() => {
  const STORAGE_KEY = 'kahororo_cms_v1';

  function loadAll(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return { news: [], announcements: [], events: [] };
      const parsed = JSON.parse(raw);
      return { news: [], announcements: [], events: [], ...parsed };
    } catch { return { news: [], announcements: [], events: [] }; }
  }

  function saveAll(data){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function seedIfEmpty(){
    const data = loadAll();
    if((data.news?.length||0) === 0 && (data.events?.length||0) === 0){
      const now = new Date();
      const sample = {
        news: [
          { id: crypto.randomUUID(), type:'news', title: 'Welcome back to term', date: now.toISOString(), image: '', body: 'A warm welcome to all students and staff as we begin a new term.' },
          { id: crypto.randomUUID(), type:'news', title: 'Science fair winners', date: now.toISOString(), image: '', body: 'Congratulations to our young scientists for outstanding innovation.' }
        ],
        announcements: [
          { id: crypto.randomUUID(), type:'announcement', text: 'Admissions now open for S1 and S5', date: now.toISOString() },
          { id: crypto.randomUUID(), type:'announcement', text: 'PTA meeting on Friday 4pm', date: now.toISOString() }
        ],
        events: [
          { id: crypto.randomUUID(), type:'event', title:'Career Day', date: new Date(now.getFullYear(), now.getMonth(), now.getDate()+7).toISOString(), start:'10:00', end:'14:00', description:'Guest speakers and workshops.' }
        ]
      };
      saveAll(sample);
    }
  }

  function getLatestCombined(limit=3){
    const { news, events } = loadAll();
    const combined = [
      ...news.map(n=>({ ...n, kind:'news' })),
      ...events.map(e=>({ ...e, kind:'event' }))
    ].sort((a,b)=> new Date(b.date) - new Date(a.date));
    return combined.slice(0, limit);
  }

  function getAnnouncements(){ return loadAll().announcements || []; }

  // Expose minimal API
  window.KahororoStore = {
    loadAll, saveAll, seedIfEmpty, getLatestCombined, getAnnouncements
  };

  seedIfEmpty();
})();


