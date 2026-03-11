// Registro del Service Worker

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => console.log("Service Worker registrado:", reg.scope))
      .catch((err) => console.error("Error al registrar SW:", err));
  });
}

// Simulación de carga de datos (CSR)

setTimeout(() => {
  const skeleton = document.getElementById("skeleton");
  const content = document.getElementById("content");

  const noticias = [
    {
      title: "Nueva Arquitectura PWA",
      body: "El modelo App Shell permite que las aplicaciones web carguen de forma rápida separando la interfaz de usuario de los datos.",
      img: "https://via.placeholder.com/400x200/2563EB/ffffff?text=PWA",
    },

    {
      title: "Modo Offline Activo",
      body: "Gracias al Service Worker, esta aplicación puede funcionar incluso sin conexión a internet.",
      img: "https://via.placeholder.com/400x200/10B981/ffffff?text=Offline",
    },
  ];

  let html = "";

  noticias.forEach((noticia) => {
    html += `
<article class="card">
<img src="${noticia.img}" class="card-img">
<h2>${noticia.title}</h2>
<p>${noticia.body}</p>
</article>
`;
  });

  skeleton.style.display = "none";

  content.innerHTML = html;

  content.classList.remove("hidden");
}, 2000);
