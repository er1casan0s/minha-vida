// ===== Versão 3 =====
// [idadeMin, idadeMax, emoji, frase, listaA, listaB, opções]
// opção: [rótulo, efeitos, resultado, consequência futura: [chance, anos, texto, dano na saúde]]
const M = [
 [0,2,'🍼','{a} te oferece {b}.','Mamãe|Papai|Vovó|Vovô|A babá','banana|um chocalho|um urso|sopa|um livrinho|uma bola',
  [['😋 Aceitar',{f:6},'Delícia!'],['😭 Chorar',{f:-3},'Berreiro.']]],
 [3,5,'🧸','{a} quer {b} com você.','Um vizinho|Sua prima|Um colega|Seu tio|Sua avó','brincar de pega|pintar|montar blocos|subir no muro|correr na chuva|cantar',
  [['🎉 Topar',{f:8,s:-2},'Que farra!',[.08,1,'🤕 Uma queda antiga causou uma fratura.',15]],['📺 Ver desenho',{f:3},'Sossego.'],['🤝 Chamar mais gente',{f:6,i:3},'Fez amigos.']]],
 [6,11,'🎒','{a} chama você para {b}.','Seu melhor amigo|A professora|Um colega novo|Seu primo|A turma','a feira de ciências|o time da escola|o coral|uma gincana|o clube de leitura|o xadrez',
  [['🙋 Participar',{i:5,f:5},'Mandou bem!'],['🙈 Recusar',{f:-3},'Ficou de fora.']]],
 [6,14,'🛹','{a} desafia você a {b}.','Um colega|Seu primo|Um vizinho|A galera|Um garoto mais velho','pular o muro|andar de skate sem capacete|nadar no rio|subir na árvore|soltar pipa perto dos fios|descer a ladeira de bike',
  [['😎 Aceitar',{f:8},'Adrenalina!',[.3,1,'🚑 O desafio perigoso deixou uma lesão grave.',30]],['✋ Recusar',{i:4},'Prudência.'],['🗣️ Contar a um adulto',{i:3,f:-2},'Todos ficaram seguros.']]],
 [12,17,'📱','{a} pede para você {b}.','Um colega|Sua paquera|Um desconhecido online|A turma|Seu melhor amigo','passar cola|matar aula|espalhar uma fofoca|mentir aos pais|gravar um desafio viral|sair escondido',
  [['👍 Fazer',{f:5,i:-4},'Arriscado...',[.25,2,'😰 Aquela escolha voltou como um grande problema.',10]],['👎 Negar',{i:4},'Firmeza.']]],
 [3,110,'🩺','Você sente {b} {a}.','há dias|desde ontem|ao acordar|depois do almoço|à noite','dor no peito|febre|tontura|dor de cabeça|falta de ar|dor de barriga',
  [['🏥 Ir ao médico',{s:6,d:-200},'Tratado.'],['🙄 Ignorar',{f:2},'Passou... por enquanto.',[.45,3,'⚠️ A doença que você ignorou se agravou.',45]],['🍵 Remédio caseiro',{s:2},'Aliviou.',[.15,2,'🤒 O problema voltou mais forte.',20]]]],
 [12,80,'🏃','{a} convida você para {b}.','Um amigo|Sua família|Um colega|Um vizinho|Seu amor','ir à academia|caminhar no parque|fazer uma trilha|pedalar|nadar|jogar vôlei',
  [['💪 Ir',{s:8,a:3,f:4},'Corpo agradece.'],['🛋️ Ficar no sofá',{s:-4,f:3},'Preguiça venceu.']]],
 [15,29,'🎉','{a} chama você para {b}.','Um amigo|Sua paquera|Um colega|Seu primo|A galera','uma festa|um show|a praia|um acampamento|um luau|um festival',
  [['🕺 Ir',{f:10},'Histórias para contar.'],['📚 Estudar',{i:5,f:-3},'Foco total.']]],
 [18,70,'🚗','{a} bebeu e oferece carona para {b}.','Seu amigo|Um colega|Seu primo|Um conhecido|Seu vizinho','casa|a festa|o trabalho|a praia|o centro|o show',
  [['🚕 Chamar um táxi',{d:-80,i:2},'Chegou em segurança.'],['🚘 Aceitar',{f:2},'Que perigo...',[.3,0,'💥 Vocês sofreram um acidente grave.',70]]]],
 [18,65,'💼','No trabalho, {a} pede para você {b}.','o chefe|um colega|um cliente|a gerente|o diretor','fazer hora extra|liderar um projeto|viajar no fim de semana|treinar um novato|cobrir um turno|apresentar um relatório',
  [['✅ Aceitar',{d:1500,f:-5,i:2},'Grana extra.'],['❌ Recusar',{f:4},'Tempo livre.']]],
 [20,75,'💸','{a} oferece {b}.','Um amigo|Um parente|Um desconhecido|Um colega|Um vizinho','um negócio milagroso|criptomoedas|sociedade numa loja|uma rifa cara|um terreno barato|um esquema de renda rápida',
  [['💰 Investir',{risco:3000},'Vamos ver...'],['🧠 Pesquisar antes',{i:4},'Evitou uma cilada.'],['🚫 Recusar',{},'Carteira salva.']]],
 [25,70,'👨‍👩‍👧','{a} precisa de você para {b}.','Sua mãe|Seu pai|Um irmão|Um amigo|Um vizinho','uma mudança|uma consulta|uma reforma|cuidar das crianças|resolver dívidas|um conselho',
  [['🤗 Ajudar',{f:6},'Gratidão.'],['⏰ Estou ocupado',{f:-5},'Climão.']]],
 [40,110,'🧓','{a} sugere que você faça {b}.','Seu médico|Um filho|Um amigo|Seu amor|Um vizinho','um check-up|hidroginástica|uma dieta|fisioterapia|caminhadas|um exame do coração',
  [['👌 Fazer',{s:8,d:-300},'Saúde em dia.'],['😤 Nem pensar',{f:2},'Teimosia.',[.4,3,'💔 A falta de cuidado cobrou o preço.',40]]]],
 [3,11,'🐾','{a} mostra {b} para você.','Um vizinho|Sua tia|Um colega|Seu avô|Uma criança','um filhote|um sapo|um gato arisco|um pássaro|um cão bravo|um coelho',
  [['🤲 Fazer carinho',{f:7},'Que fofura!',[.07,0,'🐕 A mordida infeccionou.',15]],['👀 Só olhar',{i:3},'Observou bem.']]],
 [12,17,'💬','{a} comenta sobre {b}.','Um colega|Sua paquera|Um parente|A turma|Um estranho','seu cabelo|sua roupa|sua nota|sua voz|seu corpo|sua família',
  [['😌 Ignorar',{i:2},'Seguiu em paz.'],['🗣️ Conversar',{f:4,i:2},'Resolvido.'],['😡 Brigar',{f:-6,s:-5},'Deu confusão.']]],
 [18,90,'🛍️','{a} recomenda comprar {b}.','Um amigo|Seu amor|Um vendedor|Um colega|Um influenciador','um celular novo|um tênis caro|um videogame|um relógio|um curso online|uma TV gigante',
  [['💳 Comprar',{f:9,d:-1500},'Que alegria!'],['🐷 Poupar',{f:-2},'Economizou.']]],
 [18,100,'🌧️','Começa um temporal e {a} quer {b}.','um amigo|seu amor|um parente|um colega|um vizinho','pegar a estrada|ir à praia|fazer trilha|andar de barco|subir o morro|sair de moto',
  [['⛈️ Ir assim mesmo',{f:5},'Aventura!',[.2,0,'🌊 O temporal causou um grave acidente.',60]],['🏠 Esperar',{s:2},'Decisão sábia.']]]
];
const POOL = [];
M.forEach(([min,max,em,fr,a,b,ops], t) => a.split('|').forEach((x, i) => b.split('|').forEach((y, j) => {
  const txt = fr.replace('{a}', x).replace('{b}', y);
  POOL.push({ id: `${t}.${i}.${j}`, t, min, max, txt: `${em} ${txt[0]} ${txt.slice(1)}`, ops });
})));
EVENTOS.splice(0).forEach(([min,max,txt,ops], k) => POOL.push({ id: 'v' + k, t: 'v' + k, min, max, txt, ops }));

