// Avatar que cresce com o personagem
const avatar = document.createElement('div');
avatar.id = 'avatar';
document.querySelector('header h1').after(avatar);

const renderSemAvatar = render;
render = () => {
  renderSemAvatar();
  if (!S) return;
  const i = S.idade, g = S.genero;
  avatar.textContent = i < 3 ? '👶' : i < 13 ? { Menina: '👧', Menino: '👦' }[g] || '🧒'
    : i < 60 ? { Menina: '👩', Menino: '👨' }[g] || '🧑' : { Menina: '👵', Menino: '👴' }[g] || '🧓';
  const info = document.querySelector('#info');
  info.textContent = info.textContent.replace(/^(👶|🧒|🧑|🧓) /u, '').replace(/\b1 anos/, '1 ano');
};
render();
