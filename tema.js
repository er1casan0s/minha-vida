// Tema claro/escuro: segue o aparelho até a pessoa escolher
const botaoTema = document.querySelector('#tema');
function aplicarTema(t) {
  document.documentElement.dataset.tema = t;
  botaoTema.textContent = t === 'escuro' ? '☀️' : '🌙';
}
let salvo = null;
try { salvo = localStorage.getItem('mv_tema'); } catch {}
aplicarTema(salvo || (matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro'));
botaoTema.onclick = () => {
  const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novo);
  try { localStorage.setItem('mv_tema', novo); } catch {}
};
