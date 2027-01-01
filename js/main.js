(function () {
  'use strict';

  const C = window.CONFIG;
  const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];
  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);

  /* O aviso de pendências só existe no computador de quem desenvolve. */
  const emDesenvolvimento =
    location.protocol === 'file:' ||
    /^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|\[::1\])/.test(location.hostname);

  /* ---------- Textos que vêm da configuração ---------- */
  const reais = (valor) => 'R$ ' + valor.toFixed(2).replace('.', ',').replace(/,00$/, '');
  const precoCheio = (valor) => 'R$ ' + valor.toFixed(2).replace('.', ',');

  const textos = {
    fichas: C.conteudo.fichas,
    paginasBonus: C.conteudo.paginasBonus,
    modulos: C.conteudo.modulos,
    bonus: C.conteudo.bonus,
    precoEssencial: precoCheio(C.precos.essencial),
    precoCompleto: precoCheio(C.precos.completo),
    diferenca: reais(Math.round((C.precos.completo - C.precos.essencial) * 100) / 100),
    garantiaEssencial: C.garantia.dias.essencial,
    garantiaCompleto: C.garantia.dias.completo,
    entrega: C.entrega,
  };
  $$('[data-cfg]').forEach((el) => {
    if (!(el.dataset.cfg in textos)) return;
    const valor = String(textos[el.dataset.cfg]);
    if (el.textContent !== valor) el.textContent = valor;
  });

  $$('[data-preco]').forEach((el) => {
    const [inteiro, centavos] = C.precos[el.dataset.preco].toFixed(2).split('.');
    $('[data-inteiro]', el).textContent = inteiro;
    $('[data-centavos]', el).textContent = ',' + centavos;
  });

  if (C.garantia.confirmada) $$('[data-garantia]').forEach((el) => { el.hidden = false; });

  if (C.suporte.texto && C.suporte.url) {
    $$('[data-suporte]').forEach((el) => {
      const link = $('a', el);
      link.textContent = C.suporte.texto;
      link.href = C.suporte.url;
      el.hidden = false;
    });
  }

  /* ---------- Parâmetros de campanha ---------- */
  const PARAMETRO = /^(utm_[a-z_]+|fbclid|gclid|ttclid|src|sck)$/i;
  const CHAVE = 'mdb_parametros';

  function lerParametros() {
    let salvos = {};
    try { salvos = JSON.parse(sessionStorage.getItem(CHAVE)) || {}; } catch (e) { /* navegação restrita */ }
    const atuais = {};
    new URLSearchParams(location.search).forEach((valor, chave) => {
      if (valor && PARAMETRO.test(chave)) atuais[chave] = valor;
    });
    const todos = { ...salvos, ...atuais };
    try { sessionStorage.setItem(CHAVE, JSON.stringify(todos)); } catch (e) { /* idem */ }
    return todos;
  }
  const parametros = lerParametros();

  /* Acrescenta os parâmetros sem trocar os que já existirem no link. */
  function montarCheckout(base) {
    let url;
    try { url = new URL(base); } catch (e) { return null; }
    if (url.protocol !== 'https:') return null;
    Object.entries(parametros).forEach(([chave, valor]) => {
      if (!url.searchParams.has(chave)) url.searchParams.set(chave, valor);
    });
    return url.href;
  }

  /* ---------- Rastreamento ---------- */
  function carregarScript(src, atributos = {}) {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    Object.entries(atributos).forEach(([nome, valor]) => s.setAttribute(nome, valor));
    document.head.appendChild(s);
  }

  /* No próprio computador nada é enviado: as prévias não entram nos relatórios. */
  const R = emDesenvolvimento ? {} : C.rastreamento;
  if (R.metaPixelId) {
    const fbq = (window.fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    });
    window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    carregarScript('https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', R.metaPixelId);
    fbq('track', 'PageView');
  }
  if (R.utmifyPixelId) {
    window.pixelId = R.utmifyPixelId;
    carregarScript('https://cdn.utmify.com.br/scripts/pixel/pixel.js');
  }
  if (R.utmifyScriptUtms) {
    carregarScript('https://cdn.utmify.com.br/scripts/utms/latest.js', {
      'data-utmify-prevent-xcod-sck': '',
      'data-utmify-prevent-subids': '',
    });
  }
  function evento(nome, dados) {
    if (R.metaPixelId) window.fbq('track', nome, dados);
  }

  const oferta = $('#oferta');
  if (oferta && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      observador.disconnect();
      evento('ViewContent', { content_name: C.produto, content_type: 'product', currency: 'BRL', value: C.precos.essencial });
    }, { threshold: 0.15 });
    observador.observe(oferta);
  }

  /* ---------- Botões de compra ---------- */
  const aviso = $('#aviso');
  let relogio;
  function avisar(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add('visivel');
    clearTimeout(relogio);
    relogio = setTimeout(() => aviso.classList.remove('visivel'), 5000);
  }

  $$('[data-checkout]').forEach((botao) => {
    const plano = botao.dataset.checkout;
    const destino = montarCheckout(C.checkout[plano]);
    if (destino) botao.href = destino;
    botao.addEventListener('click', (e) => {
      if (!destino) {
        e.preventDefault();
        avisar(emDesenvolvimento
          ? 'Checkout pendente: preencha CHECKOUT_' + plano.toUpperCase() + '_URL em js/config.js.'
          : 'As compras ainda não estão abertas. Tente novamente em breve.');
      }
    });
  });

  /* ---------- Faixa editorial em looping ---------- */
  const trilho = $('.faixa__trilho');
  if (trilho) {
    const lista = trilho.firstElementChild;
    for (let i = 0; i < 3; i++) {
      const copia = lista.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      trilho.append(copia);
    }
    trilho.classList.add('rodando');
  }

  /* ---------- Carrosséis em looping (prévias e bônus) ---------- */
  function ativarLooping(seletor) {
    const trilho = $(seletor);
    if (!trilho) return;
    const lista = trilho.firstElementChild;
    if (!lista) return;
    const copia = lista.cloneNode(true);
    copia.setAttribute('aria-hidden', 'true');
    $$('a, button', copia).forEach((el) => el.setAttribute('tabindex', '-1'));
    trilho.append(copia);
    trilho.classList.add('rodando');
  }

  function ligarLightbox() {
    const lightbox = $('#lightbox');
    if (!lightbox) return;
    const imagem = $('img', lightbox);
    const rolagem = $('.lightbox__rolagem', lightbox);
    const zoom = $('.lightbox__zoom', lightbox);
    const aproximar = (ligado, x = 0, y = 0) => {
      lightbox.classList.toggle('perto', ligado);
      zoom.setAttribute('aria-pressed', String(ligado));
      zoom.textContent = ligado ? 'Ver inteira' : 'Aproximar';
      rolagem.scrollTo(
        imagem.offsetLeft + imagem.offsetWidth * x - rolagem.clientWidth / 2,
        imagem.offsetTop + imagem.offsetHeight * y - rolagem.clientHeight / 2
      );
    };
    zoom.addEventListener('click', () => aproximar(!lightbox.classList.contains('perto')));
    imagem.addEventListener('click', (e) => {
      if (!zoom.offsetWidth) return;
      const area = imagem.getBoundingClientRect();
      aproximar(!lightbox.classList.contains('perto'), (e.clientX - area.left) / area.width, (e.clientY - area.top) / area.height);
    });
    document.addEventListener('click', (e) => {
      const gatilho = e.target.closest('[data-ampliar]');
      if (!gatilho) return;
      e.preventDefault();
      const destino = gatilho.getAttribute('href');
      const imgInterna = $('img', gatilho);
      if (imagem.getAttribute('src') !== destino) {
        imagem.src = destino;
      }
      if (imgInterna && imgInterna.alt) {
        imagem.alt = imgInterna.alt;
      }
      lightbox.showModal();
      aproximar(false);
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target !== imagem && e.target !== zoom) lightbox.close();
    });
  }
  ligarLightbox();

  const iniciarLoopings = () => {
    ativarLooping('.previa__trilho');
    ativarLooping('.bonus__trilho');
  };
  if ('requestIdleCallback' in window) {
    requestIdleCallback(iniciarLoopings, { timeout: 1200 });
  } else {
    setTimeout(iniciarLoopings, 200);
  }

  /* ---------- Imagens ainda não entregues ---------- */
  function semImagem(img) {
    const moldura = img.closest('.midia');
    if (!moldura || moldura.classList.contains('faltando')) return;
    moldura.classList.add('faltando');
    if (!emDesenvolvimento) { moldura.hidden = true; return; }
    const vaga = document.createElement('div');
    vaga.className = 'vaga';
    vaga.style.aspectRatio = img.getAttribute('width') + ' / ' + img.getAttribute('height');
    const nome = document.createElement('b');
    nome.textContent = img.getAttribute('src').split('/').pop();
    const medida = document.createElement('span');
    medida.textContent = 'imagem pendente · ' + img.getAttribute('width') + ' × ' + img.getAttribute('height');
    vaga.append(nome, medida);
    img.replaceWith(vaga);
  }
  $$('.midia img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) semImagem(img);
    else img.addEventListener('error', () => semImagem(img), { once: true });
  });

  /* ---------- Painel de pendências (somente em desenvolvimento) ---------- */
  if (emDesenvolvimento && oferta) {
    const itens = [];
    if (!montarCheckout(C.checkout.essencial)) itens.push('Link de checkout do Essencial');
    if (!montarCheckout(C.checkout.completo)) itens.push('Link de checkout do Completo');
    if (!C.garantia.confirmada) itens.push('Garantia não confirmada (seção oculta)');
    if (!C.suporte.texto || !C.suporte.url) itens.push('Canal de suporte');
    if (!C.conteudo.confirmado) itens.push('Quantidades de páginas são provisórias');
    if (!C.rastreamento.metaPixelId) itens.push('ID do Meta Pixel');
    if (itens.length) {
      const painel = document.createElement('details');
      painel.className = 'pendencias';
      const titulo = document.createElement('summary');
      titulo.textContent = 'Configuração pendente: ' + itens.length;
      const lista = document.createElement('ul');
      itens.forEach((texto) => {
        const li = document.createElement('li');
        li.textContent = texto;
        lista.append(li);
      });
      painel.append(titulo, lista);
      document.body.append(painel);
    }
  }
})();
