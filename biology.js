
(function(){
const questions=[];
function add(topic,rows){
 rows.forEach(function(r,i){
  let opts=[r[1],r[2],r[3],r[4]];
  const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));
  questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});
 });
}

/* 1. LIVING ORGANISMS AND THE CELL */
add("Living Organisms and the Cell",[
["Which is NOT a characteristic of living things?","Rust formation","Respiration","Excretion","Reproduction","Rust is a chemical change, not a life process."],
["The basic structural and functional unit of life is the:","Cell","Tissue","Organ","System","All organisms are made of cells."],
["The part of the cell that controls its activities is the:","Nucleus","Ribosome","Vacuole","Cell wall","The nucleus contains DNA and controls the cell."],
["Energy is released in the cell mainly in the:","Mitochondrion","Chloroplast","Golgi body","Nucleolus","Mitochondria are the site of respiration."],
["Photosynthesis takes place in the:","Chloroplast","Mitochondrion","Ribosome","Lysosome","Chloroplasts contain chlorophyll."],
["Protein synthesis occurs at the:","Ribosome","Vacuole","Cell membrane","Cytoplasm only","Ribosomes make proteins."],
["Which structure is present in plant cells but absent in animal cells?","Cell wall","Nucleus","Cytoplasm","Cell membrane","Plant cells have a cellulose cell wall."],
["The selectively permeable boundary of the cell is the:","Cell membrane","Cell wall","Nuclear membrane","Tonoplast only","It controls what enters and leaves."],
["A large central vacuole is typical of:","Mature plant cells","Animal cells","Bacteria","Red blood cells","It keeps the plant cell turgid."],
["Euglena and Paramecium are examples of organisation at the level of:","Cell","Tissue","Organ","System","They are unicellular organisms."],
["A group of similar cells performing the same function is a:","Tissue","Organ","System","Organism","Example: epithelial tissue."],
["Which is the correct order of organisation?","Cell, tissue, organ, system, organism","Tissue, cell, organ, organism, system","Organ, cell, tissue, system, organism","Cell, organ, tissue, system, organism","Complexity increases in that order."],
["The jelly-like substance in which organelles lie is the:","Cytoplasm","Cell sap","Protoplasm wall","Nucleoplasm","Cytoplasm fills the cell."],
["Which organelle packages and modifies substances for secretion?","Golgi body","Ribosome","Mitochondrion","Chloroplast","Golgi body packages materials."],
["Lysosomes are known for containing:","Digestive enzymes","Chlorophyll","DNA only","Starch","They break down worn-out parts."],
["Movement of molecules from high to low concentration is:","Diffusion","Osmosis","Active transport","Plasmolysis","Diffusion needs no energy."],
["Osmosis is movement of:","Water across a semi-permeable membrane","Salt only","Air into leaves","Food in the gut","Water moves to the more concentrated solution."],
["A plant cell in concentrated salt solution becomes:","Plasmolysed","Turgid","Burst","Photosynthetic","Water leaves, membrane pulls from wall."],
["Active transport differs from diffusion because it:","Needs energy","Needs light","Only occurs in plants","Moves water only","It moves substances against the gradient."],
["Which cell has no nucleus when mature?","Mammalian red blood cell","White blood cell","Root hair cell","Palisade cell","This leaves more room for haemoglobin."]
]);

/* 2. CLASSIFICATION: MONERA TO PLANTAE */
add("Classification: Monera, Protista, Fungi and Plants",[
["Bacteria belong to the kingdom:","Monera","Protista","Fungi","Plantae","Monera are prokaryotes."],
["A prokaryote is an organism that:","Has no true nucleus","Has many nuclei","Has chloroplasts","Cannot move","Its DNA is not enclosed in a nucleus."],
["Blue-green algae are grouped with:","Bacteria in Monera","Fungi","Mosses","Ferns","They are photosynthetic prokaryotes."],
["Amoeba moves by means of:","Pseudopodia","Flagella","Cilia","Tentacles","False feet flow out."],
["Paramecium moves using:","Cilia","Pseudopodia","Flagella","Legs","Hair-like cilia beat."],
["Euglena moves using a:","Flagellum","Cilium","Pseudopodium","Foot","A whip-like flagellum."],
["Euglena is plant-like because it has:","Chloroplasts","A cell wall of cellulose","Roots","Seeds","It can photosynthesise."],
["Rhizopus and mushroom belong to:","Fungi","Monera","Protista","Plantae","Fungi feed saprophytically."],
["Fungi obtain food by:","Saprophytic nutrition","Photosynthesis","Hunting","Chemosynthesis only","They digest dead matter externally."],
["The body of a fungus is made of threads called:","Hyphae","Roots","Stems","Rhizoids only","A mass of hyphae is a mycelium."],
["Spirogyra is an example of:","Thallophyta (algae)","Bryophyta","Pteridophyta","Spermatophyta","Simple plant body, no true roots."],
["Mosses belong to:","Bryophyta","Thallophyta","Pteridophyta","Gymnospermae","Mosses need moist places."],
["Ferns belong to:","Pteridophyta","Bryophyta","Thallophyta","Angiospermae","Ferns reproduce by spores."],
["Plants that produce seeds are:","Spermatophyta","Bryophyta","Pteridophyta","Thallophyta","Seed plants are most advanced."],
["Gymnosperms differ from angiosperms because their seeds are:","Naked, not in fruits","Inside fruits","Produced by spores","Without embryos","Example: conifers."],
["Maize is a:","Monocotyledon","Dicotyledon","Gymnosperm","Fern","One seed leaf, parallel veins."],
["Water leaf is a:","Dicotyledon","Monocotyledon","Moss","Alga","Two seed leaves, net veins."],
["A plant that completes its life cycle in one season is an:","Annual","Biennial","Perennial","Epiphyte","Example: maize."],
["A plant living for many years is a:","Perennial","Annual","Biennial","Parasite","Example: mango tree."],
["The trend from algae to flowering plants shows increasing:","Structural complexity and independence from water","Dependence on water","Simplicity","Size only","Land plants evolved water-saving features."]
]);

/* 3. ANIMALIA AND ADAPTATIONS */
add("Animalia and Adaptations",[
["Hydra belongs to:","Coelenterata","Platyhelminthes","Annelida","Arthropoda","Hydra is a coelenterate."],
["Taenia (tapeworm) is a:","Flatworm","Roundworm","Segmented worm","Mollusc","Platyhelminthes are flatworms."],
["Earthworm belongs to:","Annelida","Nematoda","Mollusca","Arthropoda","Annelids are segmented worms."],
["Which animal is an arthropod?","Cockroach","Snail","Earthworm","Hydra","Arthropods have jointed legs and exoskeleton."],
["Snail belongs to:","Mollusca","Arthropoda","Annelida","Coelenterata","Soft body, often a shell."],
["Animals with backbones are:","Vertebrates","Invertebrates","Arthropods","Molluscs","Fish, amphibians, reptiles, birds, mammals."],
["Cartilaginous fish include:","Sharks","Tilapia","Catfish","Mackerel","Their skeleton is cartilage."],
["Frogs and toads belong to:","Amphibia","Reptilia","Pisces","Mammalia","They live partly in water."],
["Lizards and snakes belong to:","Reptilia","Amphibia","Aves","Mammalia","Dry scaly skin, lay shelled eggs."],
["A feature of birds only is:","Feathers","Warm blood","Beak in all animals","Four limbs","Feathers are unique to birds."],
["Mammals are distinguished by:","Hair and mammary glands","Scales","Feathers","Gills","They suckle their young."],
["Countershading in fish helps in:","Camouflage","Swimming fast","Breathing","Reproduction","Dark above, light below hides them."],
["Warning colouration in some organisms serves to:","Warn predators they are poisonous or distasteful","Attract mates only","Absorb heat","Hide completely","Bright colours advertise danger."],
["In a termite colony, the caste that reproduces is the:","Queen and king","Workers","Soldiers","Nymphs only","Workers feed, soldiers defend."],
["Basking in lizards helps to:","Raise body temperature","Hide from predators","Digest food only","Attract mates only","Lizards are cold-blooded."],
["Hibernation is:","Sleeping through cold unfavourable season","Sleeping in dry season","Migration","Moulting","Aestivation is the dry-season one."],
["Aestivation occurs during:","Hot dry unfavourable conditions","Cold winter","Rainy season","Night only","Example: lungfish, snails."],
["The long proboscis of a butterfly is adapted for:","Sucking nectar","Piercing skin","Chewing leaves","Catching prey","Mosquito pierces; butterfly sucks nectar."],
["Spines on cactus help to:","Reduce water loss and protect the plant","Absorb water","Photosynthesise faster","Attract insects","Leaves reduced to spines save water."],
["The red head of male Agama lizard is for:","Securing mates / display","Camouflage","Warning poison","Temperature control only","Display attracts females."]
]);

