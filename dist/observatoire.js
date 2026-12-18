/*
 * observatoire : fonctions communes des tableaux de bord et fiches territoires (Superset, chart Handlebars).
 * Chargé dans l'iframe srcdoc du chart via jsDelivr :
 *   https://cdn.jsdelivr.net/gh/DGOM-git/observatoire@main/dist/observatoire.js
 * Ce fichier est hors de l'attribut srcdoc : apostrophes, commentaires, % et regex y sont permis.
 */
(function (global) {
  "use strict";

  var VERSION = "0.1.0";

  function formatNombre(v, decimales) {
    if (v === null || v === undefined || v === "" || isNaN(Number(v))) return "–";
    var d = decimales == null ? 0 : decimales;
    return Number(v).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function formatPct(v, decimales) {
    var s = formatNombre(v, decimales == null ? 1 : decimales);
    return s === "–" ? s : s + " %";
  }

  function echapper(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* Carte chiffre clé : { libelle, valeur, unite, decimales, annee } */
  function kpi(el, o) {
    var v = o.unite === "%" ? formatPct(o.valeur, o.decimales) : formatNombre(o.valeur, o.decimales) + (o.unite ? " " + o.unite : "");
    el.insertAdjacentHTML("beforeend",
      '<div class="obs-kpi"><div class="obs-kpi-lib">' + echapper(o.libelle) + '</div>' +
      '<div class="obs-kpi-val">' + echapper(v) + '</div>' +
      (o.annee ? '<div class="obs-kpi-an">' + echapper(o.annee) + '</div>' : '') + '</div>');
  }

  /* Tableau générique des enregistrements bruts reçus de Superset. */
  function tableau(el, lignes, colonnes) {
    if (!lignes || !lignes.length) { el.insertAdjacentHTML("beforeend", '<p class="obs-vide">Aucune donnée</p>'); return; }
    var cols = colonnes || Object.keys(lignes[0]);
    var h = '<table class="obs-table"><thead><tr>' + cols.map(function (c) { return "<th>" + echapper(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
    lignes.forEach(function (r) {
      h += "<tr>" + cols.map(function (c) {
        var v = r[c];
        var num = typeof v === "number";
        return '<td class="' + (num ? "obs-num" : "") + '">' + echapper(num ? formatNombre(v, Number.isInteger(v) ? 0 : 2) : v) + "</td>";
      }).join("") + "</tr>";
    });
    el.insertAdjacentHTML("beforeend", h + "</tbody></table>");
  }

  /* Bandeau de diagnostic : prouve que le package est chargé et qu'il reçoit les données. */
  function bandeauTest(el, lignes) {
    el.insertAdjacentHTML("beforeend",
      '<div class="obs-ok">✅ Package observatoire v' + VERSION + ' chargé depuis git — ' +
      (lignes ? lignes.length : 0) + " ligne(s) reçue(s) de Superset</div>");
  }

  global.OBS = { version: VERSION, formatNombre: formatNombre, formatPct: formatPct, kpi: kpi, tableau: tableau, bandeauTest: bandeauTest };
})(window);
