
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("General Agriculture Ecology and Development",[
["Agriculture production processing marketing crops livestock:","Modern agriculture science business food fibre raw materials employment","Subsistence family consumption small low input","Commercial market profit large capital mechanisation","Definition."],
["Branches agriculture agronomy crop soil animal science:","Agricultural economics extension engineering forestry fisheries horticulture","Commerce marketing only","Geography climate only","Branches."],
["Importance agriculture food employment raw materials export:","Rural development income foreign exchange agro-allied industries food security","Urban congestion","Import dependence","Importance."],
["Agro-allied industry cotton textile cocoa beverage:","Oil palm soap cosmetics sugar confectionery leather footwear timber furniture","Crude oil refinery","Cement limestone","Raw materials."],
["Ecological zones West Africa rainforest Guinea Sudan Sahel:","Mangrove swamp coast derived savanna montane rainfall vegetation crops livestock","Desert Sahara north","Zones."],
["Rainforest zone cocoa oil palm rubber plantain cassava:","Guinea savanna yam maize Guinea corn Sudan millet groundnut cotton Sahel livestock gum arabic","Mangrove rice fishing coconut","Products."],
["Abiotic factors climate soil water light temperature relief:","Biotic pests diseases weeds livestock man microorganisms competition","Edaphic soil factors","Ecology."],
["Environmental factors crop livestock rainfall temperature humidity:","Day length photoperiod wind altitude soil fertility pests disease management","Genetics breed variety","Production."],
["Shifting cultivation clear burn crop fallow fertility restore:","Bush fallowing rotational fallow longer settlement population pressure shortens","Mixed farming crops livestock manure traction","Systems."],
["Problems agricultural development land tenure finance infrastructure:","Inputs storage transport pests climate research extension price policy pollution","Solutions credit cooperative irrigation mechanisation roads storage","Problems."],
["Research institutes NCRI cereals IAR Zaria agriculture:","CRIN cocoa NIFOR oil palm NRCRI root crops NIHORT horticulture LCRI Chad basin","IITA Ibadan tropical ILRI livestock ICRISAT semi-arid AfricaRice rice","Institutes."],
["ADP Agricultural Development Programme extension inputs rural:","Fadama irrigation floodplain user groups RTEP root tuber expansion","OFN Operation Feed Nation NAFPP accelerated food Green Revolution","Programmes."],
["Government role agriculture subsidies credit infrastructure research:","Fiscal policy import duty ban protection Land Use Act extension price stabilisation","NGO training inputs advocacy microcredit community development","Roles."],
["Land Use Act1978 land vested state governor consent:","Certificate Occupancy customary rights acquisition compensation large farm access issue","Freehold absolute private","Law."],
["Farm inputs planting materials fertiliser agrochemical feed:","Labour capital machinery water veterinary drugs packaging transport information","Output crop livestock","Inputs."],
["Genetics Mendel segregation alleles separate gametes monohybrid:","Independent assortment dihybrid genes chromosomes genotype phenotype dominance recessive","Cell division mitosis growth meiosis gametes half chromosomes","Genetics."],
["Cross heterozygous Tt x Tt dominant phenotype ratio:","3 dominant1 recessive genotype1TT2Tt1tt","1:1","All dominant","9:3:3:1 dihybrid","Mendel."],
["Test cross dominant phenotype unknown recessive tt determine genotype:","All dominant homozygous1:1 heterozygous","Backcross parent","Selfing same plant","Genetics."],
["Cell division mitosis identical diploid growth repair:","Meiosis reduction haploid gametes variation crossing over independent assortment","Binary fission bacteria","Division."],
["Sustainable agriculture meet food conserve soil water biodiversity:","Climate smart drought varieties agroforestry integrated pest nutrient management","Maximum chemical input","Development."]
]);

