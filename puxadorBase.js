// puxadorBase.js
// -----------------------------------------
// Usa a base fixa (livrosBase.js) para preencher:
// - "Recomendações para você" (#gridRecomendados)
// - "Mais lidos no momento" (#carouselMaisLidos)
// -----------------------------------------

// Configurações
const QTD_RECOMENDADOS = 4;
const QTD_MAIS_LIDOS = 15;
const CARDS_POR_SLIDE = 5;

// Se você tiver login real, troque isto depois:
const user = null;
const isLoggedIn = !!user;
const LOGIN_ALERT_MSG = 'Para salvar favoritos e ver seu histórico de leitura, entre ou cadastre-se na NeoBook.';

// ----------------------------
// Helpers de DOM / UI
// ----------------------------

/**
 * Converte um livro da base (getLivrosBase*) para o formato dos cards da página.
 */
function mapLivroBaseParaUiLocal(livroBase) {
  // Usa a função que já criamos lá na base (se existir)
  if (typeof mapLivroBaseParaUi === 'function') {
    return mapLivroBaseParaUi(livroBase);
  }

  // Fallback, se por acaso mapLivroBaseParaUi não existir
  const generoPrincipal = Array.isArray(livroBase.generos) && livroBase.generos.length > 0
    ? livroBase.generos[0]
    : "Livro";

  const capa = "https://via.placeholder.com/150x220?text=" +
    encodeURIComponent(livroBase.titulo || "Livro");

  return {
    titulo: livroBase.titulo,
    autor: livroBase.autor,
    capa,
    descricao: livroBase.sinopse,
    genero: generoPrincipal
  };
}

/**
 * Cria um card de livro no mesmo estilo da página NeoBook.
 */
function criarCardLivro(uiLivro) {
  const card = document.createElement('div');
  card.className = 'card book-card position-relative';
  card.dataset.autor = uiLivro.autor || 'Autor desconhecido';
  card.dataset.genero = uiLivro.genero || 'Gênero';

  // Botão de like
  const btnLike = document.createElement('button');
  btnLike.className = 'btn btn-outline-danger btn-like position-absolute top-0 start-0 m-2';
  btnLike.textContent = '♡';

  btnLike.addEventListener('click', function (event) {
    event.preventDefault();

    if (!isLoggedIn) {
      alert(LOGIN_ALERT_MSG);
      window.location.href = 'login.html';
      return;
    }

    btnLike.classList.toggle('active');
    btnLike.textContent = btnLike.classList.contains('active') ? '♥' : '♡';
  });

  // Capa
  const img = document.createElement('img');
  img.src = uiLivro.capa;
  img.alt = 'Capa de ' + (uiLivro.titulo || '');

  // Corpo
  const body = document.createElement('div');
  body.className = 'card-body d-flex flex-column';

  const h5 = document.createElement('h5');
  h5.textContent = uiLivro.titulo || 'Título desconhecido';

  const p = document.createElement('p');
  p.textContent = uiLivro.descricao || 'Sem sinopse disponível.';

  const botoesWrapper = document.createElement('div');
  botoesWrapper.className = 'd-flex gap-2 mt-auto';

  const btnVer = document.createElement('a');
  btnVer.className = 'btn btn-primary ver-btn';
  btnVer.href = '#';
  btnVer.textContent = 'Ver';

  // Aqui você pode integrar depois com o modal, se quiser
  btnVer.addEventListener('click', function (event) {
    event.preventDefault();
    // Se já tiver função abrirModalLivro(livro) na página:
    if (typeof abrirModalLivro === 'function') {
      abrirModalLivro({
        titulo: uiLivro.titulo,
        autor: uiLivro.autor,
        capa: uiLivro.capa,
        descricao: uiLivro.descricao,
        genero: uiLivro.genero
      });
    }
  });

  botoesWrapper.appendChild(btnVer);
  body.appendChild(h5);
  body.appendChild(p);
  body.appendChild(botoesWrapper);

  card.appendChild(btnLike);
  card.appendChild(img);
  card.appendChild(body);

  return card;
}

