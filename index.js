var banners = [
  "<h2>Filmes em cartaz!</h2><p>Confira os filmes disponíveis para serem assistidos no nosso cinema!</p><a href='ingressos.html' class='botao-acao'>Veja mais</a>",
  "<h2>Participe!</h2><p>Decida quais filmes vão voltar à tela grande.</p><a href='votacao.html' class='botao-acao'>Vote agora</a>",
]

var indice = 0
var areaBanner = document.getElementById("areaBanner")
var botaoAvancar = document.getElementById("btnAvancar")
var botaoVoltar = document.getElementById("btnVoltar")

function mostrarBanner() {
  areaBanner.innerHTML = banners[indice]
}

function proximoBanner() {
  indice = indice + 1
  if (indice >= banners.length) {
    indice = 0
  }
  mostrarBanner()
}

function bannerAnterior() {
  indice = indice - 1
  if (indice < 0) {
    indice = banners.length - 1
  }
  mostrarBanner()
}

botaoAvancar.onclick = proximoBanner
botaoVoltar.onclick = bannerAnterior

mostrarBanner()