add("Rocks Soil Formation Water and Conservation",[
["Rocks igneous granite basalt sedimentary sandstone limestone:","Metamorphic marble slate gneiss weathering parent material soil minerals","Soil profile horizons","Rocks."],
["Soil formation factors parent material climate organisms relief time:","Weathering physical chemical biological leaching humification laterisation","Erosion deposition transport","Pedogenesis."],
["Soil profile O organic A topsoil E leached B subsoil:","C weathered parent R bedrock horizon colour texture roots minerals","Texture sand silt clay","Profile."],
["Soil texture proportion sand silt clay feel drainage:","Structure arrangement aggregates crumb blocky porosity aeration root penetration","Colour organic iron drainage","Properties."],
["Sandy soil large particles free drainage low water nutrient:","Clay small sticky waterlogged nutrient retention difficult tillage loam balanced ideal","Loam sand silt clay mixture","Types."],
["Soil components mineral organic matter water air organisms:","Ideal roughly45 mineral25 water25 air5 organic volume","Humus decomposed organic dark fertility structure","Composition."],
["Soil pH acidity alkalinity hydrogen ions scale0-14:","Acid below7 neutral7 alkaline above lime raise acid sulphur organic lower","Most crops slightly acid neutral6-7","Chemical."],
["Capillary water held pores plant available movement roots:","Gravitational drains excess hygroscopic thin film unavailable wilting point","Field capacity after drainage permanent wilting point","Soil water."],
["Available water field capacity minus permanent wilting point:","Water holding capacity texture organic matter structure depth","Saturation all pores water anaerobic","Calculation concept."],
["Leaching soluble nutrients washed down heavy rainfall sandy:","Erosion topsoil water wind sheet rill gully splash fertility loss","Conservation cover crop mulch terrace contour","Losses."],
["Soil conservation cover crops mulching contour ploughing terracing:","Strip cropping crop rotation afforestation windbreak check dam minimum tillage","Bush burning continuous cropping overgrazing causes","Methods."],
["Irrigation artificial water crop surface sprinkler drip:","Furrow basin flood sprinkler overhead drip trickle efficient subsurface","Drainage remove excess water open ditch tile mole","Water management."],
["Advantages irrigation dry season yield multiple cropping:","Problems cost salinisation waterlogging disease conflict maintenance energy","Drainage aeration root disease salinity control","Evaluation."],
["Soil erosion causes deforestation overgrazing slope intense rain:","Effects fertility yield sedimentation flood gully land degradation","Control vegetation terrace contour bund grass strip","Erosion."],
["Laterite soil tropical leached iron aluminium red hardpan:","Ferruginous savanna alluvial fertile floodplain hydromorphic swamp volcanic fertile","Soil types Nigeria","Tropical."],
["Soil organisms earthworm aeration mixing bacteria decomposition:","Rhizobium legume nitrogen fixation fungi mycorrhiza phosphorus termites structure","Pathogens nematodes pests harmful","Biology."],
["Water movement infiltration surface percolation downward profile:","Runoff surface slope cover intensity capillarity upward evaporation transpiration","Permeability rate water movement texture structure","Movement."],
["Soil sample zigzag random points depth mix subsample laboratory:","pH texture nutrient organic matter fertiliser recommendation avoid manure roadside spots","Soil auger core","Testing."],
["Bulk density dry soil mass volume compaction porosity:","Porosity pore space aeration water root growth organic matter structure","Particle density mineral solids","Physical."],
["Soil colour dark humus red iron oxide grey waterlogging:","Mottled drainage fluctuation white salts silica leaching","Indicator fertility drainage parent","Properties."]
]);

add("Soil Fertility Fertilizers and Tillage",[
["Macronutrients nitrogen phosphorus potassium calcium magnesium sulphur:","Micronutrients iron zinc copper manganese boron molybdenum chlorine","Carbon hydrogen oxygen air water","Nutrition."],
["Nitrogen leaf chlorophyll protein vegetative growth deficiency chlorosis:","Phosphorus roots flowering energy ATP potassium stomata disease fruit quality","Calcium cell wall magnesium chlorophyll centre sulphur amino acids","Roles."],
["Nitrogen cycle fixation Rhizobium lightning fertiliser ammonification:","Nitrification bacteria nitrate assimilation denitrification anaerobic nitrogen gas leaching","Carbon photosynthesis respiration decomposition fossil fuel","Cycles."],
["Organic manure farmyard compost green manure poultry droppings:","Slow nutrient release humus structure water holding microbes bulky variable","Inorganic fertiliser concentrated quick precise cost acidification","Fertility."],
["NPK fertiliser ratio nitrogen phosphorus potassium percentages:","NPK15:15:15 each15% urea46%N SSP18%P2O5 muriate potash60%K2O","Application broadcasting band placement foliar fertigation","Fertilizer."],
["Fertiliser calculation100kg urea46% nitrogen amount:","46kg N","15kg","100kg","4.6kg","Calculation."],
["Need60kg N hectare urea46% quantity:","About130kg urea","60kg","276kg","28kg","60/0.46."],
["Deficiency nitrogen older leaves yellowing stunting:","Phosphorus purple leaves poor roots potassium leaf margin scorch weak stem","Iron interveinal chlorosis young leaves magnesium older interveinal","Symptoms."],
["Maintaining fertility crop rotation legume fallow cover crop:","Organic manure fertiliser liming erosion control mixed farming agroforestry residue return","Continuous cropping nutrient mining burning","Methods."],
["Green manure legume cover crop ploughed soil nitrogen organic:","Mucuna Centrosema Pueraria erosion weed suppression moisture","Compost decomposed plant animal waste heap pit","Manure."],
["Liming calcium carbonate hydroxide oxide acid soil raise pH:","Gypsum calcium sulphate sodic soil structure sulphur acidify alkaline","Overliming micronutrient lockup","Amendment."],
["Fertiliser application basal at planting top dressing growing:","Band side placement row reduce fixation broadcasting uniform foliar spray leaves","Split application leaching nitrogen","Methods."],
["Land preparation clearing stumping ploughing harrowing ridging:","Levelling bunding nursery bed seedbed fine tilth weed incorporation","Primary plough secondary harrow","Tillage."],
["Zero tillage no plough plant hole residue cover herbicide:","Minimum tillage reduced disturbance conventional inversion mouldboard disc plough","Advantages erosion moisture cost disadvantages weeds pests compaction","Systems."],
["Plough types mouldboard inversion disc cutting rotary pulverise:","Harrow disc spike chain levelling clod breaking seedbed","Ridger ridges yam cassava potato drainage","Implements."],
["Factors tillage choice soil crop slope moisture capital labour:","Weed residue erosion conservation equipment availability planting method","Tractor power implement size","Choice."],
["Ridging yam cassava sweet potato drainage harvest tuber expansion:","Flat planting cereals legumes vegetables bed nursery transplanting","Mound yam cocoyam drainage fertility topsoil","Preparation."],
["Soil compaction tractor traffic wet clay pans root water:","Controlled traffic minimum tillage organic matter subsoiling dry operation","Puddling rice wet tillage water retention weed","Problems."],
["Mulching cover soil straw plastic leaves moisture weed temperature:","Organic mulch decompose nutrient plastic mulch cost disposal heat","Cover crop living mulch erosion nitrogen","Conservation."],
["Integrated soil fertility management organic inorganic legume erosion:","Site specific soil test balanced nutrient timing placement source4R","Fertiliser subsidy adulteration","Management."]
]);