/* 4. PLANT STRUCTURE AND NUTRITION */
add("Plant Structure, Nutrition and Photosynthesis",[
["Water and mineral salts are absorbed mainly by:","Root hairs","Leaves","Stem","Flowers","Root hairs increase surface area."],
["Xylem transports:","Water and mineral salts upward","Manufactured food","Hormones only","Oxygen","From roots to leaves."],
["Phloem transports:","Manufactured food","Water upward only","Mineral salts from soil","Air","Translocation of food."],
["The supporting tissue with thickened corners in stems is:","Collenchyma","Sclerenchyma","Xylem vessel","Phloem","Collenchyma gives flexible support."],
["Dead supporting cells with thick lignified walls are:","Sclerenchyma","Collenchyma","Parenchyma","Epidermis","Sclerenchyma gives rigid support."],
["Photosynthesis requires:","Light, carbon dioxide, water and chlorophyll","Oxygen and glucose","Nitrogen and light only","Darkness and water","All four are necessary."],
["The gas released in photosynthesis is:","Oxygen","Carbon dioxide","Nitrogen","Hydrogen","From splitting water."],
["The first stable product stored in leaves is tested as:","Starch","Protein","Oil","Glucose only","Iodine test shows starch."],
["Light reaction of photosynthesis produces:","ATP and NADPH and oxygen","Glucose only","Starch only","Carbon dioxide","Used in dark reaction."],
["Dark reaction mainly:","Fixes carbon dioxide into carbohydrate","Splits water","Releases oxygen","Needs direct light","It uses ATP from light reaction."],
["To destarch a plant before an experiment, keep it in:","Darkness for 24-48 hours","Bright light","Water","A fridge","It uses up stored starch."],
["Iodine solution turns blue-black with:","Starch","Glucose","Protein","Oil","Standard starch test."],
["Chemosynthesis is carried out by some:","Bacteria using chemical energy","Green plants","Fungi","Animals","No light needed."],
["Nitrogen is needed by plants mainly for making:","Proteins","Starch","Cell walls","Chlorophyll only","Nitrogen deficiency: yellow leaves, stunted growth."],
["Yellowing of older leaves suggests deficiency of:","Nitrogen","Phosphorus","Potassium","Iron only","Nitrogen is mobile in plant."],
["Poor root growth and purple leaves suggest lack of:","Phosphorus","Nitrogen","Magnesium","Calcium","Phosphorus for roots and energy transfer."],
["Scorched leaf edges suggest lack of:","Potassium","Nitrogen","Sulphur","Boron","Potassium regulates water and enzymes."],
["Magnesium is needed because it is part of:","Chlorophyll","Protein","DNA only","Cell wall","Without it leaves yellow."],
["A parasitic plant example is:","Loranthus (mistletoe)","Sundew","Rhizopus","Spirogyra","It taps host plant."],
["Sundew is a:","Carnivorous plant","Parasite","Saprophyte","Autotroph only","It traps insects for nitrogen."]
]);

/* 5. ANIMAL NUTRITION AND DIGESTION */
add("Animal Nutrition and Digestion",[
["Animals feeding on solid food taken into the body are:","Holozoic","Saprophytic","Parasitic","Autotrophic","Man and sheep are holozoic."],
["Tapeworm feeding in the intestine is:","Parasitic","Holozoic","Saprophytic","Carnivorous plant","It absorbs digested food."],
["Benedict's solution heated with reducing sugar gives:","Brick-red precipitate","Blue-black colour","Purple colour","Milky emulsion","Glucose is a reducing sugar."],
["Biuret test detects:","Protein","Starch","Oil","Reducing sugar","Purple/violet colour."],
["Sudan III / ethanol emulsion test detects:","Fats and oils","Protein","Starch","Vitamin C","Milky white emulsion."],
["Lack of vitamin C causes:","Scurvy","Rickets","Night blindness","Beriberi","Bleeding gums."],
["Lack of vitamin D causes:","Rickets","Scurvy","Kwashiorkor","Anaemia","Soft weak bones."],
["Kwashiorkor is caused by lack of:","Protein","Vitamin A","Iron","Carbohydrate only","Swollen belly, reddish hair."],
["Night blindness results from lack of vitamin:","A","B","C","D","Vitamin A for retina."],
["Iron is needed for formation of:","Haemoglobin","Bones only","Enzymes only","Hormones","Lack causes anaemia."],
["Teeth for cutting food are:","Incisors","Canines","Premolars","Molars","Front chisel-shaped teeth."],
["Canines are mainly for:","Tearing food","Grinding","Cutting","Crushing only","Pointed teeth."],
["Molars are adapted for:","Grinding food","Cutting","Tearing","Holding prey only","Broad flat surfaces."],
["The hard outer covering of a tooth crown is:","Enamel","Dentine","Pulp","Cement","Hardest substance in body."],
["Digestion of starch begins in the:","Mouth","Stomach","Ileum","Oesophagus","Salivary amylase (ptyalin)."],
["Pepsin in the stomach digests:","Proteins","Starch","Fats","Cellulose","In acidic medium."],
["Bile is produced by the:","Liver","Gall bladder","Pancreas","Stomach","Gall bladder only stores bile."],
["Bile helps fat digestion by:","Emulsifying fats","Digesting protein","Neutralising acid only","Making enzymes","Increases surface area for lipase."],
["Most absorption of digested food occurs in the:","Ileum","Stomach","Colon","Duodenum only","Villi increase surface area."],
["Villi are adapted for absorption by having:","Large surface area and rich blood supply","Thick walls","No blood vessels","Mucus only","Thin walls, capillaries and lacteals."]
]);

/* 6. TRANSPORT */
add("Transport in Plants and Animals",[
["Large organisms need transport systems because diffusion alone is:","Too slow over long distances","Too fast","Impossible in water","Only for gases","Distance makes diffusion inadequate."],
["The chamber of the heart with thickest wall is the:","Left ventricle","Right ventricle","Left atrium","Right atrium","It pumps to whole body."],
["Blood returning from lungs enters the heart through the:","Pulmonary vein","Pulmonary artery","Aorta","Vena cava","Pulmonary vein carries oxygenated blood."],
["The pulmonary artery carries:","Deoxygenated blood to lungs","Oxygenated blood to body","Blood from liver","Blood to kidneys","Exception: artery with deoxygenated blood."],
["The largest artery is the:","Aorta","Pulmonary artery","Renal artery","Hepatic artery","Leaves left ventricle."],
["Hepatic portal vein carries blood from:","Intestine to liver","Liver to heart","Kidney to liver","Lungs to heart","Rich in absorbed food."],
["Arteries have thick walls because blood in them is under:","High pressure","Low pressure","No pressure","Gravity only","They carry blood away from heart."],
["Veins have valves to:","Prevent backflow of blood","Increase pressure","Filter blood","Make blood cells","Pressure in veins is low."],
["Capillaries are suited for exchange because their walls are:","One cell thick","Very thick","Muscular","Valved","Short diffusion distance."],
["Red blood cells carry oxygen using:","Haemoglobin","Plasma","Platelets","Fibrin","Forms oxyhaemoglobin."],
["Blood clotting involves:","Platelets and fibrin","Red cells only","Plasma proteins only","White cells","Fibrin mesh traps cells."],
["White blood cells mainly:","Defend against disease","Carry oxygen","Clot blood","Carry food","Phagocytosis and antibodies."],
["Plasma transports:","Dissolved food, hormones, urea and heat","Only oxygen","Only cells","Only platelets","Liquid part of blood."],
["Lymph differs from blood in having:","No red blood cells","More red cells","No white cells","Platelets only","It drains tissue fluid."],
["Transpiration is loss of water vapour mainly through:","Stomata of leaves","Roots","Stem bark only","Flowers","Creates transpiration pull."],
["Transpiration pull helps to:","Draw water up xylem","Push food down phloem","Open stomata","Absorb minerals only","Cohesion of water column."],
["Root pressure is caused by:","Osmosis into root cells","Transpiration","Photosynthesis","Gravity","Pushes water up a little."],
["A plant cell full of water pressing on wall is:","Turgid","Plasmolysed","Flaccid","Dead","Turgidity supports herbaceous plants."],
["Open circulatory system is found in:","Insects","Man","Fish","Earthworm","Blood bathes organs directly."],
["In plants, manufactured food moves by:","Translocation in phloem","Transpiration","Root pressure","Diffusion only","From leaves to storage organs."]
]);

