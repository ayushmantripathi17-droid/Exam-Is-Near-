// Groups chapters into official units and adds missing official topics.
// JEE: NTA JEE (Main) 2027 syllabus (topic level). NEET: NMC 2026 unit names (no 2027 notice yet).
// Progress keys use topic position, so topics are only ever appended.
// Row: [unit, [chapter ids], {chapterId|"+New chapter": "topic|topic"}]
export const OUT = "Not in the official syllabus (optional)";
const LAB_P = "Vernier Calipers|Screw Gauge|Simple Pendulum: Energy Dissipation Graph|Metre Scale: Mass by Principle of Moments|Young's Modulus of a Wire|Surface Tension by Capillary Rise & Detergents|Viscosity by Terminal Velocity|Speed of Sound by Resonance Tube|Specific Heat of Solid & Liquid by Mixtures|Resistivity using Metre Bridge|Resistance using Ohm's Law|Galvanometer by Half Deflection|Focal Length by Parallax: Mirrors & Convex Lens|Prism: Deviation vs Incidence|Glass Slab Refractive Index by Travelling Microscope|p-n Junction Characteristics|Zener Diode & Breakdown Voltage|Identifying Diode, LED, Resistor & Capacitor";
const LAB_C = "Detection of N, S & Halogens|Tests for Hydroxyl, Carbonyl, Carboxyl & Amino Groups|Preparation of Mohr's Salt & Potash Alum|Preparation of Acetanilide, p-Nitroacetanilide, Aniline Yellow & Iodoform|Titrations: Acids, Bases & Indicators|Titrations: Oxalic Acid and Mohr's Salt vs KMnO4|Salt Analysis: Cations|Salt Analysis: Anions|Enthalpy of Solution of CuSO4|Enthalpy of Neutralisation|Lyophilic & Lyophobic Sols|Kinetics of Iodide with H2O2";
const PHY = (names, c) => names.map((n, i) => [n, c[i][0], c[i][1]]);
const PHY_NAMES = ["Units and Measurements","Kinematics","Laws of Motion","Work, Energy and Power","Rotational Motion","Gravitation","Properties of Solids and Liquids","Thermodynamics","Kinetic Theory of Gases","Oscillations and Waves","Electrostatics","Current Electricity","Magnetic Effects of Current and Magnetism","Electromagnetic Induction and Alternating Currents","Electromagnetic Waves","Optics","Dual Nature of Matter and Radiation","Atoms and Nuclei","Electronic Devices","Experimental Skills"];