add("Plant Forms Reproduction and Propagation",[
["Monocot maize parallel veins fibrous roots one cotyledon:","Dicot bean net veins tap root two cotyledons floral parts multiples4/5","Monocot scattered vascular bundles dicot ring cambium","Classification."],
["Plant parts root absorption anchorage stem support transport:","Leaf photosynthesis transpiration flower reproduction fruit seed dispersal storage","Xylem water minerals phloem food translocation","Functions."],
["Storage organs yam tuber stem cassava tuberous root:","Sweet potato tuberous root cocoyam corm onion bulb ginger rhizome Irish potato stem tuber","Propagation planting material","Morphology."],
["Flower parts sepal petal stamen anther pollen pistil stigma:","Ovary ovule style filament receptacle pollination fertilisation fruit seed","Complete flower all whorls incomplete missing","Reproduction."],
["Pollination transfer pollen anther stigma self cross:","Agents wind insect water animal adaptations flower pollen nectar colour scent","Fertilisation pollen tube sperm egg zygote endosperm double","Process."],
["Gametogenesis meiosis pollen microspore ovule megaspore:","Embryo radicle plumule cotyledon endosperm seed coat fruit ovary wall","Germination radicle plumule","Development."],
["Sexual propagation seed genetic variation storage transport:","Asexual vegetative clone uniform early maturity no seed sterility disease transmission","Cutting stem root leaf cassava sugarcane","Propagation."],
["Vegetative methods cutting budding grafting layering:","Marcotting air layering sucker pineapple banana runner strawberry offset bulb corm tuber","Tissue culture micropropagation disease-free rapid","Methods."],
["Grafting scion desired variety rootstock root system cambium align:","Budding single bud citrus mango rubber compatibility season care union","Layering root attached parent","Propagation."],
["Seed viability living germinate test germination percentage:","80 seeds germinate100 viability80% purity moisture dormancy vigour","Seed rate quantity area spacing germination purity","Seed."],
["Seed rate factors spacing seed size germination purity method:","Broadcast higher drilling row lower transplant nursery seedling","Calculation population seed weight thousand grain","Planting."],
["Germination conditions water oxygen suitable temperature:","Light dormancy some seed scarification stratification smoke chemical","Epigeal cotyledon above bean hypogeal below maize","Germination."],
["Nursery raising seedlings vegetables cocoa oil palm citrus:","Site water shade drainage access soil protection beds polybags pricking hardening transplanting","Advantages care selection spacing disadvantages cost transplant shock","Nursery."],
["Transplanting evening cloudy moist soil ball roots spacing:","Water mulch shade hardening reduce transpiration gap filling mortality","Direct seeding maize cowpea groundnut","Establishment."],
["Growth development germination vegetative flowering fruit maturity:","Factors light temperature water nutrient hormone photoperiod vernalisation","Auxin elongation gibberellin stem cytokinin division ethylene ripening abscisic dormancy","Physiology."],
["Photosynthesis light CO2 water chlorophyll glucose oxygen:","Respiration glucose oxygen energy CO2 water transpiration stomata cooling mineral uptake","Factors limiting light CO2 temperature water nutrient","Processes."],
["Plant spacing density competition light water nutrient yield:","Optimum population hectare10000 spacing area stands","Maize75x25cm one stand population53333/ha","Density."],
["Plant population spacing1m x0.5m two stands hectare:","40,000 plants 10000/0.5x2","20,000","10,000","5,000","Calculation."],
["Cropping systems monocropping sole mixed intercropping relay:","Multiple sequential strip rotational sequence alley agroforestry sequential relay overlap","Advantages risk land use legume nitrogen pest disadvantage competition mechanisation","Systems."],
["Planting patterns broadcasting scattering drilling row seed:","Transplanting seedlings dibbling hole precision planter spacing depth","Row weeding mechanisation fertiliser placement","Patterns."]
]);

