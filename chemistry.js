/* subjects/chemistry.js - PART 1 */
(function(){
const questions=[];
function add(topic,rows){
 rows.forEach(function(r,i){
  let opts=[r[1],r[2],r[3],r[4]];
  const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));
  questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});
 });
}

/* 1. SEPARATION AND PURIFICATION */
add("Separation of Mixtures and Purification",[
["Which is a compound?","Water","Air","Brass","Seawater","Water is chemically combined H and O."],
["Which is a mixture?","Air","Water","Carbon dioxide","Sodium chloride","Air contains gases not chemically combined."],
["Which change is chemical?","Rusting of iron","Melting ice","Boiling water","Dissolving salt","New substance formed."],
["Which change is physical?","Evaporation of water","Burning wood","Digestion","Rusting","No new substance."],
["A pure substance has:","Sharp melting and boiling points","Variable composition","Two layers","No fixed boiling point","Impurities broaden melting range."],
["Sand and water are separated by:","Filtration","Distillation","Sublimation","Chromatography","Sand is insoluble residue."],
["Salt is obtained from salt solution by:","Evaporation/crystallisation","Filtration","Decantation","Magnetisation","Water evaporates leaving salt."],
["Pure water is obtained from seawater by:","Distillation","Filtration","Evaporation only","Decantation","Vapour condensed is pure."],
["Crude oil fractions are separated by:","Fractional distillation","Simple distillation","Filtration","Sublimation","Different boiling points."],
["Iodine crystals from sand are separated by:","Sublimation","Filtration","Distillation","Crystallisation","Iodine sublimes on heating."],
["Iron filings from sulphur are separated by:","Magnet","Water","Heat","Filter paper","Iron is magnetic."],
["Chromatography separates substances based on:","Different solubility/adsorption on paper","Boiling point","Magnetism","Density only","Used for dyes/inks."],
["Oil and water are separated using:","Separating funnel","Filter paper","Distillation","Magnet","Immiscible liquids form layers."],
["Recrystallisation purifies a solid based on:","Difference in solubility at different temperatures","Boiling point","Magnetism","Sublimation","Hot saturated solution cools."],
["Centrifugation separates based on:","Density using spinning","Boiling point","Solubility in paper","Magnetism","Heavier particles settle faster."],
["Decantation is suitable when solid is:","Heavy and settles quickly in liquid","Soluble","Magnetic","Volatile","Pour off liquid carefully."],
["Fractional crystallisation separates salts with:","Different solubilities","Same solubility","Different colours only","Different magnetism","One crystallises first on cooling."],
["Impurity in a liquid generally:","Raises boiling point","Lowers boiling point","No effect","Makes it pure","Impurity in solid lowers melting point."],
["Which substance sublimes?","Ammonium chloride","Sodium chloride","Sand","Copper sulphate","Also iodine, naphthalene."],
["The liquid that passes through filter paper is:","Filtrate","Residue","Distillate","Solute","Residue stays on paper."]
]);

/* 2. CHEMICAL COMBINATION AND MOLE */
add("Chemical Combination and the Mole",[
["Law of conservation of matter states mass is:","Neither created nor destroyed in reaction","Always increased","Always decreased","Converted to energy only","Total mass reactants = products."],
["Law of definite proportions: a compound always contains elements in:","Fixed ratio by mass","Any ratio","Equal masses","Ratio by volume only","Proust's law."],
["Law of multiple proportions was proposed by:","Dalton","Boyle","Avogadro","Faraday","Small whole number ratios."],
["Relative atomic mass is based on:","Carbon-12 = 12","Oxygen = 16 only","Hydrogen = 1 only","Carbon-14","Standard scale."],
["One mole contains:","6.02 x 10^23 particles","1 particle","22.4 particles","100 particles","Avogadro's number."],
["Molar mass of CO2 (C=12,O=16) is:","44 g/mol","28 g/mol","32 g/mol","12 g/mol","12+32=44."],
["Moles in 8 g of oxygen gas O2 (O=16) is:","0.25 mol","0.5 mol","2 mol","4 mol","Molar mass 32, 8/32=0.25."],
["Mass of 0.5 mol of NaOH (Na=23,O=16,H=1) is:","20 g","40 g","10 g","80 g","Molar mass 40, half is 20."],
["Number of molecules in 2 mol of water is:","1.204 x 10^24","6.02 x 10^23","3.01 x 10^23","12 x 10^23 only","2 x Avogadro."],
["Empirical formula is:","Simplest whole number ratio of atoms","Actual number of atoms","Mass of compound","Structural formula","Molecular is actual."],
["Compound with empirical CH2 and molar mass 56 has molecular formula:","C4H8","C2H4","C3H6","C5H10","CH2=14, 56/14=4."],
["Percentage of carbon in CO2 is:","27.3%","50%","12%","44%","12/44 x100."],
["In equation 2H2 + O2 -> 2H2O, moles of water from 4 mol H2 is:","4 mol","2 mol","8 mol","1 mol","Ratio 2:2 =1:1."],
["Volume of 1 mol gas at STP is:","22.4 dm3","24 dm3 always","1 dm3","44 dm3","Molar volume at STP."],
["Concentration = moles / volume. 0.2 mol in 0.5 dm3 is:","0.4 mol/dm3","0.1 mol/dm3","2.5 mol/dm3","1 mol/dm3","0.2/0.5=0.4."],
["Formula of aluminium oxide is:","Al2O3","AlO","Al3O2","Al2O","Al 3+, O 2- balance."],
["Formula of calcium hydroxide is:","Ca(OH)2","CaOH","Ca2OH","Ca(OH)3","Ca 2+, OH -."],
["Oxidation number of S in H2SO4 is:","+6","+4","+2","-2","2(+1)+S+4(-2)=0."],
["Stoichiometry deals with:","Quantitative relationships in reactions","Speed of reaction","Heat only","Bond shapes","Mole ratios from equation."],
["Limiting reactant is one that:","Is used up first and limits product","Is in excess","Is catalyst","Does not react","Determines yield."]
]);

/* 3. KINETIC THEORY AND GAS LAWS */
add("Kinetic Theory and Gas Laws",[
["Brownian movement provides evidence that:","Particles of matter are in constant random motion","Atoms are stationary","Liquids have no particles","Gas has mass only","Smoke particles jiggle."],
["Boyle's law: at constant temperature, pressure is:","Inversely proportional to volume","Directly proportional to volume","Equal to volume","Independent of volume","P1V1=P2V2."],
["Charles's law: at constant pressure, volume is proportional to:","Absolute temperature (K)","Celsius temperature","Pressure","Mass","V1/T1=V2/T2."],
["Gay-Lussac's law relates:","Pressure and absolute temperature at constant volume","Volume and pressure","Mass and volume","Rate and mass","P1/T1=P2/T2."],
["Avogadro's law: equal volumes of gases at same T and P contain:","Equal number of molecules","Equal mass","Equal density","Different molecules","Basis of molar volume."],
["Graham's law: rate of diffusion is inversely proportional to:","Square root of molar mass/density","Mass directly","Volume","Temperature only","Lighter gas diffuses faster."],
["Dalton's law of partial pressures: total pressure is:","Sum of partial pressures","Product","Average","Difference","For gas mixtures."],
["Ideal gas equation is:","PV = nRT","P = nRT/V only wrong form","PV = RT","P/V = nRT","n moles, R gas constant."],
["Temperature in gas law calculations must be in:","Kelvin","Celsius","Fahrenheit","Rankine only","K = C + 273."],
["Gas at 27C is at:","300 K","27 K","246 K","273 K","27+273."],
["If pressure doubles at constant T, volume:","Halves","Doubles","Stays same","Quadruples","Boyle's law."],
["If temperature (K) doubles at constant P, volume:","Doubles","Halves","Stays same","Quadruples","Charles's law."],
["Vapour density of a gas = half its:","Relative molecular mass","Atomic mass","Density of water","Volume","RMM = 2 x vapour density."],
["Real gases deviate from ideal at:","High pressure and low temperature","Low pressure high temperature","STP only","All conditions equally","Particles attract, have volume."],
["Atomicity of oxygen gas O2 is:","2","1","3","16","Two atoms per molecule."],
["Atomicity of ozone O3 is:","3","2","1","48","Three oxygen atoms."],
["Diffusion is fastest in:","Gases","Liquids","Solids","Ice","Particles move freely."],
["Melting occurs when particles:","Gain energy and overcome some forces","Lose all energy","Stop moving","Become gas directly","Solid to liquid."],
["Condensation is:","Gas to liquid","Liquid to gas","Solid to gas","Liquid to solid","Particles lose energy."],
["Which gas diffuses fastest?","Hydrogen","Oxygen","Carbon dioxide","Nitrogen","Lightest molar mass."]
]);

