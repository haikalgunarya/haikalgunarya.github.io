/* ==========================================================
   NEWS — edit only this list.
   Newest item FIRST. "text" may contain HTML (links, <em>, etc.).
   The 3 newest items appear on Home; all items appear on News.
   ========================================================== */
const NEWS = [
  {
    date: "04 Nov 2026",
    text: "I gave my talk in oral presentation at Seismological Society of Japan 2026 in Nagoya."
  },
   {
    date: "01 Oct 2026",
    text: "Started the Doctoral Program in Earth and Planetary Sciences (Seismology) at the Institute of Science Tokyo, Nakajima Laboratory."
  },
  {
    date: "24 Sep 2026",
    text: "Completed the Master of Science in Earth and Planetary Sciences at Institute of Science Tokyo."
  },
  {
    date: "04 August 2026",   // TODO: set month
    text: "Presented “Evidence of Regional Variations in Shallow Crustal Seismic Anisotropy Beneath the Japanese Islands Inferred from S-wave Splitting” at <a href=\"https://www.asiaoceania.org/AOGS2026/Program-Details/37631/evidence-of-regional-variations-in-shallow-crustal-seismic-anisotropy-beneath-the-japanese-islands-inferred-from-s-wave-splitting\" target=\"_blank\" rel=\"noopener\">AOGS 2026</a>."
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