const PAISES = { Brasil: ['Natal','Recife','São Paulo','Rio de Janeiro'], Portugal: ['Lisboa','Porto'], Argentina: ['Buenos Aires','Córdoba'], EUA: ['Miami','Nova York'], Japão: ['Tóquio','Osaka'] };
const CUSTO = { Brasil: 2000, Argentina: 4000, Portugal: 9000, EUA: 12000, Japão: 18000 };
const TRAB = ['Professor(a)|40000','Vendedor(a)|25000','Médico(a)|200000','Pedreiro(a)|28000','Advogado(a)|120000','Sem emprego|0'];
const NOMES = { Menina: ['Ana','Júlia','Lara','Bia'], Menino: ['Davi','Pedro','Caio','Theo'], 'Não binário': ['Alex','Ariel','Duda','Sam'] };
const GEN = Object.keys(NOMES), SEX = ['Heterossexual','Homossexual','Bissexual','Assexual'], REL = ['Católica','Evangélica','Espírita','Umbanda','Judaica','Muçulmana','Budista','Sem religião'];
const opts = l => l.map(x => `<option>${x}</option>`).join('');
const cidades = Object.entries(PAISES).flatMap(([p, cs]) => cs.map(c => `${c}, ${p}`));

function nascer(d) {
  const pai = () => { const [j, s] = um(TRAB).split('|'); return { j, s: +s }; };
  S = { ...d, idade: 0, f: rnd(50,100), s: rnd(60,100), i: rnd(20,90), a: rnd(20,100), din: 0, job: null, diplomas: [], lic: [], bens: [], ficha: 0, vivo: true, feito: {}, visto: [], ult: [], depois: [],
    pessoas: [['👩 Mãe', ['Carla','Marta','Sônia']], ['👨 Pai', ['João','Marcos','Paulo']]].map(([k, l]) => { const p = pai(); return { n: `${k} ${um(l)} (${p.j})`, r: 70, pai: true, s: p.s }; }), log: [] };
  historico = [];
  escrever(`<h3>👶 0 anos</h3>Olá, ${S.nome}! 📍 ${S.cidade}<br>${S.pessoas.map(p => p.n).join('<br>')}`);
  $('#modal').close(); render();
}
criar = () => {
  const m = $('#modal'); m.oncancel = e => e.preventDefault();
  const sorteio = () => { const genero = um(GEN); return { genero, nome: um(NOMES[genero]), sexo: 'A descobrir', religiao: um(REL), cidade: um(cidades) }; };
  const aleatorio = () => { const d = sorteio(); menu(`🎲 ${d.nome}<br><small>${d.genero}<br>${d.religiao} · ${d.cidade}</small>`, [['🐣 Nascer', () => nascer(d)], ['🔁 Sortear outro', () => setTimeout(aleatorio)]], false); };
  m.innerHTML = `<h2>✨ Nova vida</h2><input id="nome" placeholder="Nome" maxlength="20"><select id="genero">${opts(GEN)}</select><select id="religiao">${opts(REL)}</select><select id="cidade">${opts(cidades)}</select><button id="ok">✏️ Nascer personalizado</button><button id="al">🎲 Aleatório</button>`;
  if (!m.open) m.showModal();
  $('#ok').onclick = () => { const v = k => $('#' + k).value; nascer({ nome: limpo(v('nome').trim()) || um(NOMES[v('genero')]), genero: v('genero'), sexo: 'A descobrir', religiao: v('religiao'), cidade: v('cidade') }); };
  $('#al').onclick = () => { m.close(); aleatorio(); };
};