/* 4. ATOMIC STRUCTURE AND PERIODIC TABLE */
add("Atomic Structure and Periodic Table",[
["Proton has charge:","+1","-1","0","+2","In nucleus."],
["Electron has charge:","-1","+1","0","-2","Outside nucleus."],
["Neutron has:","No charge, mass about 1","Positive charge","Negative charge","No mass","In nucleus."],
["Atomic number is number of:","Protons","Neutrons","Protons+neutrons","Electrons+neutrons","Defines element."],
["Mass number is:","Protons + neutrons","Protons only","Electrons only","Neutrons only","Nucleons."],
["Atom with atomic number 11, mass 23 has neutrons:","12","11","23","34","23-11=12."],
["Isotopes have same:","Atomic number, different mass number","Mass number, different atomic number","Neutrons only","Properties completely different chemically","Same protons."],
["Electron configuration of sodium (11) is:","2,8,1","2,8,8","2,1","8,2,1","Shells fill 2,8,8."],
["Electron configuration of chlorine (17) is:","2,8,7","2,7,8","2,8,8","7,8,2","Needs one electron."],
["Calcium (20) configuration is:","2,8,8,2","2,8,10","2,8,8,1","2,10,8","Group 2."],
["Rutherford's experiment showed atom has:","Small dense positive nucleus","Electrons in shells only","No nucleus","Plum pudding","Alpha scattering."],
["Thomson discovered:","Electron","Proton","Neutron","Nucleus","Cathode rays."],
["Bohr proposed electrons move in:","Fixed energy levels/shells","Random paths","Nucleus","Straight lines","Quantised levels."],
["Moseley showed atomic number is based on:","Number of protons / nuclear charge","Atomic mass","Neutrons","Electrons in outer shell","Periodic table order."],
["Millikan measured:","Charge of electron","Mass of proton","Atomic number","Radioactivity","Oil drop experiment."],
["s orbital shape is:","Spherical","Dumbbell","Clover","Ring","p orbital is dumbbell."],
["p orbital shape is:","Dumbbell","Spherical","Square","Spiral","Three p orbitals."],
["Maximum electrons in s subshell is:","2","6","10","8","p holds 6."],
["Alkali metals are in group:","1","2","7","0/18","Li, Na, K reactive."],
["Halogens are in group:","7 (17)","1","2","0","F, Cl, Br, I."],
["Noble gases are unreactive because:","Full outer electron shell","They are gases","Large atoms","No electrons","Stable octet."],
["Across a period left to right, atomic radius generally:","Decreases","Increases","Stays same","Doubles","More protons pull electrons."],
["Down a group, reactivity of alkali metals:","Increases","Decreases","Stays same","Stops","Outer electron farther, easier lost."],
["Down group 7, reactivity of halogens:","Decreases","Increases","Stays same","Becomes metallic","Harder to gain electron."],
["Ionisation energy generally across period:","Increases","Decreases","Stays same","Zero","Harder remove electron."],
["Electronegativity is ability to:","Attract shared electrons in bond","Lose electrons","Conduct electricity","Form ions only","Fluorine highest."],
["Transition metals characteristically:","Form coloured ions, variable oxidation states, catalysts","Are gases","Form white ions only","Are in group 1","Iron, copper etc."],
["Element with configuration 2,8,2 is in group:","2","8","12","3","2 outer electrons."],
["Element 2,8,7 will form ion with charge:","-1","+1","-7","+7","Gains one electron."],
["Magnesium ion Mg2+ has electrons:","10","12","14","2","12-2=10, like neon."]
].slice(0,20));

/* 5. CHEMICAL BONDING AND SHAPES */
add("Chemical Bonding and Shapes of Molecules",[
["Ionic (electrovalent) bond involves:","Transfer of electrons","Sharing electrons","Sharing protons","Van der Waals only","Metal to non-metal."],
["Covalent bond involves:","Sharing of electrons","Transfer of electrons","Metallic lattice","Hydrogen only","Non-metal to non-metal."],
["Sodium chloride bonding is:","Ionic","Covalent","Metallic","Hydrogen","Na+ Cl- lattice."],
["Methane CH4 bonding is:","Covalent","Ionic","Metallic","Coordinate only","Shares electrons."],
["Metallic bonding is attraction between:","Positive metal ions and sea of delocalised electrons","Atoms sharing","Ions opposite","Molecules","Explains conductivity."],
["Hydrogen bonding occurs in:","Water and ammonia","Methane","Sodium chloride","Oxygen gas","H bonded to O,N,F."],
["Coordinate (dative) bond: both shared electrons come from:","One atom","Both atoms equally","Metal","Nucleus","Example ammonium ion."],
["Van der Waals forces are:","Weak intermolecular forces","Strong ionic bonds","Covalent bonds","Metallic bonds","In noble gases, iodine."],
["Ionic compounds generally have:","High melting points, conduct when molten/aqueous","Low melting, conduct solid","No conduction ever","Volatile","Ions free when molten."],
["Simple covalent molecules generally have:","Low melting/boiling points","High melting points","Conduct electricity","Ionic lattice","Weak intermolecular forces."],
["Diamond has high melting point because:","Giant covalent structure","Ionic lattice","Metallic bond","Hydrogen bond","Strong bonds throughout."],
["Graphite conducts electricity because:","Delocalised electrons between layers","Ions move","Metal atoms","Hydrogen bonds","Layers slide, lubricant."],
["Shape of methane CH4 is:","Tetrahedral","Linear","Pyramidal","Bent","Bond angle 109.5."],
["Shape of ammonia NH3 is:","Pyramidal","Tetrahedral","Linear","Bent","Lone pair pushes bonds."],
["Shape of water H2O is:","Bent / V-shaped (non-linear)","Linear","Tetrahedral","Pyramidal","Two lone pairs."],
["Shape of carbon dioxide CO2 is:","Linear","Bent","Tetrahedral","Pyramidal","O=C=O straight."],
["Ammonium ion NH4+ contains a:","Coordinate bond","Ionic bond only","Metallic bond","Hydrogen bond","N donates lone pair to H+."],
["Which compound has both ionic and covalent bonds?","Ammonium chloride NH4Cl","Sodium chloride","Methane","Water","NH4+ covalent inside, ionic to Cl-."],
["Electrovalency is another name for:","Ionic bonding","Covalent bonding","Metallic bonding","Hydrogen bonding","Transfer of electrons."],
["Tendency of atoms to attain noble gas structure is:","Octet rule","Boyle law","Avogadro law","Faraday law","8 outer electrons (2 for H/He)."]
]);

/* 6. NUCLEAR, SOLUBILITY AND POLLUTION */
add("Nuclear Chemistry, Solubility and Pollution",[
["Alpha particle is:","Helium nucleus, +2 charge","Electron","Electromagnetic wave","Neutron","Least penetrating."],
["Beta particle is:","Fast electron, -1 charge","Helium nucleus","Proton","Wave","More penetrating than alpha."],
["Gamma radiation is:","Electromagnetic wave, no charge","Electron","Helium nucleus","Neutron","Most penetrating."],
["Most penetrating radiation is:","Gamma","Alpha","Beta","All equal","Stopped by thick lead."],
["Least penetrating, stopped by paper, is:","Alpha","Beta","Gamma","X-ray","Highly ionising."],
["Half-life is time for:","Half of radioactive atoms to decay","All to decay","Activity to double","Mass to increase","Constant for isotope."],
["Sample half-life 5 days, after 15 days fraction left is:","1/8","1/2","1/4","1/16","3 half-lives."],
["Nuclear fission is:","Splitting heavy nucleus","Joining light nuclei","Chemical burning","Electron transfer","In nuclear reactors/bomb."],
["Nuclear fusion is:","Joining light nuclei, e.g. in sun","Splitting uranium","Radioactive decay only","Combustion","H to He."],
["Radioactivity is detected by:","Geiger-Muller counter","Thermometer","Barometer","Ammeter only","Counts ionisation."],
["A saturated solution contains:","Maximum solute dissolved at that temperature","No solute","Excess undissolved only","Any amount","In equilibrium with solid."],
["Solubility of most solids in water:","Increases with temperature","Decreases","Stays same","Zero at high T","Gases opposite."],
["Solubility of gases in water:","Decreases with temperature increase","Increases","Stays same","Doubles","Warm soda goes flat."],
["A colloid example is:","Milk / fog / blood","Salt solution","Sand in water","Sugar solution","Particles intermediate size."],
["Suspension example is:","Harmattan haze / muddy water","Milk","Salt solution","Air","Particles settle."],
["True solution particles:","Do not settle, pass filter, invisible","Settle quickly","Scatter light strongly","Visible","Salt solution."],
["Most abundant gas in air is:","Nitrogen about 78%","Oxygen 78%","Carbon dioxide","Argon","Oxygen about 21%."],
["Gas that causes acid rain mainly is:","Sulphur dioxide SO2","Oxygen","Nitrogen","Hydrogen","Also oxides of nitrogen."],
["Carbon monoxide CO is dangerous because it:","Binds haemoglobin preventing oxygen transport","Causes acid rain","Destroys ozone","Is explosive only","From incomplete combustion."],
["Chlorofluorocarbons CFCs damage:","Ozone layer","Soil only","Water only","Nitrogen cycle","UV increases."]
]);

