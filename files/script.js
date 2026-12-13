// ====== Natal Solidário - JavaScript ======

// nome da "gaveta" onde os cadastros ficam guardados no navegador
var CHAVE = "voluntarios";

// login de demonstração (não é seguro, serve só para o trabalho)
var USUARIO_CERTO = "organizador";
var SENHA_CERTA = "Natal2026!";


// ---------- MENU DO CELULAR ----------
var botaoMenu = document.getElementById("botaoMenu");
var menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto");
});

// fecha o menu quando clica em um link
var linksMenu = menu.querySelectorAll("a");
for (var i = 0; i < linksMenu.length; i++) {
  linksMenu[i].addEventListener("click", function () {
    menu.classList.remove("aberto");
  });
}


// ---------- JANELAS (MODAIS) ----------
function abrirModal(id) {
  document.getElementById(id).classList.add("aberto");
}

function fecharModal(id) {
  document.getElementById(id).classList.remove("aberto");
}


// ---------- FUNÇÕES AUXILIARES ----------
// mostra uma mensagem na tela (verde ou vermelha se for erro)
function mostrarMensagem(elemento, texto, ehErro) {
  elemento.textContent = texto;
  if (ehErro) {
    elemento.classList.add("erro");
  } else {
    elemento.classList.remove("erro");
  }
}

// pega a lista de voluntários salva (ou uma lista vazia)
function pegarVoluntarios() {
  var texto = localStorage.getItem(CHAVE);
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}


// ---------- MÁSCARA DO TELEFONE ----------
var campoTelefone = document.getElementById("telefone");

campoTelefone.addEventListener("input", function () {
  // deixa só os números (tira letras, parênteses, traço...)
  var numeros = campoTelefone.value.replace(/\D/g, "");
  numeros = numeros.substring(0, 11);

  var resultado = numeros;
  if (numeros.length > 10) {
    resultado = "(" + numeros.substring(0, 2) + ") " + numeros.substring(2, 7) + "-" + numeros.substring(7);
  } else if (numeros.length > 6) {
    resultado = "(" + numeros.substring(0, 2) + ") " + numeros.substring(2, 6) + "-" + numeros.substring(6);
  } else if (numeros.length > 2) {
    resultado = "(" + numeros.substring(0, 2) + ") " + numeros.substring(2);
  }

  campoTelefone.value = resultado;
});


// ---------- FORMULÁRIO DE CADASTRO ----------
var formulario = document.getElementById("formulario");
var mensagemForm = document.getElementById("mensagemForm");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // não deixa a página recarregar

  var nome = document.getElementById("nome").value.trim();
  var email = document.getElementById("email").value.trim();
  var telefone = document.getElementById("telefone").value;
  var interesse = document.getElementById("interesse").value;
  var autorizo = document.getElementById("autorizo").checked;

  // validações (uma de cada vez)
  if (nome.length < 3) {
    mostrarMensagem(mensagemForm, "Digite seu nome completo.", true);
    return;
  }
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    mostrarMensagem(mensagemForm, "Digite um e-mail válido.", true);
    return;
  }
  if (telefone.replace(/\D/g, "").length < 10) {
    mostrarMensagem(mensagemForm, "Digite um telefone com DDD.", true);
    return;
  }
  if (interesse === "") {
    mostrarMensagem(mensagemForm, "Escolha como deseja ajudar.", true);
    return;
  }
  if (autorizo === false) {
    mostrarMensagem(mensagemForm, "Marque a autorização para continuar.", true);
    return;
  }

  // verifica se o e-mail já foi cadastrado
  var lista = pegarVoluntarios();
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].email.toLowerCase() === email.toLowerCase()) {
      mostrarMensagem(mensagemForm, "Este e-mail já está cadastrado.", true);
      return;
    }
  }

  // guarda o novo voluntário
  var voluntario = {
    nome: nome,
    email: email,
    telefone: telefone,
    interesse: interesse,
    data: new Date().toLocaleString("pt-BR")
  };
  lista.push(voluntario);
  localStorage.setItem(CHAVE, JSON.stringify(lista));

  formulario.reset();
  mostrarMensagem(mensagemForm, "Cadastro feito com sucesso! Obrigado por participar.", false);
});


// ---------- LOGIN DO ORGANIZADOR ----------
var formLogin = document.getElementById("formLogin");
var mensagemLogin = document.getElementById("mensagemLogin");

formLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  var usuario = document.getElementById("usuario").value.trim();
  var senha = document.getElementById("senha").value;

  if (usuario === USUARIO_CERTO && senha === SENHA_CERTA) {
    formLogin.reset();
    mostrarMensagem(mensagemLogin, "", false);
    fecharModal("modalLogin");
    mostrarPainel();
    abrirModal("modalPainel");
  } else {
    mostrarMensagem(mensagemLogin, "Usuário ou senha incorretos.", true);
  }
});


// ---------- PAINEL COM OS CADASTROS ----------
function mostrarPainel() {
  var lista = pegarVoluntarios();
  var areaLista = document.getElementById("listaVoluntarios");
  var total = document.getElementById("totalCadastros");

  total.textContent = lista.length + " cadastro(s) neste navegador.";
  areaLista.innerHTML = ""; // limpa a lista antes de montar de novo

  for (var i = 0; i < lista.length; i++) {
    var item = document.createElement("div");
    item.className = "voluntario-item";

    var nome = document.createElement("b");
    nome.textContent = lista[i].nome;

    var detalhes = document.createElement("span");
    detalhes.textContent = lista[i].email + " • " + lista[i].telefone + " • " + lista[i].interesse;

    item.appendChild(nome);
    item.appendChild(detalhes);
    areaLista.appendChild(item);
  }
}
