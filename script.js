const $ = s => document.querySelector(s);
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const um = l => l[rnd(0, l.length - 1)];
const F = n => 'F$ ' + Math.round(n).toLocaleString('pt-BR');
const limite = n => Math.max(0, Math.min(100, n));
const limpo = t => String(t).replace(/[<>&"]/g, '');
const ler = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let S = ler('mv_jogo'), meta = ler('mv_meta') || { vidas: 0 }, historico = [];

// nome, salário anual, inteligência mínima, diploma  (adicione quantas quiser)
const CARREIRAS = `Atendente,18000,0,
Entregador,20000,0,
Vendedor,24000,0,
Cozinheiro,30000,20,
Policial,48000,40,
Jogador de futebol,200000,30,
Cantor,90000,20,
Ator,120000,35,
Influenciador,60000,10,
Programador,96000,60,Tecnologia
Engenheiro,110000,65,Tecnologia
Advogado,130000,65,Direito
Juiz,300000,85,Direito
Enfermeiro,60000,50,Medicina
Médico,220000,80,Medicina
Cirurgião,380000,90,Medicina
Biólogo,70000,60,Ciência
Astronauta,250000,90,Ciência`.split('\n').map(l => { const [n, s, i, d] = l.split(','); return { n, s: +s, i: +i, d }; });

// tipo, nome, preço, licença
const LOJA = [
  ['casa', 'Trailer', 30000], ['casa', 'Casa assombrada 👻', 90000], ['casa', 'Casa de bairro', 250000], ['casa', 'Fazenda', 2000000],
  ['carro', 'Carro usado', 15000, 'carro'], ['carro', 'Esportivo', 300000, 'carro'],
  ['joia', 'Anel', 5000], ['instrumento', 'Violão', 800],
  ['aeronave', 'Monomotor', 800000, 'piloto'], ['barco', 'Lancha', 200000, 'náutica']
];

// idade mín., máx., texto, opções: [rótulo, efeitos, resultado]
const EVENTOS = [
  [3, 9, 'Um colega pegou seu brinquedo.', [['Conversar', { i: 4, f: 2 }, 'Vocês viraram amigos.'], ['Empurrar', { f: -5 }, 'Você ficou de castigo.']]],
  [10, 17, 'Sua turma quer colar na prova.', [['Estudar', { i: 8, f: -3 }, 'Você passou por mérito.'], ['Colar', { i: -4, f: 4 }, 'Deu certo... desta vez.']]],
  [14, 30, 'Chamaram você para uma festa.', [['Ir', { f: 10, s: -5 }, 'Noite inesquecível!'], ['Ficar em casa', { s: 4, f: -3 }, 'Noite tranquila.']]],
  [18, 70, 'Você achou uma carteira cheia.', [['Devolver', { f: 8 }, 'O dono agradeceu muito.'], ['Ficar com ela', { d: 2000, f: -6 }, 'O dinheiro pesou na consciência.']]],
  [18, 65, 'Um amigo propõe um investimento de F$ 5.000.', [['Investir', { risco: 5000 }, 'Você arriscou.'], ['Recusar', {}, 'Melhor prevenir.']]],
  [25, 90, 'Você anda sentindo muito cansaço.', [['Ir ao médico', { s: 10, d: -500 }, 'Tratado a tempo.'], ['Ignorar', { s: -15 }, 'Piorou bastante.']]],
  [6, 90, 'Um cachorro abandonado segue você.', [['Adotar', { f: 12, pet: true }, 'Você ganhou um melhor amigo.'], ['Deixar', { f: -3 }, 'Você seguiu seu caminho.']]]
];

function escrever(t) { S.log.push(t); }

function menu(titulo, itens, fechavel = true) {
  const m = $('#modal');
  m.innerHTML = `<h2>${titulo}</h2>`;
  m.oncancel = e => { if (!fechavel) e.preventDefault(); };
  if (fechavel) itens = [...itens, ['Fechar', () => {}]];
  itens.forEach(([rotulo, acao, off]) => {
    const b = document.createElement('button');
    b.textContent = rotulo;
    b.disabled = !!off;
    b.onclick = () => { m.close(); acao(); render(); };
    m.append(b);
  });
  if (!m.open) m.showModal();
}

function criar() {
  const m = $('#modal');
  m.innerHTML = `<h2>Nova vida</h2><input id="nome" placeholder="Nome (vazio = aleatório)" maxlength="20">
    <select id="genero"><option>Menina</option><option>Menino</option></select><button id="nascer">Nascer</button>`;
  m.oncancel = e => e.preventDefault();
  if (!m.open) m.showModal();
  $('#nascer').onclick = () => {
    const genero = $('#genero').value;
    const nome = limpo($('#nome').value.trim()) || um(genero === 'Menina' ? ['Ana', 'Júlia', 'Lara'] : ['Davi', 'Pedro', 'Caio']);
    S = { nome, genero, idade: 0, f: rnd(50, 100), s: rnd(60, 100), i: rnd(20, 90), a: rnd(20, 100), din: 0, job: null, diplomas: [], lic: [], bens: [], ficha: 0, vivo: true, feito: {}, log: [],
      pessoas: [{ n: 'Mãe', r: 70 }, { n: 'Pai', r: 70 }] };
    historico = [];
    escrever(`<h3>0 anos</h3>Você nasceu! Seu nome é ${nome}.`);
    m.close();
    render();
  };
}

function efeito(e) {
  ['f', 's', 'i', 'a'].forEach(k => S[k] = limite(S[k] + (e[k] || 0)));
  S.din = Math.max(0, S.din + (e.d || 0));
  if (e.pet) S.pessoas.push({ n: 'Cachorro', r: 90 });
  if (e.risco) {
    if (S.din < e.risco) return escrever('Você não tinha dinheiro para investir.');
    const ganhou = Math.random() < .45;
    S.din += ganhou ? e.risco * 2 : -e.risco;
    escrever(ganhou ? 'O investimento rendeu muito!' : 'Era um golpe. Perdeu o dinheiro.');
  }
}

function envelhecer() {
  if (!S.vivo) return fim();
  historico.push(JSON.stringify(S));
  S.idade++;
  S.feito = {};
  escrever(`<h3>${S.idade} anos</h3>`);
  if (S.idade === 6) escrever('Você começou a escola.');
  if (S.idade < 18 && S.idade >= 6) S.i = limite(S.i + rnd(0, 3));
  if (S.preso > 0) { S.preso--; S.f = limite(S.f - 8); escrever('Mais um ano na prisão.'); }
  else if (S.job) S.din += S.job.s * .4; // o resto vai em despesas
  S.bens.forEach(b => {
    b.v = Math.round(b.v * (b.t === 'casa' ? 1.03 : .92));
    if (b.t === 'casa') S.din = Math.max(0, S.din - b.v * .005);
    if (b.n.includes('👻') && Math.random() < .3) { S.f = limite(S.f - 6); escrever('Um fantasma fez barulho a noite toda.'); }
  });
  if (S.idade > 40) S.s = limite(S.s - rnd(0, Math.ceil((S.idade - 40) / 10)));
  if (S.s <= 0 || (S.idade > 55 && Math.random() < (S.idade - 55) / 150)) return morrer();
  const lista = EVENTOS.filter(e => S.idade >= e[0] && S.idade <= e[1]);
  if (!S.preso && lista.length && Math.random() < .9) {
    const [, , texto, ops] = um(lista);
    menu(texto, ops.map(([r, e, res]) => [r, () => { escrever(`${texto} ${res}`); efeito(e); if (S.s <= 0) morrer(); }]), false);
  }
}

function morrer() {
  S.vivo = false;
  S.fita = S.idade >= 100 ? '🏆 Centenário' : S.ficha >= 3 ? '🚔 Fora da lei' : S.din >= 1e6 ? '💰 Milionário'
    : S.bens.some(b => b.n.includes('👻')) ? '👻 Fita secreta: Assombrado' : S.i >= 90 ? '🧠 Gênio' : '🎗️ Vida comum';
  escrever(`Você morreu aos ${S.idade} anos.`);
  meta.vidas++;
  gravar('mv_meta', meta);
  fim();
}

function fim() {
  const filho = S.pessoas.find(p => p.nasc !== undefined);
  menu(`Fim da vida: ${S.fita}`, [
    ...(filho ? [['Continuar como seu filho', () => herdar(filho)]] : []),
    ['Nova vida', () => setTimeout(criar)]
  ], false);
}

function herdar(filho) {
  const idade = S.idade - filho.nasc;
  let din = S.din, bens = S.bens.filter(b => b.t === 'casa' || b.t === 'carro');
  if (idade < 18) { din += bens.reduce((t, b) => t + b.v, 0); bens = []; }
  S = { ...S, nome: filho.n, idade, din, bens, job: null, diplomas: [], lic: [], ficha: 0, preso: 0, vivo: true, feito: {}, f: 60, s: 90, i: rnd(30, 90), a: rnd(30, 90), pessoas: [], log: [`<h3>${idade} anos</h3>Você recebeu a herança da família.`] };
  historico = [];
}

// cada ação só pode ser feita uma vez por ano
function acao(id, rotulo, fn, off) {
  return [rotulo, () => { S.feito[id] = true; fn(); }, off || S.feito[id]];
}

const MENUS = {
  carreira() {
    menu('Estudos e carreira', [
      acao('estudar', '📚 Estudar muito', () => efeito({ i: 6, f: -2 }), S.idade < 6),
      ['🎓 Faculdade (F$ 20.000)', () => setTimeout(() => menu('Curso', ['Medicina', 'Direito', 'Tecnologia', 'Ciência'].map(c =>
        [c, () => { S.din -= 20000; S.diplomas.push(c); escrever(`Você se formou em ${c}.`); }, S.diplomas.includes(c)]))), S.idade < 18 || S.din < 20000],
      ['💼 Procurar emprego', () => setTimeout(() => menu('Vagas', CARREIRAS.map(c =>
        [`${c.n}: ${F(c.s)}/ano`, () => { S.job = c; escrever(`Agora você trabalha como ${c.n}.`); }, S.i < c.i || (c.d && !S.diplomas.includes(c.d))]))), S.idade < 16 || S.preso > 0]
    ]);
  },
  bens() {
    menu('Bens', [
      ['🛒 Comprar', () => setTimeout(() => menu('Loja', LOJA.map(([t, n, p, l]) =>
        [`${n}: ${F(p)}${l ? ` (licença ${l})` : ''}`, () => { S.din -= p; S.bens.push({ t, n, v: p, pago: p }); escrever(`Você comprou: ${n}.`); }, S.din < p || (l && !S.lic.includes(l))]))), S.idade < 18],
      ...['carro', 'piloto', 'náutica'].map(l => [`🪪 Licença: ${l} (F$ 2.000)`, () => {
        S.din -= 2000;
        if (Math.random() < S.i / 100 + .2) { S.lic.push(l); escrever(`Você tirou a licença de ${l}.`); } else escrever('Você reprovou no teste.');
      }, S.idade < 18 || S.din < 2000 || S.lic.includes(l)]),
      ...S.bens.map((b, k) => [`Vender ${b.n}: ${F(b.v)}`, () => { S.din += b.v; S.bens.splice(k, 1); escrever(`Vendeu ${b.n}. Resultado: ${b.v >= b.pago ? 'lucro' : 'prejuízo'} de ${F(Math.abs(b.v - b.pago))}.`); }]),
      acao('festa', '🎉 Dar uma festa', () => {
        if (Math.random() < .3) { efeito({ f: -5 }); escrever('A polícia apareceu por causa do barulho.'); }
        else { efeito({ f: 15 }); escrever('A festa foi um sucesso!'); }
      }, !S.bens.some(b => b.t === 'casa'))
    ]);
  },
  pessoas() {
    menu('Relacionamentos', [
      ...S.pessoas.map((p, k) => acao('p' + k, `💬 ${p.n} (${p.r}%)`, () => { p.r = limite(p.r + 8); efeito({ f: 4 }); escrever(`Você passou um tempo com ${p.n}.`); })),
      acao('namoro', '❤️ Procurar um amor', () => { const n = um(['Bia', 'Rafa', 'Alex', 'Duda']); S.pessoas.push({ n, r: 60, amor: true }); efeito({ f: 10 }); escrever(`Você começou a namorar ${n}.`); }, S.idade < 16 || S.pessoas.some(p => p.amor)),
      acao('filho', '👶 Ter um filho', () => { const n = um(['Sofia', 'Theo', 'Luna', 'Noah']); S.pessoas.push({ n, r: 80, nasc: S.idade }); efeito({ f: 12 }); escrever(`Nasceu ${n}!`); }, S.idade < 18 || !S.pessoas.some(p => p.amor)),
      ['💔 Terminar o relacionamento', () => { S.pessoas = S.pessoas.filter(p => !p.amor); efeito({ f: -10 }); escrever('Fim do romance.'); }, !S.pessoas.some(p => p.amor)]
    ]);
  },
  atividades() {
    const livre = true;
    menu('Atividades', [
      acao('academia', '🏋️ Academia', () => efeito({ s: 6, a: 4 }), S.idade < 12),
      acao('medico', '🩺 Médico (F$ 300)', () => efeito({ s: 15, d: -300 }), S.din < 300),
      acao('aposta', '🎰 Apostar F$ 1.000', () => { const g = Math.random() < .3; S.din += g ? 2000 : -1000; escrever(g ? 'Você ganhou a aposta!' : 'Você perdeu a aposta.'); }, S.idade < 18 || S.din < 1000),
      acao('crime', '🕶️ Cometer um furto', () => {
        S.ficha++;
        if (Math.random() < .4) { S.preso = rnd(1, 4); S.job = null; escrever(`Você foi preso por ${S.preso} ano(s).`); }
        else { S.din += rnd(500, 5000); escrever('Você escapou com o dinheiro.'); }
      }, S.idade < 14 || S.preso > 0),
      [livre ? '⚡ Todo-Poderoso: atributos no máximo' : '🔒 Todo-Poderoso (viva 1 vida)', () => { S.f = S.s = S.i = S.a = 100; }, !livre],
      [livre ? '⏪ De Volta ao Passado' : '🔒 De Volta ao Passado (viva 1 vida)', () => { S = JSON.parse(historico.pop()); }, !livre || !historico.length]
    ]);
  }
};

function render() {
  if (!S) return;
  $('#info').textContent = `${S.nome}, ${S.idade} anos. ${S.preso > 0 ? 'Na prisão' : S.job ? S.job.n : 'Sem emprego'}`;
  $('#dinheiro').textContent = F(S.din);
  $('#log').innerHTML = S.log.map(t => `<div>${t}</div>`).join('');
  $('#log').scrollTop = $('#log').scrollHeight;
  $('#barras').innerHTML = [['😊 Felicidade', S.f], ['❤️ Saúde', S.s], ['🧠 Inteligência', S.i], ['✨ Aparência', S.a]]
    .map(([n, v]) => `<div class="barra"><span>${n}</span><div><i style="width:${v}%"></i></div><span>${v}%</span></div>`).join('');
  gravar('mv_jogo', S);
}

$('#idade').onclick = () => { envelhecer(); render(); };
document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => S.vivo ? MENUS[b.dataset.m]() : fim());

if (S) { render(); if (!S.vivo) fim(); } else criar();

// ===== Versão 2: mais carreiras, decisões e ações =====
`Garçom,19000,0,
Motorista,28000,0,
Cabeleireiro,30000,10,
Mecânico,38000,30,
Bombeiro,52000,35,
Fotógrafo,45000,30,
Chef de cozinha,85000,45,
Youtuber,70000,30,
Modelo,100000,20,
Escritor,50000,65,
Piloto de avião,180000,70,
Designer,62000,45,Tecnologia
Cientista de dados,150000,75,Tecnologia
Arquiteto,105000,65,Tecnologia
Promotor,210000,80,Direito
Delegado,190000,75,Direito
Dentista,140000,65,Medicina
Veterinário,90000,60,Medicina
Psicólogo,80000,55,Medicina
Físico,115000,85,Ciência
Arqueólogo,75000,60,Ciência`.split('\n').forEach(l => { const [n, s, i, d] = l.split(','); CARREIRAS.push({ n, s: +s, i: +i, d }); });

const op = (r, e, res) => [r, e, res];
EVENTOS.push(
  [2, 6, 'Você encontrou giz de cera perto da parede branca.', [op('Fazer arte', { f: 8, i: 2 }, 'Nasceu um artista.'), op('Desenhar no papel', { i: 5 }, 'Todos elogiaram.'), op('Comer o giz', { s: -8 }, 'Que dor de barriga!')]],
  [6, 12, 'Um valentão está provocando um colega.', [op('Defender', { f: 6, s: -4 }, 'Você foi corajoso.'), op('Chamar a professora', { i: 4 }, 'Problema resolvido.'), op('Rir junto', { f: -8 }, 'Você se sentiu mal depois.')]],
  [6, 12, 'Seus pais oferecem uma atividade extra.', [op('Futebol', { s: 8, f: 5 }, 'Você fez um golaço.'), op('Música', { i: 6, f: 4 }, 'Você tem ouvido musical.'), op('Videogame em casa', { f: 8, s: -5 }, 'Zerou três jogos.')]],
  [13, 17, 'Apareceu uma espinha gigante antes da festa.', [op('Espremer', { a: -8 }, 'Ficou pior.'), op('Ir assim mesmo', { f: 6 }, 'Ninguém reparou.'), op('Faltar', { f: -6 }, 'Perdeu uma ótima noite.')]],
  [13, 17, 'Ofereceram um cigarro a você.', [op('Recusar', { s: 4 }, 'Boa decisão.'), op('Aceitar', { s: -12, a: -4 }, 'Tossiu a tarde toda.'), op('Contar a um adulto', { i: 4, f: -2 }, 'Você recebeu apoio.')]],
  [15, 25, 'Seu vídeo começou a viralizar.', [op('Postar mais', { f: 12, i: -3, d: 3000 }, 'Ganhou seguidores e uns trocados.'), op('Apagar', { f: -3 }, 'A fama ficou para depois.'), op('Fazer publicidade', { d: 8000, a: 3 }, 'Fechou um contrato.')]],
  [18, 30, 'Surgiu a chance de um intercâmbio.', [op('Ir (F$ 8.000)', { d: -8000, i: 12, f: 12 }, 'Experiência transformadora.'), op('Guardar dinheiro', { i: 2 }, 'Quem sabe um dia.')]],
  [18, 60, 'Seu chefe levou o crédito pelo seu trabalho.', [op('Conversar com calma', { i: 4, f: 4 }, 'Ele reconheceu o erro.'), op('Gritar', { f: -8, d: -1000 }, 'O clima azedou.'), op('Ignorar', { f: -5 }, 'Você engoliu o sapo.')]],
  [20, 60, 'Um parente pede F$ 3.000 emprestados.', [op('Emprestar', { d: -3000, f: 6 }, 'A família agradeceu.'), op('Negar', { f: -4 }, 'Ficou um climão.')]],
  [18, 80, 'Há um bilhete de loteria à venda.', [op('Arriscar F$ 5.000', { risco: 5000 }, 'Os números foram sorteados.'), op('Passar reto', { i: 2 }, 'Dinheiro salvo.')]],
  [30, 55, 'Bateu a crise da meia-idade.', [op('Comprar uma moto', { f: 15, s: -6, d: -20000 }, 'Vento no rosto!'), op('Fazer terapia', { f: 12, i: 4, d: -2000 }, 'Você se entendeu melhor.'), op('Começar a correr', { s: 12, a: 6 }, 'Nova fase.')]],
  [60, 110, 'Seus netos e vizinhos pedem uma história.', [op('Contar aventuras', { f: 12 }, 'Todos ficaram encantados.'), op('Escrever um livro', { i: 8, d: 5000 }, 'O livro vendeu bem.'), op('Tirar um cochilo', { s: 5 }, 'Descanso merecido.')]]
);

const simples = (id, rotulo, custo, idade, efeitos, texto) =>
  acao(id, custo ? `${rotulo} (${F(custo)})` : rotulo, () => { efeito({ ...efeitos, d: -custo }); escrever(texto); }, S.idade < idade || S.din < custo || S.preso > 0);

const EXTRAS = {
  'Atividades': () => [
    simples('ler', '📖 Ler um livro', 0, 6, { i: 5 }, 'Você devorou um bom livro.'),
    simples('meditar', '🧘 Meditar', 0, 10, { f: 6, s: 2 }, 'Mente tranquila.'),
    simples('viajar', '✈️ Viajar', 6000, 18, { f: 18 }, 'Que viagem inesquecível!'),
    simples('idioma', '🗣️ Curso de idiomas', 2000, 10, { i: 8 }, 'Você aprendeu muito.'),
    simples('spa', '💆 Dia de spa', 800, 18, { a: 6, f: 6 }, 'Você saiu renovado.'),
    simples('plastica', '💉 Cirurgia plástica', 15000, 21, { a: 20, s: -5 }, 'Novo visual!'),
    simples('voluntario', '🤝 Trabalho voluntário', 0, 14, { f: 9 }, 'Fazer o bem fez bem.')
  ],
  'Estudos e carreira': () => !S.job ? [] : [
    acao('duro', '🔥 Trabalhar duro', () => { S.din += S.job.s * .1; efeito({ f: -6 }); escrever('Hora extra paga.'); }),
    acao('aumento', '📈 Pedir aumento', () => { if (Math.random() < .4) { S.job = { ...S.job, s: Math.round(S.job.s * 1.15) }; escrever('Aumento aprovado!'); } else { efeito({ f: -5 }); escrever('O chefe negou o aumento.'); } }),
    ['🚪 Pedir demissão', () => { S.job = null; escrever('Você pediu demissão.'); }]
  ],
  'Relacionamentos': () => {
    const amor = S.pessoas.find(p => p.amor);
    return [
      acao('presente', '🎁 Presentear a família (F$ 500)', () => { S.din -= 500; S.pessoas.forEach(p => p.r = limite(p.r + 6)); escrever('Todos amaram os presentes.'); }, S.din < 500),
      acao('briga', '😠 Começar uma discussão', () => { S.pessoas.forEach(p => p.r = limite(p.r - 10)); efeito({ f: -6 }); escrever('A discussão foi feia.'); }),
      ['💍 Casar (F$ 10.000)', () => { S.din -= 10000; amor.casado = true; efeito({ f: 20 }); escrever(`Você se casou com ${amor.n}!`); }, !amor || amor.casado || S.idade < 18 || S.din < 10000]
    ];
  }
};
const menuBase = menu;
menu = (t, itens, fechavel) => menuBase(t, [...itens, ...(EXTRAS[t] ? EXTRAS[t]() : [])], fechavel);

const renderBase = render;
render = () => {
  renderBase();
  if (S) $('#info').textContent = (S.idade < 3 ? '👶 ' : S.idade < 13 ? '🧒 ' : S.idade < 60 ? '🧑 ' : '🧓 ') + $('#info').textContent;
};
const ICONES = { carreira: '💼', bens: '🏠', pessoas: '❤️', atividades: '🎯' };
document.querySelectorAll('[data-m]').forEach(b => b.innerHTML = `<span>${ICONES[b.dataset.m]}</span>${b.textContent}`);
render();