/* 7. ACIDS BASES SALTS */
add("Acids, Bases and Salts",[
["An acid in aqueous solution furnishes:","Hydroxonium H3O+ / H+ ions","OH- ions","Electrons","Oxygen","Proton donor."],
["A base that dissolves in water is:","Alkali","Acid","Salt","Oxide only","NaOH, KOH."],
["Basicity of tetraoxosulphate(VI) acid H2SO4 is:","2","1","3","4","Two replaceable H."],
["Basicity of trioxonitrate(V) acid HNO3 is:","1","2","3","5","Monobasic."],
["Ethanoic acid is found in:","Vinegar","Lemon","Milk","Ant sting","Citric in citrus."],
["Strong acid example is:","Hydrochloric acid HCl","Ethanoic acid","Citric acid","Carbonic acid","Fully ionises."],
["Weak acid example is:","Ethanoic acid","HCl","H2SO4","HNO3","Partially ionises."],
["pH of neutral solution at 25C is:","7","0","1","14","Acid <7, alkali >7."],
["Solution pH 2 is:","Strongly acidic","Weakly alkaline","Neutral","Strongly alkaline","Lower pH more acidic."],
["pH + pOH at 25C equals:","14","7","0","1","pOH =14-pH."],
["If [H+] = 0.01 mol/dm3, pH is:","2","1","12","0.01","-log 10^-2."],
["Buffer solution:","Resists change in pH on adding small acid/alkali","Changes pH greatly","Is neutral always","Conducts electricity","Blood buffer."],
["Methyl orange in acid is:","Red/pink","Yellow","Colourless","Blue","In alkali yellow."],
["Phenolphthalein in alkali is:","Pink","Colourless","Red","Yellow","Colourless in acid."],
["Litmus in acid turns:","Red","Blue","Green","Colourless","Blue litmus to red."],
["Normal salt example is:","Na2SO4","NaHSO4","NaOH","Alum","All H replaced."],
["Acidic salt example is:","NaHSO4","Na2SO4","NaCl","KNO3","Still has replaceable H."],
["Double salt example is:","Alum KAl(SO4)2.12H2O","NaCl","CaCO3","NaHSO4","Two cations."],
["Insoluble salt is prepared by:","Precipitation (mixing solutions)","Evaporation","Titration only","Action on metal","E.g. BaSO4."],
["Hydrolysis of NH4Cl solution gives:","Acidic solution","Alkaline","Neutral","No reaction","Salt of weak base strong acid."],
["Hydrolysis of Na2CO3 solution gives:","Alkaline solution","Acidic","Neutral","Gas only","Salt of strong base weak acid."],
["Acid + carbonate gives:","Salt + water + carbon dioxide","Salt + hydrogen","Salt only","Oxygen","Effervescence CO2."],
["Acid + reactive metal gives:","Salt + hydrogen","Salt + water","Salt + CO2","No reaction","Zn + HCl."],
["Neutralisation is:","Acid + base -> salt + water","Acid + metal","Base + salt","Heating salt","H+ + OH- -> H2O."],
["Titration is used to determine:","Concentration of solution","Melting point","Density","Colour","Using indicator/end point."],
["Amphoteric oxide reacts with:","Both acids and bases","Acids only","Bases only","Water only","Al2O3, ZnO."],
["Basic oxide example is:","Calcium oxide CaO","CO2","SO2","NO2","Metal oxides basic."],
["Acidic oxide example is:","Carbon dioxide CO2","CaO","Na2O","MgO","Non-metal oxides acidic."],
["Neutral oxide example is:","Carbon monoxide CO / water / N2O","CO2","CaO","SO3","Neither acidic nor basic."],
["Conductance of strong acid solution is high because:","Many ions present","Few ions","No ions","Molecules only","Fully ionised."]
].slice(0,20));

const notes={
"Separation of Mixtures and Purification":`
<h3>Separation of Mixtures and Purification</h3>
<p><b>Element:</b> one type of atom, cannot be broken chemically (oxygen, iron). <b>Compound:</b> elements chemically combined in fixed ratio (water, CO2), properties differ from elements. <b>Mixture:</b> substances physically mixed, variable composition, components retain properties (air, seawater, brass).</p>
<p><b>Physical change:</b> no new substance, usually reversible (melting, evaporation, dissolving). <b>Chemical change:</b> new substance formed, often irreversible, energy change (rusting, burning, digestion).</p>
<p><b>Purity test:</b> pure substances have sharp fixed melting/boiling points. Impurity lowers melting point and raises boiling point, and broadens the range.</p>
<h4>Methods and principles</h4>
<ul>
<li><b>Filtration:</b> insoluble solid from liquid (sand/water). Residue on paper, filtrate passes.</li>
<li><b>Evaporation/crystallisation:</b> soluble solid from solution (salt). Recrystallisation purifies using solubility difference with temperature.</li>
<li><b>Simple distillation:</b> pure liquid from solution (water from seawater). <b>Fractional distillation:</b> miscible liquids with close boiling points (crude oil, air, ethanol/water), fractionating column.</li>
<li><b>Sublimation:</b> solid directly to vapour (iodine, ammonium chloride, naphthalene) from sand.</li>
<li><b>Chromatography:</b> different solubility/adsorption (dyes, inks). <b>Magnetisation:</b> iron from sulphur. <b>Decantation:</b> heavy solid settles. <b>Separating funnel:</b> immiscible liquids oil/water. <b>Centrifugation:</b> density, spinning. <b>Fractional crystallisation:</b> salts with different solubilities.</li>
</ul>
<div class="trap"><b>Trap:</b> Evaporation gets the salt but loses water; distillation gets pure water. Question decides which product they want.</div>
`,
"Chemical Combination and the Mole":`
<h3>Chemical Combination and the Mole</h3>
<ul>
<li><b>Conservation of matter:</b> total mass reactants = products.</li>
<li><b>Definite proportions (Proust):</b> compound has fixed ratio by mass.</li>
<li><b>Multiple proportions (Dalton):</b> elements form compounds in small whole number ratios, e.g. CO and CO2.</li>
<li><b>Reciprocal proportions:</b> masses combining with fixed mass of third element are in simple ratio.</li>
</ul>
<h4>Mole concept</h4>
<p>1 mole = 6.02 x 10^23 particles = molar mass in grams = 22.4 dm3 gas at STP. Relative atomic mass based on carbon-12 = 12.</p>
<ul>
<li>Moles = mass / molar mass</li>
<li>Moles = volume of gas at STP / 22.4</li>
<li>Moles = concentration (mol/dm3) x volume (dm3)</li>
<li>Percentage composition = mass of element / molar mass x 100</li>
</ul>
<p><b>Empirical formula:</b> simplest ratio. <b>Molecular formula:</b> actual atoms = empirical x n, where n = molar mass / empirical mass. Stoichiometry uses mole ratios from balanced equation; limiting reactant is used up first.</p>
<div class="example"><b>Example:</b> 8 g O2: molar mass 32, moles = 8/32 = 0.25 mol.</div>
`,
"Kinetic Theory and Gas Laws":`
<h3>Kinetic Theory and Gas Laws</h3>
<p>Matter particles are in constant random motion. Solids vibrate in fixed positions, liquids slide over each other, gases move freely and rapidly. Brownian movement of smoke/pollen particles hit by invisible air molecules is evidence. Heating increases kinetic energy: melting, vaporisation, boiling; cooling: condensation, freezing.</p>
<ul>
<li><b>Boyle:</b> P1V1=P2V2 at constant T. Graph P against V is curve, P against 1/V straight.</li>
<li><b>Charles:</b> V1/T1=V2/T2 at constant P, T in Kelvin.</li>
<li><b>Gay-Lussac:</b> P1/T1=P2/T2 at constant V.</li>
<li><b>Avogadro:</b> equal volumes, same T/P, equal molecules.</li>
<li><b>Graham:</b> diffusion rate inversely proportional to square root of molar mass. Hydrogen fastest.</li>
<li><b>Dalton:</b> total pressure = sum of partial pressures.</li>
<li><b>Ideal gas:</b> PV=nRT. Real gases deviate at high pressure/low temperature because particles have volume and attract each other.</li>
</ul>
<p>Vapour density = RMM/2. Atomicity is atoms per molecule: O2=2, O3=3, noble gases=1.</p>
<div class="trap"><b>Trap:</b> Always convert Celsius to Kelvin (add 273) before gas calculations.</div>
`,
"Atomic Structure and Periodic Table":`
<h3>Atomic Structure and Periodic Table</h3>
<p>Dalton: atoms indivisible (later modified). Thomson: electron, plum pudding. Rutherford: small dense positive nucleus from alpha scattering. Bohr: electrons in fixed energy levels. Moseley: atomic number = proton number. Millikan: electron charge.</p>
<p>Proton +1 mass 1 in nucleus, neutron 0 mass 1 in nucleus, electron -1 negligible mass outside. Atomic number Z = protons. Mass number A = protons+neutrons. Isotopes same Z different A, same chemical properties, different physical. Examples carbon-12/14, chlorine-35/37, hydrogen-1/2/3.</p>
<p>Electron configuration shells 2,8,8 for first 20: Na 2,8,1; Cl 2,8,7; Ca 2,8,8,2. Subshells s spherical holds 2, p dumbbell holds 6. Four quantum numbers describe electron position/energy/spin, Aufbau, Pauli exclusion and Hund rules govern filling.</p>
<h4>Periodicity</h4>
<ul>
<li>Groups are vertical families: Group 1 alkali metals, 2 alkaline earth, 7 halogens, 0/18 noble gases, middle transition metals.</li>
<li>Across period: atomic radius decreases, ionisation energy and electronegativity generally increase, metallic character decreases.</li>
<li>Down group: radius increases, ionisation energy decreases. Alkali reactivity increases down, halogen reactivity decreases down.</li>
</ul>
`,
"Chemical Bonding and Shapes of Molecules":`
<h3>Chemical Bonding and Shapes of Molecules</h3>
<ul>
<li><b>Ionic/electrovalent:</b> transfer electrons metal to non-metal, ions in lattice, high melting point, conduct molten/aqueous not solid, soluble in water often.</li>
<li><b>Covalent:</b> sharing electrons non-metals, simple molecules low melting point, do not conduct. Giant covalent diamond/graphite/silica high melting; graphite conducts and lubricates.</li>
<li><b>Metallic:</b> positive ions in sea of delocalised electrons, conduct heat/electricity, malleable, ductile.</li>
<li><b>Hydrogen bonding:</b> H attached to O/N/F attracted to lone pair on O/N/F, explains water high boiling point, ice floating.</li>
<li><b>Coordinate/dative:</b> both electrons from one atom, NH4+, complexes [Cu(NH3)4]2+, [Ag(NH3)2]+, [Fe(CN)6]3-/4-.</li>
<li><b>Van der Waals:</b> weak forces between molecules, iodine sublimation, noble gas liquefaction.</li>
</ul>
<h4>Shapes</h4>
<p>Linear CO2, HCl; bent/non-linear H2O; pyramidal NH3; tetrahedral CH4. Lone pairs repel more and distort shape. NH4Cl has both covalent (inside NH4+) and ionic (to Cl-) bonds, a favourite JAMB question.</p>
`,
"Nuclear Chemistry, Solubility and Pollution":`
<h3>Nuclear Chemistry, Solubility and Pollution</h3>
<h4>Radioactivity</h4>
<ul>
<li>Alpha helium nucleus +2, least penetrating stopped by paper, most ionising.</li>
<li>Beta fast electron -1, stopped by aluminium sheet.</li>
<li>Gamma electromagnetic wave, no charge, most penetrating stopped by thick lead.</li>
</ul>
<p>Natural radioactivity spontaneous decay of unstable nuclei; artificial induced by bombardment. Half-life constant time for half atoms to decay. Fission splitting heavy nucleus (reactor), fusion joining light nuclei (sun). Uses: radiotherapy, tracers, dating carbon-14, sterilisation, thickness gauges. Detection Geiger-Muller counter, cloud chamber, photographic film.</p>
<h4>Solubility</h4>
<p>Unsaturated can dissolve more, saturated maximum at temperature, supersaturated unstable excess. Solubility in mol/dm3 or g/100g water, read from solubility curves. Most solids solubility increases with temperature, gases decrease. True solution invisible particles no settling; colloid milk/fog/blood/aerosol scatters light; suspension harmattan haze/muddy water settles. Solvents remove stains: petrol/turpentine for grease/paint, water for salt/sugar.</p>
<h4>Pollution</h4>
<p>Air about nitrogen 78%, oxygen 21%, argon, CO2 0.03%, water vapour variable. Pollutants CO (binds haemoglobin), SO2/NOx acid rain, H2S, dust, CFC ozone depletion. Water pollution sewage/oil, soil pollution oil spillage, non-biodegradable plastics vs biodegradable waste. Control legislation, treatment, recycling, alternative energy.</p>
`,
"Acids, Bases and Salts":`
<h3>Acids, Bases and Salts</h3>
<p>Acid furnishes H3O+ in water / proton donor. Base neutralises acid, alkali is soluble base furnishing OH-. Basicity is number of replaceable H+: HCl 1, H2SO4 2, H3PO4 3. Strong acids/bases fully ionise, many ions, high conductance; weak partially ionise. Organic acids ethanoic (vinegar), citric (citrus), tartaric.</p>
<h4>pH, indicators, buffers, titration</h4>
<p>pH = -log[H+], scale 0-14, neutral 7, pH+pOH=14. Indicators litmus red acid/blue alkali, methyl orange red acid/yellow alkali, phenolphthalein colourless acid/pink alkali. Buffer resists pH change, e.g. blood, ethanoic acid/sodium ethanoate. Titration determines concentration, choose indicator by acid/base strength, end point colour change.</p>
<h4>Salts</h4>
<ul>
<li>Normal Na2SO4, acidic NaHSO4, basic, double alum.</li>
<li>Preparation: neutralisation titration for soluble Na/K/NH4 salts, precipitation for insoluble, acid + metal/carbonate/oxide then crystallisation.</li>
<li>Hydrolysis: NH4Cl/AlCl3 acidic (weak base+strong acid), Na2CO3/CH3COONa alkaline (strong base+weak acid), NaCl neutral.</li>
</ul>
<p>Oxides: basic metal oxides CaO, acidic non-metal CO2/SO2, amphoteric Al2O3/ZnO react with both, neutral CO/N2O/H2O.</p>
`
};

