// ===== Sons feitos com Web Audio (sem arquivos) =====
// cada som: [notas em Hz, duração de cada nota, tipo de onda]
const SONS = {
  clique: [[520], .06, 'triangle'],
  idade: [[392, 523, 659], .09, 'triangle'],
  dinheiro: [[988, 1319], .09, 'square'],
  conquista: [[523, 659, 784, 1047], .12, 'triangle'],
  ruim: [[220, 165], .18, 'sawtooth'],
  morte: [[330, 262, 220, 165], .3, 'sine']
};
let audio, mudo = false;
try { mudo = localStorage.getItem('mv_mudo') === '1'; } catch {}

function tocar(nome) {
  if (mudo) return;
  try {
    audio ||= new AudioContext();
    audio.resume();
    const [notas, dur, onda] = SONS[nome];
    notas.forEach((hz, k) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + k * dur;
      o.type = onda;
      o.frequency.value = hz;
      g.gain.setValueAtTime(.08, t); // volume
      g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + dur);
    });
  } catch {}
}

// som de cada clique
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) tocar(b.id === 'idade' ? 'idade' : 'clique');
}, true);

// sons conforme o que acontece na história
const escreverSemSom = escrever;
escrever = texto => {
  escreverSemSom(texto);
  if (texto.includes('Você morreu')) tocar('morte');
  else if (texto.includes('🏆')) tocar('conquista');
  else if (/🚨|⛓️|🤕|🚑|💥|💔|⚠️|🐍|🔒/u.test(texto)) tocar('ruim');
};

// som quando entra dinheiro
let dinheiroAntes = S ? S.din : 0;
const renderSemSom = render;
render = () => {
  renderSemSom();
  if (!S) return;
  if (S.din > dinheiroAntes) tocar('dinheiro');
  dinheiroAntes = S.din;
};

// botão de ligar e desligar
const botaoSom = document.createElement('button');
botaoSom.id = 'som';
botaoSom.type = 'button';
botaoSom.ariaLabel = 'Ligar ou desligar o som';
botaoSom.textContent = mudo ? '🔇' : '🔊';
botaoSom.onclick = () => {
  mudo = !mudo;
  botaoSom.textContent = mudo ? '🔇' : '🔊';
  try { localStorage.setItem('mv_mudo', mudo ? '1' : '0'); } catch {}
};
document.querySelector('header').prepend(botaoSom);
