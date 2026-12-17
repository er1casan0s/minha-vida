// ===== Versão 4: álbum, resumo final, crimes e prisão =====
const FITAS = ['🏆 Centenário','🚔 Fora da lei','💰 Milionário','🧠 Gênio','🎗️ Vida comum','🐾 Amigo dos bichos','👨‍👩‍👧 Família grande','👻 Fita secreta: Assombrado','🦅 Fita secreta: Fujão'];
const pais = () => (S.cidade || '').split(', ')[1];
const CONQ = [
  ['💼 Primeiro emprego', () => S.job], ['🎓 Diploma na mão', () => S.diplomas.length], ['💍 Casou', () => S.pessoas.some(p => p.casado)],
  ['👶 Teve um filho', () => S.pessoas.some(p => p.nasc !== undefined)], ['🏠 Casa própria', () => S.bens.some(b => b.t === 'casa')],
  ['🐾 Adotou 3 animais', () => S.pessoas.filter(p => p.bicho).length >= 3], ['🌍 Visitou outro país', () => pais() !== S.paisInicial],
  ['💰 Juntou F$ 1 milhão', () => S.din >= 1e6], ['🎂 Chegou aos 100', () => S.idade >= 100], ['🗝️ Fugiu da prisão', () => S.fugiu]
];
const guardar = () => { meta.fitas ||= []; meta.conq ||= []; gravar('mv_meta', meta); };

function album(voltar) {
  guardar();
  const linha = (todos, tem) => todos.map(x => tem.includes(x) ? x : x.includes('secreta') ? '❓ Fita secreta' : `🔒 ${x.replace(/^\S+ /, '')}`).join('<br>');
  menu(`🏆 Álbum<br><small>Fitas ${meta.fitas.length}/${FITAS.length}<br>${linha(FITAS, meta.fitas)}<br><br>Conquistas ${meta.conq.length}/${CONQ.length}<br>${linha(CONQ.map(c => c[0]), meta.conq)}</small>`,
    voltar ? [['↩️ Voltar', () => setTimeout(voltar)]] : [], !voltar);
}

const render5 = render;
render = () => {
  if (S) {
    guardar(); S.minhas ||= []; S.paisInicial ||= pais();
    CONQ.forEach(([nome, ok]) => {
      if (S.minhas.some(m => m.nome === nome) || !ok()) return;
      S.minhas.push({ nome, idade: S.idade }); escrever(`🏆 ${nome}`);
      if (!meta.conq.includes(nome)) { meta.conq.push(nome); gravar('mv_meta', meta); }
    });
  }
  render5();
};

fim = () => {
  guardar();
  if (S.fita === '🎗️ Vida comum') S.fita = S.fugiu ? FITAS[8] : S.pessoas.filter(p => p.bicho).length >= 3 ? FITAS[5] : S.pessoas.filter(p => p.nasc !== undefined).length >= 3 ? FITAS[6] : S.fita;
  if (!meta.fitas.includes(S.fita)) { meta.fitas.push(S.fita); gravar('mv_meta', meta); }
  render();
  const filho = S.pessoas.find(p => p.nasc !== undefined);
  const patrimonio = S.din + S.bens.reduce((t, b) => t + b.v, 0);
  const familia = S.pessoas.map(p => p.n).join(', ') || 'ninguém';
  const marcos = (S.minhas || []).map(m => `${m.idade} anos: ${m.nome}`).join('<br>') || 'Uma vida tranquila';
  menu(`⚰️ ${S.nome}, ${S.idade} anos<br><small>${S.fita}<br><br>💼 ${S.job ? S.job.n : 'Sem emprego'}<br>💰 Patrimônio: ${F(patrimonio)}<br>👪 ${familia}<br><br>✨ Momentos marcantes<br>${marcos}</small>`, [
    ['🏆 Ver álbum', () => setTimeout(() => album(fim))],
    ...(filho ? [['👶 Continuar como seu filho', () => herdar(filho)]] : []),
    ['🌱 Nova vida', () => setTimeout(criar)]
  ], false);
};
const herdar4 = herdar;
herdar = filho => { herdar4(filho); Object.assign(S, { minhas: [], paisInicial: pais(), fugiu: false, fugitivo: false, depois: [] }); };

// nome, chance de ser pego, ganho máximo, anos de pena
const CRIMES = [['🛒 Furto em loja', .3, 800, 1], ['🚗 Roubo de carro', .5, 15000, 4], ['💻 Golpe virtual', .4, 30000, 5], ['🏦 Assalto a banco', .75, 500000, 12]];
function cometer([nome, risco, ganho, anos]) {
  if (Math.random() > risco) { const v = rnd(ganho / 4, ganho); S.din += v; S.ficha++; efeito({ f: -3 }); return escrever(`${nome}: escapou com ${F(v)}.`); }
  escrever(`🚨 Pego em flagrante: ${nome}.`);
  setTimeout(() => julgar(anos));
}
function julgar(anos) {
  const sentenca = (chance, pena) => () => {
    if (Math.random() < chance) return escrever('⚖️ Absolvido!');
    S.preso = pena; S.ficha++; S.job = null; efeito({ f: -15 }); escrever(`⛓️ Condenado a ${pena} ano(s).`);
  };
  menu('⚖️ Julgamento: como se defender?', [
    ['🧑‍💼 Defensor público', sentenca(.2, anos)],
    ['🕴️ Advogado particular (F$ 10.000)', () => { S.din -= 10000; sentenca(.55, anos)(); }, S.din < 10000],
    ['🙇 Confessar (metade da pena)', sentenca(0, Math.ceil(anos / 2))]
  ], false);
}
const atividades = MENUS.atividades;
MENUS.atividades = () => {
  if (!(S.preso > 0)) return atividades();
  menu(`⛓️ Prisão: faltam ${S.preso} ano(s)`, [
    acao('conduta', '😇 Bom comportamento', () => { if (Math.random() < .5) { S.preso--; escrever('😇 Pena reduzida em 1 ano.'); } else escrever('😐 Ninguém notou.'); }),
    acao('estudocela', '📚 Estudar na cela', () => efeito({ i: 6 })),
    acao('patio', '🏋️ Treinar no pátio', () => efeito({ s: 6, a: 3 })),
    acao('fuga', '🕳️ Tentar fugir', () => {
      if (Math.random() < .2) { S.preso = 0; S.fugiu = S.fugitivo = true; escrever('🏃 Você fugiu! Agora é procurado.'); }
      else { S.preso += 3; efeito({ s: -10 }); escrever('🔒 A fuga falhou: mais 3 anos.'); }
    })
  ]);
};
const envelhecer4 = envelhecer;
envelhecer = () => {
  envelhecer4();
  if (S.vivo && S.fugitivo && Math.random() < .12) { S.fugitivo = false; S.preso = 5; S.job = null; escrever('🚓 A polícia encontrou você.'); }
};
const menu6 = menu;
menu = (t, itens, fechavel) => {
  itens = itens.map(i => i[0].startsWith('🕶️') ? ['🕶️ Crimes', () => setTimeout(() => menu('🕶️ Qual crime?', CRIMES.map(c => [c[0], () => cometer(c)]))), S.idade < 18] : i);
  if (t === 'Atividades') itens = [...itens, ['🏆 Álbum', () => setTimeout(album)]];
  menu6(t, itens, fechavel);
};
render();
if (S && !S.vivo) fim();