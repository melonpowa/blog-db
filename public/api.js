const API = '/api';

const token = () => localStorage.getItem('token');
const user  = () => JSON.parse(localStorage.getItem('user') || 'null');
const logout = () => { localStorage.clear(); location.href = 'index.html'; };

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => (
    { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]
  ));
}

async function api(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token()) headers.Authorization = 'Bearer ' + token();
  const r = await fetch(API + path, { ...opts, headers });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Ошибка ' + r.status);
  return data;
}

function nav() {
  const el = document.getElementById('nav');
  if (!el) return;
  const u = user();
  el.innerHTML = `
    <a href="index.html">Главная</a>
    ${u ? `<a href="edit.html">+ Пост</a>` : ''}
    ${u
      ? `<span>${esc(u.username)}${u.role==='admin' ? ' (админ)' : ''}</span>
         <button onclick="logout()">Выйти</button>`
      : `<a href="login.html">Вход</a>
         <a href="register.html">Регистрация</a>`}`;
}