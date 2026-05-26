const divData = document.querySelector(".data");
const divHora = document.querySelector(".hora");

const h1Data = document.createElement("h1");
const h2Hora = document.createElement("h2");

h1Data.classList.add("h1Data")
h2Hora.classList.add("h2Hora")

setInterval(() => {
  const agora = new Date();

  const d = agora.getDate();
  const m = agora.getMonth() + 1;
  const a = agora.getFullYear();

  const h = agora.getHours();
  const mi = String(agora.getMinutes()).padStart(2, "0");
  const s = String(agora.getSeconds()).padStart(2, "0");

  h1Data.textContent = `${d}/${m}/${a}`;
  h2Hora.textContent = `${h}:${mi}:${s}`;
}, 1000);

  divData.appendChild(h1Data);
  divHora.appendChild(h2Hora);
