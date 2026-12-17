// ===== Versão 5: perfis, Tainder, férias, programas a dois e trabalho =====
const chance = p => Math.random() < p;
const abrir = fn => () => setTimeout(fn);
const aviso = (titulo, texto) => { escrever(texto); render(); setTimeout(() => menu(`${titulo}<br><small>${texto}</small>`, [['👌 Ok', () => {}]], false)); };

// ----- amor e Tainder -----
const PROF_JOVEM = ['Estudante', 'Jovem aprendiz'];
const PROF = ['Médico(a)', 'Professor(a)', 'Designer', 'Músico(a)', 'Chef', 'Programador(a)', 'Advogado(a)', 'Fotógrafo(a)', 'Veterinário(a)', 'Estudante'];
function candidato() {
  const oposto = { Menina: 'Menino', Menino: 'Menina' }[S.genero];
  const g = S.sexo === 'Heterossexual' && oposto ? oposto : S.sexo === 'Homossexual' ? S.genero : um(GEN);
  // menores só conhecem menores; adultos só conhecem adultos
  const idade = S.idade < 18 ? rnd(16, 17) : rnd(Math.max(18, S.idade - 6), S.idade + 6);
  return { g, idade, n: um(NOMES[g]), prof: um(idade < 18 ? PROF_JOVEM : PROF), a: rnd(30, 100), i: rnd(30, 100), h: rnd(30, 100) };
}
const ficha = c => `${c.g === 'Menina' ? '👩' : c.g === 'Menino' ? '👨' : '🧑'} ${c.n}, ${c.idade} anos<br><small>💼 ${c.prof}<br>✨ Aparência ${c.a}% · 🧠 Inteligência ${c.i}% · 😂 Humor ${c.h}%</small>`;
function entrar(c, tipo) {
  const p = { n: c.n, r: tipo === 'casual' ? 55 : 65, ano: S.idade - c.idade, prof: c.prof };
  p[tipo === 'casual' ? 'casual' : 'amor'] = true;
  S.pessoas.push(p); efeito({ f: 10 });
}
function procurar() {
  const c = candidato();
  menu(ficha(c), [
    ['💘 Quero namorar', () => { S.feito.namoro = true; if (chance(.35 + S.a / 200)) { entrar(c, 'serio'); escrever(`💑 Você começou a namorar ${c.n}.`); } else aviso('💔 Não rolou', `${c.n} preferiu ser só amizade.`); }],
    ['➡️ Ver outra pessoa', abrir(procurar)]
  ]);
}
function tainder(tipo) {
  const c = candidato();
  menu(`🔥 Tainder (${tipo === 'casual' ? 'casual' : 'sério'})<br>${ficha(c)}`, [
    ['💚 Curtir', () => {
      S.feito.tainder = true;
      if (!chance(.25 + S.a / 160)) return aviso('😕 Sem match', `${c.n} não curtiu de volta.`);
      setTimeout(() => menu(`🎉 Deu match com ${c.n}!<br><small>Onde vai ser o encontro?</small>`, ['☕ Café', '🍕 Pizzaria', '🎳 Boliche', '🌅 Ver o pôr do sol'].map(l => [l, () => {
        if (!chance(.45 + c.h / 250)) return aviso('😬 Encontro sem graça', `${c.n} não gostou muito e sumiu.`);
        entrar(c, tipo); aviso('🥰 Encontro ótimo', `${c.n} adorou! ${tipo === 'casual' ? 'Vocês seguem em algo casual.' : 'Agora é namoro sério.'}`);
      }]), false));
    }],
    ['❌ Passar', abrir(() => tainder(tipo))]
  ]);
}

