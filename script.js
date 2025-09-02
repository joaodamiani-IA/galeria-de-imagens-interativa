let indice = 0; // inicializa o índice do slide com 0 — corresponde à primeira imagem

const imagens = [
    "https://www.comidaereceitas.com.br/wp-content/uploads/2016/04/Feijoada-deliciosa.jpg",
    "https://receitasbaratas.com.br/wp-content/uploads/2024/10/Pao-Doce-Caseiro-1170x780.jpg",
    "https://www.receitasnestle.com.br/sites/default/files/srh_recipes/b3bf4ba02639811942445a8f510c03d1.jpg",
    "https://i.ytimg.com/vi/bKyGNNS5r7w/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDCd6j9FUlK2G2GyNgsnlcWQ2Ctow",
    "https://lechef.com.br/wp-content/uploads/2014/12/paca-assada.jpg"
  ];
  
const slide = document.getElementById("slide"); // seleciona o elemento <img id="slide"> onde a imagem principal será mostrada

const thumbs = document.querySelectorAll(".thumb"); // seleciona todas as miniaturas (.thumb) — retorna um NodeList

function mostrar(n) { // declara a função 'mostrar' que recebe o índice 'n' da imagem a ser exibida
  indice = n; // atualiza a variável global 'indice' para o valor recebido
  slide.src = imagens[indice]; // altera o atributo src do elemento de imagem principal para a imagem correspondente ao índice
  thumbs.forEach(t => t.classList.remove("active")); // percorre todas as miniaturas e remove a classe 'active' delas
  thumbs[indice].classList.add("active"); // adiciona a classe 'active' apenas à miniatura que corresponde ao índice atual
} // fim da função mostrar

function mudar(direcao) { // declara a função 'mudar' que recebe um valor de direção (ex: +1 ou -1)
  indice = (indice + direcao + imagens.length) % imagens.length; // calcula o novo índice de forma circular (wrap-around)
  mostrar(indice); // chama 'mostrar' para atualizar a imagem exibida e a miniatura ativa
} // fim da função mudar

mostrar(0); // chama 'mostrar' com 0 para iniciar o slideshow mostrando a primeira imagem

// ===== MOSTRAR LARGURA DA TELA =====
const largura = document.querySelector('#largura-tela'); // seleciona o elemento que exibirá a largura da tela (ex.: <span id="largura-tela">)

function atualizarLargura() { // declara a função que atualiza o texto com a largura atual da janela
  largura.textContent = "Largura da tela: " + window.innerWidth + "px"; // define o conteúdo textual com window.innerWidth em pixels
} // fim da função atualizarLargura

window.addEventListener('resize', atualizarLargura); // adiciona listener para 'resize' — atualiza a largura quando a janela for redimensionada
document.addEventListener('DOMContentLoaded', atualizarLargura); // garante que, quando o DOM estiver pronto, a largura seja atualizada inicialmente