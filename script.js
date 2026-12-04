// --- CONTROLE DO MODAL DE ZOOM ---
const modal = document.getElementById("modal-imagem");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("legenda");
const btnFechar = document.querySelector(".fechar");
const imagensProdutos = document.querySelectorAll(".produto img");

imagensProdutos.forEach(function(img) {
    img.addEventListener("click", function() {
        modal.style.display = "flex";
        modalImg.src = this.src;
        captionText.textContent = this.alt;
    });
});

btnFechar.addEventListener("click", function() {
    modal.style.display = "none";
});

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && modal.style.display === "flex") {
        modal.style.display = "none";
    }
});

// --- CONTROLE DAS GALERIAS DOS PRODUTOS ---
function mudarSlide(idProduto, direcao) {
    const produto = document.getElementById(idProduto);
    if (!produto) return;

    const img = produto.querySelector(".foto-galeria");
    if (!img) return;

    const listaFotos = img.getAttribute("data-fotos")
        .split(",")
        .map(caminho => caminho.trim());

    if (listaFotos.length <= 1) return;

    let indiceAtual = parseInt(img.getAttribute("data-indice")) || 0;
    indiceAtual = (indiceAtual + direcao + listaFotos.length) % listaFotos.length;

    img.src = listaFotos[indiceAtual];
    img.setAttribute("data-indice", indiceAtual);
}