const escola = (nome, emoji) => menu(`${emoji} Hora do ${nome}!`, [['📚 Dedicar-se', () => { efeito({ i: 8, f: -2 }); escrever(`${emoji} Entrou no ${nome}.`); }], ['🤸 Curtir com amigos', () => { efeito({ f: 8, i: 2 }); escrever(`${emoji} Entrou no ${nome}.`); }]], false);
function enem() {
  const nota = Math.min(1000, Math.round(S.i * 7 + rnd(100, 300))), passou = nota >= 650;
  const entrar = custo => setTimeout(() => menu('🎓 Qual curso?', ['Medicina','Direito','Tecnologia','Ciência'].map(c => [c, () => { S.din -= custo; S.curso = c; S.formatura = S.idade + 4; escrever(`🎓 Começou ${c}.`); }]), false));
  const rico = S.pessoas.some(p => p.s >= 100000);
  menu(`📝 ENEM: ${nota} pontos ${passou ? '🎉' : '😕'}`, passou ? [['🏛️ Universidade pública', () => entrar(0)], ['💼 Só trabalhar', () => {}]]
    : [[rico ? '👪 Pais pagam particular' : '💳 Particular (F$ 30.000)', () => entrar(rico ? 0 : 30000), !rico && S.din < 30000], ['💼 Trabalhar e tentar depois', () => {}]], false);
}
function proxima() {
  const lista = POOL.filter(e => S.idade >= e.min && S.idade <= e.max && !S.visto.includes(e.id));
  const novos = lista.filter(e => !S.ult.includes(e.t));
  if (!lista.length) return;
  const e = um(novos.length ? novos : lista);
  S.visto.push(e.id); S.ult = [...S.ult, e.t].slice(-5);
  menu(e.txt, e.ops.map(([r, ef, res, fut]) => [r, () => {
    escrever(`${e.txt.split(' ')[0]} ${res}`); efeito(ef);
    if (fut && Math.random() < fut[0]) S.depois.push({ ano: S.idade + fut[1], txt: fut[2], dano: fut[3] });
    cobrar(); if (S.vivo && S.s <= 0) morrer();
  }]), false);
}
function cobrar() {
  (S.depois || []).filter(d => d.ano <= S.idade).forEach(d => { escrever(d.txt); S.s = limite(S.s - d.dano); });
  S.depois = (S.depois || []).filter(d => d.ano > S.idade);
}
const envelhecer2 = envelhecer;
envelhecer = () => {
  S.visto ||= []; S.ult ||= []; S.depois ||= [];
  envelhecer2();
  if (!S.vivo) return;
  cobrar(); if (S.s <= 0) return morrer();
  if (S.preso > 0) return;
  const fase = { 3: ['jardim de infância','🖍️'], 6: ['Fundamental 1','✏️'], 12: ['Fundamental 2','📐'], 15: ['Ensino Médio','🧪'] }[S.idade];
  if (S.idade === 3) menu('🖍️ Entrar no jardim de infância?', [['🎒 Sim', () => { efeito({ i: 6, f: 4 }); escrever('🖍️ Entrou no jardim.'); }], ['🏠 Ficar em casa', () => efeito({ f: 3 })]], false);
  else if (fase) escola(...fase);
  else if (S.idade === 18) enem();
  else if (S.formatura === S.idade) { S.diplomas.push(S.curso); S.formatura = 0; if (S.job?.meio) S.job = null;
    menu(`🎓 Formado em ${S.curso}!`, [['📖 Pós-graduação', () => efeito({ i: 12, d: -5000 })], ['💼 Procurar emprego', () => setTimeout(MENUS.carreira)]], false); }
  else proxima();
};