// ----- programas a dois (e com família e amigos) -----
const ARTISTAS = ['🎤 Anitta', '🎤 Ivete Sangalo', '🎤 Gilberto Gil', '🎸 Jota Quest', '🎤 Liniker', '🪗 João Gomes'];
const FILMES = ['😂 Comédia', '😱 Terror', '🥹 Romance', '💥 Ação', '🧸 Animação'];
function resultado(p, programa) {
  S.feito['r' + p.n] = true;
  const gostou = chance(.7), pts = rnd(8, 18);
  p.r = limite(p.r + (gostou ? pts : -pts)); efeito({ f: gostou ? 6 : -4 });
  aviso(gostou ? '😍 Gostou!' : '😒 Não gostou', `${p.n} ${gostou ? 'amou' : 'não curtiu'} ${programa}. Relação: ${p.r}%.`);
}
function pessoa(p) {
  const feito = S.feito['r' + p.n];
  const sair = (rotulo, texto, custo, min, lista) => [rotulo + (custo && S.idade >= 18 ? ` (${F(custo)})` : ''), () => {
    const ir = escolha => { if (S.idade >= 18) efeito({ d: -custo }); resultado(p, escolha ? `${texto} (${escolha})` : texto); };
    if (lista) setTimeout(() => menu(rotulo, lista.map(x => [x, () => ir(x)])));
    else ir();
  }, feito || S.idade < min || (S.idade >= 18 && S.din < custo)];
  const itens = p.bicho ? [sair('🦮 Passear', 'o passeio', 0, 3), sair('🎾 Brincar', 'a brincadeira', 0, 3)] : [
    sair('💬 Conversar', 'a conversa', 0, 0),
    sair('🥾 Fazer uma trilha', 'a trilha', 0, 10),
    sair('🎬 Ver um filme', 'o filme', 40, 5, FILMES),
    sair('🎉 Ir a uma festa', 'a festa', 150, 14),
    sair('🎶 Ir a um show', 'o show', 300, 12, ARTISTAS)
  ];
  if (p.casual) itens.push(['💞 Pedir namoro sério', () => {
    if (S.pessoas.some(x => x.amor)) return aviso('🙅 Calma', 'Você já está namorando.');
    if (chance(p.r / 100)) { p.casual = false; p.amor = true; aviso('💑 Aceitou!', `Você e ${p.n} agora namoram.`); }
    else aviso('💔 Recusou', `${p.n} quer continuar no casual.`);
  }]);
  menu(`${p.n}<br><small>${p.ano !== undefined ? `${S.idade - p.ano} anos · 💼 ${p.prof}<br>` : ''}Relação: ${p.r}%</small>`, itens);
}

// ----- férias -----
const DESTINOS = [['🇧🇷','Cristo Redentor',2500],['🇧🇷','Fernando de Noronha',7000],['🇦🇷','Glaciar Perito Moreno',6000],['🇵🇪','Machu Picchu',8000],['🇺🇸','Estátua da Liberdade',12000],['🇫🇷','Torre Eiffel',14000],['🇮🇹','Coliseu',13000],['🇪🇬','Pirâmides de Gizé',11000],['🇯🇵','Monte Fuji',18000],['🇦🇺','Ópera de Sydney',20000]];
// rótulo, chance de dar certo, texto bom, texto ruim
const NAS_FERIAS = [['📸 Fazer um passeio guiado', .9, 'Fotos incríveis!', 'O guia se perdeu.'], ['🍜 Provar comida de rua', .7, 'Sabor inesquecível!', 'Passou mal o dia todo.'], ['🧗 Fazer uma aventura radical', .6, 'Que adrenalina!', 'Torceu o pé.'], ['🛌 Descansar no hotel', .95, 'Voltou renovado.', 'O quarto era barulhento.']];
function ferias() {
  menu('🏖️ Para onde nas férias?', DESTINOS.map(([bandeira, lugar, v]) => [`${bandeira} ${lugar}: ${F(v)}`, () => {
    S.din -= v; S.feito.ferias = true; efeito({ f: 12 }); escrever(`${bandeira} Férias: ${lugar}.`);
    setTimeout(() => menu(`${bandeira} O que fazer em ${lugar}?`, NAS_FERIAS.map(([r, p, bom, ruim]) => [r, () => {
      const ok = chance(p); efeito({ f: ok ? 10 : -6, s: ok ? 2 : -6 }); aviso(ok ? '😎 Deu certo' : '🙃 Perrengue', ok ? bom : ruim);
    }]), false));
  }, S.din < v]));
}