registerSubject("Chemistry",{
  topics:["Separation of Mixtures and Purification","Chemical Combination and the Mole","Kinetic Theory and Gas Laws","Atomic Structure and Periodic Table","Chemical Bonding and Shapes of Molecules","Nuclear Chemistry, Solubility and Pollution","Acids, Bases and Salts","Oxidation and Reduction (Redox)","Electrolysis and Electrochemical Cells","Energy Changes","Rates of Reaction and Chemical Equilibrium","Non-metals and their Compounds","Metals and their Compounds","Organic Chemistry","Chemistry and Industry, Astronomical Chemistry"],
 notes:notes,
 questions:questions
});
})();


/* 8. REDOX */
add("Oxidation and Reduction (Redox)",[
["Oxidation is:","Loss of electrons / gain of oxygen / increase in oxidation number","Gain of electrons","Loss of oxygen","Decrease in oxidation number","OIL RIG: Oxidation Is Loss."],
["Reduction is:","Gain of electrons / loss of oxygen","Loss of electrons","Gain of oxygen","Increase in oxidation number","RIG: Reduction Is Gain."],
["An oxidising agent:","Gains electrons and is itself reduced","Loses electrons","Is oxidised","Donates electrons","It oxidises another substance."],
["A reducing agent:","Loses electrons and is itself oxidised","Gains electrons","Is reduced","Accepts electrons","It reduces another substance."],
["Oxidation number of oxygen in most compounds is:","-2","-1","+2","0","Except peroxides -1 and OF2 +2."],
["Oxidation number of hydrogen in most compounds is:","+1","-1","0","+2","Except metal hydrides -1."],
["Oxidation number of Mn in KMnO4 is:","+7","+2","+4","+6","K +1, O4 -8, so Mn +7."],
["Oxidation number of Cr in K2Cr2O7 is:","+6","+3","+7","+2","2K +2, O7 -14, 2Cr +12."],
["Oxidation number of N in NH3 is:","-3","+3","+5","-1","3H is +3, so N -3."],
["Oxidation number of S in SO2 is:","+4","+6","+2","-2","O2 is -4."],
["In Zn + CuSO4 -> ZnSO4 + Cu, zinc is:","Oxidised, it is reducing agent","Reduced","Oxidising agent","Unchanged","Zn loses 2 electrons."],
["In Zn + CuSO4 -> ZnSO4 + Cu, Cu2+ is:","Reduced to Cu","Oxidised","Reducing agent","Unchanged","Cu2+ gains 2 electrons."],
["A strong oxidising agent is:","Acidified KMnO4 / K2Cr2O7","Hydrogen sulphide","Carbon monoxide","Sulphur dioxide usually","Purple KMnO4 decolourises."],
["Acidified potassium dichromate(VI) colour change on reduction is:","Orange to green","Green to orange","Purple to colourless","Blue to pink","Cr(VI) orange to Cr(III) green."],
["Acidified KMnO4 colour change on reduction is:","Purple to colourless","Orange to green","Colourless to purple","Pink to blue","Mn(VII) to Mn(II)."],
["Test for reducing agent using acidified KMnO4 gives:","Decolourisation of purple colour","Purple colour appears","Orange colour","No change","Reducing agent reduces MnO4-."],
["IUPAC name of FeCl2 is:","Iron(II) chloride","Iron(III) chloride","Iron chloride","Ferrous oxide","Fe is +2."],
["IUPAC name of CuSO4 is:","Copper(II) tetraoxosulphate(VI)","Copper(I) sulphate","Copper sulphide","Copper(II) trioxosulphate(IV)","Cu +2, S +6."],
["Disproportionation is where an element is:","Both oxidised and reduced in same reaction","Only oxidised","Only reduced","Unchanged","Example Cl2 with alkali."],
["Rusting of iron is an example of:","Oxidation","Reduction only","Neutralisation","Precipitation","Iron gains oxygen/water."]
]);