function mudar() {
  S.cidade ||= 'Natal, Brasil';
  const destinos = cidades.filter(c => c !== S.cidade).sort(() => Math.random() - .5).slice(0, 3);
  menu('✈️ Mudar para onde?', destinos.map(c => { const p = c.split(', ')[1], v = p === S.cidade.split(', ')[1] ? 800 : CUSTO[p];
    return [`📍 ${c}: ${F(v)}`, () => { S.din -= v; S.cidade = c; efeito({ f: 8 }); escrever(`✈️ Mudou para ${c}.`); }, S.din < v]; }));
}
const menu3 = menu;
menu = (t, itens, fechavel) => {
  if (t === 'Atividades') itens = [...itens,
    acao('andar', '🚶 Caminhar', () => efeito({ s: 4, f: 3 }), S.idade < 8),
    acao('trilha', '🥾 Fazer trilha', () => { efeito({ s: 7, f: 8 }); if (Math.random() < .06) { efeito({ s: -30 }); escrever('🐍 Picada na trilha!'); if (S.s <= 0) morrer(); } }, S.idade < 12),
    ['🆓 Emancipar-se', () => { S.emancipado = true; escrever('🆓 Você se emancipou.'); }, S.idade < 16 || S.idade >= 18 || S.din < 5000 || S.emancipado],
    ['✈️ Mudar de cidade/país', () => setTimeout(mudar), S.idade < 18 && !S.emancipado]];
  if (t === 'Relacionamentos') itens = [...itens,
    acao('mesada', '🪙 Pedir dinheiro aos pais', () => { const renda = Math.max(0, ...S.pessoas.map(p => p.s || 0)); if (renda && Math.random() < .65) { const v = Math.round(renda * .002) + rnd(10, 50); S.din += v; escrever(`🪙 Ganhou ${F(v)}.`); } else escrever('🙅 Disseram não.'); }, S.idade < 5 || S.idade >= 18)];
  if (t === 'Estudos e carreira') {
    const bicos = [['🍔 Atendente',8000],['🐶 Passear com cães',5000],['📦 Entregador',9000], ...(S.curso ? [[{ Medicina:'🏥 Estágio em clínica', Direito:'⚖️ Estágio em escritório', Tecnologia:'💻 Estágio dev', Ciência:'🔬 Bolsa de pesquisa' }[S.curso], 18000]] : [])];
    itens = [...itens.filter(i => !i[0].startsWith('🎓')),
      ['📝 Fazer ENEM', () => setTimeout(enem), S.idade < 18 || !!S.curso],
      ...bicos.map(([n, s]) => [`⏱️ ${n} (meio período) ${F(s)}`, () => { S.job = { n, s, meio: true }; escrever(`${n}: começou hoje.`); }, S.idade < 15 || S.preso > 0])];
  }
  menu3(t, itens, fechavel);
};
const render3 = render;
render = () => { render3(); [...$('#log').children].slice(0, -10).forEach(d => d.remove()); if (S?.cidade) $('#info').textContent += ` · 📍 ${S.cidade}`; };
if (!S) criar(); else render();