add("Crop Husbandry Cereals Legumes Tubers Vegetables",[
["Cereals maize Zea mays guinea corn sorghum rice millet wheat:","Grass family Poaceae grain carbohydrate propagation seed husbandry spacing fertiliser","Legumes Fabaceae protein nitrogen fixation cowpea groundnut soybean","Groups."],
["Maize planting early rain spacing75x25 fertiliser NPK urea:","Pests stem borer armyworm disease streak rust harvest dry cob storage weevil aflatoxin","Uses food feed starch brewing","Husbandry."],
["Rice Oryza sativa lowland swamp upland irrigated nursery transplant:","Puddling bund water control blast bacterial blight stem borer birds harvest thresh milling parboil","Uses food straw bran husk","Crop."],
["Sorghum guinea corn drought tolerant north seed spacing thinning:","Striga weed smut midge birds harvest thresh storage food malt fodder","Millet pearl drought sandy Sahel early maturity","Cereals."],
["Legumes cowpea groundnut soybean pigeon pea Rhizobium nodules:","Protein oil nitrogen soil fertility rotation intercrop pests aphid pod borer","Harvest dry pod thresh winnow storage bruchid","Group."],
["Cowpea Vigna unguiculata seed spacing insect pest flowering pod:","Aphid thrips pod borer Maruca disease mosaic cercospora storage weevil neem hermetic","Uses food akara moi-moi fodder cover","Crop."],
["Groundnut Arachis hypogaea pegging pod underground calcium gypsum:","Rosette virus aphid cercospora leaf spot aflatoxin Aspergillus drying storage oil cake","Uses oil food confectionery feed","Crop."],
["Soybean Glycine max protein oil inoculation Rhizobium spacing:","Rust bacterial pustule pod borer harvest shattering processing tofu soy milk feed","Industrial oil lecithin","Crop."],
["Tubers yam Dioscorea sett mound staking vine:","Anthracnose nematode yam beetle harvest maturity storage barn sprouting dormancy","Uses food pounded yam flour chips","Crop."],
["Cassava Manihot esculenta stem cutting spacing1x1 drought:","Mosaic disease whitefly mealybug bacterial blight harvest root processing garri fufu starch cyanide detox","Uses food feed ethanol industrial starch","Crop."],
["Sweet potato vine cutting ridge weevil virus harvest:","Cocoyam corm cormel shade moist taro tannia root rot leaf vegetable","Storage organs propagation","Tubers."],
["Vegetables tomato pepper okra onion cabbage amaranthus:","Nursery transplant spacing irrigation fertiliser staking pest disease harvest perishable cold chain","Spices pepper ginger garlic turmeric","Group."],
["Tomato Lycopersicon nursery transplant stake prune irrigation:","Bacterial wilt early blight fruit worm nematode blossom end rot calcium harvest breaker","Uses food vitamin processing paste","Crop."],
["Onion bulb seed nursery transplant dry season irrigation curing:","Purple blotch thrips storage ventilation sprouting rot market","Okra seed direct spacing fruit tender harvest alternate days","Vegetables."],
["Fruits citrus pineapple pawpaw mango banana plantain:","Propagation seed budding sucker crown tissue spacing pruning fertiliser harvest maturity","Uses vitamin juice jam export","Group."],
["Pineapple crown sucker slip spacing flowering induction ethephon:","Mealybug wilt heart rot harvest ripe processing juice canning fibre leaves","Pawpaw seed dioecious hermaphrodite ringspot virus","Fruit."],
["Beverages cocoa kola coffee perennial tree shade nursery transplant:","Cocoa black pod mirid swollen shoot fermentation drying export beverage cosmetics","Kola nut stimulant cultural coffee berry processing","Group."],
["Oil crops oil palm coconut shea butter groundnut soybean:","Oil palm nursery transplant spacing9m triangular harvesting bunch milling palm oil kernel","Latex rubber tapping cup lump processing tyre","Groups."],
["Fibre cotton jute sisal hemp boll picking ginning:","Sugar sugarcane sett ratoon milling sucrose bagasse ethanol molasses","Cotton bollworm jassid bacterial blight","Groups."],
["Pasture grasses guinea elephant Rhodes legumes Centrosema Stylosanthes:","Establishment seed vegetative fertiliser rotational grazing hay silage conservation carrying capacity","Natural grassland savanna burning overgrazing improvement reseeding","Forage."]
]);

add("Crop Pests Diseases Weeds and Improvement",[
["Crop pests insects rodents birds nematodes mites snails:","Damage chewing sucking boring defoliation transmission disease storage loss","Control cultural mechanical biological chemical integrated IPM","Pests."],
["Maize stem borer larvae tunnel stem dead heart:","Fall armyworm whorl leaf feeding frass scouting pheromone biopesticide insecticide timing","Aphid suck sap virus transmission honeydew sooty mould","Insect pests."],
["Cowpea pod borer Maruca flower pod damage:","Thrips flower abortion aphid mosaic storage bruchid Callosobruchus hermetic bag","Groundnut rosette aphid vector","Legume pests."],
["Storage pests maize weevil Sitophilus grain borer Prostephanus:","Dry moisture13% clean store hermetic PICS bag fumigation phosphine safety","Aflatoxin mould Aspergillus liver cancer drying sorting","Storage."],
["Plant diseases fungi bacteria virus nematode phytoplasma:","Symptoms wilt chlorosis necrosis mosaic rot blight canker damping off","Disease triangle host pathogen environment susceptible","Pathology."],
["Cassava mosaic virus whitefly Bemisia leaf distortion stunting:","Control resistant variety clean cutting rogue infected whitefly management","Bacterial blight Xanthomonas wilt dieback","Diseases."],
["Cocoa black pod Phytophthora pod rot wet humid:","Sanitation prune shade fungicide resistant hybrid mirid capsid damage","Swollen shoot virus mealybug vector eradication","Cocoa."],
["Tomato bacterial wilt Ralstonia soil water vascular wilt:","Rotation resistant grafting sanitation drainage avoid infected seedlings","Early blight Alternaria concentric spots fungicide mulch","Vegetable."],
["Weeds unwanted plant competition light water nutrient space:","Types annual perennial broadleaf grass sedge parasitic Striga dodder water hyacinth","Control hand hoe mulching cover crop herbicide rotation stale seedbed","Weeds."],
["Striga witchweed parasitic sorghum maize millet root attachment:","Control resistant variety rotation trap crop legume fertiliser pull before seed","Imperata spear grass perennial rhizome fallow cover mucuna","Parasitic."],
["Herbicide selective crop weed pre-emergence post-emergence:","Contact systemic translocated residual soil glyphosate non-selective paraquat contact","Safety label dose PPE drift resistance water contamination","Chemical control."],
["IPM integrated pest management monitoring threshold cultural biological:","Resistant variety sanitation rotation trap pheromone natural enemies selective pesticide last resort","Economic threshold cost benefit","Control."],
["Biological control predator ladybird parasitoid wasp pathogen Bt:","Neem botanical biopesticide sterile insect pheromone mating disruption","Advantages environment resistance disadvantage slow specificity","Control."],
["Crop improvement selection mass pure line hybridisation:","Mutation polyploidy tissue culture genetic engineering marker breeding participatory","Objectives yield quality resistance drought maturity nutrition","Breeding."],
["Hybrid seed cross inbred lines heterosis vigour uniform:","Open pollinated variety save seed synthetic composite population","Certified seed purity germination label generation foundation breeder","Seed system."],
["Plant quarantine inspection import seed pest disease prevention:","Phytosanitary certificate treatment isolation eradication invasive species","NAQS Nigeria Agricultural Quarantine Service","Protection."],
["Pesticide toxicity LD50 label signal word storage disposal:","PPE gloves mask overall mixing wind re-entry interval pre-harvest interval residue","Never food container wash water source","Safety."],
["Nematode microscopic worm root knot gall stunting:","Control rotation resistant marigold solarisation organic matter nematicide clean planting","Root lesion yam nematode storage rot","Pests."],
["Rodent birds Quelea grain loss traps scare netting:","Monkey baboon crop raiding fencing guard buffer compensation wildlife conflict","Locust swarm desert migratory early warning control","Vertebrate."],
["Climate pest disease warming rainfall range outbreak forecasting:","Surveillance digital trap weather model resistant varieties diversification","One Health plant animal human environment","Emerging."]
]);