/* 9. ELECTROLYSIS */
add("Electrolysis and Electrochemical Cells",[
["An electrolyte is a substance that:","Conducts electricity when molten or aqueous and is decomposed","Conducts as solid metal","Never conducts","Is always acid","Ions must be mobile."],
["A non-electrolyte example is:","Sugar solution / ethanol","NaCl solution","Dilute H2SO4","Molten PbBr2","No ions formed."],
["Cations move to the:","Cathode (negative electrode)","Anode","Separator","Salt bridge only","Positive ions to negative electrode."],
["Anions move to the:","Anode (positive electrode)","Cathode","Battery","Solution surface","Negative ions to positive electrode."],
["Oxidation occurs at the:","Anode","Cathode","Salt bridge","Electrolyte surface","An Ox, Red Cat."],
["Reduction occurs at the:","Cathode","Anode","Wire","Switch","Red Cat."],
["Electrolysis of dilute H2SO4 with inert electrodes gives at cathode:","Hydrogen","Oxygen","Sulphur","SO2","H+ discharged."],
["Electrolysis of dilute H2SO4 gives at anode:","Oxygen","Hydrogen","Sulphur","H2S","OH- discharged, water remains."],
["Electrolysis of aqueous CuSO4 with inert electrodes gives at cathode:","Copper","Hydrogen","Oxygen","Sulphur","Cu2+ below H in series, discharged."],
["Electrolysis of concentrated NaCl solution gives at anode:","Chlorine","Oxygen","Hydrogen","Sodium","High Cl- concentration favours Cl2."],
["Electrolysis of dilute NaCl solution gives at anode mainly:","Oxygen","Chlorine","Hydrogen","Sodium","OH- discharged preferentially."],
["Electrolysis of fused/molten NaCl gives at cathode:","Sodium","Hydrogen","Chlorine","Oxygen","No water present."],
["Factors affecting discharge of ions are:","Position in electrochemical series, concentration, electrode type","Temperature only","Colour","Volume only","Three factors JAMB asks."],
["One faraday is charge on:","One mole of electrons, 96500 coulombs","One electron","One mole of atoms always","One gram","F = 96500 C."],
["Charge passed Q equals:","Current x time, It","I/t","V x R only","Mass x time","Q in coulombs."],
["Moles of electrons from 96500 C is:","1 mol","2 mol","0.5 mol","96500 mol","1F = 1 mol e-."],
["To deposit 1 mol Cu from Cu2+ needs:","2 faradays","1 faraday","4 faradays","0.5 faraday","Cu2+ + 2e- -> Cu."],
["Electroplating uses the object to be plated as:","Cathode","Anode","Electrolyte","Salt bridge","Metal deposits on cathode."],
["Purification of copper: impure copper is:","Anode","Cathode","Electrolyte","Inert electrode","Pure copper deposits at cathode."],
["Aluminium is extracted by electrolysis of:","Purified bauxite dissolved in molten cryolite","Aqueous AlCl3","Molten NaCl","Bauxite in water","Cryolite lowers melting point."],
["Most reactive metal in series K, Ca, Na, Mg, Al, Zn, Fe, Pb, H, Cu, Ag is:","Potassium K","Copper","Silver","Iron","Top of electrochemical series."],
["A metal that will not react with dilute acid to give hydrogen is:","Copper","Zinc","Iron","Magnesium","Below hydrogen."],
["Corrosion of iron requires:","Oxygen and water","Oxygen only dry","Water only no air","Salt only","Rusting needs both."],
["Cathodic protection of iron uses:","More reactive metal like zinc/magnesium attached","Paint only","Less reactive copper","Plastic only","Sacrificial anode corrodes instead."],
["Galvanisation is coating iron with:","Zinc","Tin","Copper","Lead","Zinc protects sacrificially."],
["In a galvanic/Daniell cell, zinc electrode is:","Anode where oxidation occurs","Cathode","Inert","Salt bridge","Zn loses electrons."],
["Salt bridge in electrochemical cell:","Completes circuit and balances charges","Produces electricity","Stops reaction","Heats solution","Ions move through it."],
["Standard hydrogen electrode potential is assigned:","0.00 V","1.00 V","-1.00 V","0.34 V","Reference electrode."],
["If Ecell is positive, reaction is:","Spontaneous/feasible","Non-spontaneous","At equilibrium always","Impossible","Positive EMF."],
["Chlor-alkali industry electrolysis of brine produces:","Chlorine, hydrogen and NaOH","Sodium and chlorine only","Oxygen and NaCl","HCl only","Important industrial process."]
].slice(0,20));

/* 10. ENERGY CHANGES */
add("Energy Changes",[
["Exothermic reaction:","Releases heat to surroundings, delta H negative","Absorbs heat, delta H positive","No heat change","Always slow","Temperature rises."],
["Endothermic reaction:","Absorbs heat, delta H positive","Releases heat","Delta H negative","Temperature rises","Temperature falls."],
["Dissolving NaOH in water is:","Exothermic","Endothermic","No change","Neutralisation only","Solution gets hot."],
["Dissolving NH4Cl in water is:","Endothermic","Exothermic","Combustion","Neutralisation","Solution gets cold, cold pack."],
["Reaction of sodium with water is:","Highly exothermic","Endothermic","No energy change","Reversible only","Heat and hydrogen produced."],
["Bond breaking is:","Endothermic, requires energy","Exothermic","No energy","Releases energy","Bond making releases."],
["Bond making is:","Exothermic, releases energy","Endothermic","Requires energy","No change","Overall depends on balance."],
["Enthalpy change delta H is heat change at:","Constant pressure","Constant volume only","Constant temperature only","Zero pressure","Measured in kJ/mol."],
["Entropy is measure of:","Disorder/randomness","Heat content","Pressure","Mass","Gas more disordered than liquid/solid."],
["Entropy increases when:","Solid dissolves / gas mixes / liquid evaporates","Gas condenses","Liquid freezes","Crystals form","More disorder."],
["Order of entropy highest to lowest is:","Gas > liquid > solid","Solid > liquid > gas","Liquid > gas > solid","All equal","Particles freest in gas."],
["Gibbs free energy equation is:","Delta G = Delta H - T Delta S","Delta G = Delta H + T Delta S","Delta G = T Delta H","Delta G = Delta S - Delta H","T in Kelvin."],
["Reaction is spontaneous when delta G is:","Negative","Positive","Zero always","Infinite","Delta G < 0."],
["At equilibrium delta G is:","Zero","Negative","Positive","Maximum","No net change."],
["If delta H negative and delta S positive, reaction is:","Spontaneous at all temperatures","Never spontaneous","Spontaneous only low T","Spontaneous only high T","Both favour."],
["Hess's law states enthalpy change depends on:","Initial and final states only, not route","Route taken","Catalyst","Speed","Allows indirect calculation."],
["Standard enthalpy of combustion is burning 1 mol in:","Excess oxygen completely","Limited oxygen","Air only partially","No oxygen","Products CO2 and H2O."],
["Neutralisation enthalpy strong acid + strong alkali is about:","-57 kJ/mol","+57 kJ/mol","-570 kJ/mol","0","H+ + OH- -> H2O."],
["Activation energy is:","Minimum energy needed for reaction to occur","Heat released","Total energy","Entropy","Catalyst lowers it."],
["In exothermic energy profile, products energy is:","Lower than reactants","Higher than reactants","Equal","Zero","Difference is delta H negative."]
]);

/* 11. RATES AND EQUILIBRIUM */
add("Rates of Reaction and Chemical Equilibrium",[
["Rate of reaction increases with temperature because:","Particles move faster, more successful collisions","Particles move slower","Fewer collisions","Activation energy increases","Collision theory."],
["Increasing concentration increases rate because:","More particles, more frequent collisions","Particles larger","Temperature rises","Activation energy falls","For gases pressure acts as concentration."],
["Powdered marble reacts faster than lumps with HCl because:","Larger surface area","Smaller surface area","More mass","Lower concentration","More exposed particles."],
["A catalyst:","Speeds reaction, lowers activation energy, unchanged at end","Is used up","Increases activation energy","Changes products","Provides alternative pathway."],
["Catalyst for decomposition of H2O2 is:","Manganese(IV) oxide MnO2","Iron","Nickel","Vanadium(V) oxide","Also for KClO3 decomposition."],
["Catalyst in Haber process is:","Iron","Nickel","Platinum","MnO2","Ammonia manufacture."],
["Catalyst in Contact process is:","Vanadium(V) oxide V2O5","Iron","Nickel","Alumina","SO2 to SO3."],
["Catalyst for hydrogenation of alkenes/oils is:","Nickel","Iron","MnO2","V2O5","Margarine manufacture."],
["Light speeds up reaction of:","Hydrogen with chlorine / halogenation of alkanes","Marble with HCl","Zinc with acid in dark only","Neutralisation","Photochemical reaction."],
["On rate curve, steepest slope is at:","Beginning, rate fastest","End","Middle only","Flat part","Reactants highest at start."],
["Flat part of rate curve means:","Reaction finished, reactant used up","Rate fastest","No reaction started","Equilibrium always","No more gas produced."],
["Collision theory: reaction occurs when particles collide with:","Enough energy and correct orientation","Any energy","Low energy","No orientation","Activation energy needed."],
["Dynamic equilibrium means:","Forward and reverse rates equal, concentrations constant","Reaction stopped","Only forward reaction","Concentrations equal","Both reactions continue."],
["Le Chatelier principle: system at equilibrium opposes:","Change imposed on it","Catalyst","Itself","Temperature always","Shifts to counteract change."],
["For N2 + 3H2 <=> 2NH3 exothermic, increasing pressure shifts equilibrium:","To right, fewer gas moles","To left","No effect","Stops reaction","4 moles to 2 moles."],
["For Haber process, increasing temperature shifts equilibrium:","To left, less ammonia, but faster rate","To right more ammonia","No effect","Stops","Compromise temperature used."],
["Adding catalyst to equilibrium:","Speeds reaching equilibrium, position unchanged","Shifts right","Shifts left","Increases yield","Both rates increase equally."],
["For N2O4 <=> 2NO2, increasing pressure shifts:","To left, fewer moles","To right","No effect","To NO2 brown more","1 mole vs 2 moles."],
["Equilibrium constant Kc changes with:","Temperature only","Concentration","Pressure","Catalyst","Only temperature changes Kc."],
["Industrial compromise in Haber process is about:","450C, 200 atm, iron catalyst","Room temperature, 1 atm","1000C, 1 atm","0C, high pressure","Balance rate and yield."]
]);