/* 7. RESPIRATION AND EXCRETION */
add("Respiration and Excretion",[
["Aerobic respiration equation uses glucose and oxygen to produce:","Carbon dioxide, water and energy","Lactic acid only","Alcohol and carbon dioxide","Oxygen and glucose","Complete breakdown releases much energy."],
["Anaerobic respiration in yeast produces:","Alcohol and carbon dioxide","Lactic acid","Water and oxygen","Glucose","Fermentation."],
["Anaerobic respiration in muscles produces:","Lactic acid","Alcohol","Carbon dioxide only","Urea","Causes muscle fatigue."],
["Glycolysis occurs in the:","Cytoplasm","Mitochondrion","Nucleus","Chloroplast","First stage, no oxygen needed."],
["Krebs cycle occurs in the:","Mitochondrion","Cytoplasm","Ribosome","Vacuole","Releases much ATP."],
["The energy currency of the cell is:","ATP","DNA","Glucose","Enzyme","Adenosine triphosphate."],
["Fish exchange gases through:","Gills","Lungs","Skin only","Tracheae","Water flows over gill filaments."],
["Insects exchange gases through:","Tracheae and spiracles","Gills","Lungs","Body surface only","Air tubes reach tissues."],
["Earthworm exchanges gases through:","Moist body surface","Gills","Lungs","Tracheae","Skin must stay moist."],
["In plants, gaseous exchange occurs through:","Stomata and lenticels","Roots only","Xylem","Phloem","Stomata in leaves, lenticels in stem."],
["Stomata open when guard cells become:","Turgid","Flaccid","Plasmolysed","Dead","Turgid guard cells bend apart."],
["Excretion is removal of:","Metabolic waste products","Undigested food","Excess water only","Dead cells only","Egestion removes undigested food."],
["Contractile vacuole is excretory/osmoregulatory in:","Amoeba/Paramecium","Earthworm","Insect","Man","Expels excess water."],
["Flame cells are found in:","Flatworms (Planaria)","Earthworm","Insects","Fish","Excretory structures."],
["Nephridia are excretory organs of:","Earthworm","Insect","Man","Hydra","Segmental tubules."],
["Malpighian tubules are found in:","Insects","Earthworm","Flatworms","Mammals","Open into gut."],
["The functional unit of the kidney is the:","Nephron","Neuron","Alveolus","Villus","Filtration and reabsorption."],
["Ultrafiltration in kidney occurs in the:","Glomerulus/Bowman's capsule","Loop of Henle","Collecting duct","Ureter","High pressure forces filtrate out."],
["Urea is formed in the:","Liver","Kidney","Spleen","Pancreas","From excess amino acids."],
["Excretory products of plants include:","Oxygen, resins, gums and tannins","Urea and sweat","Faeces","Urine","Some are economically useful."]
]);

