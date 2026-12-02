/* ==========================================================
   NEWS — edit only this list.
   Newest item FIRST. "text" may contain HTML (links, <em>, etc.).
   The 3 newest items appear on Home; all items appear on News.
   ========================================================== */
const NEWS = [
  {
    date: "Oct 2026",
    text: "Started the Doctoral Program in Earth and Planetary Sciences (Seismology) at Institute of Science Tokyo, Nakajima Laboratory."
  },
  {
    date: "Sep 2026",
    text: "Completed the Master of Science in Earth and Planetary Sciences at Institute of Science Tokyo."
  },
  {
    date: "2026",   // TODO: set month
    text: "Presented “Evidence of Regional Variations in Shallow Crustal Seismic Anisotropy Beneath the Japanese Islands Inferred from S-wave Splitting” at <a href=\"https://www.asiaoceania.org/AOGS2026/Program-Details/37631/evidence-of-regional-variations-in-shallow-crustal-seismic-anisotropy-beneath-the-japanese-islands-inferred-from-s-wave-splitting\" target=\"_blank\" rel=\"noopener\">AOGS 2026</a>."
  },
  {
    date: "2026",   // TODO: set month
    text: "Presented “Evolving crustal anisotropy in Northeastern Japan revealed from two decades of shear wave splitting measurements” at the <a href=\"https://confit.atlas.jp/guide/event/jpgu2026/subject/SCG65-P02/tables?cryptoId=\" target=\"_blank\" rel=\"noopener\">JpGU–AGU Joint Meeting 2026</a>."
  }
];

(function renderNews() {
  function build(list) {
    return list.map(n =>
      `<li><span class="date">${n.date}</span><span>${n.text}</span></li>`
    ).join("");
  }
  const latest = document.getElementById("news-latest");
  if (latest) latest.innerHTML = build(NEWS.slice(0, 3));
  const all = document.getElementById("news-all");
  if (all) all.innerHTML = build(NEWS);
})();