add("Animal Production Breeds Anatomy and Reproduction",[
["Livestock cattle sheep goat pig poultry rabbit fish:","Ruminant four stomach cattle sheep goat monogastric pig poultry pseudo-ruminant rabbit","Products meat milk egg wool hide manure traction","Types."],
["Cattle breeds White Fulani Bunaji Sokoto Gudali Adamawa:","Exotic Holstein Friesian dairy Jersey Hereford beef crossbreeding adaptation heat disease","N'Dama trypanotolerant Muturu dwarf south","Breeds."],
["Sheep breeds Yankasa Uda Balami West African Dwarf:","Goat Red Sokoto Maradi West African Dwarf Sahel Boer meat Saanen dairy","Adaptation humidity trypanosomiasis dwarf prolific","Small ruminants."],
["Pig breeds Large White Landrace Duroc Hampshire exotic:","Local pig hardy slow growth piglet prolificacy housing feeding disease African swine fever","Poultry layers eggs broilers meat dual purpose local chicken","Breeds."],
["Animal anatomy digestive respiratory circulatory reproductive nervous:","Ruminant rumen reticulum omasum abomasum fermentation microbes cellulose","Monogastric stomach pig crop gizzard poultry cloaca","Physiology."],
["Ruminant digestion rumen microbes ferment cellulose volatile fatty acids:","Cud rumination regurgitation saliva buffer bloat gas methane","Poultry beak crop proventriculus gizzard caeca","Digestion."],
["Reproduction oestrus heat cycle cow21days sow21 ewe17:","Signs mounting mucus restlessness bellowing vulva swelling standing heat","Gestation cow283 sow114 sheep147 goat150 rabbit31 incubation21","Reproduction."],
["Artificial insemination semen collection evaluation storage liquid nitrogen:","Advantages superior sire disease control records disadvantage heat detection skill cost conception","Natural mating bull ram buck boar ratio","Breeding."],
["Animal breeding selection culling crossbreeding hybrid vigour:","Inbreeding related depression line breeding outcrossing grading up exotic","Heritability response selection records performance progeny test","Improvement."],
["Parturition calving lambing kidding farrowing signs care:","Colostrum first milk antibodies immunity navel iodine warmth suckling dystocia assistance","Weaning separation milk solid feed stress","Management."],
["Poultry incubation egg fertile temperature37.5 humidity turning:","Candling embryo infertile hatch21days brooding heat feed water vaccination debeaking","Layer point lay18-20weeks broiler6-8weeks","Poultry."],
["Egg formation ovary yolk oviduct albumen shell uterus:","Laying clutch moult pause production record feed calcium shell quality","Meat carcass dressing percentage live weight","Physiology."],
["Animal identification ear tag notch tattoo branding microchip:","Records birth weight breeding health feed production mortality finance","Weighing scale tape heart girth estimate","Management."],
["Housing livestock ventilation drainage space orientation east-west:","Deep litter poultry battery cage controversy slatted pig pen goat raised slatted floor","Biosecurity foot dip quarantine visitor vehicle all-in all-out","Housing."],
["Animal welfare five freedoms hunger thirst discomfort pain:","Fear distress natural behaviour humane handling transport slaughter stunning ethics law","Stocking density heat stress shade water","Welfare."],
["Draught animal ox donkey horse camel traction transport:","Harness yoke plough cart welfare feeding rest hoof care mechanisation alternative","Manure biogas draught power","Uses."],
["Rabbit production hutch kindling doe buck kits weaning:","Snail farming heliciculture shade moisture calcium feed aestivation dry season","Bee keeping apiary hive honey wax pollination","Micro livestock."],
["Animal products processing milk pasteurisation yoghurt cheese:","Meat abattoir inspection cold chain egg grading hide tanning wool shearing","Value addition hygiene standards NAFDAC SON","Processing."],
["Livestock distribution north cattle sheep goat savanna tsetse free:","South pig poultry goat dwarf humid trypanosomiasis feed crop residue urban demand","Pastoral nomadism ranching conflict grazing reserve","Nigeria."],
["Genetic resources conservation indigenous breed adaptation diversity:","Crossbreeding uncontrolled erosion nucleus breeding community conservation cryopreservation semen embryo","Climate resilient breed heat drought disease","Conservation."]
]);