const notes={
"Living Organisms and the Cell":`
<h3>Living Organisms and the Cell</h3>
<p>Living things carry out life processes often remembered as <b>MR NIGER D</b>: Movement, Respiration, Nutrition, Irritability (sensitivity), Growth, Excretion, Reproduction and Death. A car moves and uses fuel, but it does not grow, reproduce or excrete metabolic waste, so it is not alive.</p>
<h4>The cell</h4>
<ul>
<li><b>Nucleus:</b> contains DNA, controls cell activities and inheritance.</li>
<li><b>Cytoplasm:</b> jelly-like medium where many reactions occur.</li>
<li><b>Cell membrane:</b> selectively permeable, controls entry and exit.</li>
<li><b>Mitochondrion:</b> respiration and energy (ATP) release.</li>
<li><b>Ribosome:</b> protein synthesis.</li>
<li><b>Golgi body:</b> modifies and packages substances.</li>
<li><b>Lysosome:</b> digestive enzymes, breaks down worn parts.</li>
</ul>
<p><b>Plant cells</b> additionally have a cellulose <b>cell wall</b>, <b>chloroplasts</b> for photosynthesis and a large central <b>vacuole</b> that keeps the cell turgid. Animal cells have none of these three in that form, though they may have small temporary vacuoles.</p>
<h4>Levels of organisation</h4>
<p>Cell (Euglena, Paramecium) → Tissue (epithelial tissue) → Organ (leaf, onion bulb, heart) → System (digestive, reproductive) → Organism. JAMB loves asking you to arrange these or give examples.</p>
<h4>Movement of substances</h4>
<ul>
<li><b>Diffusion:</b> molecules from high to low concentration, no energy.</li>
<li><b>Osmosis:</b> water across a semi-permeable membrane from dilute to concentrated solution.</li>
<li><b>Active transport:</b> against concentration gradient, needs energy.</li>
</ul>
<div class="trap"><b>Trap:</b> A plant cell in strong salt solution loses water and becomes <b>plasmolysed</b>; in pure water it becomes <b>turgid</b> but does not burst because of the cell wall. An animal cell in pure water can burst.</div>
`,
"Classification: Monera, Protista, Fungi and Plants":`
<h3>Classification: Monera, Protista, Fungi and Plants</h3>
<p>The syllabus traces increasing complexity: <b>Monera → Protista → Fungi → Plantae → Animalia</b>, and within plants from water-dependent algae to seed plants fully adapted to land.</p>
<ul>
<li><b>Monera:</b> prokaryotes, no true nucleus. Bacteria and blue-green algae.</li>
<li><b>Protista:</b> mostly unicellular eukaryotes. Amoeba (pseudopodia), Paramecium (cilia), Euglena (flagellum, has chloroplasts).</li>
<li><b>Fungi:</b> Rhizopus, mushroom, yeast. No chlorophyll, saprophytic, body of hyphae forming mycelium, reproduce by spores (yeast also buds).</li>
</ul>
<h4>Plant groups in order</h4>
<ol>
<li><b>Thallophyta:</b> algae e.g. Spirogyra. No true roots, stem or leaves.</li>
<li><b>Bryophyta:</b> mosses and liverworts. Small, need moist places, no true vascular tissue.</li>
<li><b>Pteridophyta:</b> ferns. True roots/stem/leaves and vascular tissue, but reproduce by spores and need water for fertilisation.</li>
<li><b>Spermatophyta:</b> seed plants. <b>Gymnosperms</b> (conifers, cycads) have naked seeds; <b>angiosperms</b> have seeds inside fruits and are divided into <b>monocots</b> (maize: one seed leaf, parallel veins, fibrous roots) and <b>dicots</b> (water leaf, bean: two seed leaves, net veins, tap root).</li>
</ol>
<p>Plants by life span: <b>annuals</b> one season (maize), <b>biennials</b> two seasons, <b>perennials</b> many years (mango).</p>
<div class="example"><b>Key idea:</b> Each step reduces dependence on water for reproduction, from algae living in water to seeds that can survive dry land.</div>
`,
"Animalia and Adaptations":`
<h3>Animalia and Adaptations</h3>
<h4>Invertebrates in order</h4>
<ul>
<li><b>Coelenterata:</b> Hydra, jellyfish. Tentacles with stinging cells.</li>
<li><b>Platyhelminthes:</b> flatworms e.g. Taenia (tapeworm), Planaria.</li>
<li><b>Nematoda:</b> roundworms e.g. Ascaris.</li>
<li><b>Annelida:</b> segmented worms e.g. earthworm, leech.</li>
<li><b>Arthropoda:</b> jointed legs, exoskeleton of chitin. Insects (mosquito, cockroach, bee), spiders, crabs.</li>
<li><b>Mollusca:</b> soft body, often shell. Snail.</li>
</ul>
<h4>Vertebrates</h4>
<p><b>Pisces</b> (fish: cartilaginous like shark, bony like tilapia) → <b>Amphibia</b> (frog, toad) → <b>Reptilia</b> (lizard, snake, turtle) → <b>Aves</b> (birds, feathers) → <b>Mammalia</b> (hair, mammary glands, warm-blooded).</p>
<h4>Adaptations</h4>
<ul>
<li><b>Adaptive colouration:</b> camouflage (stick insect, countershading in fish) and warning colouration (bright colours advertising poison).</li>
<li><b>Obtaining food:</b> beaks and legs of birds; mosquito piercing proboscis vs butterfly sucking proboscis.</li>
<li><b>Protection:</b> spines, shells, stinging cells, mimicry.</li>
<li><b>Securing mates:</b> red head of male Agama, feather display in birds.</li>
<li><b>Temperature:</b> basking in lizards, feathers/hair insulation, hibernation (cold season), aestivation (hot dry season).</li>
<li><b>Conserving water:</b> cactus spines, scales, thick cuticle.</li>
<li><b>Social animals:</b> termite castes: queen/king reproduce, workers feed and build, soldiers defend.</li>
</ul>
<div class="trap"><b>Trap:</b> Hibernation = cold season. Aestivation = hot, dry season. JAMB swaps them.</div>
`,
"Plant Structure, Nutrition and Photosynthesis":`
<h3>Plant Structure, Nutrition and Photosynthesis</h3>
<h4>Internal structure</h4>
<ul>
<li><b>Root:</b> root hairs absorb water and minerals; xylem in centre.</li>
<li><b>Stem:</b> vascular bundles carry water up (xylem) and food (phloem); collenchyma and sclerenchyma give support.</li>
<li><b>Leaf:</b> palisade cells packed with chloroplasts for photosynthesis; spongy cells with air spaces; stomata between guard cells for gas exchange.</li>
</ul>
<h4>Modes of nutrition</h4>
<p><b>Autotrophic:</b> making own food, by photosynthesis (green plants) or chemosynthesis (some bacteria using chemical energy). <b>Heterotrophic:</b> holozoic (man, sheep), parasitic (tapeworm, Loranthus), saprophytic (Rhizopus, mushroom), carnivorous plants (sundew, bladderwort trap insects for nitrogen).</p>
<h4>Photosynthesis</h4>
<p>Carbon dioxide + water, using light energy trapped by chlorophyll, produce glucose and oxygen. <b>Light reaction</b> splits water, releases oxygen and makes ATP/NADPH. <b>Dark reaction</b> uses that energy to fix carbon dioxide into carbohydrate. Experiments: destarch plant in darkness, test leaf with iodine (blue-black = starch), variegated leaf shows chlorophyll is needed, soda lime absorbs CO2 to show it is needed.</p>
<h4>Mineral nutrition</h4>
<ul>
<li><b>Macronutrients:</b> nitrogen, phosphorus, potassium, magnesium, calcium, sulphur (needed in large amounts).</li>
<li><b>Micronutrients:</b> iron, zinc, boron, copper (trace amounts).</li>
<li>Nitrogen lack: stunted, yellow older leaves. Phosphorus lack: poor roots, purple leaves. Potassium lack: scorched leaf edges. Magnesium lack: yellowing between veins because it is part of chlorophyll.</li>
</ul>
`,
"Animal Nutrition and Digestion":`
<h3>Animal Nutrition and Digestion</h3>
<h4>Classes of food</h4>
<ul>
<li><b>Carbohydrates:</b> energy. <b>Proteins:</b> growth and repair. <b>Fats/oils:</b> energy store and insulation. <b>Vitamins and minerals:</b> protection and regulation. <b>Water:</b> solvent and transport. <b>Roughage:</b> aids gut movement.</li>
<li>Deficiencies: vitamin A night blindness, B beriberi, C scurvy, D rickets; protein kwashiorkor; iron anaemia; iodine goitre.</li>
</ul>
<h4>Food tests</h4>
<ul>
<li>Starch + iodine → blue-black.</li>
<li>Reducing sugar + Benedict's, heat → brick-red precipitate.</li>
<li>Protein + Biuret → purple.</li>
<li>Fat/oil + ethanol then water → milky emulsion; Sudan III → red staining.</li>
</ul>
<h4>Teeth</h4>
<p>Incisors cut, canines tear, premolars and molars grind. Crown covered by enamel, then dentine, pulp with nerves and blood vessels in centre. Dental formulae differ: man, sheep (no upper incisors/canines, diastema gap) and dog (large canines).</p>
<h4>Alimentary canal</h4>
<p>Mouth (salivary amylase on starch) → oesophagus (peristalsis) → stomach (pepsin on protein in acid, churns food) → duodenum (bile from liver stored in gall bladder emulsifies fat; pancreatic juice) → ileum (final digestion, absorption through villi into blood capillaries and lacteals) → colon (water absorption) → rectum and anus (egestion). Assimilation is use of absorbed food in cells. Enzymes are specific, work best at optimum temperature and pH, and are denatured by extremes.</p>
<div class="trap"><b>Trap:</b> Bile is made in the <b>liver</b>, only stored in the gall bladder. Bile has no enzyme; it emulsifies fat.</div>
`,
"Transport in Plants and Animals":`
<h3>Transport in Plants and Animals</h3>
<p>Small organisms rely on diffusion. Large organisms need transport because diffusion is too slow over long distances and surface area to volume ratio is small.</p>
<h4>Mammalian circulation</h4>
<ul>
<li>Heart: right side receives deoxygenated blood and pumps to lungs; left side receives oxygenated blood and pumps to body. Left ventricle wall is thickest.</li>
<li><b>Arteries:</b> away from heart, thick muscular walls, high pressure, no valves (except at heart). <b>Veins:</b> towards heart, thinner walls, valves prevent backflow. <b>Capillaries:</b> one cell thick for exchange.</li>
<li>Exceptions: <b>pulmonary artery</b> carries deoxygenated blood; <b>pulmonary vein</b> carries oxygenated blood. <b>Hepatic portal vein:</b> intestine to liver. <b>Aorta:</b> main artery to body. <b>Renal artery/vein:</b> to/from kidney.</li>
</ul>
<h4>Blood</h4>
<p>Plasma carries dissolved food, hormones, urea, heat and carbon dioxide. Red cells carry oxygen as oxyhaemoglobin. White cells defend by phagocytosis and antibodies. Platelets help clotting with fibrin. Lymph has no red cells and drains tissue fluid back to blood.</p>
<h4>Plant transport</h4>
<p><b>Xylem:</b> water and minerals up, driven by transpiration pull, cohesion and root pressure. <b>Phloem:</b> manufactured food by translocation to growing and storage parts. Diffusion, osmosis, plasmolysis, turgidity and active transport move substances cell to cell. Insects have an open circulatory system where blood bathes organs directly.</p>
`,
"Respiration and Excretion":`
<h3>Respiration and Excretion</h3>
<h4>Respiration</h4>
<p><b>Aerobic:</b> glucose + oxygen → carbon dioxide + water + much energy. Stages: glycolysis in cytoplasm, then Krebs cycle in mitochondrion, producing ATP. <b>Anaerobic:</b> in yeast, glucose → alcohol + carbon dioxide (fermentation, used in brewing and baking); in muscles, glucose → lactic acid, causing fatigue, with little energy.</p>
<h4>Gaseous exchange surfaces</h4>
<ul>
<li>Body surface: earthworm, Amoeba (must be moist, thin, large area).</li>
<li>Gills: fish. Tracheae and spiracles: insects. Lungs: mammals, birds, reptiles.</li>
<li>Plants: stomata in leaves (open when guard cells turgid), lenticels in stems, root hairs.</li>
</ul>
<p>All exchange surfaces are thin, moist, have large surface area and good blood supply or ventilation.</p>
<h4>Excretion</h4>
<ul>
<li>Contractile vacuole: Amoeba/Paramecium. Flame cells: flatworms. Nephridia: earthworm. Malpighian tubules: insects. Kidney: mammals.</li>
<li>Kidney nephron: ultrafiltration in glomerulus/Bowman's capsule, selective reabsorption of glucose, water and salts, then urine to ureter, bladder, urethra. Urea is made in liver from excess amino acids.</li>
<li>Lungs excrete carbon dioxide and water vapour; skin excretes sweat (water, salts, little urea).</li>
<li>Plant excretory products: oxygen, carbon dioxide, tannins, resins, gums, alkaloids, some economically useful.</li>
</ul>
<div class="trap"><b>Trap:</b> Excretion removes metabolic waste. Egestion removes undigested food (faeces) and is not excretion.</div>
`
};

registerSubject("Biology",{
  topics:["Living Organisms and the Cell","Classification: Monera, Protista, Fungi and Plants","Animalia and Adaptations","Plant Structure, Nutrition and Photosynthesis","Animal Nutrition and Digestion","Transport in Plants and Animals","Respiration and Excretion","Support and Movement","Reproduction","Growth and Germination","Coordination and Homeostasis","Ecology","Soil, Humans and the Environment","Heredity and Variation","Biotechnology and Evolution"],
 notes:notes,
 questions:questions
});
})();