/* 12. NON-METALS */
add("Non-metals and their Compounds",[
["Laboratory preparation of hydrogen is:","Zinc + dilute HCl/H2SO4","Electrolysis of brine","Heating limestone","Copper + acid","Metal above H + dilute acid."],
["Test for hydrogen gas:","Lighted splint gives pop sound","Glowing splint relights","Limewater milky","Turns litmus red","Forms water."],
["Industrial hydrogen is obtained from:","Water gas / cracking petroleum / natural gas","Air","Seawater only","Limestone","CO + H2 is water gas."],
["Chlorine gas colour is:","Greenish-yellow","Colourless","Brown","Purple","Pungent, bleaches."],
["Chlorine bleaches by:","Oxidation, in presence of moisture","Reduction","Neutralisation","Heating","Dry chlorine does not bleach."],
["Test for chloride ion Cl- : add dilute HNO3 then AgNO3 gives:","White precipitate of AgCl","Cream precipitate","Yellow precipitate","No precipitate","Bromide cream, iodide yellow."],
["Hydrogen chloride gas is prepared from:","NaCl + concentrated H2SO4","NaCl + dilute acid","Electrolysis","Burning H2 only in lab","HCl fumes in moist air."],
["Oxygen laboratory preparation is:","H2O2 with MnO2 catalyst / heating KClO3","Zn + acid","Heating limestone","Electrolysis brine","Test glowing splint relights."],
["Ozone O3 is allotrope of oxygen that:","Absorbs ultraviolet radiation in stratosphere","Causes acid rain","Is in water","Bleaches clothes mainly","Protects earth."],
["Amphoteric oxide example is:","Al2O3 / ZnO","CO2","CaO","CO","Reacts acid and base."],
["Temporary hardness of water is caused by:","Calcium/magnesium hydrogen trioxocarbonate(IV)","Calcium sulphate","Sodium chloride","Iron only","Removed by boiling."],
["Permanent hardness is caused by:","Calcium/magnesium tetraoxosulphate(VI) / chlorides","Hydrogen carbonate","CO2","Sand","Removed by washing soda / ion exchange."],
["Efflorescence is:","Loss of water of crystallisation to air, crystal crumbles","Absorbing water to dissolve","Absorbing moisture only","Heating to melt","Example Na2CO3.10H2O."],
["Deliquescence is:","Absorbing moisture from air until dissolves","Losing water","Crystallising","Subliming","Example NaOH, CaCl2."],
["Sulphur(IV) oxide SO2 test:","Turns acidified K2Cr2O7 orange to green","Limewater milky only","Pop sound","Glowing splint","Reducing agent, pungent."],
["Contact process manufactures:","Tetraoxosulphate(VI) acid H2SO4","Ammonia","Nitric acid","NaOH","SO2 to SO3 with V2O5."],
["Concentrated H2SO4 acts as:","Dehydrating and oxidising agent","Reducing agent only","Base","Catalyst only","Chars sugar, dries gases."],
["Test for sulphate SO4 2- : BaCl2 + dilute HCl gives:","White precipitate BaSO4","Cream precipitate","Gas bubbles","Green colour","Insoluble in acid."],
["Ammonia Haber process conditions:","N2 + 3H2, iron catalyst, 450C, 200 atm","O2 + H2","Electrolysis","Contact process","Reversible exothermic."],
["Test for ammonium NH4+ : warm with NaOH gives:","Ammonia gas, pungent, turns moist red litmus blue","CO2","H2 pop","O2 relights","NH3 alkaline gas."],
["Trioxonitrate(V) acid HNO3 is manufactured by:","Ostwald process, oxidation of ammonia","Haber","Contact","Solvay","Pt catalyst."],
["Test for nitrate NO3- brown ring test uses:","Fresh FeSO4 + concentrated H2SO4","AgNO3","BaCl2","Limewater","Brown ring at junction."],
["Diamond and graphite are allotropes of:","Carbon","Sulphur","Oxygen","Phosphorus","Different structures."],
["Carbon(IV) oxide CO2 test:","Limewater turns milky","Glowing splint","Pop sound","Dichromate green","CaCO3 precipitate."],
["Carbon(II) oxide CO is dangerous because:","Binds haemoglobin, poisonous, colourless odourless","Acidic","Explosive only","Bleaches","From incomplete combustion."],
["Allotropes of sulphur include:","Rhombic and monoclinic sulphur","Diamond graphite","Ozone","Red white only phosphorus","Different crystal forms."],
["Hydrogen sulphide H2S smells of:","Rotten eggs","Pungent ammonia","Sweet","Chlorine","Precipitates metal sulphides."],
["Water treatment for town supply includes:","Sedimentation, filtration, chlorination","Distillation only","Boiling all","Adding acid","Chlorine kills germs."],
["Nitrogen is obtained industrially from:","Fractional distillation of liquid air","Haber","Heating ammonium salts only","Electrolysis","Also oxygen argon."],
["Which gas is used for water sterilisation?","Chlorine","Hydrogen","Nitrogen","CO2","Kills bacteria."]
].slice(0,20));

/* 13. METALS */
add("Metals and their Compounds",[
["General properties of metals:","Conduct heat/electricity, malleable, ductile, lustrous, form basic oxides","Brittle, insulators","Form acidic oxides","Gases","Non-metals opposite."],
["Sodium hydroxide is produced industrially by:","Electrolysis of brine","Solvay process","Heating limestone","Contact process","Chlor-alkali."],
["Sodium trioxocarbonate(IV) Na2CO3 is produced by:","Solvay process","Haber","Contact","Electrolysis","Used in glass manufacture."],
["Flame test for sodium Na+ is:","Golden yellow","Lilac","Brick red","Apple green","Potassium lilac."],
["Flame test for calcium Ca2+ is:","Brick red","Golden yellow","Lilac","Blue","Barium apple green."],
["Calcium oxide CaO is obtained by heating:","Limestone CaCO3 / sea shells","Gypsum","NaCl","Bauxite","Quicklime."],
["Slaked lime is:","Calcium hydroxide Ca(OH)2","CaO","CaCO3","CaSO4","Limewater is its solution."],
["Cement is made from:","Limestone and clay heated","Sand and Na2CO3","Bauxite","Iron ore","Setting of mortar with water/sand."],
["Aluminium ore is:","Bauxite","Haematite","Cassiterite","Malachite","Purified then electrolysed in cryolite."],
["Aluminium is used for aircraft because:","Light and strong, corrosion resistant","Heavy","Magnetic","Cheap only","Alloy duralumin."],
["Test for Al3+ with NaOH dropwise gives:","White precipitate soluble in excess NaOH","Blue precipitate","Green precipitate","Brown precipitate","Amphoteric hydroxide."],
["Tin ore is:","Cassiterite","Bauxite","Haematite","Galena","Tin used for coating cans."],
["Transition metals characteristics:","Coloured ions, variable oxidation states, complex formation, catalysts","Colourless ions only","One oxidation state","Gases","Fe, Cu, Mn etc."],
["Iron ore haematite is mainly:","Iron(III) oxide Fe2O3","FeS2","FeCO3","Magnetite only Fe3O4","Blast furnace extraction."],
["In blast furnace, reducing agent for iron oxide is:","Carbon monoxide CO","Oxygen","Limestone","Air","Coke burns to CO."],
["Limestone in blast furnace removes:","Silica impurity as slag calcium silicate","Iron","Oxygen","Carbon","Flux."],
["Steel is iron with:","Small controlled carbon content, stronger than cast iron","No carbon","High carbon brittle","Copper","Stainless steel adds chromium/nickel."],
["Test for Fe2+ with NaOH gives:","Green precipitate","Brown precipitate","Blue precipitate","White precipitate","Fe3+ gives brown."],
["Test for Fe3+ with NaOH gives:","Brown/rust precipitate","Green","Blue","White soluble excess","Iron(III) hydroxide."],
["Copper(II) ions Cu2+ colour in solution is:","Blue","Green","Pink","Colourless","CuSO4 blue crystals."],
["Test for Cu2+ with excess ammonia gives:","Deep blue solution","Green precipitate","Brown precipitate","White precipitate","Complex [Cu(NH3)4]2+."],
["Brass is alloy of:","Copper and zinc","Copper and tin","Iron and carbon","Aluminium and copper","Bronze is Cu+Sn."],
["Bronze is alloy of:","Copper and tin","Copper and zinc","Lead and tin","Iron and nickel","Statues, bells."],
["Duralumin is mainly:","Aluminium with copper/magnesium/manganese","Iron carbon","Copper zinc","Lead tin","Aircraft."],
["Soft solder is:","Lead and tin","Copper zinc","Iron carbon","Aluminium copper","Joining metals, low melting."],
["Stainless steel contains iron with:","Chromium and nickel","Copper zinc","Tin lead","Aluminium only","Resists rusting."],
["Extraction method depends on reactivity: very reactive metals by:","Electrolysis","Carbon reduction","Heating alone","Displacement","K Na Ca Mg Al electrolytic."],
["Metals middle series Zn Fe Pb extracted by:","Reduction with carbon/CO","Electrolysis aqueous","Heating alone","No extraction","Below carbon."],
["Gold/silver found native because:","Very unreactive","Very reactive","Light","Magnetic","Bottom of series."],
["Amphoteric metal hydroxide example:","Zn(OH)2 / Al(OH)3 dissolves in excess NaOH","Cu(OH)2","Fe(OH)3","Ca(OH)2","Zincate/aluminate formed."]
].slice(0,20));

