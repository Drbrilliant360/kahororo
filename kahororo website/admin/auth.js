(() => {
  const STORAGE_KEY = 'kahororo_admin_users_v1';
  const SESSION_KEY = 'kahororo_admin_session_v1';

  function readUsers(){ try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); }catch{ return []; } }
  function writeUsers(users){ localStorage.setItem(STORAGE_KEY, JSON.stringify(users)); }
  function setSession(email){ localStorage.setItem(SESSION_KEY, JSON.stringify({ email, ts: Date.now() })); }

  // Simple demo seed
  if(readUsers().length === 0){ writeUsers([{ name:'Admin', email:'admin@example.com', password:'admin123' }]); }

  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const forgotForm = document.getElementById('forgotForm');

  if(loginForm){
    const status = document.getElementById('loginStatus');
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(loginForm).entries());
      const users = readUsers();
      const found = users.find(u => u.email === data.email && u.password === data.password);
      if(!found){ status.textContent = 'Invalid credentials.'; return; }
      setSession(found.email);
      status.textContent = 'Signed in. Redirecting...';
      setTimeout(()=>{ window.location.href = 'dashboard.html'; }, 550);
    });
  }

  if(registerForm){
    const status = document.getElementById('registerStatus');
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(registerForm).entries());
      if(data.password !== data.confirm){ status.textContent = 'Passwords do not match.'; return; }
      const users = readUsers();
      if(users.some(u => u.email === data.email)){ status.textContent = 'Email already registered.'; return; }
      users.push({ name:data.name, email:data.email, password:data.password });
      writeUsers(users);
      status.textContent = 'Account created. You can sign in now.';
      setTimeout(()=>{ window.location.href = 'login.html'; }, 700);
    });
  }

  if(forgotForm){
    const status = document.getElementById('forgotStatus');
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(forgotForm).entries());
      // Demo only: pretend to send email
      status.textContent = 'If this email exists, a reset link has been sent.';
    });
  }
})();