// ----------------------------
// RECOMENDAÇÕES PARA VOCÊ
// ----------------------------
function preencherRecomendadosComBase() {
  const gridRecomendados = document.getElementById('gridRecomendados');
  const msgSemCurtidas = document.getElementById('msgSemCurtidas');

  if (!gridRecomendados || !msgSemCurtidas) return;

  if (!isLoggedIn) {
    gridRecomendados.innerHTML = '';
    msgSemCurtidas.classList.remove('d-none');
    return;
  }

  // Usuário logado → esconde mensagem
  msgSemCurtidas.classList.add('d-none');
  gridRecomendados.innerHTML = '';

  // Pega livros aleatórios da base
  const livrosBase = typeof getLivrosBaseAleatorios === 'function'
    ? getLivrosBaseAleatorios(QTD_RECOMENDADOS)
    : [];

  const uiLivros = livrosBase.map(mapLivroBaseParaUiLocal);

  uiLivros.forEach(function (uiLivro) {
    const col = document.createElement('div');
    col.className = 'col-6';

    const card = criarCardLivro(uiLivro);
    col.appendChild(card);

    gridRecomendados.appendChild(col);
  });
}

// ----------------------------
// MAIS LIDOS NO MOMENTO
// ----------------------------
function montarCarouselMaisLidosBase() {
  const innerMaisLidos = document.getElementById('innerMaisLidos');
  const paginacaoMaisLidos = document.getElementById('paginacaoMaisLidos');
  const carouselEl = document.getElementById('carouselMaisLidos');

  if (!innerMaisLidos || !paginacaoMaisLidos || !carouselEl) return;

  innerMaisLidos.innerHTML = '';
  paginacaoMaisLidos.innerHTML = '';

  // Pega livros aleatórios da base
  const livrosBase = typeof getLivrosBaseAleatorios === 'function'
    ? getLivrosBaseAleatorios(QTD_MAIS_LIDOS)
    : [];

  const uiLivros = livrosBase.map(mapLivroBaseParaUiLocal);

  if (!uiLivros.length) return;

  const totalSlides = Math.ceil(uiLivros.length / CARDS_POR_SLIDE);

  for (let slideIndex = 0; slideIndex < totalSlides; slideIndex++) {
    const start = slideIndex * CARDS_POR_SLIDE;
    const end = start + CARDS_POR_SLIDE;
    const livrosSlide = uiLivros.slice(start, end);

    const item = document.createElement('div');
    item.className = 'carousel-item';
    if (slideIndex === 0) item.classList.add('active');

    const wrapper = document.createElement('div');
    wrapper.className = 'd-flex gap-3 justify-content-center flex-wrap';

    livrosSlide.forEach(function (uiLivro) {
      const card = criarCardLivro(uiLivro);
      wrapper.appendChild(card);
    });

    item.appendChild(wrapper);
    innerMaisLidos.appendChild(item);

    // Paginação (bolinhas)
    const bullet = document.createElement('button');
    bullet.type = 'button';
    bullet.className = 'paginacao-btn' + (slideIndex === 0 ? ' active' : '');
    bullet.dataset.slideIndex = String(slideIndex);

    bullet.addEventListener('click', function () {
      const instance = bootstrap.Carousel.getOrCreateInstance(carouselEl);
      instance.to(slideIndex);
    });

    paginacaoMaisLidos.appendChild(bullet);
  }

  // Atualiza bolinhas quando o carrossel muda sozinho
  carouselEl.addEventListener('slid.bs.carousel', function () {
    const items = carouselEl.querySelectorAll('.carousel-item');
    let activeIndex = 0;

    items.forEach(function (item, idx) {
      if (item.classList.contains('active')) activeIndex = idx;
    });

    const bullets = paginacaoMaisLidos.querySelectorAll('.paginacao-btn');
    bullets.forEach(function (btn, idx) {
      btn.classList.toggle('active', idx === activeIndex);
    });
  });
}

// ----------------------------
// Inicialização
// ----------------------------
document.addEventListener('DOMContentLoaded', function () {
  // Preenche as duas áreas com base na lista fixa
  preencherRecomendadosComBase();
  montarCarouselMaisLidosBase();
});
