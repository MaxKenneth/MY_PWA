const express = require("express");

const app = express();

app.use(express.static(__dirname));

app.get("/ssr-news", (req, res) => {
  const noticias = [
    {
      title: "Renderizado en Servidor",
      body: "Este contenido fue generado directamente en el servidor usando Server Side Rendering.",
    },

    {
      title: "Comparación CSR vs SSR",
      body: "SSR envía el HTML completo desde el servidor antes de que el navegador lo procese.",
    },
  ];

  let html = `
<html>
<head>
<title>Noticias SSR</title>
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<h1>Noticias Renderizadas en el Servidor</h1>
`;

  noticias.forEach((n) => {
    html += `
<div class="card">
<h2>${n.title}</h2>
<p>${n.body}</p>
</div>
`;
  });

  html += "</body></html>";

  res.send(html);
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});