add("Animal Nutrition Management Health and Fisheries",[
["Animal nutrients carbohydrate energy protein growth fat vitamin mineral water:","Roughage fibre hay silage pasture concentrate grain oilseed cake supplement","Ration balanced maintenance production growth pregnancy lactation","Nutrition."],
["Feedstuffs maize sorghum energy soybean groundnut cake protein:","Fish meal bone meal mineral lick salt vitamin premix urea ruminant caution","Feed conversion ratio feed intake weight gain efficiency","Feeds."],
["Pasture grazing rotational paddock rest regrowth carrying capacity:","Hay dried grass silage fermented anaerobic forage conservation dry season feed bank","Zero grazing cut carry stall feeding dairy urban","Forage."],
["Feed formulation Pearson square protein requirement ingredients:","Example maize9% soybean44% target18% parts soybean9 maize26 ratio","Least cost linear programming nutrient constraint ingredient price","Calculation."],
["Pearson square target18 maize9 soybean44 soybean proportion:","9 parts out35 =25.7%","26 parts74.3 maize","50%","18%","Calculation."],
["Water livestock clean trough quantity heat lactation feed intake:","Mineral deficiency calcium phosphorus salt iodine cobalt selenium pica bone chewing","Vitamin A vision D calcium E reproduction K clotting B rumen synthesis","Nutrition."],
["Animal diseases bacterial anthrax brucellosis tuberculosis mastitis:","Viral foot mouth rinderpest Newcastle avian influenza African swine fever","Protozoal trypanosomiasis nagana coccidiosis babesiosis tick fever","Diseases."],
["Trypanosomiasis tsetse fly Glossina nagana cattle anaemia wasting:","Control bush clearing traps insecticide trypanotolerant N'Dama drug resistance","Tick East Coast fever dipping acaricide rotational grazing","Parasites."],
["Internal parasites roundworm tapeworm liver fluke snail:","Deworming anthelmintic faecal egg count pasture rotation hygiene dosing weight","External tick lice mite mange flea fly warble","Parasites."],
["Newcastle disease poultry viral respiratory nervous green diarrhoea:","Vaccination LaSota Komarov biosecurity isolation mortality disposal","Coccidiosis bloody droppings wet litter anticoccidial","Poultry health."],
["Foot and mouth disease cloven hoof vesicles mouth feet drooling:","Quarantine movement vaccination slaughter policy trade restriction","Anthrax sudden death blood orifices zoonotic carcass burn burial no open","Diseases."],
["Mastitis udder inflammation milk clots bacteria hygiene milking:","Brucellosis abortion infertility zoonotic milk test vaccination RB51","Tuberculosis chronic cough wasting milk meat inspection","Cattle."],
["Disease prevention vaccination quarantine sanitation biosecurity:","Vector control nutrition housing record early diagnosis veterinary treatment drug withdrawal residue","Antimicrobial resistance prudent use prescription","Health."],
["Zoonoses animal human rabies anthrax brucellosis avian influenza:","One Health surveillance hygiene PPE milk pasteurisation dog vaccination bite wash","Food safety Salmonella E coli listeria","Public health."],
["Fisheries capture marine inland aquaculture fish farming pond:","Species catfish Clarias tilapia carp mudfish stocking fingerling feed water quality","Pond construction site clay water inlet outlet liming fertilisation","Aquaculture."],
["Fish pond management stocking density feeding protein dissolved oxygen:","pH ammonia temperature transparency plankton aeration exchange harvesting seine net","Integrated fish poultry pig rice vegetable nutrient recycling","Management."],
["Fishing gear cast net gill net trap hook line trawl:","Overfishing mesh size closed season poison dynamite illegal mangrove nursery","Processing smoking drying salting freezing cold chain","Fisheries."],
["Animal management routine feeding watering cleaning health record:","Culling unproductive selection replacement breeding calendar hoof trimming shearing dipping","Heat stress shade ventilation electrolytes stocking density","Husbandry."],
["Manure management compost biogas slurry crop fertiliser:","Pollution ammonia nitrate water odour pathogen storage lagoon setback","Integrated crop livestock nutrient cycle feed residue manure traction","Environment."],
["Livestock economics feed cost70% production break-even price:","Gross margin revenue variable cost enterprise budget sensitivity disease mortality price","Value chain input breeder feed veterinary processor market","Economics."]
]);

