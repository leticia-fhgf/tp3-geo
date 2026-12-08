// ===== Question 1 : fond de carte =====
const width = 700;
const height = 650;

const svg = d3.select("#carte")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

const projection = d3.geoConicConformal()
  .center([2.454071, 46.279229])
  .scale(2800)
  .translate([width / 2, height / 2]);

const path = d3.geoPath().projection(projection);

const color = d3.scaleQuantize()
  .range(d3.schemeGreens[7]);

const tooltip = d3.select("#tooltip");

// ===== Variables globales (Question 7) =====
let anneeCourante = "2009";   // l'année affichée
let departements;             // les features GeoJSON, remplies après chargement

// ===== Question 7 : fonction de mise à jour =====
function drawMap(annee) {
  anneeCourante = annee;

  svg.selectAll("path")
    .data(departements)
    .join("path")
    .transition()
    .duration(400)
    .style("fill", function(d) {
      const val = d.properties.valeursParAnnee[annee];
      return val ? color(val) : "#eee";
    });
}

// ===== Questions 2 à 6 : chargement des données =====
d3.csv("dechets.csv").then(function(data) {

  // Q6 : DEEE, toutes les années
  const cleanData = data.filter(function(row) {
    return row.L_TYP_REG_DECHET === "DEEE";
  });

  // Q4 : échelle calculée sur les données
  const extent = d3.extent(cleanData, function(row) {
    return parseFloat(row.TONNAGE_T.replace(",", "."));
  });
  console.log("Min et max :", extent);
  color.domain(extent);

  d3.json("departements-version-simplifiee.geojson").then(function(json) {

    // Q2 + Q3 + Q6 : jointure, une valeur par année
    for (let j = 0; j < json.features.length; j++) {
      const codeDept = json.features[j].properties.code;
      const valeursParAnnee = {};
      cleanData.forEach(function(row) {
        if (row.C_DEPT === codeDept) {
          valeursParAnnee[row.ANNEE] = parseFloat(row.TONNAGE_T.replace(",", "."));
        }
      });
      json.features[j].properties.valeursParAnnee = valeursParAnnee;
    }

    departements = json.features;   // on remplit la variable globale

    // Création des chemins : UNE SEULE FOIS
    svg.selectAll("path")
      .data(departements)
      .join("path")
      .attr("d", path)
      .style("stroke", "#fff")
      .style("stroke-width", 0.5)
      // Q5 : tooltip, qui affiche l'année courante
      .on("mouseover", function(event, d) {
        const val = d.properties.valeursParAnnee[anneeCourante];
        const texte = val !== undefined
          ? val.toLocaleString("fr-FR") + " t"
          : "pas de donnée";
        tooltip.style("opacity", 1)
          .html("<strong>" + d.properties.nom + "</strong> (" + anneeCourante + ") : " + texte);
      })
      .on("mousemove", function(event) {
        tooltip.style("left", (event.pageX + 10) + "px")
               .style("top", (event.pageY - 15) + "px");
      })
      .on("mouseout", function() {
        tooltip.style("opacity", 0);
      });

    // Premier coloriage
    drawMap(anneeCourante);
  });
});
// ===== Question 8 : slider =====
const annees = ["2009", "2011", "2013", "2015", "2017", "2019", "2021"];

d3.select("#slider").on("input", function() {
  const annee = annees[this.value];       // position du curseur → année
  d3.select("#annee-label").text(annee);  // met à jour "Année : ..."
  drawMap(annee);                         // recolore la carte
});