// ===== Animais e emojis =====
const BICHOS = [['🐶','cachorro'],['🐱','gato'],['🐰','coelho'],['🐹','hamster'],['🐦','passarinho'],['🐢','jabuti'],['🐠','peixe'],['🦜','papagaio'],['🐴','cavalo']];
for (let k = POOL.length - 1; k >= 0; k--) if (POOL[k].ops.some(o => o[1].pet)) POOL.splice(k, 1);
BICHOS.forEach(([em, n], k) => ['está sozinho na rua', 'precisa de um lar', 'seguiu você até em casa'].forEach((x, j) =>
  POOL.push({ id: `pet.${k}.${j}`, t: 'pet', min: 6, max: 90, txt: `${em} Um ${n} ${x}.`,
    ops: [['🏡 Levar para casa', { f: 8, pet: [em, n] }, `Você levou o ${n} para casa.`], ['👋 Deixar', { f: -3 }, 'Você seguiu seu caminho.']] })));

function batizar([em, n]) {
  const m = $('#modal'); m.oncancel = e => e.preventDefault();
  m.innerHTML = `<h2>${em} Qual o nome do seu ${n}?</h2><input id="pet" placeholder="Nome do ${n}" maxlength="16"><button id="ok">💚 Confirmar</button>`;
  if (!m.open) m.showModal();
  $('#ok').onclick = () => {
    const nome = limpo($('#pet').value.trim()) || um(['Mel','Thor','Luna','Pipoca','Bob']);
    S.pessoas.push({ n: `${em} ${nome}`, r: 90, bicho: true }); escrever(`${em} ${nome} agora é da família!`); m.close(); render();
  };
}
const efeito3 = efeito;
efeito = e => { efeito3({ ...e, pet: false }); if (e.pet) setTimeout(() => S.vivo && batizar(e.pet)); };

