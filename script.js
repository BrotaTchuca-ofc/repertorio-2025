document.addEventListener('contextmenu', event => event.preventDefault());

document.addEventListener('keydown', function(e) {
  if (e.ctrlKey && (e.key === 'u' || e.key === 's' || e.key === 'c' || e.key === 'p')) {
    e.preventDefault();
  }
});

/* ---- BOTÃO VOLTAR AO TOPO ---- */
const btnTopo = document.getElementById("btnTopo");

// Mostrar seta ao descer abaixo do título
window.addEventListener("scroll", () => {
  const titulo = document.querySelector("h1");
  const posicao = titulo.getBoundingClientRect().bottom;

  if (posicao < 0) {
    btnTopo.classList.add("show");
  } else {
    btnTopo.classList.remove("show");
  }
});

// Subir suave
btnTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});