// ----- decisões no trabalho: [situação, opção ousada, opção segura] -----
const AREAS = [
  [/Médic|Cirurg|Enferm|Dentista|Veterin|Psic|clínica/, [['Chegou um caso raro.', 'Arriscar um tratamento novo', 'Seguir o protocolo'], ['Pediram um plantão dobrado.', 'Encarar o plantão', 'Passar a um colega']]],
  [/Advog|Juiz|Promotor|Delegad|escritório/, [['Um caso famoso caiu na sua mesa.', 'Assumir o caso', 'Indicar um colega'], ['Surgiu uma prova de última hora.', 'Mudar a estratégia', 'Pedir mais prazo']]],
  [/Program|dev|Design|Engenh|Arquit|Dados|dados/i, [['O sistema caiu antes da entrega.', 'Corrigir direto no ar', 'Voltar à versão anterior'], ['O cliente quer mudar tudo.', 'Refazer do seu jeito', 'Negociar o prazo']]],
  [/Cantor|Ator|Influen|Youtuber|Modelo|Escritor|Fotógr|Jogador/, [['Ofereceram um grande contrato.', 'Assinar agora', 'Ler com calma'], ['Vem aí uma apresentação ao vivo.', 'Improvisar', 'Ensaiar o combinado']]],
  [/Chef|Cozin|Garçom|Atendente/, [['Um crítico chegou ao restaurante.', 'Servir uma novidade', 'Caprichar no clássico']]],
  [/Polic|Bombeiro/, [['Chamado urgente!', 'Agir na hora', 'Esperar o reforço']]],
  [/Cient|Físic|Biólog|Astronauta|Arqueó|pesquisa/, [['Seu experimento deu um resultado estranho.', 'Publicar já', 'Repetir os testes']]],
  [/./, [['O movimento dobrou hoje.', 'Assumir mais tarefas', 'Fazer no seu ritmo'], ['Um cliente reclamou.', 'Resolver sozinho', 'Chamar a gerência']]]
];
function trabalho() {
  const job = S.job, [sit, ousada, segura] = um(AREAS.find(([re]) => re.test(job.n))[1]);
  const op = (r, p, pct) => [r, () => {
    const ok = chance(p), v = Math.round(job.s * pct);
    if (ok) { S.din += v; efeito({ f: 6, i: 2 }); } else efeito({ f: -8 });
    aviso(ok ? '👏 Mandou bem' : '😓 Deu errado', ok ? `Bônus de ${F(v)}.` : 'Seu chefe não gostou.');
  }];
  menu(`💼 ${job.n}<br><small>${sit}</small>`, [op(ousada, .5, .15), op(segura, .85, .04)], false);
}

// ----- ligação com o jogo -----
function reaproximar(p) {
  menu(`🥺 Sua relação com ${p.n} está em ${p.r}%`, [['🤗 Passar mais tempo', abrir(() => pessoa(p))], ['🙄 Agora não', () => { p.r = limite(p.r - 5); }]], false);
}
const quandoLivre = fn => $('#modal').open ? setTimeout(() => quandoLivre(fn), 300) : fn();
const envelhecer5 = envelhecer;
envelhecer = () => {
  envelhecer5();
  if (!S.vivo) return;
  S.pessoas.forEach(p => p.r = limite(p.r - rnd(2, 8))); // sem atenção, a relação esfria
  const vida = S, ano = S.idade, agora = () => S === vida && S.vivo && S.idade === ano;
  setTimeout(() => quandoLivre(() => {
    const baixos = S.pessoas.filter(p => p.r < 50 && !p.casual);
    if (agora() && S.idade >= 5 && baixos.length) reaproximar(um(baixos));
    setTimeout(() => quandoLivre(() => { if (agora() && S.job && !(S.preso > 0) && chance(.6)) trabalho(); }), 100);
  }), 100);
};
const menu7 = menu;
menu = (t, itens, fechavel) => {
  const preso = S && S.preso > 0;
  if (t === 'Relacionamentos') {
    let k = 0;
    const comAmor = S.pessoas.some(p => p.amor);
    itens = itens.map(i => {
      if (i[0].startsWith('💬')) { const p = S.pessoas[k++]; return [i[0], abrir(() => pessoa(p))]; }
      return i[0].startsWith('❤️') ? ['💘 Procurar um amor', abrir(procurar), S.idade < 16 || comAmor || S.feito.namoro || preso] : i;
    });
    const off = S.idade < 18 || comAmor || S.feito.tainder || preso;
    itens.push(['🔥 Tainder (18+)', abrir(() => menu('🔥 O que você procura?', [['😉 Algo casual', abrir(() => tainder('casual'))], ['💍 Algo sério', abrir(() => tainder('serio'))]])), off]);
  }
  if (t === 'Atividades') itens = [...itens, ['🏖️ Férias', abrir(ferias), S.idade < 18 || S.feito.ferias || preso]];
  menu7(t, itens, fechavel);
};
