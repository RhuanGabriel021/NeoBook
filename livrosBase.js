// livrosBase.js
// ------------------------------------------------------
// Base fixa de livros em português para o NeoBook
// (títulos, autores, gêneros e sinopses resumidas)
// ------------------------------------------------------

// Lista original (exatamente como você enviou)
const LIVROS_BASE_RAW = [
  {"titulo":"Dom Quixote","autor":"Miguel de Cervantes","generos":["Clássico","Aventura","Sátira"],"sinopse":"Um fidalgo sonhador decide viver como cavaleiro andante e parte em aventuras absurdas ao lado de seu fiel escudeiro."},

  {"titulo":"1984","autor":"George Orwell","generos":["Distopia","Ficção Científica","Política"],"sinopse":"Em um futuro totalitário, um homem tenta sobreviver sob a vigilância constante de um governo opressor."},

  {"titulo":"O Senhor dos Anéis","autor":"J.R.R. Tolkien","generos":["Fantasia","Aventura","Épico"],"sinopse":"Um grupo improvável parte em uma jornada para destruir um anel maligno e salvar a Terra-média."},

  {"titulo":"Harry Potter e a Pedra Filosofal","autor":"J.K. Rowling","generos":["Fantasia","Aventura","Jovem Adulto"],"sinopse":"Um garoto descobre que é bruxo e inicia sua jornada em uma escola de magia cheia de mistérios."},

  {"titulo":"O Pequeno Príncipe","autor":"Antoine de Saint-Exupéry","generos":["Infantil","Filosofia","Fantasia"],"sinopse":"Um pequeno viajante espacial ensina lições profundas sobre amizade, amor e humanidade."},

  {"titulo":"Orgulho e Preconceito","autor":"Jane Austen","generos":["Romance","Clássico","Drama"],"sinopse":"O romance entre Elizabeth e Darcy revela conflitos entre amor, orgulho e diferenças sociais."},

  {"titulo":"A Revolução dos Bichos","autor":"George Orwell","generos":["Fábula","Política","Sátira"],"sinopse":"Animais tomam o controle de uma fazenda, mas a revolução se transforma em uma nova tirania."},

  {"titulo":"O Hobbit","autor":"J.R.R. Tolkien","generos":["Fantasia","Aventura"],"sinopse":"Um hobbit pacato é levado a uma aventura épica para ajudar anões a recuperar seu reino."},

  {"titulo":"Cem Anos de Solidão","autor":"Gabriel García Márquez","generos":["Realismo Mágico","Drama"],"sinopse":"A história de várias gerações da família Buendía em uma cidade marcada por magia e tragédia."},

  {"titulo":"A Culpa é das Estrelas","autor":"John Green","generos":["Romance","Drama"],"sinopse":"Dois jovens com câncer vivem um romance intenso enquanto enfrentam o medo da perda."},

  {"titulo":"O Código Da Vinci","autor":"Dan Brown","generos":["Suspense","Mistério","Ação"],"sinopse":"Um assassinato no Louvre revela um mistério envolvendo símbolos, religiões e segredos antigos."},

  {"titulo":"O Apanhador no Campo de Centeio","autor":"J.D. Salinger","generos":["Drama","Jovem Adulto"],"sinopse":"Um adolescente desiludido reflete sobre a vida, a solidão e a hipocrisia do mundo adulto."},

  {"titulo":"A Menina que Roubava Livros","autor":"Markus Zusak","generos":["Drama","Guerra"],"sinopse":"Durante a Segunda Guerra, uma garota encontra conforto nas palavras em meio ao caos."},

  {"titulo":"Drácula","autor":"Bram Stoker","generos":["Terror","Fantasia","Clássico"],"sinopse":"Um vampiro misterioso viaja para espalhar sua maldição e enfrentar um grupo de caçadores."},

  {"titulo":"Frankenstein","autor":"Mary Shelley","generos":["Terror","Ficção Científica","Clássico"],"sinopse":"Um cientista cria uma criatura que, rejeitada, se volta contra seu criador."},

  {"titulo":"As Crônicas de Nárnia","autor":"C.S. Lewis","generos":["Fantasia","Aventura","Infantil"],"sinopse":"Crianças descobrem um mundo mágico onde lutam contra forças do mal para restaurar a paz."},

  {"titulo":"Jogos Vorazes","autor":"Suzanne Collins","generos":["Distopia","Ação","Juventude"],"sinopse":"Jovens são forçados a lutar até a morte em um jogo transmitido para todo o país."},

  {"titulo":"Duna","autor":"Frank Herbert","generos":["Ficção Científica","Aventura"],"sinopse":"Em um planeta desértico, famílias disputam o controle da substância mais valiosa do universo."},

  {"titulo":"O Iluminado","autor":"Stephen King","generos":["Terror","Suspense"],"sinopse":"Uma família isolada em um hotel é alvo de forças sobrenaturais e da loucura."},

  {"titulo":"Misery","autor":"Stephen King","generos":["Terror Psicológico","Suspense"],"sinopse":"Um escritor é mantido em cativeiro por uma fã obcecada e extremamente perigosa."},

  {"titulo":"Attack on Titan","autor":"Hajime Isayama","generos":["Ação","Drama","Fantasia Sombria"],"sinopse":"Humanos lutam para sobreviver contra gigantes que devoram pessoas."},

  {"titulo":"Naruto","autor":"Masashi Kishimoto","generos":["Ação","Aventura","Shounen"],"sinopse":"Um jovem ninja busca reconhecimento enquanto treina para se tornar o mais forte."},

  {"titulo":"One Piece","autor":"Eiichiro Oda","generos":["Aventura","Piratas","Shounen"],"sinopse":"Um garoto elástico navega pelos mares em busca do maior tesouro do mundo."},

  {"titulo":"Death Note","autor":"Tsugumi Ohba","generos":["Suspense","Mistério","Psicológico"],"sinopse":"Um estudante encontra um caderno capaz de matar qualquer pessoa cujo nome seja escrito."},

  {"titulo":"Dragon Ball","autor":"Akira Toriyama","generos":["Ação","Artes Marciais","Fantasia"],"sinopse":"Guerreiros poderosos buscam esferas mágicas que realizam qualquer desejo."},

  {"titulo":"Jujutsu Kaisen","autor":"Gege Akutami","generos":["Ação","Sobrenatural","Shounen"],"sinopse":"Estudantes enfrentam maldições perigosas usando poderes sobrenaturais."},

  {"titulo":"Demon Slayer","autor":"Koyoharu Gotouge","generos":["Ação","Demônios","Fantasia"],"sinopse":"Um garoto caça demônios após sua família ser massacrada."},

  {"titulo":"Tokyo Ghoul","autor":"Sui Ishida","generos":["Terror","Drama","Seinen"],"sinopse":"Um jovem se torna parte humano e parte monstro em uma sociedade secreta de ghouls."},

  {"titulo":"Hunter x Hunter","autor":"Yoshihiro Togashi","generos":["Aventura","Fantasia","Ação"],"sinopse":"Um garoto busca seu pai enquanto enfrenta desafios mortais para se tornar um caçador."},

  {"titulo":"Bleach","autor":"Tite Kubo","generos":["Ação","Espíritos","Sobrenatural"],"sinopse":"Um adolescente ganha poderes espirituais para lutar contra criaturas malignas."},

  {"titulo":"Berserk","autor":"Kentaro Miura","generos":["Fantasia Sombria","Ação","Seinen"],"sinopse":"Um guerreiro solitário luta contra forças demoníacas em um mundo cruel."},

  {"titulo":"Spy x Family","autor":"Tatsuya Endo","generos":["Comédia","Ação","Espionagem"],"sinopse":"Um espião cria uma família falsa para cumprir uma missão secreta."},

  {"titulo":"Chainsaw Man","autor":"Tatsuki Fujimoto","generos":["Ação","Terror","Sobrenatural"],"sinopse":"Um jovem se funde com um demônio e passa a caçar criaturas malignas."},

  {"titulo":"Fullmetal Alchemist","autor":"Hiromu Arakawa","generos":["Ação","Fantasia","Drama"],"sinopse":"Dois irmãos usam alquimia para tentar recuperar seus corpos perdidos."},

  {"titulo":"Blue Lock","autor":"Muneyuki Kaneshiro","generos":["Esporte","Drama","Competição"],"sinopse":"Jovens atacantes disputam um projeto brutal para criar o melhor jogador do mundo."},

  {"titulo":"Batman: O Cavaleiro das Trevas","autor":"Frank Miller","generos":["Ação","Super-herói","Drama"],"sinopse":"Um Batman envelhecido retorna para enfrentar o crime em uma Gotham decadente."},

  {"titulo":"Watchmen","autor":"Alan Moore","generos":["Super-herói","Drama","Política"],"sinopse":"Heróis mascarados investigam um assassinato que pode mudar o destino do mundo."},

  {"titulo":"Homem-Aranha","autor":"Stan Lee","generos":["Ação","Super-herói","Aventura"],"sinopse":"Um jovem ganha poderes de aranha e aprende o peso da responsabilidade."},

  {"titulo":"Vingadores","autor":"Stan Lee","generos":["Super-herói","Ação","Ficção Científica"],"sinopse":"Heróis se unem para enfrentar ameaças que nenhum poderia vencer sozinho."},

  {"titulo":"X-Men","autor":"Stan Lee","generos":["Super-herói","Mutantes","Ação"],"sinopse":"Mutantes lutam por aceitação em um mundo que os teme."},

  {"titulo":"Sandman","autor":"Neil Gaiman","generos":["Fantasia","Terror","Drama"],"sinopse":"O senhor dos sonhos escapa do cativeiro e tenta restaurar seu reino."},

  {"titulo":"The Walking Dead","autor":"Robert Kirkman","generos":["Terror","Sobrevivência","Drama"],"sinopse":"Um grupo tenta sobreviver em um mundo dominado por zumbis."},

  {"titulo":"Spawn","autor":"Todd McFarlane","generos":["Terror","Ação","Fantasia Sombria"],"sinopse":"Um soldado retorna do inferno com poderes sombrios em busca de redenção."},

  {"titulo":"Justiceiro","autor":"Gerry Conway","generos":["Ação","Crime","Drama"],"sinopse":"Um vigilante busca vingança contra o crime após perder sua família."},

  {"titulo":"Hellboy","autor":"Mike Mignola","generos":["Terror","Fantasia","Ação"],"sinopse":"Um demônio criado por humanos combate ameaças sobrenaturais."},

  {"titulo":"Rei de Lata","autor":"Jefferson Costa","generos":["Fantasia","Drama","Pós-apocalíptico"],"sinopse":"Em um mundo destruído, um menino tenta sobreviver entre ruínas e perigos."},

  {"titulo":"Battle Royale","autor":"Koushun Takami","generos":["Ação","Sobrevivência","Distopia"],"sinopse":"Estudantes são forçados a se matar até que reste apenas um sobrevivente."}
];

// Adiciona um id sequencial em cima da lista original
const LIVROS_BASE = LIVROS_BASE_RAW.map((livro, index) => ({
  id: index + 1,
  ...livro
}));

/**
 * Retorna todos os livros da base.
 */
function getLivrosBase() {
  return [...LIVROS_BASE];
}

/**
 * Retorna uma cópia embaralhada da base.
 */
function getLivrosBaseEmbaralhados() {
  const copia = [...LIVROS_BASE];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Retorna uma quantidade específica de livros aleatórios da base.
 * @param {number} qtd - quantidade de livros desejada
 */
function getLivrosBaseAleatorios(qtd) {
  const embaralhados = getLivrosBaseEmbaralhados();
  return embaralhados.slice(0, qtd);
}

/**
 * Converte um livro da base (LIVROS_BASE) para o formato usado nos cards da tela:
 * { titulo, autor, capa, descricao, genero }
 */
function mapLivroBaseParaUi(livroBase) {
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
