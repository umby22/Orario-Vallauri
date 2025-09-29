const orario = {
  "Lunedì": ["Inglese – Lab.134 Telecomunicazioni","Sistemi e Reti – Lab.134 Telecomunicazioni","Informatica – Lab.119 Pascal","Informatica – Lab.119 Pascal","TPSIT Lab – Lab.119B Eulero","TPSIT Lab – Lab.119B Eulero"],
  "Martedì": ["Religione – 222","Inglese – 222","Matematica – 222","TPSIT Lab – Lab.143 Turing","Italiano – 301","Motoria – Palestra","Motoria – Palestra"],
  "Mercoledì": ["Informatica Lab – Lab.S23 Archimede","Informatica Lab – Lab.S23 Archimede","Storia – 148","Italiano – 148","Sistemi Teoria – Lab.116 Laplace","TPSIT Teoria – Lab.116 Laplace"],
  "Giovedì": ["Italiano – 212","Italiano – 212","Matematica – 212","TPSIT Teoria – Lab.116 Laplace","Sistemi Lab – Lab.S18 Marconi","Sistemi Lab – Lab.S18 Marconi","Inglese – T65 Test"],
  "Venerdì": ["Informatica Teoria – Lab.119B Eulero","Italiano – T64","Matematica – T64","Gestione Progetto – Lab.T59 PLC","Gestione Progetto – Lab.T59 PLC","Gestione Progetto – Lab.T59 PLC"]
};

function materiaToClass(materia) {
  if (!materia) return "";
  const m = materia.toLowerCase();
  if (m.includes("italiano")) return "italiano";
  if (m.includes("storia")) return "storia";
  if (m.includes("inglese")) return "inglese";
  if (m.includes("matematica")) return "matematica";
  if (m.includes("informatica")) return "informatica";
  if (m.includes("sistemi")) return "sistemi";
  if (m.includes("tpsit")) return "tpsit";
  if (m.includes("gestione")) return "gp";
  if (m.includes("motoria")) return "motoria";
  if (m.includes("religione")) return "religione";
  return "";
}

function creaTabella() {
  const tbody = document.getElementById("tabellaOrario");
  const giorni = ["Lunedì","Martedì","Mercoledì","Giovedì","Venerdì"];
  const maxOre = 7;

  for (let ora = 0; ora < maxOre; ora++) {
    const tr = document.createElement("tr");
    const thOra = document.createElement("td");
    thOra.textContent = `${ora + 1}ª`;
    tr.appendChild(thOra);

    for (let giorno of giorni) {
      const td = document.createElement("td");
      const materia = orario[giorno][ora] || "";
      td.textContent = materia;
      td.className = materiaToClass(materia);
      tr.appendChild(td);
    }

    tbody.appendChild(tr);
  }
}

function mostraInfo() {
  const oggi = new Date();
  const giorniSettimana = ["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"];
  const giornoOggi = giorniSettimana[oggi.getDay()];
  document.getElementById("oggi").textContent = `Oggi è ${giornoOggi}.`;

  let domaniIndex = oggi.getDay() + 1;
  if (domaniIndex > 6) domaniIndex = 0;
  const giornoDomani = giorniSettimana[domaniIndex];

  if (giornoDomani === "Domenica" || !orario[giornoDomani]) {
    document.getElementById("domani").textContent = "Domani non hai scuola! 🎉";
  } else {
    const materieDomani = orario[giornoDomani].filter(m => m !== "");
    document.getElementById("domani").textContent =
      `Domani (${giornoDomani}) hai ${materieDomani.length} ore:\n${materieDomani.join(" • ")}.`;
  }
}

creaTabella();
mostraInfo();