const MAP = {
  "jee-math": [
    ["Sets, Relations and Functions", ["ch1"]],
    ["Complex Numbers and Quadratic Equations", ["ch2","ch3"]],
    ["Matrices and Determinants", ["ch7"]],
    ["Permutations and Combinations", ["ch5"]],
    ["Binomial Theorem", ["ch6"]],
    ["Sequence and Series", ["ch4"]],
    ["Limit, Continuity and Differentiability", ["ch12","ch13"]],
    ["Integral Calculus", ["ch14"]],
    ["Differential Equations", ["ch15"]],
    ["Co-ordinate Geometry", ["ch8","ch9"], { ch8: "Cartesian System, Distance & Section Formulae|Locus & its Equation|Centroid, Orthocentre & Circumcentre" }],
    ["Three Dimensional Geometry & Vector Algebra (units 11–12)", ["ch11"]],
    ["Statistics and Probability", ["ch16"], { ch16: "Mean Deviation" }],
    ["Trigonometry", ["ch10"]],
  ],
  "jee-phy": PHY(PHY_NAMES, [
    [["ch1"], { ch1: "Least Count" }],
    [["ch2"], { ch2: "Frame of Reference|Position-Time & Velocity-Time Graphs" }],
    [["ch3"], { ch3: "Conservation of Linear Momentum|Equilibrium of Concurrent Forces|Rolling Friction" }],
    [["ch4"], { ch4: "Potential Energy of a Spring|Motion in a Vertical Circle" }],
    [["ch5"], { ch5: "Radius of Gyration|Equilibrium of Rigid Bodies|Equations of Rotational Motion; Linear vs Rotational" }],
    [["ch6"]],
    [["ch7","ch8"], { ch7: "Hooke's Law & Stress-Strain Curve|Streamline & Turbulent Flow, Critical Velocity" }],
    [[], { "+Thermodynamics: Laws & Processes": "Thermal Equilibrium & Temperature|Heat, Work & Internal Energy|Reversible & Irreversible Processes" }],
    [[], { "+Kinetic Theory of Gases": "Equation of State of a Perfect Gas|Work Done in Compressing a Gas|Assumptions & Concept of Pressure|Kinetic Interpretation of Temperature|RMS Speed|Degrees of Freedom & Equipartition|Specific Heats of Gases|Mean Free Path & Avogadro's Number" }],
    [["ch9","ch10"]],
    [["ch11"], { ch11: "Conductors & Insulators|Electric Flux|Torque on a Dipole" }],
    [["ch12"], { ch12: "Mobility|I-V Characteristics: Ohmic & Non-ohmic" }],
    [["ch13"], { ch13: "Ammeter & Voltmeter Conversion|Bar Magnet as Solenoid & Magnetic Dipole|Para-, Dia- & Ferromagnetism, Effect of Temperature" }],
    [["ch14"], { ch14: "AC Generator" }],
    [[], { "+Electromagnetic Waves": "Displacement Current|Characteristics & Transverse Nature|Electromagnetic Spectrum|Applications of EM Waves" }],
    [["ch15"], { ch15: "Brewster's Law & Polaroids" }],
    [[], { "+Dual Nature of Matter and Radiation": "Hertz & Lenard's Observations|Einstein's Photoelectric Equation|Particle Nature of Light|Matter Waves & de Broglie Relation" }],
    [["ch16"], { ch16: "Alpha Scattering & Rutherford Model|Binding Energy per Nucleon Curve" }],
    [[], { "+Electronic Devices": "Semiconductor Diode I-V Characteristics|Diode as Rectifier|LED, Photodiode & Solar Cell|Zener Diode as Voltage Regulator|Logic Gates" }],
    [[], { "+Experimental Skills": LAB_P }],
  ]),
  "jee-chem": [
    ["Some Basic Concepts in Chemistry", ["ch1"], { ch1: "Matter & its Nature|Laws of Chemical Combination|Percentage Composition" }],
    ["Atomic Structure", ["ch2"], { ch2: "Electromagnetic Radiation & Photoelectric Effect|Hydrogen Spectrum|de Broglie Relation & Heisenberg Principle|Variation of ψ and ψ² for 1s, 2s" }],
    ["Chemical Bonding and Molecular Structure", ["ch3"], { ch3: "Dipole Moment|Resonance|Metallic Bonding" }],
    ["Chemical Thermodynamics", ["ch5"], { ch5: "Extensive & Intensive Properties|Heat Capacity|Standard Gibbs Energy & Equilibrium Constant" }],
    ["Solutions", ["ch9"]],
    ["Equilibrium", ["ch6"], { ch6: "Physical Equilibria & Henry's Law|Ionisation of Water|Hydrolysis of Salts" }],
    ["Redox Reactions and Electrochemistry", ["ch7"], { ch7: "Electrode Potentials & Half-cells|Molar Conductivity" }],
    ["Chemical Kinetics", ["ch8"]],
    ["Classification of Elements and Periodicity", ["ch10"]],
    ["p-Block Elements", ["ch11"]],
    ["d- and f-Block Elements", ["ch12"]],
    ["Coordination Compounds", [], { "+Coordination Compounds": "Werner's Theory|Denticity & Chelation|IUPAC Nomenclature|Isomerism|Valence Bond Approach|Crystal Field Theory|Colour & Magnetic Properties|Importance of Coordination Compounds" }],
    ["Purification and Characterisation of Organic Compounds", [], { "+Purification & Analysis": "Crystallisation, Sublimation & Distillation|Differential Extraction & Chromatography|Qualitative Analysis: N, S, P, Halogens|Quantitative Estimation of C, H, N|Estimation of Halogens, S & P|Empirical Formula Numericals" }],
    ["Some Basic Principles of Organic Chemistry", ["ch13"], { ch13: "Classification & Homologous Series|Electromeric Effect|Electrophiles & Nucleophiles|Substitution, Addition, Elimination, Rearrangement" }],
    ["Hydrocarbons", ["ch14"]],
    ["Organic Compounds Containing Halogens, Oxygen and Nitrogen (units 16–18)", ["ch15"], { ch15: "Nature of C–X Bond|Chloroform, Iodoform, Freons & DDT|Identifying 1°, 2°, 3° Alcohols; Dehydration|Reimer-Tiemann Reaction|Wolff-Kishner & Clemmensen Reductions|Haloform Reaction & Carbonyl Tests|Identifying 1°, 2°, 3° Amines" }],
    ["Biomolecules", [], { "+Biomolecules": "Carbohydrates: Aldoses, Ketoses, Glucose, Fructose|Oligosaccharides: Sucrose, Lactose, Maltose|Amino Acids & Peptide Bond|Protein Structure & Denaturation|Enzymes|Vitamins|DNA & RNA|Hormones" }],
    ["Principles Related to Practical Chemistry", [], { "+Practical Chemistry": LAB_C }],
    [OUT, ["ch4"]],
  ],
  "neet-phy": PHY(PHY_NAMES, [
    [["ch1"]], [["ch2"]], [["ch3"]], [["ch4"]], [["ch5"]], [["ch6"]], [["ch7"]], [["ch8"]], [["ch9"]], [["ch10"]],
    [["ch11"]], [["ch12"]], [["ch13"]], [["ch14"]], [["ch15"]], [["ch16"]], [["ch17"]], [["ch18"]], [["ch19"]],
    [[], { "+Experimental Skills": LAB_P }],
  ]),
  "neet-chem": [
    ["Some Basic Concepts in Chemistry", ["ch1"]], ["Atomic Structure", ["ch2"]], ["Chemical Bonding and Molecular Structure", ["ch4"]],
    ["Chemical Thermodynamics", ["ch6"]],
    ["Solutions", [], { "+Solutions": "Concentration Terms|Raoult's Law, Ideal & Non-ideal Solutions|Colligative Properties|Molar Mass from Colligative Properties|van't Hoff Factor" }],
    ["Equilibrium", ["ch7"]],
    ["Redox Reactions and Electrochemistry", ["ch8"], { ch8: "Conductance, Molar Conductivity & Kohlrausch's Law|Galvanic & Electrolytic Cells, Electrode Potentials|Nernst Equation|Cell Potential & Gibbs Energy|Dry Cell, Lead Accumulator & Fuel Cells" }],
    ["Chemical Kinetics", [], { "+Chemical Kinetics": "Rate of Reaction & Factors|Order, Molecularity & Rate Law|Zero & First Order Reactions, Half-life|Arrhenius Theory & Activation Energy|Collision Theory" }],
    ["Classification of Elements and Periodicity", ["ch3"]], ["p-Block Elements", ["ch11","ch12"]], ["d- and f-Block Elements", ["ch13"]],
    ["Coordination Compounds", ["ch14"]], ["Organic Compounds Containing Halogens, Oxygen and Nitrogen", ["ch15","ch16","ch17","ch18"]],
    ["Purification and Characterisation of Organic Compounds", [], { "+Purification & Analysis": "Crystallisation, Sublimation & Distillation|Differential Extraction & Chromatography|Qualitative Analysis: N, S, P, Halogens|Quantitative Estimation|Empirical & Molecular Formula Numericals" }],
    ["Some Basic Principles of Organic Chemistry", [], { "+Organic Chemistry Basics": "Tetravalency, Shapes & Hybridisation|Classification, Homologous Series & IUPAC|Isomerism|Bond Fission, Carbocations, Carbanions, Radicals|Inductive, Electromeric, Resonance, Hyperconjugation|Types of Organic Reactions" }],
    ["Hydrocarbons", [], { "+Hydrocarbons": "Alkanes: Conformations & Halogenation|Alkenes: Isomerism, Addition, Ozonolysis, Polymerisation|Alkynes: Acidic Character & Addition|Aromatic Hydrocarbons & Electrophilic Substitution|Directive Influence" }],
    ["Principles Related to Practical Chemistry", [], { "+Practical Chemistry": LAB_C }],
    [OUT, ["ch5","ch9","ch10","ch19","ch20"]],
  ],
  "neet-bot": [
    ["Diversity in Living World", ["ch1","ch2","ch3","ch4"]],
    ["Structural Organisation in Animals and Plants", ["ch5","ch6","ch7"]],
    ["Cell Structure and Function", ["ch8","ch9","ch10"]],
    ["Plant Physiology", ["ch13","ch14","ch15"]],
    [OUT, ["ch11","ch12"]],
  ],
  "neet-zoo": [
    ["Human Physiology", ["ch2","ch3","ch4","ch5","ch6","ch7"]],
    ["Reproduction", ["ch9","ch10","ch11"]],
    ["Genetics and Evolution", ["ch12","ch13","ch14"]],
    ["Biology and Human Welfare", ["ch15","ch17"]],
    ["Biotechnology and Its Applications", ["ch18"]],
    ["Ecology and Environment", ["ch19","ch20"]],
    [OUT, ["ch1","ch8","ch16"]],
  ],
};

export function applyOfficialUnits(sub) {
  const rows = MAP[sub.id];
  if (!rows || sub._grouped) return sub;
  const byId = Object.fromEntries(sub.units.map((u) => [u.id, u]));
  const ordered = [];
  rows.forEach(([group, ids, extra = {}], n) => {
    ids.forEach((id) => {
      const u = byId[id];
      if (!u) return;
      if (extra[id]) u.topics.push(...extra[id].split("|"));
      u.group = group;
      ordered.push(u);
    });
    Object.keys(extra).filter((k) => k[0] === "+").forEach((k) => {
      ordered.push({ id: "of" + (n + 1), name: k.slice(1), group, topics: extra[k].split("|") });
    });
  });
  // Anything not mapped stays visible.
  sub.units.filter((u) => !ordered.includes(u)).forEach((u) => ordered.push(u));
  sub.units = ordered;
  sub._grouped = true;
  return sub;
}