add("Agricultural Economics Extension and Rural Development",[
["Agricultural economics resource allocation production consumption marketing:","Farm management planning organisation control decision profit risk uncertainty","Factors production land labour capital management entrepreneurship","Economics."],
["Production function input output diminishing returns marginal product:","Law variable proportions fixed land labour capital optimum input price ratio","Isoquant cost minimisation enterprise combination","Production."],
["Farm records inventory production labour cash sales purchases:","Balance sheet assets liabilities net worth income statement profit loss cash flow liquidity","Importance planning credit tax decision performance comparison","Records."],
["Farm budget enterprise whole farm partial budget change:","Gross margin gross income variable cost net farm income fixed cost depreciation","Break-even fixed cost contribution price variable cost","Budget."],
["Gross margin revenue500k variable cost320k margin:","₦180k","₦820k","₦320k","₦500k","Calculation."],
["Depreciation straight line cost salvage useful life:","Machine1m salvage100k life9 annual100k reducing balance book value","Obsolescence wear tear repair capital replacement","Farm accounts."],
["Agricultural marketing assembling grading packaging storage transport:","Processing distribution pricing market information cooperative bargaining middlemen functions","Marketing margin consumer price farm gate price costs profit","Marketing."],
["Market types farm gate rural periodic urban wholesale retail:","Auction contract farming commodity exchange digital platform export market","Problems perishability transport storage price fluctuation information monopoly","Markets."],
["Price determination demand supply elasticity seasonal harvest glut:","Price stabilisation buffer stock guaranteed minimum price import export policy","Cobweb cycle lag production price expectation","Prices."],
["Agricultural finance credit short seasonal medium equipment long land:","Sources bank microfinance cooperative informal esusu supplier government anchor borrower","Collateral interest repayment risk insurance credit history","Finance."],
["Cooperative society voluntary democratic member owned one member vote:","Types credit marketing multipurpose consumer producer benefits bulk input bargaining","Problems management capital literacy default political interference","Cooperative."],
["Land tenure communal family individual lease state ownership:","Fragmentation scattered plots inheritance consolidation cooperative mechanisation title collateral","Land Use Act governor consent C of O","Tenure."],
["Agricultural extension education advisory technology transfer farmer:","Methods individual farm visit group demonstration meeting mass media radio ICT","Training Visit system subject matter specialist contact farmer feedback research linkage","Extension."],
["Extension teaching aids demonstration plot result method field day:","Poster leaflet radio video mobile app farmer field school participatory learning","Adoption awareness interest evaluation trial adoption innovator laggard","Communication."],
["Rural sociology community leadership kinship norms innovation:","Opinion leader change agent social stratification gender youth migration rural development","Participatory rural appraisal PRA wealth ranking transect seasonal calendar","Sociology."],
["Rural development infrastructure road water electricity health education:","Agro-processing microenterprise women youth empowerment social protection climate resilience","Urban bias rural poverty multidimensional","Development."],
["Agricultural policy food security import substitution export promotion:","Subsidy fertiliser seed mechanisation tariff ban strategic grain reserve insurance NAIC","Policy inconsistency implementation corruption evaluation","Policy."],
["Food security availability access utilisation stability nutrition:","Hunger malnutrition stunting micronutrient food safety fortification school feeding","Climate conflict price income market supply chain","Concept."],
["Value chain input production aggregation processing distribution retail:","Value addition grading packaging branding certification traceability export standards","Postharvest loss storage cold chain transport packaging","Chain."],
["Risk management diversification insurance irrigation storage contract:","Weather index insurance savings cooperative early warning climate information resilient variety","Uncertainty price pest disease flood drought theft","Risk."]
]);

add("Agricultural Technology Mechanization and Structures",[
["Agricultural technology tools machinery structure irrigation processing:","Mechanisation use machine power replace human animal increase timeliness scale","Appropriate technology affordable maintainable local condition labour","Technology."],
["Simple farm tools cutlass hoe rake spade fork wheelbarrow:","Hand sprayer knapsack watering can secateurs sickle axe digger","Maintenance cleaning sharpening oiling storage handle replacement","Tools."],
["Tractor power engine transmission hydraulic PTO drawbar:","Implements plough harrow ridger planter boom sprayer trailer mower harvester","Selection horsepower farm size soil implement cost service spare parts","Machinery."],
["Plough mouldboard inversion disc penetration trash rotary tiller:","Harrow seedbed planter seed metering spacing depth fertiliser applicator","Combine harvester reap thresh winnow grain header","Implements."],
["Mechanisation advantages timeliness area labour drudgery precision:","Disadvantages capital cost unemployment compaction fuel spare parts skill farm fragmentation","Hire service cooperative custom hiring centre","Evaluation."],
["Farm power human animal mechanical electrical solar wind water:","Human flexible low output animal traction manure mechanical high speed cost","Energy audit renewable solar pump dryer biogas","Power."],
["Irrigation technology pump sprinkler drip centre pivot furrow:","Water source borehole river dam reservoir filtration pressure scheduling soil moisture sensor","Drainage pump tile open ditch flood control","Technology."],
["Farm structures barn store silo poultry house pig pen:","Fencing kraal dip tank crush race loading ramp greenhouse screenhouse","Site drainage ventilation orientation materials durability biosecurity cost","Structures."],
["Storage structures crib granary silo warehouse hermetic bag:","Moisture temperature insect rodent mould control aeration fumigation pallet stacking","Cold store refrigerator freezer perishable vegetable fruit meat fish","Storage."],
["Processing technology milling threshing shelling drying smoking:","Oil expeller cassava grater garri fryer rice parboiler feed mill pelletiser","Value addition quality safety packaging shelf life","Processing."],
["Surveying farm layout chain tape compass GPS drone GIS:","Area measurement hectare acre plot boundary contour terrace irrigation layout","Precision agriculture soil sensor variable rate yield map satellite","Technology."],
["Area hectare10000m² acre4047m² plot100m x50m:","0.5 hectare5000m²","5 hectare","0.05 hectare","1.25 acre approx","Calculation."],
["Greenhouse protected cultivation temperature humidity irrigation pest:","Hydroponics nutrient solution soilless vertical farming LED urban high value","Screenhouse seedling insect net virus vector","Protected."],
["Solar technology pump dryer incubator cold room lighting:","Biogas digester manure methane cooking electricity slurry fertiliser","Windmill water pumping small turbine","Renewable."],
["Machine maintenance daily oil water fuel tyre filter belt:","Preventive schedule lubrication calibration cleaning storage record operator training safety guard","Breakdown cost spare parts workshop mechanic","Maintenance."],
["Safety machinery PTO guard rollover ROPS seatbelt no loose clothing:","Chemical sprayer PPE pressure hose nozzle calibration disposal container","Electrical isolation fire extinguisher first aid","Safety."],
["Calibration sprayer output nozzle speed swath application rate:","Planter seed rate spacing fertiliser spreader distribution uniformity","Calculation area time flow volume hectare","Precision."],
["Sprayer tank400L application200L hectare area covered:","2 hectares","0.5 hectare","200 hectares","800 hectares","Calculation."],
["Digital agriculture mobile advisory weather market finance record:","Drone crop scouting spraying mapping sensor livestock RFID traceability blockchain","Challenges connectivity cost literacy data privacy power","ICT."],
["Climate smart technology drought seed drip solar agroforestry:","Early warning weather station soil moisture conservation agriculture residue cover rotation","Emission livestock feed manure rice water management","Innovation."]
]);