const menu4 = menu;
menu = (t, itens, fechavel) => {
  if (t === 'Atividades') itens = [...itens, ['🐾 Adotar um animal', () => setTimeout(() => menu('🐾 Qual animal?', BICHOS.map(([em, n]) => [`${em} ${n}`, () => batizar([em, n])]).map(([r, f]) => [r, () => setTimeout(f)]))), S.idade < 18]];
  menu4(t, itens.map(([r, ...x]) => [r.replace(/^💬 /, ''), ...x]), fechavel);
};
const herdar3 = herdar;
herdar = filho => { filho.n = filho.n.replace(/^\p{Extended_Pictographic}\S* /u, ''); herdar3(filho); };
const render4 = render;
render = () => {
  S?.pessoas.forEach(p => { if (!/^\p{Extended_Pictographic}/u.test(p.n)) p.n = `${p.n.startsWith('Mãe') ? '👩' : p.n.startsWith('Pai') ? '👨' : p.n.startsWith('Cachorro') ? '🐶' : p.nasc !== undefined ? '🧒' : p.amor ? '💑' : '🧑'} ${p.n}`; });
  render4();
};
render();

// ===== Descoberta da sexualidade =====
const anotar = t => () => escrever(t);
const assumir = x => [x[0], () => { S.sexo = x[1]; efeito({ f: 8 }); escrever(`${x[0].split(' ')[0]} Você agora se entende como ${x[1].toLowerCase()}.`); }];
function descobrir() {
  if (S.idade <= 14) return menu('💭 Você sente um frio na barriga perto de alguém da escola.', [
    ['📔 Escrever no diário', anotar('📔 Você guardou o que sente.')],
    ['🗣️ Conversar com quem confia', () => { efeito({ f: 6 }); escrever('🤗 Você teve apoio e nenhuma pressa.'); }],
    ['🤷 Deixar pra lá', anotar('🌱 Cada coisa no seu tempo.')]], false);
  menu('🌈 Como você se entende hoje?', [
    ...[['💞 Gosto do gênero oposto', 'Heterossexual'], ['🏳️‍🌈 Gosto do mesmo gênero', 'Homossexual'], ['💖 Gosto de mais de um gênero', 'Bissexual'], ['💛 Gosto de pessoas, não importa o gênero', 'Pansexual'], ['🤍 Quase não sinto atração sexual', 'Assexual']].map(assumir),
    ['🔎 Ainda estou descobrindo', anotar('🔎 Sem pressa para se rotular.')]], false);
}
const proxima2 = proxima;
proxima = () => {
  const hora = [13, 16].includes(S.idade) || (S.idade >= 20 && S.idade % 7 === 6 && S.sexo === 'A descobrir');
  hora ? descobrir() : proxima2();
};
function namorar() {
  S.feito.namoro = true;
  const oposto = { Menina: 'Menino', Menino: 'Menina' }[S.genero];
  const g = S.sexo === 'Heterossexual' && oposto ? oposto : S.sexo === 'Homossexual' ? S.genero : um(GEN);
  const n = um(NOMES[g]);
  S.pessoas.push({ n, r: 60, amor: true }); efeito({ f: 10 }); escrever(`💑 Você começou a namorar ${n}.`);
}
const menu5 = menu;
menu = (t, itens, fechavel) => {
  if (t === 'Relacionamentos') itens = itens.map(i => i[0].startsWith('❤️') ? [i[0], namorar, i[2]] : i);
  if (t === 'Atividades' && S.idade >= 16) itens = [...itens, ['🌈 Refletir sobre quem sou', () => setTimeout(descobrir)]];
  menu5(t, itens, fechavel);
};