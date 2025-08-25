// script.js - shared across pages
const PROGRESS_KEY = 'cybershield-progress-v2';
function loadState(){ return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); }
function saveState(s){ localStorage.setItem(PROGRESS_KEY, JSON.stringify(s)); }
function addBadge(name){
  const s = loadState();
  s.badges = s.badges || [];
  if(!s.badges.includes(name)){ s.badges.push(name); saveState(s); toast('Badge earned: ' + name); }
}
function setDone(key){
  const s = loadState();
  s[key] = true;
  saveState(s);
}
function toast(msg){
  let el = document.getElementById('toast');
  if(!el){
    el = document.createElement('div'); el.id='toast'; el.className='toast'; document.body.appendChild(el);
  }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=>el.classList.remove('show'),2000);
}
function renderBadges(targetId){
  const wrap = document.getElementById(targetId);
  if(!wrap) return;
  const s = loadState();
  wrap.innerHTML = '';
  (s.badges||[]).forEach(b=>{
    const d = document.createElement('div'); d.className='badge'; d.textContent = '🏅 '+b; wrap.appendChild(d);
  });
}
function computeKPIs(){
  const s = loadState(); const done = Object.keys(s).filter(k=>k!=='badges' && s[k]).length;
  return {done, badges: (s.badges||[]).length};
}