/* 8. SUPPORT AND MOVEMENT */
add("Support and Movement",[
["Movement of a plant part in response to light is:","Phototropism","Geotropism","Hydrotropism","Thigmotropism","Photo means light."],
["Roots growing downwards show:","Positive geotropism","Negative geotropism","Phototropism","Nastic movement","Geo means gravity."],
["Shoots growing upwards show:","Negative geotropism","Positive geotropism","Hydrotropism","Thigmotropism","Away from gravity."],
["Response of roots to water is:","Hydrotropism","Phototropism","Geotropism","Chemotropism only","Hydro means water."],
["Tendrils coiling round a support is response to:","Touch (thigmotropism)","Light","Gravity","Water","Thigmo means touch."],
["The hormone controlling tropisms is:","Auxin","Insulin","Adrenaline","Thyroxine","Auxin causes unequal growth."],
["In a shoot lit from one side, auxin accumulates on the:","Shaded side","Lit side","Tip only","Root","Shaded side grows faster, shoot bends to light."],
["Nastic movement differs from tropic movement because it is:","Not directional, e.g. Mimosa leaf folding","Always towards light","Slow growth only","In roots only","Direction does not depend on stimulus direction."],
["An exoskeleton is found in:","Insects and crabs","Man","Fish","Earthworm","Hard outer covering of chitin."],
["Chitin is the material of:","Arthropod exoskeleton","Bone","Cartilage","Plant cell wall","Cellulose is plant cell wall."],
["Cartilage is found in:","Ear pinna and joints","Skull only","Teeth","Nails","Flexible supporting tissue."],
["The skeleton protects the brain by the:","Cranium (skull)","Rib cage","Pelvis","Vertebral column","Ribs protect heart and lungs."],
["Ribs and sternum protect the:","Heart and lungs","Brain","Kidneys only","Liver only","Thoracic cage."],
["A joint allowing movement in one plane only is:","Hinge joint","Ball and socket","Pivot joint","Fixed joint","Elbow and knee are hinges."],
["Ball and socket joint is found at the:","Shoulder and hip","Elbow","Knee","Skull","Allows movement in all directions."],
["Pivot joint allows:","Rotation, e.g. neck","No movement","Hinge movement","Gliding only","Atlas and axis vertebrae."],
["Fixed (immovable) joints occur in the:","Skull bones","Shoulder","Hip","Elbow","Sutures of cranium."],
["Muscles move bones by:","Contracting and pulling","Pushing bones","Expanding only","Relaxing only","Muscles only pull, so they work in pairs."],
["Biceps and triceps are:","Antagonistic muscles","Same muscle","Ligaments","Tendons","One contracts while other relaxes."],
["Ligaments connect:","Bone to bone","Muscle to bone","Muscle to muscle","Skin to bone","Tendons connect muscle to bone."]
]);

/* 9. REPRODUCTION */
add("Reproduction",[
["Binary fission occurs in:","Amoeba and Paramecium","Yeast","Hydra","Spirogyra only","One cell splits into two."],
["Budding occurs in:","Yeast and Hydra","Amoeba","Earthworm","Maize","Small outgrowth detaches."],
["Vegetative propagation by stem tuber occurs in:","Irish potato","Yam only","Onion","Ginger","Yam is stem tuber too; onion is bulb."],
["Onion propagates vegetatively by:","Bulb","Tuber","Rhizome","Runner","Fleshy leaves store food."],
["Ginger propagates by:","Rhizome","Bulb","Corm","Sucker","Underground horizontal stem."],
["Artificial vegetative propagation includes:","Grafting, budding and layering","Pollination","Fertilisation","Seed dispersal","Used in agriculture."],
["The male part of a flower is the:","Stamen","Carpel","Petal","Sepal","Anther and filament."],
["Pollen grains are produced in the:","Anther","Ovary","Stigma","Style","Male gametes in pollen."],
["The female part of a flower is the:","Carpel (pistil)","Stamen","Petal","Receptacle","Stigma, style and ovary."],
["Ovules are contained in the:","Ovary","Anther","Stigma","Filament","Ovule becomes seed after fertilisation."],
["Transfer of pollen from anther to stigma is:","Pollination","Fertilisation","Germination","Dispersal","Fertilisation is fusion of gametes."],
["Cross pollination is transfer of pollen to stigma of:","Another flower of same species","Same flower","Different species","Same anther","Increases variation."],
["An advantage of cross pollination is:","Healthier, more varied offspring","Faster only","No insects needed","Identical offspring","Variation aids survival."],
["Wind-pollinated flowers usually have:","Small dull flowers, feathery stigma, light pollen","Bright petals and nectar","Sweet scent","Large sticky pollen only","Insect-pollinated are bright with nectar."],
["After fertilisation, the ovary develops into the:","Fruit","Seed","Flower","Embryo","Ovule becomes seed."],
["Sperm cells are produced in the:","Testes","Prostate","Penis","Scrotum wall","In seminiferous tubules."],
["Ova are produced in the:","Ovaries","Uterus","Fallopian tube","Vagina","Released at ovulation."],
["Fertilisation in mammals normally occurs in the:","Fallopian tube (oviduct)","Uterus","Ovary","Vagina","Zygote then implants in uterus."],
["The placenta functions to:","Exchange materials between mother and foetus","Produce sperm","Store urine","Make hormones only","Food, oxygen in; waste out."],
["In vitro fertilisation (IVF) means fertilisation:","Outside the body in laboratory","In uterus","In ovary","By injection into blood","Embryo later implanted."]
]);

/* 10. GROWTH AND GERMINATION */
add("Growth and Germination",[
["Growth is best defined as:","Permanent increase in size and dry mass","Increase in water only","Movement","Cell division only","Irreversible increase."],
["Conditions necessary for germination are:","Water, oxygen and suitable temperature","Light, soil and fertiliser","Carbon dioxide and light","Darkness and cold","Light is not needed for most seeds."],
["Water is needed in germination to:","Activate enzymes and soften seed coat","Photosynthesise","Make chlorophyll","Cool seed","Enzymes digest stored food."],
["Oxygen is needed in germination for:","Respiration to release energy","Photosynthesis","Pollination","Dispersal","Growing embryo needs energy."],
["In epigeal germination, the cotyledons are:","Carried above ground","Left underground","Eaten","Turned into roots","Example: bean."],
["In hypogeal germination, cotyledons:","Remain underground","Come above ground","Become leaves","Fall off immediately","Example: maize."],
["The part of embryo that grows into shoot is:","Plumule","Radicle","Cotyledon","Testa","Radicle forms root."],
["The part of embryo that grows into root is:","Radicle","Plumule","Hilum","Micropyle","First to emerge."],
["Stored food in maize seed is mainly in the:","Endosperm","Cotyledon","Testa","Plumule","Maize is endospermic."],
["Stored food in bean seed is in the:","Cotyledons","Endosperm","Testa","Radicle","Bean is non-endospermic."],
["The seed coat is called:","Testa","Hilum","Micropyle","Pericarp","Protects embryo."],
["The small pore in seed coat for water entry is:","Micropyle","Hilum","Testa","Radicle","Near hilum."],
["Growth in plants occurs mainly at:","Tips of roots and shoots (meristems)","Old stem only","Leaves only","Flowers","Apical meristems."],
["Auxins promote:","Cell elongation","Fruit ripening only","Leaf fall","Seed dormancy","Gibberellins also promote growth."],
["Gibberellin mainly promotes:","Stem elongation and seed germination","Root hairs","Flower colour","Fruit ripening","Breaks dormancy."],
["Ethylene promotes:","Fruit ripening","Cell division","Root growth","Pollination","Gas hormone."],
["Cytokinin promotes:","Cell division","Fruit ripening","Leaf fall","Stem elongation only","Cyto means cell."],
["A sigmoid growth curve shows:","Slow, rapid, then slow growth","Constant growth","No growth","Growth then death only","Typical for organisms."],
["Dormancy in seeds helps them to:","Survive unfavourable conditions","Germinate faster","Photosynthesise","Disperse","Wait for right conditions."],
["Vivipary in mangrove means seeds:","Germinate while still on parent plant","Need fire","Are dispersed by wind","Have no embryo","Adaptation to swampy habitat."]
]);