const notes={
"General Agriculture Ecology and Development":`<h3>General Agriculture Ecology Development</h3><p>Agriculture production processing marketing subsistence commercial branches agronomy animal economics extension engineering forestry fisheries. Importance food jobs raw material export rural development. Ecological zones mangrove rainforest Guinea Sudan Sahel products abiotic biotic factors. Systems shifting bush fallow mixed problems land finance infrastructure research NCRI IAR CRIN NIFOR IITA ADP Fadama government NGO Land Use Act inputs Mendel genetics cell division.</p>`,
"Rocks Soil Formation Water and Conservation":`<h3>Soil Formation Water Conservation</h3><p>Rocks igneous sedimentary metamorphic, soil factors parent climate organisms relief time profile O A E B C R texture structure sand clay loam components pH lime. Capillary gravitational hygroscopic water field capacity wilting point available water, leaching erosion conservation cover mulch terrace contour irrigation sprinkler drip drainage laterite organisms infiltration soil sampling.</p>`,
"Soil Fertility Fertilizers and Tillage":`<h3>Soil Fertility Tillage</h3><p>Macro NPK Ca Mg S micro Fe Zn Cu B Mo roles deficiency chlorosis purple scorch, nitrogen carbon cycles, organic manure compost green manure inorganic NPK urea calculation application basal top dressing band foliar, rotation legume fallow liming. Land preparation clearing plough harrow ridge zero minimum conventional implements choice compaction mulch integrated fertility.</p>`,
"Plant Forms Reproduction and Propagation":`<h3>Plant Forms Propagation</h3><p>Monocot dicot root stem leaf flower storage tuber corm bulb rhizome, pollination fertilisation gametogenesis embryo seed fruit, sexual seed viability germination epigeal hypogeal seed rate, asexual cutting budding grafting layering sucker tissue culture, nursery transplant hardening spacing population calculation cropping monocrop mixed relay strip rotation broadcasting drilling.</p>`,
"Crop Husbandry Cereals Legumes Tubers Vegetables":`<h3>Crop Husbandry Groups</h3><p>Cereals maize rice sorghum millet, legumes cowpea groundnut soybean, tubers yam cassava sweet potato cocoyam, vegetables tomato pepper okra onion, fruits citrus pineapple pawpaw, beverages cocoa kola coffee, oils palm coconut shea, latex rubber, fibre cotton, sugarcane, pasture grasses legumes hay silage. Scientific names propagation spacing fertiliser pests diseases harvest processing storage uses.</p>`,
"Crop Pests Diseases Weeds and Improvement":`<h3>Pests Diseases Weeds Improvement</h3><p>Insect stem borer armyworm aphid pod borer storage weevil aflatoxin, diseases fungi bacteria virus nematode cassava mosaic cocoa black pod tomato wilt, weeds annual perennial Striga Imperata herbicide selective systemic, IPM cultural biological chemical threshold, breeding selection hybridisation mutation tissue culture certified seed quarantine pesticide safety.</p>`,
"Animal Production Breeds Anatomy and Reproduction":`<h3>Animal Breeds Reproduction</h3><p>Ruminant cattle sheep goat monogastric pig poultry breeds White Fulani Gudali N'Dama Yankasa Red Sokoto Large White layers broilers, digestive rumen reticulum omasum abomasum gizzard, oestrus gestation incubation artificial insemination selection crossbreeding inbreeding parturition colostrum housing biosecurity welfare identification records micro livestock.</p>`,
"Animal Nutrition Management Health and Fisheries":`<h3>Animal Nutrition Health Fisheries</h3><p>Nutrients roughage concentrate ration Pearson square feed conversion pasture hay silage water minerals vitamins, diseases anthrax brucellosis foot mouth Newcastle African swine fever trypanosomiasis ticks worms vaccination quarantine zoonoses One Health, fisheries catfish tilapia pond stocking feeding oxygen pH gear overfishing processing manure biogas livestock economics.</p>`,
"Agricultural Economics Extension and Rural Development":`<h3>Economics Extension Rural</h3><p>Production function diminishing returns farm records budget gross margin depreciation marketing assembling grading storage transport margin price demand supply finance credit cooperative land tenure fragmentation, extension individual group mass demonstration adoption, rural sociology PRA development infrastructure policy food security value chain risk insurance.</p>`,
"Agricultural Technology Mechanization and Structures":`<h3>Agricultural Technology</h3><p>Tools cutlass hoe sprayer tractor PTO hydraulic plough harrow planter combine mechanisation advantages cost compaction hire service, irrigation pump drip sprinkler structures barn silo poultry pen fencing greenhouse storage hermetic cold chain processing milling drying, surveying GPS GIS precision solar biogas maintenance safety calibration digital drone climate smart.</p>`
};

registerSubject("Agricultural Science",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();