/* 14. ORGANIC CHEMISTRY */
add("Organic Chemistry",[
["Carbon is tetravalent and forms chains, property called:","Catenation","Isomerism","Polymerisation","Homologous","Self-linking."],
["General formula of alkanes is:","CnH2n+2","CnH2n","CnH2n-2","CnH2n+1OH","Methane CH4."],
["General formula of alkenes is:","CnH2n","CnH2n+2","CnH2n-2","CnH2n-6","Ethene C2H4."],
["General formula of alkynes is:","CnH2n-2","CnH2n","CnH2n+2","CnHn","Ethyne C2H2."],
["Alkanes undergo mainly:","Substitution reactions","Addition","Polymerisation","Esterification","With chlorine in sunlight."],
["Alkenes undergo mainly:","Addition reactions","Substitution only","Neutralisation","Saponification","Double bond opens."],
["Test for alkene: bromine water / KMnO4:","Decolourised","Stays orange/purple","Turns blue","Precipitate white","Unsaturation test."],
["Ethyne is prepared from:","Calcium carbide + water","Ethanol dehydration","Petroleum cracking only","Methane heating","CaC2 + 2H2O."],
["Isomers have:","Same molecular formula, different structure","Same structure","Different formula","Same properties always","Butane has 2 isomers."],
["Number of structural isomers of butane C4H10 is:","2","3","4","1","n-butane and isobutane."],
["Petroleum fractions separated by:","Fractional distillation","Cracking","Reforming","Polymerisation","Based on boiling points."],
["Cracking converts:","Large alkane molecules to smaller alkenes/alkanes","Alkenes to polymers","Ethanol to ethene","Coal to coke","Increases petrol yield."],
["Octane number measures:","Quality/anti-knock property of petrol","Boiling point","Density","Carbon number only","Higher is better."],
["Benzene formula is:","C6H6","C6H12","C6H14","C7H8","Aromatic ring."],
["Functional group of alkanols is:","-OH hydroxyl","-COOH","-CHO","-NH2","Ethanol CH3CH2OH."],
["Ethanol is produced by:","Fermentation of glucose with yeast / hydration of ethene","Oxidation of ethane","Distillation of petroleum only","Neutralisation","Zymase enzyme, anaerobic."],
["Primary alkanol oxidation gives:","Alkanal then alkanoic acid","Alkanone only","No reaction","Ester","Secondary gives alkanone."],
["Lucas test distinguishes:","Primary secondary tertiary alkanols","Alkanals alkanones","Acids bases","Alkenes alkanes","ZnCl2/HCl turbidity speed."],
["Alkanal functional group is:","-CHO","-CO- in middle","-COOH","-OH","Ethanal CH3CHO."],
["Alkanone functional group is:","Carbonyl C=O within chain","-CHO end","-COOH","-NH2","Propanone."],
["Test distinguishing alkanal from alkanone:","Tollens/Fehling, alkanal positive","Bromine water","Litmus","NaOH","Silver mirror with Tollens."],
["Alkanoic acid functional group is:","-COOH carboxyl","-OH","-CHO","-COO-","Ethanoic acid vinegar."],
["Esterification is alkanoic acid + alkanol gives:","Alkanoate ester + water","Soap","Alkene","Amine","Acid catalyst, fruity smell."],
["Saponification is hydrolysis of fats/oils with alkali to give:","Soap + glycerol","Detergent only","Ester","Ethanol","Soap is sodium/potassium alkanoate."],
["Detergents differ from soaps because they:","Work in hard water, do not form scum","Are natural fats","Form scum","Are insoluble","Synthetic."],
["Amine functional group is:","-NH2 / nitrogen group","-OH","-COOH","-CHO","Primary secondary tertiary."],
["Monosaccharide example is:","Glucose / fructose","Sucrose","Starch","Cellulose","Simple sugar."],
["Disaccharide example is:","Sucrose / maltose / lactose","Glucose","Starch","Cellulose","Hydrolyses to monosaccharides."],
["Polysaccharide example is:","Starch / cellulose","Glucose","Sucrose","Fructose","Many glucose units."],
["Test for reducing sugar glucose:","Fehling/Benedict solution brick-red precipitate on heating","Iodine blue-black","Biuret purple","Bromine decolourised","Iodine tests starch."],
["Test for starch is:","Iodine solution blue-black","Fehling red","Biuret purple","Millon red","Starch-iodine complex."],
["Protein test Biuret gives:","Purple/violet colour","Blue-black","Brick red","Silver mirror","Peptide bonds."],
["Xanthoproteic test for protein with conc HNO3 gives:","Yellow colour","Purple","Red","Blue","Aromatic amino acids."],
["Addition polymerisation example:","Ethene to polythene","Nylon condensation","Protein hydrolysis","Soap making","No small molecule lost."],
["Condensation polymerisation example:","Nylon / polyester, water lost","Polythene","PVC","Rubber vulcanisation only","Small molecule eliminated."],
["Vulcanisation of rubber adds:","Sulphur, heating, cross-links","Oxygen","Carbon black only","Plasticiser","Harder, more elastic."],
["Thermoplastic softens on heating example:","Polythene / PVC","Bakelite","Melamine","Vulcanised rubber","Can be remoulded."],
["Thermosetting plastic example:","Bakelite","Polythene","Polystyrene","PVC","Hardens permanently."],
["Glycerol is:","Trihydric alkanol, propane-1,2,3-triol","Monohydric","Acid","Ester","From saponification."],
["Homologous series members differ by:","CH2 group, same functional group","H2O","CO2","Different functional group","Gradual physical properties."]
].slice(0,20));

/* 15. INDUSTRY AND ASTRONOMICAL CHEMISTRY */
add("Chemistry and Industry, Astronomical Chemistry",[
["Heavy chemicals are produced in:","Large quantities, e.g. H2SO4, NaOH, ammonia","Small quantities drugs","Laboratory only","Fine chemicals","Bulk industry."],
["Fine chemicals example:","Drugs, dyes, perfumes in smaller quantities","Sulphuric acid bulk","Cement","Steel","High value."],
["Raw material for cement industry:","Limestone and clay","Bauxite","Crude oil","Brine","Heated in kiln."],
["Raw material for glass:","Sand silica, Na2CO3, limestone","Clay only","Bauxite","Iron ore","Soda-lime glass."],
["Petrochemical industry raw material is:","Crude oil / natural gas","Limestone","Bauxite","Brine","Plastics, solvents."],
["Biotechnology in industry includes:","Fermentation for ethanol, antibiotics, enzymes","Blast furnace","Electrolysis brine","Cement kiln","Living organisms used."],
["Industry relevance includes:","Jobs, revenue, products, foreign exchange","Pollution only","No benefit","Import only","Also environmental control needed."],
["Solar system consists of:","Sun, planets, moons, asteroids, comets","Earth only","Stars only","Moon only","Sun at centre."],
["Planets in order from sun start:","Mercury, Venus, Earth, Mars","Venus, Mercury, Earth","Earth, Mars, Venus","Mars, Earth, Venus","Then Jupiter Saturn Uranus Neptune."],
["Smallest planet is:","Mercury","Mars","Venus","Neptune","Also closest to sun."],
["Farthest planet from sun is:","Neptune","Uranus","Saturn","Pluto as dwarf","Neptune eighth planet."],
["Natural satellite of earth is:","Moon","Sun","Mars","ISS","Artificial satellites man-made."],
["Largest planet is:","Jupiter","Saturn","Neptune","Earth","Gas giant."],
["Earth segment solid crust is:","Lithosphere","Hydrosphere","Atmosphere","Biosphere only","Rocks and soil."],
["Hydrosphere is:","Water bodies oceans rivers lakes","Air","Crust","Living things","Earth water."],
["Atmosphere is:","Gaseous envelope around earth","Crust","Oceans","Core","Nitrogen oxygen etc."],
["Composition of earth crust most abundant element is:","Oxygen, then silicon","Iron","Aluminium","Carbon","Silicates abundant."],
["Planet known as red planet is:","Mars","Venus","Jupiter","Mercury","Iron oxide surface."],
["Hottest planet due greenhouse is:","Venus","Mercury","Mars","Jupiter","Thick CO2 atmosphere."],
["Chemical industry based on brine produces:","NaOH, chlorine, hydrogen, Na2CO3 related","Cement","Glass only","Steel","Chlor-alkali and Solvay."]
]);