/* 11. COORDINATION AND HOMEOSTASIS */
add("Coordination and Homeostasis",[
["The central nervous system consists of:","Brain and spinal cord","Nerves only","Brain only","Sense organs","Peripheral is nerves outside."],
["The part of brain controlling balance and coordination is:","Cerebellum","Cerebrum","Medulla","Hypothalamus","Cerebrum is thinking/memory."],
["Medulla oblongata controls:","Breathing and heartbeat","Balance","Sight","Memory","Involuntary actions."],
["A reflex action is:","Rapid automatic response to stimulus","Slow voluntary action","Learned action only","Hormonal action","Example knee jerk, blinking."],
["Correct reflex arc order is:","Receptor, sensory neuron, relay, motor neuron, effector","Effector, motor, receptor, sensory","Sensory, effector, motor, receptor","Motor, sensory, receptor, effector","Stimulus to response pathway."],
["Conditioned reflex example is:","Salivating at sight of food / riding bicycle","Knee jerk","Blinking","Withdrawal from hot object","Learned response."],
["Impulses travel across synapse by:","Chemical transmitter","Electricity only","Blood","Hormones in blood","Neurotransmitter diffuses."],
["Light-sensitive cells in eye are in the:","Retina","Cornea","Iris","Lens","Rods and cones."],
["Rods are for vision in:","Dim light","Bright colour","Detail only","Distance","Cones for colour/bright."],
["Short sight (myopia) is corrected with:","Concave lens","Convex lens","Cylindrical lens","No lens","Image forms before retina."],
["Long sight (hypermetropia) is corrected with:","Convex lens","Concave lens","Flat lens","Tinted lens","Image would form behind retina."],
["The ear structure for balance is:","Semicircular canals","Cochlea","Eardrum","Ossicles","Cochlea is for hearing."],
["Taste buds are located mainly on:","Tongue","Nose","Skin","Palate only","Sweet, sour, salt, bitter, umami."],
["Pituitary gland is called master gland because it:","Controls other endocrine glands","Is largest","Makes insulin","Is in neck","At base of brain."],
["Insulin is produced by:","Pancreas","Liver","Thyroid","Adrenal","Lowers blood glucose."],
["Lack of insulin causes:","Diabetes mellitus","Goitre","Dwarfism","Gigantism","High blood sugar."],
["Thyroxine from thyroid controls:","Metabolic rate","Blood sugar","Water balance only","Growth of bones only","Iodine needed; lack causes goitre."],
["Adrenaline prepares body for:","Emergency (fight or flight)","Sleep","Digestion","Growth","Increases heartbeat."],
["Homeostasis is maintenance of:","Constant internal environment","Body size","Food intake","Movement","Temperature, water, sugar etc."],
["When body is too hot, sweating and vasodilation help to:","Lose heat","Gain heat","Conserve water","Raise temperature","Blood vessels widen near skin."]
]);

/* 12. ECOLOGY */
add("Ecology",[
["Abiotic factors include:","Temperature, rainfall, light and soil","Predators and prey","Competition","Disease only","Non-living factors."],
["Biotic factors include:","Predation, competition and disease","Rainfall","Temperature","pH","Living factors."],
["Secchi disc is used to measure:","Turbidity / light penetration in water","Rainfall","Wind speed","Soil pH","How clear water is."],
["Mutualism is association where:","Both organisms benefit","One benefits, other harmed","One benefits, other unaffected","Both harmed","Example legume and Rhizobium."],
["Commensalism is where:","One benefits, other neither helped nor harmed","Both benefit","One harmed","Both harmed","Example remora and shark."],
["Parasitism is where:","Parasite benefits, host harmed","Both benefit","Host benefits","Neither affected","Tapeworm in man."],
["In a food chain, green plants are:","Producers","Primary consumers","Secondary consumers","Decomposers","They make food."],
["Herbivores are:","Primary consumers","Producers","Tertiary consumers","Decomposers","Eat producers."],
["Energy decreases along food chain because much is:","Lost as heat, respiration and waste","Created","Stored in sun","Recycled fully","Only about 10% transferred."],
["Decomposers include:","Bacteria and fungi","Lions","Grasses","Earthworms only","Break down dead matter."],
["Nitrogen-fixing bacteria in legume root nodules are:","Rhizobium","Nitrobacter","Azotobacter only in soil","Denitrifying bacteria","Convert nitrogen to nitrates."],
["Denitrifying bacteria convert nitrates to:","Nitrogen gas","Ammonia","Proteins","Nitrites only","Return nitrogen to air."],
["Carbon dioxide is removed from air mainly by:","Photosynthesis","Respiration","Combustion","Decay","Returned by respiration/burning."],
["Tropical rainforest in Nigeria is found in the:","South (coastal)","Far north","Sudan savanna","Desert","High rainfall, tall trees."],
["Guinea savanna is characterised by:","Tall grasses and scattered trees","Dense forest","Desert sand","Mangrove","Middle belt of Nigeria."],
["Sudan savanna has:","Short grasses, few trees, low rainfall","Tall forest","Swamps","Snow","Northern Nigeria."],
["Population density is:","Number of organisms per unit area","Total population","Birth rate","Death rate","Density = number/area."],
["Intra-specific competition is competition:","Within same species","Between different species","With environment","For mates only","Inter-specific is between species."],
["Primary succession starts on:","Bare surface with no soil/life, e.g. rock","Abandoned farmland","Burnt forest","Flooded land","Secondary starts where life existed."],
["Climax community is:","Stable final stage of succession","First stage","Pioneer species","Bare rock","In balance with environment."]
]);

/* 13. SOIL, HUMANS AND ENVIRONMENT */
add("Soil, Humans and the Environment",[
["Soil best for farming is:","Loamy soil","Sandy soil","Clayey soil","Laterite","Balanced water and air."],
["Sandy soil has:","Large particles, high porosity, low water retention","Small particles, waterlogged","High humus","High capillarity","Water drains quickly."],
["Clayey soil has:","Small particles, high water retention, poor aeration","Large particles","Low capillarity","No humus always","Easily waterlogged."],
["Humus improves soil by:","Adding nutrients and improving structure","Making it sandy","Removing water","Killing organisms","Decayed organic matter."],
["Leaching is:","Washing out of soil nutrients by water","Soil erosion by wind","Adding fertiliser","Compaction","Heavy rain causes it."],
["Crop rotation helps to:","Maintain soil fertility and break pest cycles","Exhaust soil","Increase erosion","Remove humus","Legumes add nitrogen."],
["Malaria is caused by:","Plasmodium, transmitted by female Anopheles mosquito","Bacteria in water","Virus in air","Tsetse fly","Vector is mosquito."],
["Cholera is mainly spread through:","Contaminated water and food","Mosquito bite","Air droplets only","Sexual contact","Causes severe diarrhoea."],
["Tuberculosis mainly affects the:","Lungs","Liver","Kidney","Skin","Spread by droplets."],
["Schistosomiasis (bilharzia) vector/intermediate host is:","Freshwater snail","Mosquito","Tsetse fly","Housefly","Blood fluke."],
["Onchocerciasis (river blindness) is transmitted by:","Blackfly","Mosquito","Snail","Tick","Near fast rivers."],
["AIDS is caused by:","HIV virus","Bacteria","Fungus","Protozoan","Attacks immune system."],
["Vaccination works by stimulating production of:","Antibodies / immunity","Red blood cells","Enzymes","Hormones","Memory cells respond faster."],
["Drug abuse is:","Use of drugs in harmful/non-medical way","Taking prescribed medicine","Vaccination","Eating balanced diet","Leads to addiction."],
["Air pollution can cause:","Acid rain and respiratory diseases","Soil fertility","More rainfall always","Clean water","Sulphur dioxide etc."],
["Oil spillage mainly pollutes:","Water and soil, killing aquatic life","Air only","Ozone","Noise","Common in Niger Delta."],
["Conservation means:","Wise use and protection of natural resources","Destroying forests","Hunting all animals","Using resources without limit","For future generations."],
["Game reserves and national parks help to:","Protect wildlife and habitats","Increase poaching","Clear forests","Mine minerals","Example Yankari, Cross River."],
["Sewage disposal prevents spread of:","Water-borne diseases like cholera and typhoid","Malaria only","Air diseases","Genetic diseases","Sanitation is key."],
["【entity-WHO¦canonical_name=WHO】 is concerned with:","World health","World trade","Weather","Food agriculture only","World Health Organization."]
]);

