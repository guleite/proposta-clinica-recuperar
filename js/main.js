/* =========================================================
   Clínica Recuperar · interações
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const celular = () => innerWidth <= 860;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------------- dados ---------------- */
  const UNIDADES = {
    sul: {
      nome: 'Asa Sul',
      end: 'SGAS 616, Bloco B, Ed. Linea Vitta, Loja 3. Asa Sul, Brasília/DF',
      hora: 'Segunda a sexta, das 7h às 18h',
      tel: '(61) 3522-6608', zap: '556135226608',
      mapa: 'https://goo.gl/maps/zjPmuV9LCxKQvGp66'
    },
    norte: {
      nome: 'Asa Norte',
      end: 'SGAN 608, Bloco B, Sala 19, Ed. Life, Conj. F, Centro Integrado de Saúde. Asa Norte, Brasília/DF',
      hora: 'Segunda a sexta, das 7h às 18h, com horários noturnos',
      tel: '(61) 4104-9933', zap: '556141049933',
      mapa: 'https://www.google.com/maps/search/?api=1&query=SGAN+608+Bloco+B+Ed+Life+Asa+Norte+Brasilia'
    },
    tag: {
      nome: 'Taguatinga',
      end: 'AE Setor C Norte, Prime Excelência Médica, Sala 814, Torre B. Taguatinga/DF',
      hora: 'Segunda a sexta, das 7h às 18h',
      tel: '(61) 4104-0082', zap: '556141040082',
      mapa: 'https://goo.gl/maps/bvw34DbrpW4zkppz9'
    }
  };

  const REGIOES = {
    ombro: {
      titulo: 'Ombro', ossos: [0, 1],
      texto: 'Dor ao levantar o braço, dificuldade para se vestir ou pentear o cabelo. Trabalhamos amplitude, força e estabilidade com protocolos para cada fase.',
      quadros: ['Tendinopatias do manguito rotador', 'Capsulite adesiva (ombro congelado)', 'Bursite e síndrome do impacto', 'Pós-operatório de reparo do manguito', 'Luxações e fraturas do úmero proximal']
    },
    cotovelo: {
      titulo: 'Cotovelo', ossos: [1, 2, 3],
      texto: 'O cotovelo comanda a rotação do antebraço: girar a chave, abrir o pote, brindar. Quando trava ou dói, o braço inteiro perde função.',
      quadros: ['Epicondilite lateral (cotovelo de tenista)', 'Epicondilite medial', 'Síndrome do túnel cubital', 'Rigidez após fratura ou luxação', 'Lesões ligamentares']
    },
    punho: {
      titulo: 'Punho', ossos: [2, 3, 4],
      texto: 'É a articulação que dá precisão à mão. Fraturas e compressões nervosas aqui pedem intervenção precoce e, muitas vezes, órtese sob medida.',
      quadros: ['Fratura do rádio distal', 'Síndrome do túnel do carpo', 'Tenossinovite de De Quervain', 'Lesões do complexo fibrocartilaginoso triangular', 'Pós-operatório de cistos e ligamentos']
    },
    mao: {
      titulo: 'Mão', ossos: [4, 5, 6, 7, 8, 9],
      texto: 'Tendões, nervos e pequenas articulações trabalhando juntos. Uma lesão aqui afeta da escrita ao aperto de mão, por isso o tratamento é minucioso.',
      quadros: ['Rizartrose (artrose da base do polegar)', 'Fraturas de metacarpos', 'Lesões de tendões flexores e extensores', 'Pós-operatório da doença de Dupuytren', 'Lesões de nervos periféricos']
    },
    dedos: {
      titulo: 'Dedos', ossos: [5, 6, 7, 8, 9],
      texto: 'Milímetros fazem diferença. Órteses pequenas e exercícios precisos devolvem movimento a cada falange.',
      quadros: ['Dedo em gatilho', 'Dedo em martelo', 'Fraturas de falanges', 'Lesão ligamentar do polegar', 'Reabilitação após reimplante']
    }
  };

  const EQUIPE = [
    { nome: 'Fernanda Alcântara', cargo: 'Terapeuta Ocupacional', unid: ['sul', 'norte', 'tag'], rotulo: 'Fundadora da Recuperar', fundadora: true },
    { nome: 'Ariane Soares', cargo: 'Terapeuta Ocupacional', unid: ['sul', 'tag'] },
    { nome: 'Danielle Alves', cargo: 'Terapeuta Ocupacional', unid: ['tag'] },
    { nome: 'Débora Albuquerque', cargo: 'Terapeuta Ocupacional', unid: ['sul'] },
    { nome: 'Marcos Calixto', cargo: 'Terapeuta Ocupacional', unid: ['norte'] },
    { nome: 'Mariana Lavagnini', cargo: 'Fisioterapeuta', unid: ['tag'] },
    { nome: 'Marina Resendes', cargo: 'Terapeuta Ocupacional', unid: ['norte'] },
    { nome: 'Renata Ribas', cargo: 'Terapeuta Ocupacional', unid: ['tag'] },
    { nome: 'Ricardo Alcântara', cargo: 'Terapeuta Ocupacional', unid: ['norte'] },
    { nome: 'Sheila Alves', cargo: 'Terapeuta Ocupacional', unid: ['sul'] }
  ];

  const CONVENIOS = ['Affego', 'Bacen', 'Brasa', 'Caeme', 'Caesan', 'Care Plus', 'Casembrapa', 'Codevasf Casec', 'Conab', 'Embratel', 'E-Vida', 'Fapes BNDES', 'Fascal', 'Fusex', 'Gama Saúde', 'Life', 'Notre Dame Intermédica', 'Nova SIS', 'Omint', 'Plan Assiste', 'Plas/JMU', 'Postal Saúde', 'PF Saúde', 'Proasa', 'Pró-Saúde Câmara dos Deputados', 'Pró-Saúde', 'Prosocial', 'Real Grandeza', 'Saúde Caixa', 'Serpro', 'STF-Med', 'TRE Saúde', 'TRT', 'TST Saúde', 'Unafisco Saúde'];

  const nomeUnid = { sul: 'Asa Sul', norte: 'Asa Norte', tag: 'Taguatinga' };

  /* ---------------- topo ---------------- */
  const topo = $('#topo');
  const burger = $('#burger');
  const onScrollTopo = () => topo.classList.toggle('solido', scrollY > innerHeight * 0.75);
  burger.addEventListener('click', () => {
    const aberto = topo.classList.toggle('aberto');
    burger.setAttribute('aria-expanded', aberto);
    burger.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = aberto ? 'hidden' : '';
  });
  $$('#menu a').forEach(a => a.addEventListener('click', () => {
    topo.classList.remove('aberto'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));

  /* ---------------- hero: partículas que formam a mão ---------------- */
  const cv = $('#particulas');
  const ctx = cv.getContext('2d');
  let parts = [], dpr = 1, W = 0, H = 0, rodando = false, visivelHero = true, t0 = 0;
  const mouse = { x: -9999, y: -9999 };
  const imgMao = new Image();
  imgMao.src = 'img/mao.png';

  const TONS = ['#C1A25A', '#CDB273', '#D9C48E', '#E6D7AE'];

  function montar() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const prop = imgMao.width / imgMao.height;
    let mw = W * 0.98, mh = mw / prop;
    if (mh > H * 0.9) { mh = H * 0.9; mw = mh * prop; }
    const ox = (W - mw) / 2, oy = (H - mh) / 2;
    const off = document.createElement('canvas');
    off.width = Math.round(mw); off.height = Math.round(mh);
    const octx = off.getContext('2d');
    octx.drawImage(imgMao, 0, 0, off.width, off.height);
    let data;
    try { data = octx.getImageData(0, 0, off.width, off.height).data; }
    catch (e) { parts = []; ctx.drawImage(imgMao, ox, oy, mw, mh); return; }
    const passo = W < 500 ? 3 : 4;
    parts = [];
    for (let y = 0; y < off.height; y += passo) {
      for (let x = 0; x < off.width; x += passo) {
        const i = (y * off.width + x) * 4;
        const a = data[i + 3];
        if (a < 110) continue;
        const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const tom = a < 200 ? 3 : lum > 175 ? 2 : lum > 150 ? 1 : 0;
        const tx = ox + x, ty = oy + y;
        const prog = x / off.width; // 0 = dedos, 1 = punho
        parts.push({
          tx, ty,
          x: reduz ? tx : W * (0.6 + Math.random() * 0.6) + Math.random() * 120,
          y: reduz ? ty : ty + (Math.random() - 0.5) * H * 1.1,
          vx: 0, vy: 0,
          atraso: reduz ? 0 : (1 - prog) * 1100 + Math.random() * 700,
          tom, s: passo - 1, fase: Math.random() * Math.PI * 2
        });
      }
    }
    t0 = performance.now();
  }

  function quadro(t) {
    if (!rodando) return;
    ctx.clearRect(0, 0, W, H);
    const dt = t - t0;
    const raio = W < 500 ? 55 : 90;
    const lotes = [[], [], [], []];
    for (const p of parts) {
      if (dt > p.atraso) {
        let ax = (p.tx - p.x) * 0.045, ay = (p.ty - p.y) * 0.045;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < raio * raio) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / raio) * 7;
          ax += (dx / d) * f; ay += (dy / d) * f;
        }
        p.vx = (p.vx + ax) * 0.82; p.vy = (p.vy + ay) * 0.82;
        p.x += p.vx; p.y += p.vy;
      }
      const resp = reduz ? 0 : Math.sin(t / 900 + p.fase) * 0.35;
      lotes[p.tom].push(p.x, p.y + resp, p.s);
    }
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = TONS[k];
      const l = lotes[k];
      for (let i = 0; i < l.length; i += 3) ctx.fillRect(l[i], l[i + 1], l[i + 2], l[i + 2]);
    }
    requestAnimationFrame(quadro);
  }
  function iniciar() { if (!rodando && visivelHero && parts.length) { rodando = true; requestAnimationFrame(quadro); } }
  function parar() { rodando = false; }

  imgMao.onload = () => { montar(); iniciar(); };
  const moveMouse = e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  cv.addEventListener('pointermove', moveMouse);
  cv.addEventListener('pointerdown', moveMouse);
  cv.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  cv.addEventListener('pointercancel', () => { mouse.x = mouse.y = -9999; });
  new IntersectionObserver(([e]) => { visivelHero = e.isIntersecting; visivelHero ? iniciar() : parar(); }).observe(cv);

  let larguraAnt = innerWidth;
  addEventListener('resize', () => {
    if (Math.abs(innerWidth - larguraAnt) < 2 && celular()) return; // evita refazer com a barra do navegador
    larguraAnt = innerWidth;
    if (imgMao.complete) { const estava = rodando; parar(); montar(); if (estava || visivelHero) { rodando = false; iniciar(); } }
    configurarGestos();
  });

  /* ---------------- gestos: scroll horizontal ---------------- */
  const secGestos = $('#gestos');
  const trilho = $('#trilho');
  let distGestos = 0;
  function configurarGestos() {
    if (celular()) { secGestos.style.removeProperty('--altura-gestos'); trilho.style.transform = ''; distGestos = 0; return; }
    const pin = trilho.parentElement;
    distGestos = Math.max(0, trilho.scrollWidth - pin.clientWidth);
    secGestos.style.setProperty('--altura-gestos', (distGestos + pin.offsetHeight) + 'px');
  }
  function rolarGestos() {
    if (!distGestos) return;
    const pin = trilho.parentElement;
    const topo = parseFloat(getComputedStyle(pin).top) || 0;
    const r = secGestos.getBoundingClientRect();
    const p = clamp((topo - r.top) / (r.height - pin.offsetHeight), 0, 1);
    trilho.style.transform = `translate3d(${-p * distGestos}px,0,0)`;
  }
  addEventListener('load', configurarGestos);
  configurarGestos();

  /* ---------------- mapa do membro superior ---------------- */
  const secMapa = $('#mapa');
  const ossos = $$('#braco .traco');
  ossos.forEach(p => { const l = Math.ceil(p.getTotalLength()); p.style.setProperty('--len', l); });
  const painel = $('.mapa__painel');
  const ctaRegiao = $('#regiao-cta');
  function escolherRegiao(chave, animar = true) {
    const r = REGIOES[chave];
    $$('.ponto, .chip-regiao').forEach(b => { const on = b.dataset.regiao === chave; b.classList.toggle('ativo', on); b.setAttribute('aria-pressed', on); });
    $$('#braco [data-z]').forEach(z => z.classList.toggle('ativa', z.dataset.z === chave));
    $('#regiao-titulo').textContent = r.titulo;
    $('#regiao-texto').textContent = r.texto;
    $('#regiao-lista').innerHTML = r.quadros.map(q => `<li>${q}</li>`).join('');
    ctaRegiao.textContent = `Quero avaliar ${chave === 'dedos' ? 'meus dedos' : chave === 'mao' ? 'minha mão' : 'meu ' + r.titulo.toLowerCase()}`;
    ctaRegiao.dataset.regiao = r.titulo;
    if (animar) { painel.classList.remove('troca'); void painel.offsetWidth; painel.classList.add('troca'); }
  }
  $$('.ponto, .chip-regiao, .rotulo-regiao').forEach(b => b.addEventListener('click', () => escolherRegiao(b.dataset.regiao)));
  escolherRegiao('punho', false);

  /* ---------------- comparador de órtese ---------------- */
  const comp = $('.comparador');
  $$('.comparador__chave button').forEach(b => b.addEventListener('click', () => {
    const lado = b.dataset.lado;
    if (b.getAttribute('aria-selected') === 'true') return;
    $$('.comparador__chave button').forEach(x => x.setAttribute('aria-selected', x === b));
    comp.classList.toggle('gesso', lado === 'gesso');
    $$('.comparador__linhas dd').forEach((dd, i) => {
      dd.classList.add('saindo');
      setTimeout(() => { dd.textContent = dd.dataset[lado]; dd.classList.remove('saindo'); }, 220 + i * 60);
    });
  }));

  /* ---------------- jornada ---------------- */
  const listaJ = $('#jornada-lista');
  const itensJ = $$('li', listaJ);
  function rolarJornada() {
    const r = listaJ.getBoundingClientRect();
    const linha = innerHeight * 0.62;
    const p = clamp((linha - r.top - 28) / (r.height - 56), 0, 1);
    listaJ.style.setProperty('--progresso', p);
    itensJ.forEach(li => li.classList.toggle('feito', li.getBoundingClientRect().top + 28 < linha));
  }

  /* ---------------- observadores de entrada ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); }
  }), { threshold: 0.25 });
  io.observe(secMapa);
  $$('.clinica figure').forEach(f => io.observe(f));

  /* ---------------- equipe ---------------- */
  const listaEq = $('#equipe-lista');
  const iniciais = n => n.split(' ').map(p => p[0]).slice(0, 2).join('');
  listaEq.innerHTML = EQUIPE.map(m => `
    <li class="membro${m.fundadora ? ' membro--fundadora' : ''}" data-unid="${m.unid.join(' ')}">
      <span class="membro__ini" aria-hidden="true">${iniciais(m.nome)}</span>
      <span class="membro__nome">${m.nome}</span>
      <span class="membro__cargo">${m.cargo}</span>
      <span class="membro__unid">${m.rotulo || m.unid.map(u => nomeUnid[u]).join(' e ')}</span>
    </li>`).join('');
  $$('.filtro button').forEach(b => b.addEventListener('click', () => {
    $$('.filtro button').forEach(x => { x.classList.toggle('ativo', x === b); x.setAttribute('aria-pressed', x === b); });
    const u = b.dataset.unidade;
    $$('.membro', listaEq).forEach((li, i) => {
      const mostra = u === 'todas' || li.dataset.unid.includes(u);
      li.classList.toggle('oculto', !mostra);
      if (mostra && !reduz) li.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: i * 35, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
    });
  }));

  /* ---------------- unidades ---------------- */
  const cardU = $('#unidade-card');
  let unidadeAtual = 'sul';
  function escolherUnidade(u, animar = true) {
    unidadeAtual = u;
    const d = UNIDADES[u];
    $$('.pino').forEach(p => p.classList.toggle('ativo', p.dataset.u === u));
    $$('.unidades__abas button').forEach(b => b.setAttribute('aria-selected', b.dataset.u === u));
    $('#u-nome').textContent = d.nome;
    $('#u-end').textContent = d.end;
    $('#u-hora').textContent = d.hora + '. Telefone e WhatsApp: ' + d.tel;
    $('#u-tel').href = 'tel:+' + d.zap;
    $('#u-mapa').href = d.mapa;
    $('#u-zap').dataset.unidade = u;
    if (animar) { cardU.classList.remove('troca'); void cardU.offsetWidth; cardU.classList.add('troca'); }
  }
  $$('.pino, .unidades__abas button').forEach(b => b.addEventListener('click', () => escolherUnidade(b.dataset.u)));
  escolherUnidade('sul', false);

  /* ---------------- convênios ---------------- */
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  $('#faixa').innerHTML = [...CONVENIOS, ...CONVENIOS].map(c => `<span>${c}</span>`).join('');
  $('#lista-convenios').innerHTML = [...CONVENIOS].sort((a, b) => a.localeCompare(b, 'pt')).map(c => `<li>${c}</li>`).join('');
  $('#dl-convenios').innerHTML = ['Particular', ...CONVENIOS].map(c => `<option value="${c}">`).join('');
  const busca = $('#busca-convenio');
  const res = $('#busca-resultado');
  busca.addEventListener('input', () => {
    const q = norm(busca.value);
    res.className = 'busca__resultado';
    if (q.length < 2) { res.textContent = ''; return; }
    const achados = CONVENIOS.filter(c => { const n = norm(c); return n.includes(q) || (q.length >= 4 && q.includes(n)); });
    if (achados.length) {
      res.classList.add('sim');
      res.textContent = achados.length === 1
        ? `Sim, atendemos ${achados[0]}.`
        : `Encontramos: ${achados.slice(0, 4).join(', ')}${achados.length > 4 ? '…' : ''}`;
    } else {
      res.classList.add('nao');
      res.textContent = 'Esse plano não está na nossa lista. Fale com a gente pelo WhatsApp sobre atendimento particular.';
    }
  });

  /* ---------------- rolagem geral ---------------- */
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => { onScrollTopo(); rolarGestos(); rolarJornada(); tick = false; });
  }, { passive: true });
  onScrollTopo(); rolarJornada();

  /* =========================================================
     Formulário: uma mão, seis toques.
     Cada passo acende um dedo; o último acende a palma.
     A mensagem do WhatsApp vai sendo escrita ao vivo.
     ========================================================= */
  const modal = $('#modal');
  const caixa = $('.modal__caixa', modal);
  const form = $('#form');
  const passos = $$('.passo', form);
  const btnVoltar = $('#voltar'), btnAvancar = $('#avancar'), btnEnviar = $('#enviar');
  const sucesso = $('#sucesso');
  const DEDOS = ['Polegar', 'Indicador', 'Médio', 'Anelar', 'Mínimo', 'Palma'];
  const IMPACTO = [
    'Só um incômodo de vez em quando.',
    'Atrapalha algumas tarefas do dia.',
    'Já evito alguns movimentos.',
    'Difícil segurar objetos e trabalhar.',
    'Não consigo usar a mão como antes.'
  ];
  let passo = 1, ultimoFoco = null, linkZap = '#', impactoVisto = false, balaoAntes = [], timerAuto;

  // comprimento de cada dedo, para o traço dourado "subir" por ele
  $$('.maozinha line.luz', modal).forEach(l => {
    const [x1, y1, x2, y2] = ['x1', 'y1', 'x2', 'y2'].map(k => +l.getAttribute(k));
    l.style.setProperty('--len', Math.ceil(Math.hypot(x2 - x1, y2 - y1)));
  });

  const valor = nome => (form.elements[nome]?.value ?? '').trim();
  const marcado = nome => form.querySelector(`input[name="${nome}"]:checked`)?.value || '';
  const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const primeiroNome = () => { const p = valor('nome').split(/\s+/)[0] || ''; return p ? p[0].toUpperCase() + p.slice(1) : ''; };

  function atualizarVocativo() {
    const n = primeiroNome();
    $$('.vocativo', modal).forEach(s => { s.textContent = n.length >= 2 ? `, ${n}` : ''; });
    $('#saudacao').textContent = n.length >= 2 ? `Prazer, ${n}.` : '';
  }

  function linhasMensagem() {
    const u = marcado('unidade'), per = marcado('periodo');
    return [
      ['Olá! Sou ', valor('nome'), ', vim pelo site da Recuperar.'],
      ['Onde incomoda: ', marcado('regiao')],
      ['Motivo: ', marcado('motivo')],
      ['Impacto no dia a dia: ', impactoVisto ? `${form.elements.impacto.value} de 5` : ''],
      ['Unidade: ', u ? nomeUnid[u] + (per ? ` · ${per}` : '') : ''],
      ['Convênio: ', valor('convenio')],
      ['Meu WhatsApp: ', valor('telefone')]
    ];
  }
  function atualizarBalao() {
    const linhas = linhasMensagem();
    const html = linhas.map(([a, b, c = ''], i) => {
      const novo = b && balaoAntes[i] !== b;
      return `<span class="balao__linha${novo ? ' pisca' : ''}">${esc(a)}${b ? `<b>${esc(b)}</b>` : '<i class="vazio">····</i>'}${b ? esc(c) : ''}</span>`;
    }).join('');
    balaoAntes = linhas.map(l => l[1]);
    $$('.balao__txt', modal).forEach(el => { el.innerHTML = html; });
  }

  function sincronizarCorpo() {
    const r = marcado('regiao');
    $$('.corpo .zona', modal).forEach(z => z.classList.toggle('ativa', z.dataset.z === r));
    $$('.corpo__ponto', modal).forEach(b => b.classList.toggle('ativo', b.dataset.r === r));
  }
  $$('.corpo__ponto', modal).forEach(b => b.addEventListener('click', () => {
    const r = form.querySelector(`input[name="regiao"][value="${b.dataset.r}"]`);
    r.checked = true;
    r.dispatchEvent(new Event('change', { bubbles: true }));
  }));

  function atualizarImpacto(tocado = true) {
    const ent = form.elements.impacto, v = +ent.value;
    const box = $('.impacto', modal);
    box.dataset.n = v;
    box.style.setProperty('--n', v);
    ent.style.setProperty('--p', ((v - 1) / 4 * 100) + '%');
    $('#impacto-num').textContent = v;
    const f = $('#impacto-frase');
    if (f.textContent !== IMPACTO[v - 1]) {
      f.textContent = IMPACTO[v - 1];
      f.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
    }
    if (tocado) impactoVisto = true;
  }

  function abrirForm(gatilho) {
    ultimoFoco = gatilho || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (gatilho?.dataset.regiao) { const r = form.querySelector(`input[name="regiao"][value="${gatilho.dataset.regiao}"]`); if (r) r.checked = true; }
    if (gatilho?.dataset.unidade) { const r = form.querySelector(`input[name="unidade"][value="${gatilho.dataset.unidade}"]`); if (r) r.checked = true; }
    sincronizarCorpo();
    atualizarBalao();
    setTimeout(() => { if (form.hidden) $('#zap-de-novo').focus(); else focarPasso(); }, 80);
  }
  function fecharForm() {
    clearTimeout(timerAuto);
    modal.hidden = true;
    document.body.style.overflow = '';
    ultimoFoco?.focus?.();
  }
  $$('[data-abrir-form]').forEach(b => b.addEventListener('click', () => abrirForm(b)));
  $$('[data-fechar]', modal).forEach(b => b.addEventListener('click', fecharForm));
  addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') fecharForm();
    if (e.key === 'Tab') {
      const foc = $$('button:not([hidden]):not([tabindex="-1"]), a[href]:not([hidden]), input', modal)
        .filter(el => el.offsetParent !== null && (el.type !== 'radio' || el.checked || !form.querySelector(`input[name="${el.name}"]:checked`)));
      if (!foc.length) return;
      const pri = foc[0], ult = foc[foc.length - 1];
      if (e.shiftKey && document.activeElement === pri) { e.preventDefault(); ult.focus(); }
      else if (!e.shiftKey && document.activeElement === ult) { e.preventDefault(); pri.focus(); }
    }
  });

  const focarPasso = () => {
    const p = passos[passo - 1];
    (p.querySelector('input:not([type="radio"])') || p.querySelector('input[type="radio"]:checked') || p.querySelector('input'))?.focus({ preventScroll: true });
  };

  function mostrarPasso(n, voltando = false) {
    clearTimeout(timerAuto);
    passo = n;
    if (n > 4) impactoVisto = true;
    passos.forEach(p => p.classList.remove('ativo', 'voltando'));
    const atual = passos[n - 1];
    atual.classList.add('ativo');
    if (voltando) atual.classList.add('voltando');
    $$('.maozinha [data-d]', modal).forEach(el => {
      const d = +el.dataset.d;
      el.classList.toggle('feito', d < n);
      el.classList.toggle('atual', d === n);
    });
    $('#passo-num').textContent = n;
    $('#passo-dedo').textContent = DEDOS[n - 1];
    btnVoltar.hidden = n === 1;
    btnAvancar.hidden = n === passos.length;
    btnEnviar.hidden = n !== passos.length;
    $('#form').scrollTop = 0;
    if (matchMedia('(max-width:860px)').matches) caixa.scrollTop = 0;
    atualizarBalao();
  }

  function erro(nome, mostrar) {
    form.querySelector(`[data-erro="${nome}"]`)?.classList.toggle('mostrar', mostrar);
    const campo = form.elements[nome];
    if (campo && campo.tagName === 'INPUT' && campo.type !== 'radio' && campo.type !== 'range') campo.classList.toggle('invalido', mostrar);
    return !mostrar;
  }
  function validar(n) {
    let ok = true;
    if (n === 1) ok = erro('nome', valor('nome').length < 2);
    if (n === 2) ok = erro('regiao', !marcado('regiao'));
    if (n === 3) ok = erro('motivo', !marcado('motivo'));
    if (n === 5) { const a = erro('unidade', !marcado('unidade')); const b = erro('periodo', !marcado('periodo')); ok = a && b; }
    if (n === 6) { const a = erro('telefone', valor('telefone').replace(/\D/g, '').length < 10); const b = erro('convenio', valor('convenio').length < 2); ok = a && b; }
    if (!ok) passos[n - 1].querySelector('input.invalido')?.focus();
    return ok;
  }
  const avancarSozinho = (de, ms) => {
    clearTimeout(timerAuto);
    timerAuto = setTimeout(() => { if (passo === de && !modal.hidden && validar(de)) { mostrarPasso(de + 1); focarPasso(); } }, ms);
  };

  btnAvancar.addEventListener('click', () => { if (validar(passo)) { mostrarPasso(passo + 1); focarPasso(); } });
  btnVoltar.addEventListener('click', () => { mostrarPasso(passo - 1, true); focarPasso(); });

  form.addEventListener('change', e => {
    const n = e.target.name;
    if (!n) return;
    erro(n, false);
    if (n === 'regiao') { sincronizarCorpo(); if (passo === 2) avancarSozinho(2, 900); }
    if (n === 'motivo' && passo === 3) avancarSozinho(3, 950);
    if (n === 'periodo' || n === 'unidade') {
      const conflito = marcado('periodo') === 'Noite' && !!marcado('unidade') && marcado('unidade') !== 'norte';
      $('#aviso-noite').hidden = !conflito;
      if (passo === 5 && marcado('unidade') && marcado('periodo') && !conflito) avancarSozinho(5, 900);
      else clearTimeout(timerAuto);
    }
    atualizarBalao();
  });
  form.addEventListener('input', e => {
    const n = e.target.name;
    if (n === 'nome') atualizarVocativo();
    if (n === 'impacto') atualizarImpacto();
    if (e.target.type !== 'radio') { erro(n, false); atualizarBalao(); }
  });
  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && passo < passos.length) { e.preventDefault(); btnAvancar.click(); }
  });
  $('#particular').addEventListener('click', () => {
    form.elements.convenio.value = 'Particular';
    erro('convenio', false);
    atualizarBalao();
  });

  // máscara de telefone
  const tel = form.elements.telefone;
  tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    let f = d;
    if (d.length > 2) f = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) f = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    tel.value = f;
    atualizarBalao();
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (passo !== passos.length || !validar(passos.length)) return;
    impactoVisto = true;
    const u = marcado('unidade');
    const msg = linhasMensagem().filter(l => l[1]).map(([a, b, c = '']) => `${a}*${b}*${c}`).join('\n');
    linkZap = `https://wa.me/${UNIDADES[u].zap}?text=${encodeURIComponent(msg)}`;
    window.open(linkZap, '_blank', 'noopener');
    $('#zap-de-novo').href = linkZap;
    $('#sucesso-txt').textContent = `Abrimos o WhatsApp da unidade ${nomeUnid[u]} com a sua mensagem pronta. É só tocar em enviar por lá.`;
    $$('.maozinha [data-d]', modal).forEach(el => { el.classList.add('feito'); el.classList.remove('atual'); });
    caixa.classList.add('concluido');
    form.hidden = true;
    sucesso.hidden = false;
    caixa.scrollTop = 0;
    $('#zap-de-novo').focus();
  });

  $('#refazer').addEventListener('click', () => {
    clearTimeout(timerAuto);
    form.reset();
    $$('.erro', form).forEach(x => x.classList.remove('mostrar'));
    $$('.invalido', form).forEach(x => x.classList.remove('invalido'));
    $('#aviso-noite').hidden = true;
    impactoVisto = false;
    balaoAntes = [];
    caixa.classList.remove('concluido');
    sucesso.hidden = true;
    form.hidden = false;
    atualizarVocativo();
    sincronizarCorpo();
    atualizarImpacto(false);
    mostrarPasso(1);
    focarPasso();
  });

  atualizarVocativo();
  atualizarImpacto(false);
  mostrarPasso(1);
})();