Object.assign(notes,{
"Oxidation and Reduction (Redox)":`
<h3>Oxidation and Reduction (Redox)</h3>
<p><b>OIL RIG:</b> Oxidation Is Loss of electrons, Reduction Is Gain. Also oxidation is gain of oxygen, loss of hydrogen, increase in oxidation number. Reduction is opposite.</p>
<p><b>Oxidising agent</b> gains electrons, is itself reduced, oxidises another: acidified KMnO4 purple to colourless, K2Cr2O7 orange to green, concentrated HNO3, chlorine, oxygen. <b>Reducing agent</b> loses electrons, is itself oxidised: H2S, SO2, CO, H2, reactive metals, Fe2+.</p>
<h4>Oxidation numbers</h4>
<ul>
<li>Free element 0, simple ion equals charge, O usually -2 (peroxide -1), H usually +1 (hydride -1), sum in compound 0, sum in ion equals charge.</li>
<li>Examples Mn in KMnO4 +7, Cr in K2Cr2O7 +6, S in H2SO4 +6, N in NH3 -3.</li>
<li>IUPAC naming uses oxidation number: iron(II) chloride FeCl2, iron(III) chloride FeCl3, copper(II) tetraoxosulphate(VI).</li>
</ul>
<p>Redox equations balanced by electron transfer or oxidation number change, half equations show electrons. Disproportionation: same element oxidised and reduced, e.g. Cl2 + alkali.</p>
`,
"Electrolysis and Electrochemical Cells":`
<h3>Electrolysis and Electrochemical Cells</h3>
<p>Electrolytes conduct when molten/aqueous and decompose, ions mobile. Non-electrolytes sugar/ethanol no ions. Cations to cathode negative, anions to anode positive. <b>An Ox, Red Cat:</b> oxidation at anode, reduction at cathode.</p>
<h4>Products and discharge factors</h4>
<p>Factors: position in electrochemical series, concentration, nature of electrode. Dilute H2SO4 gives H2 cathode O2 anode. Aqueous CuSO4 inert electrodes Cu cathode O2 anode. Concentrated NaCl Cl2 anode, dilute NaCl O2 anode, both H2 cathode NaOH left. Fused NaCl Na cathode Cl2 anode. Aqueous CuCl2 Cu and Cl2.</p>
<h4>Faraday laws</h4>
<ul>
<li>Q = It coulombs, 1 faraday = 96500 C = 1 mol electrons.</li>
<li>Mass deposited proportional to charge and to molar mass/charge on ion. Cu2+ needs 2F per mol, Al3+ needs 3F, Ag+ needs 1F.</li>
</ul>
<p>Uses: extraction Al, Na, purification copper (impure anode, pure cathode), electroplating object as cathode, production Cl2, NaOH, H2, O2. Electrochemical series K Ca Na Mg Al Zn Fe Sn Pb H Cu Hg Ag Au, reactivity decreases down. Galvanic cells convert chemical to electrical, salt bridge completes circuit. Corrosion needs oxygen and water, prevented by painting, galvanising zinc, tin plating, grease, cathodic/sacrificial protection.</p>
`,
"Energy Changes":`
<h3>Energy Changes</h3>
<p>Exothermic releases heat, delta H negative, temperature rises: combustion, neutralisation, dissolving NaOH, Na + water. Endothermic absorbs heat, delta H positive, temperature falls: dissolving NH4Cl, photosynthesis, thermal decomposition. Bond breaking endothermic, bond making exothermic, overall sign decides.</p>
<p><b>Entropy S</b> is disorder: gas > liquid > solid, increases on dissolving, mixing gases, evaporation, decomposition producing gas. <b>Gibbs:</b> delta G = delta H - T delta S. Delta G negative spontaneous, positive non-spontaneous, zero equilibrium. Hess law enthalpy depends only on start and finish, not route. Standard combustion, formation, neutralisation about -57 kJ/mol for strong acid/alkali. Activation energy minimum for reaction, catalyst lowers it, energy profile shows reactants/products level difference.</p>
`,
"Rates of Reaction and Chemical Equilibrium":`
<h3>Rates of Reaction and Chemical Equilibrium</h3>
<h4>Rate factors</h4>
<ul>
<li>Temperature up: particles faster, more collisions with activation energy.</li>
<li>Concentration/pressure up: more frequent collisions.</li>
<li>Surface area up: powder faster than lumps.</li>
<li>Catalyst lowers activation energy, unchanged: MnO2 for H2O2/KClO3, iron Haber, V2O5 Contact, nickel hydrogenation.</li>
<li>Light: H2+Cl2, halogenation alkanes.</li>
</ul>
<p>Rate curves steep at start, flatten when reactant finished. Collision theory needs enough energy and correct orientation.</p>
<h4>Equilibrium</h4>
<p>Reversible reactions reach dynamic equilibrium forward rate = reverse rate, concentrations constant not necessarily equal. Le Chatelier: system opposes change. Pressure increase favours fewer gas moles, temperature increase favours endothermic direction, concentration change shifts to consume added substance, catalyst does not shift position only speeds attainment, Kc changes only with temperature. Haber N2+3H2 <=> 2NH3 compromise 450C 200 atm iron, Contact 2SO2+O2 <=> 2SO3.</p>
`,
"Non-metals and their Compounds":`
<h3>Non-metals and their Compounds</h3>
<ul>
<li><b>Hydrogen:</b> Zn + dilute acid lab, water gas/cracking industrial, pop test, reducing agent, fuel, Haber, margarine hydrogenation.</li>
<li><b>Chlorine/HCl:</b> electrolysis brine industrial, greenish-yellow, bleaches by oxidation when moist, sterilises water, PVC/insecticides. Cl- test AgNO3/HNO3 white precipitate. HCl from NaCl + conc H2SO4.</li>
<li><b>Oxygen/water:</b> H2O2/MnO2 lab, liquid air industrial, glowing splint relights, ozone absorbs UV. Oxides acidic/basic/amphoteric/neutral. Hard water temporary hydrogen carbonate removed boiling, permanent sulphate/chloride removed washing soda/ion exchange/distillation. Efflorescence loses water of crystallisation, deliquescence absorbs moisture dissolves, hygroscopic absorbs moisture.</li>
<li><b>Sulphur:</b> rhombic/monoclinic allotropes, SO2 reducing pungent dichromate orange to green, H2SO4 Contact process V2O5, conc acid dehydrating/oxidising, sulphate test BaCl2 white precipitate, H2S rotten eggs precipitating agent.</li>
<li><b>Nitrogen:</b> liquid air, ammonia Haber iron 450C 200 atm, NH4+ test warm NaOH NH3 turns moist red litmus blue, HNO3 Ostwald oxidation ammonia, nitrate brown ring test, nitrogen cycle.</li>
<li><b>Carbon:</b> diamond hard giant covalent, graphite soft conducting lubricant, CO2 limewater milky fire extinguisher/photosynthesis, CO poisonous binds haemoglobin incomplete combustion, coal/coke/synthesis gas.</li>
</ul>
`,
"Metals and their Compounds":`
<h3>Metals and their Compounds</h3>
<p>Metals conduct, malleable, ductile, lustrous, form positive ions and basic oxides. Extraction by reactivity: K to Al electrolysis, Zn to Pb carbon/CO reduction, Cu/Hg/Ag/Au heating/native. Flame tests Na golden yellow, K lilac, Ca brick red, Ba apple green, Cu blue-green.</p>
<ul>
<li><b>Sodium:</b> NaOH electrolysis brine, Na2CO3 Solvay for glass, NaCl seawater.</li>
<li><b>Calcium:</b> CaCO3 limestone heated to CaO quicklime, Ca(OH)2 slaked lime, cement limestone+clay, mortar setting.</li>
<li><b>Aluminium:</b> bauxite purified, electrolysis in molten cryolite, light strong aircraft, amphoteric oxide/hydroxide.</li>
<li><b>Tin:</b> cassiterite ore, coating cans. <b>Transition metals:</b> coloured ions, variable oxidation states, complexes, catalysts.</li>
<li><b>Iron:</b> haematite Fe2O3 blast furnace coke/CO reducing, limestone flux removes silica slag, cast iron/wrought iron/steel, steel stronger, stainless Cr/Ni. Fe2+ green precipitate NaOH, Fe3+ brown.</li>
<li><b>Copper:</b> blue Cu2+, deep blue excess ammonia, CuSO4 preparation, electrical wires.</li>
<li><b>Alloys:</b> brass Cu/Zn, bronze Cu/Sn, duralumin Al/Cu/Mg/Mn, soft solder Pb/Sn, stainless steel Fe/Cr/Ni, type metal, permalloy, alnico. Alloys generally stronger/harder than pure metals.</li>
</ul>
`,
"Organic Chemistry":`
<h3>Organic Chemistry</h3>
<p>Carbon tetravalent, catenation forms chains/rings, homologous series same functional group differ CH2, gradual physical properties similar chemical. Empirical/molecular formula, structural/geometric isomerism up to C6.</p>
<ul>
<li><b>Alkanes CnH2n+2</b> saturated substitution sunlight. Petroleum fractional distillation, cracking large to small, reforming, octane number petrol quality.</li>
<li><b>Alkenes CnH2n</b> addition, bromine/KMnO4 decolourised, polymerisation polythene/synthetic rubber. <b>Alkynes CnH2n-2</b> ethyne from CaC2+water, terminal alkyne test ammoniacal AgNO3/CuCl.</li>
<li><b>Benzene C6H6</b> aromatic ring, substitution rather than addition, solvents, dyes, drugs.</li>
<li><b>Alkanols -OH</b> primary/secondary/tertiary, ethanol fermentation yeast anaerobic or hydration ethene, Lucas test, oxidation primary to alkanal/acid secondary to alkanone tertiary resistant, glycerol trihydric.</li>
<li><b>Alkanals -CHO</b> Tollens silver mirror Fehling red, <b>alkanones C=O</b> negative. <b>Alkanoic acids -COOH</b> neutralisation esterification. <b>Alkanoates esters</b> fruity, fats/oils, saponification soap+glycerol, detergents work hard water no scum, margarine hydrogenation nickel.</li>
<li><b>Amines -NH2</b> primary secondary tertiary basic. <b>Carbohydrates</b> mono glucose/fructose, di sucrose/maltose, poly starch/cellulose, Fehling reducing sugar, iodine starch blue-black, conc H2SO4 dehydrates to carbon.</li>
<li><b>Proteins</b> amino acids peptide bonds, hydrolysis, Biuret purple, Millon, xanthoproteic yellow, ninhydrin, enzymes biological catalysts. <b>Polymers</b> addition polythene/PVC, condensation nylon/polyester, natural/synthetic rubber vulcanisation sulphur, thermoplastic remouldable, thermosetting bakelite permanent.</li>
</ul>
`,
"Chemistry and Industry, Astronomical Chemistry":`
<h3>Chemistry and Industry, Astronomical Chemistry</h3>
<p>Chemical industries classified by products and scale: heavy/bulk chemicals H2SO4, NaOH, ammonia, cement, steel produced large quantity; fine chemicals drugs, dyes, perfumes smaller quantity high value. Raw materials: limestone/clay cement, sand/Na2CO3/limestone glass, bauxite aluminium, brine chlor-alkali/Solvay, crude oil petrochemicals/plastics, iron ore steel, air nitrogen/oxygen, sulphur H2SO4. Relevance jobs, revenue, essential products, foreign exchange, but pollution must be controlled. Biotechnology fermentation ethanol/antibiotics/enzymes.</p>
<h4>Astronomical chemistry</h4>
<p>Solar system sun centre, planets Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune, moons satellites, asteroids comets. Mercury smallest and closest, Neptune farthest, Jupiter largest, Venus hottest greenhouse, Mars red. Earth segments atmosphere gases, hydrosphere water, lithosphere solid crust rocks/soil, biosphere living. Crust most abundant oxygen then silicon, aluminium, iron.</p>
`
});