/* 14. HEREDITY AND VARIATION */
add("Heredity and Variation",[
["Continuous variation example is:","Height and weight","Blood group","Tongue rolling","Fingerprint type","Range of values, bell curve."],
["Discontinuous variation example is:","Blood group","Height","Weight","Skin shade range","Distinct categories."],
["Fingerprints are used in:","Crime detection / identification","Blood transfusion","Paternity only","Marriage counselling","Unique to individual."],
["Ability to taste PTC is an example of:","Physiological variation","Morphological only","Continuous variation","Environmental variation","Genetically controlled."],
["Universal donor blood group is:","O","AB","A","B","O can give to all (mainly O negative)."],
["Universal recipient is:","AB","O","A","B","AB can receive from all."],
["A person with blood group A has antigens:","A on red cells","B","AB","None","Antibodies anti-B in plasma."],
["Heritable characters are passed through:","Genes on chromosomes","Environment only","Learning","Injuries","DNA in gametes."],
["Chromosomes are made mainly of:","DNA and protein","RNA only","Fat","Carbohydrate","Genes are sections of DNA."],
["Human body cells have chromosome number:","46 (23 pairs)","23","44","48","Gametes have 23."],
["Sex of a child is determined by:","Father's sperm (X or Y)","Mother's ovum","Environment","Mother's blood group","Mother always gives X."],
["A cross between Tt and Tt gives ratio:","3 tall : 1 short (phenotype)","1:1","All tall","All short","Genotype 1TT:2Tt:1tt."],
["Test cross is crossing with:","Homozygous recessive","Homozygous dominant","Heterozygote","Same phenotype","Reveals genotype."],
["Sickle cell anaemia is caused by:","Abnormal haemoglobin gene (HbS)","Lack of iron","Virus","Vitamin deficiency","HbSS suffers, HbAS carrier."],
["Sex-linked characters include:","Colour blindness and haemophilia","Height","Blood group","Tongue rolling","Genes on X chromosome."],
["Colour blindness is more common in males because:","They have only one X chromosome","They have two X","Y carries gene","Environment","One recessive gene shows."],
["Inbreeding can lead to:","Increased homozygosity and harmful recessive traits","More variation","Hybrid vigour","No effect","Outbreeding gives hybrid vigour."],
["Rhesus factor problem occurs when mother is Rh- and baby is:","Rh+","Rh-","O group","AB group","Antibodies attack baby's blood."],
["Genetic counselling helps couples know risk of:","Inherited diseases in children","Infectious disease","Accidents","Blood pressure only","E.g. sickle cell."],
["Mutation is:","Sudden change in gene/chromosome","Normal growth","Crossing over only","Fertilisation","Source of new variation."]
]);

/* 15. BIOTECHNOLOGY AND EVOLUTION */
add("Biotechnology and Evolution",[
["Biotechnology is use of:","Living organisms/cells to make useful products","Machines only","Chemicals only","Fossils","In agriculture, medicine, food."],
["Recombinant DNA technology is used to produce:","Insulin","Penicillin only","Alcohol","Bread","Bacteria make human insulin."],
["Genetically modified crops can be made to:","Resist pests and increase yield","Grow without water always","Never need soil","Produce seeds only","GMOs debated for safety."],
["Yeast in baking produces carbon dioxide which:","Makes dough rise","Kills bacteria","Adds protein","Colours bread","Fermentation."],
["Lamarck's theory is based on:","Inheritance of acquired characteristics","Natural selection","Mutation","Genetic drift","Use and disuse of organs."],
["Darwin's theory is based on:","Natural selection / survival of fittest","Acquired characteristics","Use and disuse","Spontaneous generation","Variation + competition."],
["Lamarck explained giraffe long neck by:","Stretching to reach leaves, passed to offspring","Natural selection of long-necked variants","Mutation","Migration","Darwin: longer necks survived."],
["Evidence for evolution includes:","Fossil records","Only myths","Present species only","Weather","Transitional forms in rocks."],
["Homologous structures are:","Same origin, different function, e.g. bat wing and human arm","Same function, different origin","Useless organs","Fossils only","Show common ancestry."],
["Analogous structures are:","Same function, different origin, e.g. bird and insect wing","Same origin","Vestigial","Homologous","Convergent evolution."],
["Vestigial organs are:","Reduced organs with little/no function, e.g. appendix","Large organs","New organs","Fossils","Evidence of evolution."],
["Comparative embryology shows:","Similar embryos in vertebrates","Adult differences only","No relation","Plant evolution","Common ancestry."],
["Evolution is:","Gradual change in organisms over long time","Sudden creation","Individual growth","Migration","Leads to diversity."],
["Natural selection acts on:","Variation within population","Acquired traits only","All individuals equally","Environment only","Favourable traits increase."],
["Industrial melanism in peppered moth shows:","Natural selection by predation","Lamarckism","Mutation only","No evolution","Dark moths survived in polluted areas."],
["Antibiotic resistance in bacteria is example of:","Natural selection","Lamarck acquired trait","No variation","Spontaneous generation","Resistant bacteria survive."],
["Fossils are mainly found in:","Sedimentary rocks","Igneous rocks","Metamorphic only","Soil surface","Layers preserve remains."],
["Archaeopteryx is transitional between:","Reptiles and birds","Fish and amphibians","Apes and man","Plants and animals","Feathers plus teeth/claws."],
["Gene therapy aims to:","Correct defective genes to treat disease","Make GM crops","Clone animals","Produce insulin only","Insert normal gene."],
["Biosafety concerns about GMOs include:","Effects on health and environment","Too much yield only","Colour","Taste only","Need regulation."]
]);

Object.assign(notes,{
"Support and Movement":`
<h3>Support and Movement</h3>
<h4>Plant movements</h4>
<ul>
<li><b>Tropic movements</b> are directional growth responses: phototropism (light), geotropism (gravity), hydrotropism (water), thigmotropism (touch).</li>
<li><b>Auxin</b> causes tropisms. In a shoot, auxin moves to shaded side, that side elongates faster, shoot bends towards light. In roots, high auxin inhibits growth, so root bends downwards.</li>
<li><b>Nastic movements</b> are non-directional, e.g. Mimosa pudica leaf folding when touched, opening/closing of flowers. <b>Tactic movements</b> are movement of whole organism towards/away from stimulus, e.g. Euglena to light.</li>
</ul>
<h4>Support in plants and animals</h4>
<p>Plants: turgidity, collenchyma, sclerenchyma, xylem. Animals: hydrostatic skeleton (earthworm), exoskeleton of chitin (arthropods, also prevents water loss but limits growth, moulting needed), endoskeleton of cartilage and bone (vertebrates).</p>
<h4>Mammalian skeleton and joints</h4>
<p>Functions: support, protection (cranium-brain, ribs-heart/lungs), movement with muscles, production of blood cells in bone marrow, mineral store. Joints: fixed (skull), hinge (elbow, knee, one plane), ball and socket (shoulder, hip, all directions), pivot (neck rotation), gliding (wrist). Ligaments join bone to bone; tendons join muscle to bone; cartilage reduces friction. Muscles work in antagonistic pairs because they can only pull.</p>
`,
"Reproduction":`
<h3>Reproduction</h3>
<h4>Asexual reproduction</h4>
<p>One parent, offspring identical, no gametes: binary fission (Amoeba, Paramecium, bacteria), budding (yeast, Hydra), spore formation (Rhizopus, ferns), vegetative propagation. Natural vegetative: bulb (onion), corm (cocoyam), rhizome (ginger), stem tuber (Irish potato, yam), runner (strawberry, grass), sucker (pineapple, banana). Artificial: cutting, grafting, budding, layering, used to preserve good varieties and mature faster.</p>
<h4>Sexual reproduction in flowering plants</h4>
<p>Stamen (anther makes pollen, filament) is male; carpel (stigma receives pollen, style, ovary containing ovules) is female. Pollination is transfer of pollen to stigma; fertilisation is fusion of male gamete with egg in ovule. After fertilisation ovule becomes seed, ovary becomes fruit. Cross pollination gives variation and healthier offspring; self pollination preserves characters but can weaken. Insect-pollinated flowers: bright, scented, nectar, sticky pollen. Wind-pollinated: small dull, feathery stigma, light abundant pollen, anthers hang out.</p>
<h4>Mammals</h4>
<p>Testes produce sperm and testosterone; ovaries produce ova, oestrogen and progesterone. Fertilisation in fallopian tube, implantation in uterus, placenta exchanges food/oxygen/waste and produces hormones, umbilical cord connects foetus. Mother's health, nutrition and drugs affect embryo. Modern methods: IVF, contraception/birth control.</p>
`,
"Growth and Germination":`
<h3>Growth and Germination</h3>
<p>Growth is permanent increase in size and dry mass by cell division, enlargement and differentiation. In plants growth is at meristems (root and shoot tips) and continues throughout life; in animals growth is all over body and stops at maturity. Growth curve is sigmoid: slow lag, rapid log, slow stationary.</p>
<h4>Germination</h4>
<p>Conditions: <b>water</b> (activates enzymes, softens testa), <b>oxygen</b> (respiration for energy), <b>suitable temperature</b> (enzyme action). Light is not required for most seeds. Radicle emerges first forming root, plumule forms shoot. <b>Epigeal</b>: cotyledons carried above ground (bean). <b>Hypogeal</b>: cotyledons remain underground (maize). Food stored in cotyledons (bean, non-endospermic) or endosperm (maize). Seed parts: testa, hilum, micropyle, embryo.</p>
<h4>Plant hormones</h4>
<ul>
<li><b>Auxin:</b> cell elongation, tropisms, root initiation.</li>
<li><b>Gibberellin:</b> stem elongation, breaks seed dormancy.</li>
<li><b>Cytokinin:</b> cell division.</li>
<li><b>Ethylene:</b> fruit ripening, leaf abscission.</li>
<li><b>Abscisic acid:</b> dormancy, stomatal closing.</li>
</ul>
`,
"Coordination and Homeostasis":`
<h3>Coordination and Homeostasis</h3>
<h4>Nervous system</h4>
<p>CNS = brain + spinal cord. Cerebrum: thought, memory, voluntary actions. Cerebellum: balance and coordination. Medulla: breathing, heartbeat, blood pressure. Hypothalamus: temperature, hunger, thirst. Peripheral nerves carry impulses; sensory neurons to CNS, motor neurons to effectors. Synapse transmission is chemical.</p>
<p><b>Reflex action:</b> rapid, automatic, protective. Arc: receptor → sensory neuron → relay neuron in spinal cord → motor neuron → effector. Examples knee jerk, blinking, withdrawal. Conditioned reflexes are learned: salivation, cycling, swimming.</p>
<h4>Sense organs</h4>
<ul>
<li>Eye: cornea/lens focus, iris controls pupil, retina rods (dim light) and cones (colour). Myopia corrected by concave lens, hypermetropia by convex.</li>
<li>Ear: cochlea hearing, semicircular canals balance.</li>
<li>Skin touch/temperature/pain, nose smell (olfactory), tongue taste.</li>
</ul>
<h4>Hormones and homeostasis</h4>
<p>Pituitary (master, growth hormone), thyroid (thyroxine, metabolic rate, needs iodine), parathyroid (calcium), adrenal (adrenaline, emergency), pancreas (insulin lowers glucose, glucagon raises it), gonads (sex hormones). Homeostasis keeps internal environment constant: temperature (sweating, vasodilation when hot; shivering, vasoconstriction when cold), blood sugar (insulin/glucagon), water/salt (kidney, ADH).</p>
<div class="trap"><b>Trap:</b> Nervous control is fast and short-lived; hormonal control is slower and longer-lasting, carried by blood.</div>
`,
"Ecology":`
<h3>Ecology</h3>
<p>Ecology is study of organisms in relation to environment. <b>Abiotic factors:</b> temperature, rainfall, light, humidity, wind, altitude, salinity, turbidity, pH, soil (edaphic). Measured with thermometer, rain gauge, secchi disc (turbidity), anemometer (wind), hygrometer (humidity). <b>Biotic factors:</b> predation, competition, disease, parasitism.</p>
<h4>Interactions</h4>
<ul>
<li>Mutualism both benefit (legume-Rhizobium, flower-insect).</li>
<li>Commensalism one benefits, other unaffected.</li>
<li>Parasitism parasite benefits, host harmed. Predation predator kills prey. Competition for limited resources, intra-specific (same species, more intense) and inter-specific.</li>
</ul>
<h4>Energy flow and cycles</h4>
<p>Producers → primary consumers (herbivores) → secondary → tertiary. Food webs are interlinked chains. Energy lost as heat/respiration/waste at each level, so chains are short. Carbon cycle: photosynthesis removes CO2, respiration/combustion/decay return it, excess causes global warming. Nitrogen cycle: nitrogen fixation by Rhizobium/lightning, nitrifying bacteria make nitrates, plants absorb, animals eat plants, decomposers return ammonia, denitrifying bacteria return nitrogen gas. Water cycle links evaporation, condensation, precipitation, transpiration.</p>
<h4>Habitats, biomes, population, succession</h4>
<p>Aquatic habitats ponds, streams, mangrove swamps; terrestrial savanna, forest, burrows. Nigerian biomes south to north: tropical rainforest, Guinea savanna, Sudan savanna, Sahel/desert, montane highlands (Obudu, Jos, Mambilla). Population density = number per unit area. Overcrowding leads to competition, disease, food shortage. Succession: primary on bare rock, secondary on abandoned farmland, pioneers → intermediate → climax community.</p>
`,
"Soil, Humans and the Environment":`
<h3>Soil, Humans and the Environment</h3>
<h4>Soil</h4>
<p>Components: inorganic mineral particles, organic humus, soil organisms, soil air, soil water. Sandy: large particles, porous, low water retention and capillarity. Clayey: small particles, high water retention, poor aeration, waterlogged. Loamy: mixture, best for farming. Fertility lost by leaching, erosion, overcropping, compaction. Maintained by crop rotation, fallowing, mulching, contour ridging, terracing, strip cropping, organic/inorganic fertilisers, cover crops.</p>
<h4>Diseases</h4>
<ul>
<li>Malaria: Plasmodium, female Anopheles. Cholera/typhoid: contaminated water/food. Tuberculosis: airborne droplets, lungs. Schistosomiasis: snail host. Onchocerciasis: blackfly. Dracunculiasis: guinea worm in water. Meningitis: droplets, dry season. STDs: gonorrhoea, syphilis (bacteria), AIDS (HIV virus).</li>
<li>Control: sanitation, clean water, vector control, vaccination/inoculation, health education, treatment.</li>
</ul>
<h4>Pollution, drugs, conservation</h4>
<p>Air pollution (smoke, SO2 acid rain, CO), water pollution (sewage, oil spillage, industrial waste), soil pollution (chemicals, refuse). Drug abuse leads to addiction and health/social harm. Conservation of renewable and non-renewable resources, game reserves/national parks (Yankari, Cross River, Kainji), agencies 【entity-WHO¦canonical_name=WHO】, 【entity-UNICEF¦canonical_name=UNICEF】, Red Cross, NCF, NESREA/Federal Ministry of Environment, IUCN, 【entity-WWF¦canonical_name=WWF】.</p>
`,
"Heredity and Variation":`
<h3>Heredity and Variation</h3>
<h4>Variation</h4>
<p><b>Continuous:</b> height, weight, range of values, influenced by genes and environment, bell-shaped graph. <b>Discontinuous:</b> blood group, tongue rolling, PTC tasting, fingerprints, distinct categories, mainly genetic. Morphological variation is physical appearance; physiological is internal functioning e.g. blood group, PTC.</p>
<h4>Heredity</h4>
<p>Genes on chromosomes (DNA) are passed in gametes. Meiosis segregates genes, fertilisation recombines them randomly. Dominant gene shows in heterozygote, recessive only in homozygous. Monohybrid cross Tt x Tt gives 3:1 phenotype, 1:2:1 genotype. Test cross with homozygous recessive reveals genotype. Human chromosomes 46, gametes 23. Sex determined by father: X sperm gives girl XX, Y sperm gives boy XY, ratio 1:1.</p>
<h4>Applications</h4>
<p>Blood transfusion and paternity using blood groups, fingerprint crime detection, marriage/genetic counselling for sickle cell (HbAA normal, HbAS carrier, HbSS sufferer) and Rhesus factor, crossbreeding crops/livestock, inbreeding risks vs outbreeding hybrid vigour. Sex-linked genes on X chromosome: colour blindness, haemophilia, baldness, more common in males.</p>
`,
"Biotechnology and Evolution":`
<h3>Biotechnology and Evolution</h3>
<h4>Biotechnology</h4>
<p>Use of living organisms or their products: agriculture (GM pest-resistant crops, tissue culture), medicine (recombinant insulin, interferon, vaccines, gene therapy), pharmaceuticals (antibiotics), food industry (yeast in baking/brewing, yoghurt bacteria). Recombinant DNA joins genes from different organisms. Benefits versus biosafety concerns about health, environment and ethics of GMOs.</p>
<h4>Evolution theories</h4>
<ul>
<li><b>Lamarck:</b> use and disuse, inheritance of acquired characteristics. Giraffe stretched neck and passed it on. Not supported because acquired traits are not in genes.</li>
<li><b>Darwin:</b> variation, overproduction, competition/struggle, survival of fittest by natural selection, favourable traits passed on. Giraffes with longer necks survived and reproduced.</li>
</ul>
<h4>Evidence</h4>
<p>Fossil records and transitional forms (Archaeopteryx), comparative anatomy (homologous structures same origin different function; analogous same function different origin; vestigial organs), comparative embryology, physiology/biochemistry, geographical distribution. Examples of selection today: peppered moth industrial melanism, antibiotic resistance.</p>
`
});