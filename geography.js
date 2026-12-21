
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("Practical Geography Maps and GIS",[
["Map scaled representation earth surface plane symbols:","Topographical physical human features relief contours settlements roads drainage","Atlas collection maps","Globe spherical model distortion less","Plan large scale small area","Types."],
["Scale ratio map distance ground distance representative fraction:","1:50,000 1cm=0.5km statement linear bar scale","Large scale small area detail 1:10,000","Small scale large area 1:1,000,000","Scale."],
["Map distance4cm scale1:50,000 ground distance:","2km","20km","0.2km","200m","4x0.5km."],
["Area map6cm² scale1cm=0.5km ground area:","1.5km² 6x0.25","3km²","12km²","0.75km²","Square scale."],
["Bearing clockwise angle north degrees 000-360:","North000 east090 south180 west270 north-east045","Anticlockwise south","Compass points only","Direction."],
["Back bearing forward060° reverse:","240° add180","060°","120°","300°","Bearing."],
["Gradient vertical rise horizontal distance ratio:","Rise100m distance2km gradient1 in20","Contour interval height lines","Scale RF","Bearing angle","Relief."],
["Contour lines join equal height above sea level:","Close steep slope wide gentle V upstream valley ridge outward","Spot height point","Benchmark surveyed height","Relief."],
["Cross profile section line contours plot height distance:","Intervisibility line sight obstruction hill between points","Long profile river source mouth","Drainage pattern streams","Map interpretation."],
["Grid reference eastings first northings second:","Along corridor up stairs four six figure precision","Latitude longitude global","Bearing distance","Location."],
["Statistical diagrams bar pie line scatter histogram:","Choropleth shaded areas dot distribution flow movement isoline equal value","Topographical contours","Cadastral property boundaries","Data."],
["Mean average median middle mode frequent range spread:","Population density people area dependency ratio","Gradient rise distance","Scale enlargement","Statistics."],
["Map enlargement scale denominator decreases detail area smaller:","Reduction denominator increases area larger detail less","Photocopy grid squares redraw","GIS layers","Scale change."],
["Chain surveying linear measurements offsets triangulation baseline:","Prismatic compass bearings traverse stations angles distances","Plane table drawing field","GPS satellite coordinates","Surveying."],
["Open traverse start end different route close traverse polygon:","Return start check angular linear misclosure adjustment","Chain tape only","Compass bearing only","Traverse."],
["GIS geographic information system capture store analyse display spatial:","Hardware software data people procedures layers overlay query","GPS positioning satellites receiver","Remote sensing aerial satellite imagery","GIS."],
["GIS data sources maps aerial photos satellite GPS census:","Digitising scanning georeferencing attribute spatial data vector raster","Field survey chain","Weather instruments","Data."],
["Vector GIS points lines polygons raster grid pixels satellite:","Overlay suitability flood agriculture urban planning defence transport","Buffer distance zone network route","Applications."],
["Problems GIS Nigeria cost data outdated skilled personnel:","Power internet software licence accuracy privacy institutional coordination","No satellites","Maps illegal","Challenges."],
["Remote sensing acquiring earth information without contact:","Aerial photography satellite Landsat weather land use change monitoring","Chain surveying ground","Compass traverse","Technique."]
]);

add("Earth as Planet Latitude Longitude and Time",[
["Solar system sun planets Mercury Venus Earth Mars:","Jupiter Saturn Uranus Neptune dwarf Pluto asteroid belt","Moon satellite earth","Stars galaxies universe","Planets."],
["Earth rotation west-east axis24 hours day night:","Coriolis deflection winds currents tides apparent sun movement","Revolution365.25 orbit seasons","Axial tilt23.5 seasons","Rotation."],
["Revolution orbit sun365¼ days leap year axial tilt:","Seasons varying insolation day length solstice equinox","Day night rotation","Tides moon gravity","Eclipse alignment","Revolution."],
["Earth shape oblate spheroid flattened poles bulging equator:","Proof circumnavigation horizon ship mast satellite photos gravity","Flat disc","Perfect sphere","Shape."],
["Latitude angular distance equator north south parallels:","Equator0 tropics23.5 polar circles66.5 poles90 climate zones","Longitude meridians prime Greenwich","Great circle shortest route","Coordinates."],
["Longitude angular distance prime meridian east west meridians:","Converge poles180 date line time zones15° hour","Parallels equator","Latitude climate","Coordinates."],
["Distance latitude1° approximately111km north-south:","Places latitude difference10° distance1110km","Longitude distance varies cos latitude equator111km","Time15°1hour","Calculation."],
["Local time longitude15° difference1hour4minutes degree:","East ahead west behind Greenwich GMT UTC","Latitude seasons","Date line180 change day","Time."],
["Place75°E local time GMT noon:","5pm ahead5hours","7am behind","Noon","Midnight","75/15."],
["Place60°W GMT noon local:","8am behind4hours","4pm ahead","Noon","8pm","60/15."],
["Nigeria longitude3-15°E standard time GMT+1 meridian15°E:","West Africa Time WAT Lagos local solar slightly behind","GMT0","GMT+2","GMT-1","Time zone."],
["International Date Line approximately180° Pacific avoid land:","Cross west add day east subtract day date change","Prime meridian0 Greenwich","Equator0","Tropic Cancer","Date."],
["Solstice June21 sun overhead Tropic Cancer northern summer:","December22 Tropic Capricorn southern summer equinox Mar Sep equator","Perihelion nearest sun January","Aphelion farthest July","Seasons."],
["Equinox equal day night sun equator March September:","Solstice longest shortest day tropics","Eclipse moon shadow","Tides spring neap","Earth movement."],
["Great circle plane centre earth shortest distance routes:","Equator meridians small circles parallels except equator","Rhumb line constant bearing longer","Contour line","Navigation."],
["Earth spheres lithosphere rock hydrosphere water atmosphere air:","Biosphere living organisms interactions energy water cycle","Cryosphere ice","Pedosphere soil","Spheres."],
["Internal structure crust mantle core composition:","Oceanic continental crust lithosphere asthenosphere outer liquid inner solid core","SIAL silica aluminium continental SIMA silica magnesium oceanic","Structure."],
["Mohorovicic discontinuity crust mantle Gutenberg mantle core:","Seismic waves speed density temperature pressure depth","Plate boundaries","Rock cycle","Earth interior."],
["Solar eclipse moon between sun earth new moon:","Lunar eclipse earth shadow full moon","Tides moon sun gravity spring alignment neap right angle","Eclipses."],
["Tides rise fall sea moon gravity sun rotation:","Spring high range new full neap low quarter coastal fishing navigation","Ocean currents wind","Waves wind fetch","Hydrosphere."]
]);

add("Rocks Tectonics Volcanoes and Earthquakes",[
["Igneous rocks cooled molten magma lava intrusive extrusive:","Granite coarse intrusive basalt fine extrusive obsidian glass pumice","Sedimentary layers fossils sandstone limestone","Metamorphic heat pressure marble slate","Rocks."],
["Sedimentary compaction cementation sediments strata fossils:","Sandstone shale limestone conglomerate coal petroleum reservoirs","Granite basalt igneous","Gneiss schist metamorphic","Rocks."],
["Metamorphic existing rock heat pressure recrystallisation:","Limestone marble shale slate sandstone quartzite granite gneiss","Basalt lava","Sandstone sediment","Rocks."],
["Rock cycle igneous weathering sediment lithification metamorphism melting:","Uplift erosion deposition burial subduction magma","Water cycle evaporation","Carbon cycle photosynthesis","Cycle."],
["Uses rocks granite building road aggregate limestone cement:","Marble decoration slate roofing sand glass quartz electronics coal fuel","Clay bricks pottery kaolin ceramics","Resources."],
["Plate tectonics lithosphere plates mantle convection ridge subduction:","Divergent constructive convergent destructive transform conservative boundaries","Continental drift Wegener Pangaea fossils coastline","Theory."],
["Compressional forces folding anticline syncline fold mountains:","Tensional faulting rift valley block mountains horst graben","Volcanic cone lava","Weathering exfoliation","Tectonic."],
["Fold mountains Himalayas Alps Andes Atlas young compression:","Block Vosges Black Forest fault uplift residual old erosion","Volcanic Kilimanjaro Fuji","Dome plateau uplift","Mountains."],
["Fault normal tension reverse compression strike-slip lateral:","Earthquake focus hypocentre epicentre surface seismic waves","Fold anticline arch syncline trough","Faults."],
["Rift valley downfaulted graben East African Rift:","Horst upstanding block between faults","Graben syncline fold","Caldera volcanic collapse","Landforms."],
["Volcano vent magma chamber conduit crater lava ash:","Shield fluid basalt gentle composite viscous explosive layers cinder cone","Dome viscous plug","Caldera collapsed crater lake","Volcanism."],
["Intrusive igneous batholith large deep dyke vertical sill horizontal:","Laccolith dome lens lopolith saucer volcanic neck plug","Lava plateau flood basalt Deccan","Features."],
["Volcanic benefits fertile soil geothermal tourism minerals:","Hazards lava ash gas lahar pyroclastic climate agriculture health","Earthquake tsunami","Impacts."],
["Earthquake sudden seismic energy fault movement magnitude Richter moment:","Intensity Mercalli damage seismograph epicentre focus tsunami undersea","Volcanic eruption lava","Landslide mass movement","Earthquakes."],
["Major earthquake volcanic zones Pacific Ring Fire:","Mid-Atlantic Ridge Iceland East Africa Rift Himalayas Mediterranean","Stable shield interior fewer","Distribution."],
["Plateau elevated flat land intermontane volcanic dissected:","Jos Plateau Nigeria lava residual erosion plains deposition structural","Plain low flat relief flood coastal","Landforms."],
["Karst limestone solution carbonation sinkhole doline uvala:","Cavern stalactite ceiling stalagmite floor pillar disappearing stream","Desert dune barchan","Glacial moraine","Limestone."],
["Desert landforms dune barchan crescent seif longitudinal:","Yardang ventifact deflation hollow oasis wadi inselberg pediment","Karst sinkhole","Coastal spit","Arid."],
["Coastal erosion cliff wave-cut platform cave arch stack stump:","Deposition beach spit bar tombolo lagoon longshore drift","River meander oxbow","Glacial cirque","Coast."],
["Continental drift evidence coast fit fossils glacial deposits rocks:","Sea floor spreading magnetic stripes plate tectonics mechanism","Weathering onion skin","River capture","Evidence."]
]);

add("Denudation Weathering Erosion and Rivers",[
["Denudation wearing land weathering erosion mass movement deposition:","Agents water wind ice waves gravity chemical biological","Tectonic uplift construction","Volcanism deposition lava","Processes."],
["Physical weathering freeze-thaw frost shattering exfoliation onion:","Thermal expansion salt crystallisation pressure release roots burrowing","Chemical hydrolysis oxidation carbonation solution","Weathering."],
["Chemical weathering hydrolysis feldspar clay oxidation iron rust:","Carbonation limestone calcium bicarbonate solution salts hydration","Freeze thaw cracks","Root wedging biological","Weathering."],
["Tropical weathering deep chemical hot wet hydrolysis laterite:","Inselberg bornhardt exfoliation dome tors joint blocks Nigeria","Frost shattering temperate","Salt desert","Tropics."],
["Mass movement gravity soil creep solifluction landslide:","Rockfall avalanche mudflow slump water lubrication slope undercut vegetation removal","River erosion hydraulic","Wind deflation","Movement."],
["River erosion hydraulic action abrasion corrasion attrition:","Corrosion solution chemical load bed suspended dissolved","Deposition velocity fall competence capacity","Processes."],
["Upper course steep V valley interlocking spurs waterfall gorge:","Rapids potholes vertical erosion headward capture","Middle meander floodplain","Lower delta levee","River stages."],
["Waterfall resistant rock over soft undercut plunge pool retreat:","Gorge downstream rapids knickpoint rejuvenation","Meander outer erosion inner deposition","Oxbow cutoff","Landform."],
["Middle course lateral erosion meander slip-off slope river cliff:","Floodplain alluvium levee natural embankment oxbow lake","Delta distributaries sea deposition","Features."],
["Lower course deposition floodplain levee delta estuary:","Braided channels load velocity falls alluvial fan mountain front","V valley waterfall","Landforms."],
["Drainage patterns dendritic tree radial volcano dome:","Trellis folded rocks parallel slope rectangular joints centripetal basin deranged glacial","Basin watershed divide tributary confluence","Patterns."],
["River capture headward erosion pirate stream elbow capture:","Misfit stream wind gap beheaded valley rejuvenation terraces incised meander","Delta distributary","Capture."],
["Wind erosion deflation abrasion ventifact yardang desert pavement:","Deposition dunes barchan seif loess fine silt China","Wave erosion cliff","Glacial plucking","Aeolian."],
["Glacial erosion plucking abrasion cirque arete pyramidal peak:","U valley hanging valley fjord moraine drumlin esker outwash","River V valley","Karst doline","Ice."],
["Wave erosion hydraulic compressed air abrasion attrition corrosion:","Cliff notch cave arch stack stump wave-cut platform longshore drift spit","Delta river","Coastal."],
["Soil erosion sheet rill gully splash wind:","Causes deforestation overgrazing cultivation slope rainfall control terracing cover crops","Deposition alluvium","Hazards."],
["Deposition occurs velocity energy competence capacity falls:","Sorting graded bedding alluvium delta beach dune moraine","Erosion load increases","Process."],
["Rejuvenation uplift sea level fall renewed vertical erosion:","Knickpoint waterfall terraces incised meanders valley in valley","Old age peneplain Davis cycle","River."],
["Davis cycle youth maturity old age peneplain monadnock:","Critique climate tectonics dynamic equilibrium","Plate tectonics","Weathering types","Geomorphology."],
["Human denudation mining quarrying deforestation construction agriculture:","Accelerated erosion sedimentation flooding landslide conservation afforestation","Natural uplift","Impacts."]
]);

add("Oceans Lakes and Water Bodies",[
["Oceans Pacific largest Atlantic Indian Southern Arctic:","Seas smaller partly enclosed Mediterranean Red Caribbean South China","Continents land","Hydrosphere."],
["Ocean salinity average35 parts thousand evaporation precipitation:","River inflow ice melt enclosed Red Sea high Baltic low temperature currents","Tides moon","Waves wind","Salinity."],
["Ocean relief continental shelf slope abyssal plain mid-ocean ridge:","Trench subduction Mariana seamount guyot island arc","Delta floodplain","Karst sinkhole","Seabed."],
["Warm ocean currents equator poles Gulf Stream Kuroshio:","Cold poles equator Labrador Canary Benguela Humboldt Peru","Causes wind Coriolis temperature salinity density coast configuration","Currents."],
["Effects warm current mild wet coast fishing plankton navigation ice-free:","Cold current dry fog desert upwelling rich fisheries Peru Namibia","Climate rainfall temperature","Impacts."],
["Canary cold current NW Africa Sahara coast dry:","Guinea warm current West Africa rainfall coast Nigeria","Benguela cold Namibia Namib desert","Africa currents."],
["Upwelling cold nutrient water surface plankton fish Peru:","El Niño warm Pacific weak trade rainfall flood drought fisheries disruption","La Niña cold stronger","Ocean atmosphere."],
["Lakes tectonic rift Tanganyika Malawi crater volcanic:","Glacial Great Lakes oxbow river lagoon coastal artificial reservoir Kainji","Uses water fishing transport irrigation HEP tourism","Types."],
["Lake Chad shallow shrinking Sahel irrigation fishing climate abstraction:","Victoria largest Africa surface Tanganyika deep long rift","Volta Ghana Akosombo reservoir","Africa lakes."],
["Uses oceans transport trade fishing minerals oil gas:","Tourism recreation climate regulation carbon sink desalination tidal energy","Pollution overfishing oil spill plastic acidification","Resources."],
["Waves wind fetch duration strength swash backwash:","Constructive deposition gentle destructive erosion steep storm","Tides moon gravity","Currents circulation","Coastal."],
["Longshore drift waves oblique swash backwash perpendicular sediment:","Spit bar tombolo beach nourishment groynes sea wall management","Delta river sediment","Coastal deposition."],
["Estuary tidal river mouth funnel mixing fresh salt:","Delta deposition distributaries low tidal range sediment supply","Lagoon barrier beach enclosed","Ria drowned valley fjord glacial","Coast."],
["Coral reef warm shallow clear tropical polyps limestone:","Atoll ring lagoon fringing barrier Great Barrier Australia bleaching warming acid","Mangrove swamp coast Nigeria","Ecosystem."],
["Wetlands swamp marsh mangrove flood control nursery carbon:","Niger Delta mangrove oil pollution reclamation fisheries biodiversity","Desert oasis","Savanna grassland","Ecosystem."],
["Groundwater aquifer permeable rock water table well borehole:","Artesian confined pressure spring oasis recharge infiltration impermeable aquiclude","Surface runoff river","Water."],
["Water cycle evaporation transpiration condensation precipitation:","Infiltration percolation runoff storage groundwater interception throughflow","Carbon cycle","Hydrological."],
["Drainage basin area river tributaries watershed divide:","Discharge volume time hydrograph lag time peak flood urbanisation vegetation","Long profile gradient","River."],
["Flood causes intense rain saturated soil deforestation urban impermeable:","River bank overflow coastal storm surge dam release control levee warning zoning","Drought rainfall deficit","Hazard."],
["Ocean acidification CO2 carbonic acid shell coral harm:","Sea level rise thermal expansion ice melt coastal erosion salt intrusion","Overfishing bycatch","Climate impacts."]
]);

add("Weather Climate and Climate Change",[
["Weather short-term atmosphere hours days temperature rain wind:","Climate average weather30years patterns seasons classification","Meteorology weather climatology climate","Concepts."],
["Elements temperature rainfall humidity pressure wind cloud sunshine:","Factors latitude altitude distance sea ocean currents relief prevailing winds","Instruments thermometer rain gauge barometer anemometer","Weather."],
["Atmosphere troposphere weather stratosphere ozone mesosphere thermosphere:","Greenhouse gases water vapour CO2 methane nitrous ozone UV","Pressure decreases altitude","Structure."],
["Temperature lapse rate decreases altitude6.5°C km:","Inversion temperature increases height fog pollution valley frost","Continentality interior extreme range maritime moderated","Factors."],
["Rainfall types convectional heating equatorial afternoon thunderstorms:","Relief orographic windward upland leeward rain shadow frontal cyclonic air masses","Dew condensation surface fog cloud ground","Precipitation."],
["Pressure belts equatorial low ITCZ subtropical high trade winds:","Westerlies polar easterlies monsoon seasonal reversal land sea heating","Cyclone low anticline high anticyclone","Circulation."],
["Air mass large uniform temperature humidity source region:","Maritime tropical warm moist continental polar cold dry fronts boundary","ITCZ convergence trade winds Nigeria harmattan continental tropical Sahara","Air masses."],
["Nigeria climate south-west monsoon maritime tropical rain:","North-east harmattan continental tropical dry dust Dec-Feb ITCZ migration seasons","Altitude Jos cooler","Regional."],
["Greek climate zones torrid temperate frigid latitude:","Köppen temperature precipitation vegetation A tropical B dry C temperate D continental E polar","Thornthwaite water balance","Classification."],
["Köppen Af tropical rainforest Am monsoon Aw savanna:","BWh hot desert BSh steppe Cfb marine west coast Dfb continental ET tundra","Climate types."],
["Equatorial climate hot wet all year convection Amazon Congo Malaysia:","Savanna wet dry season grassland Sudan Sahel monsoon India seasonal reversal","Mediterranean hot dry summer wet winter Cs","Types."],
["Desert climate low rainfall high evaporation Sahara Arabia:","Tundra low temperature permafrost mosses lichens polar ice cap","Temperate grassland steppe prairie pampas","Types."],
["Weather instruments thermometer temperature barometer pressure:","Rain gauge precipitation anemometer wind speed wind vane direction hygrometer humidity","Stevenson screen shade ventilation sunshine recorder Campbell Stokes","Instruments."],
["Climate graph monthly temperature line rainfall bars:","Isotherm equal temperature isohyet rainfall isobar pressure synoptic chart","Choropleth population","Data."],
["Climate change long-term shift natural volcanic solar orbit:","Anthropogenic greenhouse fossil fuels deforestation agriculture industry warming","Weather daily variability","Science."],
["Greenhouse effect gases trap outgoing longwave radiation:","Enhanced CO2 methane nitrous fluorinated deforestation cement livestock rice landfill","Ozone depletion CFC UV separate","Mechanism."],
["Impacts climate change sea level flood drought heatwave:","Crop yield water disease migration ecosystem coral bleaching extreme weather Nigeria erosion desertification","Mitigation renewable efficiency reforestation","Effects."],
["Mitigation reduce emissions renewable solar wind hydro geothermal:","Adaptation flood defence drought crops irrigation early warning resilient infrastructure","Carbon capture storage methane waste management","Responses."],
["Urban heat island built surfaces waste heat less vegetation:","Temperature higher rural pollution fog rainfall runoff microclimate","Altitude lapse","Settlement climate."],
["El Niño Southern Oscillation Pacific warming trade winds weaken:","La Niña cooling drought flood regional teleconnections agriculture fisheries","Monsoon seasonal","Variability."]
]);

add("Vegetation and Soils",[
["Vegetation plant community climate soil relief human factors:","Succession pioneer climax equilibrium disturbance fire grazing cultivation","Biome large ecosystem climate vegetation animals","Concepts."],
["Tropical rainforest evergreen broadleaf layers emergents canopy:","Buttress roots lianas epiphytes drip tips high biodiversity Amazon Congo SE Asia","Savanna grass scattered trees","Biomes."],
["Savanna tropical grassland wet dry season acacia baobab:","Fire grazing drought adaptation deep roots thick bark small leaves Sudan Guinea Sahel","Desert cactus succulent","Vegetation."],
["Desert vegetation xerophytes cactus succulent deep roots:","Ephemeral short life cycle rain oasis date palm Sahara Namib Kalahari","Mangrove salt tolerant pneumatophores","Adaptation."],
["Mediterranean vegetation sclerophyll evergreen shrubs olive cork oak:","Hot dry summer wet winter fire adaptation thick waxy leaves maquis chaparral","Temperate deciduous oak beech seasonal leaf fall","Biomes."],
["Temperate grassland prairie steppe pampas veld fertile chernozem:","Coniferous taiga pine spruce cold acidic podzol Canada Russia Scandinavia","Tundra moss lichen permafrost","Biomes."],
["Mangrove coastal swamp salt water roots pneumatophores nursery:","Niger Delta deforestation oil pollution coastal protection carbon fisheries","Rainforest inland","Wetland."],
["Human impact vegetation deforestation logging farming fuelwood urban:","Overgrazing bush burning mining invasive species conservation reforestation agroforestry","Succession natural","Impacts."],
["Soil weathered rock organic matter water air organisms:","Properties texture structure colour pH fertility porosity permeability horizon profile","Parent material climate organisms relief time","Definition."],
["Soil formation factors CLORPT climate organisms relief parent time:","Weathering leaching eluviation illuviation humification laterisation podzolisation","Erosion deposition","Pedogenesis."],
["Soil profile O organic A topsoil E leached B subsoil:","C weathered parent R bedrock horizon characteristics roots minerals","Texture sand silt clay triangle","Profile."],
["Soil texture proportions sand silt clay drainage workability:","Structure aggregates crumb blocky prismatic porosity aeration root growth","pH acidity alkalinity nutrients","Properties."],
["Tropical soils laterite/latosol leached iron aluminium red infertile:","Ferruginous savanna clay alluvial floodplain fertile volcanic young fertile","Desert sandy saline low organic","Types."],
["Nigeria soils southern leached acidic forest northern ferruginous:","Alluvial Niger Benue fadama hydromorphic swamp mangrove saline Jos volcanic","Laterite hardpan erosion","Regional."],
["Soil erosion loss topsoil water wind deforestation overgrazing:","Conservation terracing contour ploughing cover crop mulching afforestation strip cropping","Fertiliser manure lime fallow rotation","Management."],
["Soil fertility nutrients NPK organic matter pH structure moisture:","Leaching heavy rain crop removal burning fallow shifting cultivation nutrient cycle rainforest","Salinisation irrigation evaporation","Fertility."],
["Desertification land degradation arid semi-arid climate human:","Overgrazing deforestation cultivation drought Sahel shelter belts water management","Deforestation forest loss","Hazard."],
["Conservation vegetation national parks forest reserves game reserves:","Sustainable logging replanting community forestry REDD carbon biodiversity","Bush burning uncontrolled","Methods."],
["Altitudinal zonation vegetation temperature rainfall mountain slopes:","Rainforest montane forest bamboo moorland alpine Kilimanjaro Cameroon","Latitude zonation equator poles","Zonation."],
["Ecosystem biotic abiotic producers consumers decomposers:","Food chain web energy pyramid nutrient carbon nitrogen water cycles biodiversity","Habitat niche population community","Ecology."]
]);

add("Environmental Resources Hazards and Conservation",[
["Environmental resources land soil water vegetation minerals atmosphere:","Renewable solar wind hydro biomass geothermal replenished non-renewable fossil minerals finite","Recyclable metals glass plastic","Resources."],
["Renewable resources sustainable yield forest fish water soil:","Overuse depletion degradation rate regeneration conservation management","Non-renewable coal oil gas uranium","Classification."],
["Mineral resources metallic iron copper bauxite non-metallic limestone:","Energy coal petroleum gas uranium distribution Nigeria oil Niger Delta tin Jos coal Enugu","Uses industry export revenue employment pollution","Resources."],
["Land ecosystem producers herbivores carnivores decomposers soil climate:","Energy flow nutrient cycling balance disturbance resilience human agriculture urban","Aquatic ecosystem ocean lake","Interaction."],
["Environmental balance dynamic equilibrium feedback carrying capacity:","Human population consumption technology IPAT impact overshoot ecological footprint","Succession climax","Concepts."],
["Natural hazards earthquake volcano flood drought landslide tsunami:","Man-induced erosion deforestation pollution desertification oil spill industrial accident","Vulnerability exposure capacity risk disaster","Hazards."],
["Drought prolonged rainfall deficit water crop livestock famine:","Sahel desertification irrigation drought-resistant crops early warning food reserve","Flood excess water","Hazard."],
["Flood river coastal flash urban causes impacts displacement disease:","Control drainage levee dam afforestation zoning warning wetland restoration","Drought control irrigation","Hazard."],
["Pollution air water land noise contaminants harm health ecosystem:","Oil spill Niger Delta gas flaring plastic sewage industrial effluent vehicle emissions","Conservation recycling","Pollution."],
["Soil erosion gully South-East Nigeria rainfall deforestation:","Control terracing vegetation check dam drainage land use planning","Desertification north","Hazard."],
["Deforestation causes logging agriculture fuelwood urban mining:","Effects biodiversity carbon erosion flood climate livelihood conservation reforestation","Afforestation planting new forest reforestation replant","Hazard."],
["Environmental conservation wise use protection preservation resources:","National parks reserves sustainable harvesting recycling renewable energy EIA legislation education","Exploitation maximum profit","Conservation."],
["EIA environmental impact assessment project effects mitigation approval:","NESREA Nigeria standards enforcement oil spill NOSDRA state agencies","NAFDAC food drugs","Management."],
["Sustainable development meet present needs future generations:","Brundtland economic social environmental pillars intergenerational equity","Growth GDP only","Concept."],
["Waste management reduce reuse recycle recover disposal:","Landfill leachate incineration compost e-waste hazardous plastic circular economy","Open dumping burning pollution","Management."],
["Water conservation rainwater harvesting drip irrigation recycling:","Watershed protection dam reservoir groundwater recharge pollution control pricing","Over-abstraction aquifer depletion","Resources."],
["Biodiversity genetic species ecosystem variety value medicine food:","Threat habitat loss overexploitation invasive pollution climate conservation hotspot","Monoculture plantation","Ecology."],
["Climate hazards heatwave wildfire storm sea level adaptation:","Early warning resilient infrastructure insurance land zoning ecosystem restoration","Mitigation emissions","Risk."],
["Resource curse oil dependence corruption Dutch disease pollution:","Diversification agriculture manufacturing sovereign fund transparency local content","Mineral wealth guaranteed development","Nigeria."],
["Carrying capacity maximum population environment support sustainably:","Overpopulation resources technology consumption distribution Malthus Boserup innovation","Population density people area","Concept."]
]);

add("Population Distribution Growth and Migration",[
["Population total people area census enumeration demographic data:","Density population land area distribution spatial pattern growth change time","Birth rate births1000 death rate deaths1000 natural increase difference","Concepts."],
["Dense population NE USA industry urban Amazon sparse rainforest:","India fertile Ganges monsoon Japan coastal urban industry West coast Southern Africa sparse desert mining ports","Factors physical human","Distribution."],
["Physical factors population climate relief soil water minerals:","Human industry transport urbanisation government policy history security technology","Sparse desert mountain polar swamp dense fertile plain coast","Factors."],
["Population growth births deaths migration natural increase:","Fertility mortality life expectancy age structure momentum family planning education women","Demographic transition stages","Growth."],
["Demographic transition high birth death to low birth death:","Stage2 death falls population explosion stage3 birth falls stage4 low stable ageing","Population pyramid structure","Model."],
["Population pyramid age sex cohorts dependency youth old:","Expansive broad base high birth constrictive low birth ageing stationary","Sex ratio males females100","Structure."],
["Problems rapid growth unemployment housing congestion services:","Food land environmental pressure dependency crime infrastructure Nigeria youth bulge","Ageing pension healthcare labour shortage Europe Japan","Problems."],
["Overpopulation resources insufficient standard living technology:","Underpopulation resources underused labour market optimum balance welfare","Population density alone not overpopulation","Concepts."],
["Migration movement residence internal rural-urban interregional:","International emigration immigration refugee asylum forced voluntary seasonal return","Push pull factors Lee intervening obstacles","Types."],
["Push factors unemployment drought conflict land pressure poor services:","Pull jobs wages education healthcare urban amenities security family networks","Brain drain skilled emigration remittances","Migration."],
["Effects origin labour loss ageing remittances reduced pressure:","Destination labour skills cultural diversity congestion housing xenophobia services","Rural depopulation urban growth","Impacts."],
["Urbanisation increasing proportion population towns cities:","Urban growth absolute number suburbanisation counterurbanisation megacity primate city","Rural-urban migration natural increase reclassification","Concepts."],
["Population resource labour market innovation tax soldiers consumers:","Human capital education health skills productivity demographic dividend youth employment","Dependency burden children elderly","Resource."],
["Census de facto present night de jure usual residence:","Undercount nomads conflict distrust cost politics ethnicity religion Nigeria","Sample survey vital registration births deaths","Data."],
["Life expectancy average years newborn mortality healthcare nutrition:","Infant mortality deaths under1 per1000 births development indicator","Fertility rate children woman replacement2.1","Indicators."],
["Ageing population low fertility longevity dependency pension:","Japan Europe healthcare labour immigration pronatalist policy retirement age","Youthful Africa education jobs","Structure."],
["Refugee forced persecution war disaster asylum protection:","Internally displaced within country IDP Nigeria insurgency flood","Economic migrant voluntary jobs","Migration."],
["Nomadism pastoral movement livestock water pasture Fulani Sahel:","Transhumance seasonal conflict farmers grazing reserves ranching climate","Sedentary farming settlement","Mobility."],
["Population policy antinatalist family planning China one-child history:","Pronatalist incentives Europe Japan immigration education female empowerment","Reproductive health rights","Policy."],
["Optimum population resources technology maximum per capita welfare:","Malthus food arithmetic population geometric famine Boserup innovation intensification","Carrying capacity environment","Theory."]
]);

add("Settlement Rural and Urban",[
["Settlement place people live buildings functions size pattern:","Rural agriculture dispersed nucleated linear urban town city conurbation megalopolis","Site physical location situation relative surroundings","Concepts."],
["Dispersed settlement isolated farmsteads land tenure relief water:","Nucleated clustered village defence water social linear road river coast transport","Planned grid government estate","Patterns."],
["Rural settlement functions farming fishing mining market dormitory:","Factors water soil relief defence route kinship land tenure services","Problems isolation services youth migration poverty infrastructure","Rural."],
["Urban settlement non-agricultural industry commerce administration transport:","Classification size function capital port industrial resort university religious market","Hierarchy hamlet village town city metropolis","Urban."],
["Urban growth industrialisation transport trade administration mining:","Port Lagos mining Jos Enugu coal capital Abuja education Ibadan historical","Push pull migration natural increase","Factors."],
["Central place theory Christaller market threshold range hierarchy:","Sphere influence services hexagonal market areas transport principle deviations","Urban land use Burgess concentric Hoyt sector Harris multiple nuclei","Models."],
["Burgess concentric zone CBD transition working residential commuter:","Hoyt sector transport routes Harris Ullman multiple nuclei separate centres","Bid rent land value centre accessibility","Urban structure."],
["CBD central business district offices retail banks transport high land value:","Day population congestion vertical buildings few residents redevelopment","Suburb residential outskirts dormitory","Land use."],
["Problems urban housing slum congestion traffic pollution unemployment:","Waste water sanitation crime flooding heat island informal settlement Lagos","Solutions planning transport housing renewal green infrastructure","Urban problems."],
["Rural-urban interrelationship food raw materials labour market:","Remittances services manufactured goods information return migration peri-urban","Urban primacy largest city dominance","Linkages."],
["Western Europe urban industrial historic dense planned green belt:","USA suburban sprawl automobile edge city segregation zoning grid","Middle East oasis oil cities water desalination migrant labour","Regional."],
["West Africa urban colonial ports primate Lagos Accra Dakar:","Informal economy settlements rapid growth infrastructure deficit markets transport","Indigenous cities Kano Ibadan Benin precolonial trade","Regional."],
["Site factors settlement water dry point defence bridging point:","Gap route focus nodal transport resource fertile soil shelter harbour","Situation accessibility hinterland trade routes","Location."],
["Function settlement dominant activity port industrial administrative:","Multifunctional capital commercial industrial educational Lagos Abuja Ibadan","Dormitory commuter suburb","Classification."],
["Urban sprawl low-density expansion fringe farmland car dependence:","Suburbanisation middle class housing counterurbanisation rural lifestyle remote work","Gentrification affluent renewal displacement","Processes."],
["Informal settlement unplanned inadequate tenure services slum:","Upgrading water sanitation roads tenure microfinance self-help eviction problems","Site service plots","Housing."],
["Smart city ICT data transport energy governance services:","Sustainable compact mixed use public transport green space flood resilience","Megacity10million primate dominance","Planning."],
["Rural development agriculture roads water electricity health education:","Cooperatives microcredit extension market storage youth employment agro-processing","Urban bias investment","Development."],
["Settlement hierarchy services threshold population range distance:","High order hospital university infrequent low order shop frequent local","Rank-size rule city population","Geography."],
["Conurbation merged urban areas industrial Ruhr Randstad:","Megalopolis huge urban region BosWash USA metropolitan area commuting","City region functional urban area","Terms."]
]);

add("Agriculture Industry Transport Trade and Tourism",[
["Economic activities primary extraction agriculture mining fishing:","Secondary manufacturing construction tertiary services quaternary research ICT information","Informal economy unregistered street trade artisan","Classification."],
["Agriculture types subsistence shifting bush fallow commercial plantation:","Mixed farming livestock arable pastoral nomadic ranching irrigation market gardening","Factors climate soil relief capital labour market technology policy","Systems."],
["Shifting cultivation slash burn fallow fertility forest tropics:","Problems deforestation erosion short fallow population land pressure low yield","Plantation monoculture export capital mechanisation labour","Systems."],
["Commercial agriculture plantation cocoa rubber oil palm tea:","Ranching cattle extensive grassland dairy intensive market perishable horticulture","Irrigation arid rice cotton sugar","Types."],
["Problems agriculture Africa climate drought pests soil capital:","Land tenure inputs mechanisation storage transport price extension credit research","Solutions irrigation cooperative value chain agro-processing insurance","Problems."],
["Manufacturing types light consumer heavy capital footloose hi-tech:","Location raw material market labour power transport capital government agglomeration environment","Weber least cost transport labour agglomeration","Industry."],
["Industrial location weight-losing raw material steel cement:","Weight-gaining market beverages baking perishable footloose electronics skilled labour","Break bulk port transhipment","Location."],
["Importance industrialisation jobs value added exports technology:","Problems tropical Africa capital power infrastructure skills market import competition policy","Import substitution export processing zones local content","Industry."],
["Transport modes road flexible rail bulk water cheap air fast:","Pipeline oil gas animal human cable digital communication information movement","Accessibility connectivity network nodes routes density","Transport."],
["Problems transport Africa poor roads rail gauge ports congestion:","Cost maintenance funding border delays insecurity accidents climate flood","Solutions corridor rail port PPP maintenance regional integration","Problems."],
["Communication postal telephone radio television internet mobile:","ICT e-commerce banking education governance digital divide rural power cost","Transport physical goods people","Communication."],
["World trade exchange goods services comparative advantage resources:","Factors surplus demand transport technology tariffs currency political blocs commodity prices","Pattern developed manufactures developing primary terms trade","Trade."],
["Major commodities oil Middle East Nigeria copper Zambia Chile:","Cocoa Ghana Côte d’Ivoire coffee Brazil Ethiopia tea Kenya India wheat USA Ukraine","Routes shipping canals Panama Suez straits Malacca","Commodities."],
["Tourism travel leisure business outside usual environment:","Types domestic international eco cultural medical conference adventure beach safari","Importance forex jobs infrastructure conservation multiplier leakage seasonality","Tourism."],
["Tourist locations climate coast wildlife heritage mountains cities:","Problems pollution congestion culture water seasonality security infrastructure benefit leakage","Solutions ecotourism community planning diversification marketing","Tourism."],
["Agro-industry processing raw agricultural value addition jobs:","Backward forward linkages inputs packaging transport marketing rural development","Plantation export unprocessed low value","Development."],
["Mining types surface open cast underground shaft quarrying:","Impacts jobs revenue land degradation water pollution resettlement reclamation","Oil gas Niger Delta tin Jos coal Enugu gold Zamfara","Primary."],
["Fishing marine inland aquaculture overfishing trawling pollution:","Cold storage transport market EEZ piracy climate mangrove nursery conservation","Artisanal canoe commercial trawler","Primary."],
["Forestry lumber pulp paper fuelwood non-timber products:","Sustainable selective logging replanting certification agroforestry carbon REDD","Deforestation illegal logging","Primary."],
["Globalisation production trade finance technology multinational supply chains:","Opportunities market investment jobs threats competition dependency culture environment","Regional blocs ECOWAS AfCFTA EU WTO","Economy."]
]);

add("Nigeria Physical Geography and Population",[
["Nigeria West Africa Gulf Guinea Atlantic south latitude4-14N:","Longitude3-15E area923,768km² neighbours Benin Niger Chad Cameroon","36 states FCT Abuja capital Lagos commercial largest","Location."],
["Nigeria peoples Hausa-Fulani north Yoruba southwest Igbo southeast:","Ijaw Niger Delta Tiv Middle Belt Kanuri northeast Edo south-south minorities","Languages English official Hausa Yoruba Igbo","Peoples."],
["Relief coastal plain Niger Delta lowland southwest plains:","Jos Plateau central highlands Adamawa highlands Mandara northeast Niger Benue trough","Udi Nsukka hills southeast Obudu highlands","Relief."],
["Geology basement complex old crystalline north southwest:","Sedimentary basins Niger Delta oil Chad Sokoto Benue coal limestone","Minerals tin columbite Jos coal Enugu iron Itakpe gold","Geology."],
["Climate Nigeria tropical south rainforest Aw savanna north:","Rainfall decreases south north ITCZ monsoon harmattan temperature altitude Jos","Seasons wet Apr-Oct dry Nov-Mar south shorter dry","Climate."],
["Drainage Niger Benue confluence Lokoja Niger Delta distributaries:","Chad basin Komadugu Yobe inland drainage Cross Ogun Osun Kaduna Sokoto Rima","Lakes Chad Kainji Shiroro reservoir","Drainage."],
["Vegetation mangrove coast rainforest south Guinea savanna middle:","Sudan savanna north Sahel far northeast montane Jos Obudu derived savanna fire farming","Deforestation desertification","Vegetation."],
["Soils Nigeria southern leached acidic lateritic forest:","Northern ferruginous savanna alluvial fadama floodplain hydromorphic swamp volcanic Jos","Erosion gully southeast salinisation irrigation north","Soils."],
["Population Nigeria largest Africa youthful rapid growth urbanisation:","Dense Lagos southwest southeast Kano fertile north sparse Middle Belt northeast arid","Factors climate soil industry history transport security","Population."],
["Migration Nigeria rural-urban Lagos Abuja Port Harcourt jobs:","Internal ethnic trade education IDP conflict flood international brain drain remittances","Problems housing congestion unemployment services","Migration."],
["Natural resources oil gas Niger Delta coal Enugu tin Jos:","Iron ore Itakpe limestone Ewekoro bitumen Ondo gold Zamfara lead zinc Ebonyi","Water HEP Kainji Shiroro Jebba Mambilla","Resources."],
["Conservation resources forest reserves national parks Yankari Cross River:","Oil pollution gas flaring reclamation recycling renewable solar hydro wind","Desertification shelter belt Great Green Wall","Conservation."],
["Niger Delta wetlands mangrove creeks oil gas fishing:","Pollution spills gas flaring coastal erosion flooding livelihood conflict cleanup","Ports Port Harcourt Warri Calabar Onne","Region."],
["Middle Belt transition forest savanna Niger Benue agriculture:","Yam cassava maize rice livestock ethnic diversity conflict farmer herder","Jos tin mining plateau cool climate vegetables","Region."],
["Northern Nigeria Sudan Sahel savanna Hausa Fulani Kano Kaduna:","Groundnut cotton millet sorghum irrigation Hadejia Jamaare desertification drought","Trans-Saharan trade history Kano leather textiles","Region."],
["Southwest Yoruba Lagos Ibadan cocoa oil palm industry ports:","Rainforest derived savanna Ogun Osun rivers urbanisation education commerce","Abeokuta Olumo Rock Idanre hills","Region."],
["Southeast Igbo Onitsha Aba Enugu coal trade manufacturing:","High density erosion gully palm produce cassava yam land pressure migration","Nsukka Udi hills Cross River","Region."],
["South-south Niger Delta Ijaw Itsekiri Urhobo Edo oil ports:","Mangrove rainforest fishing crude gas petrochemicals environmental degradation","Benin City historical bronze rubber oil palm","Region."],
["North-east Kanuri Maiduguri Lake Chad Mandara mountains:","Sahel drought desertification insurgency displacement agriculture livestock gum arabic","Chad basin oil exploration","Region."],
["North-central Abuja capital Jos Plateau Niger Benue confluence:","Minerals tin columbite agriculture yam rice tourism waterfalls Gurara Farin Ruwa","Ethnic diversity Tiv Idoma Igala Nupe Gwari","Region."]
]);

add("Nigeria Economic Geography and ECOWAS",[
["Nigeria agriculture subsistence mixed shifting irrigation plantation:","Cocoa southwest rubber Edo Delta oil palm south groundnut north cotton millet sorghum yam cassava","Problems capital inputs climate storage transport land tenure pests","Agriculture."],
["Cash crops cocoa Ondo Cross River rubber Edo Delta:","Oil palm Edo Delta Imo groundnut Kano cotton Kaduna Katsina tea Mambilla coffee Plateau","Food crops yam Middle Belt cassava south rice Ebonyi Kebbi maize north","Crops."],
["Irrigation schemes Hadejia Jamaare Kano River Bakolori Sokoto:","Fadama floodplain dry season vegetables rice wheat sugar control water salinisation","Dams Kainji Shiroro Jebba irrigation HEP fishing flood","Agriculture."],
["Manufacturing Nigeria Lagos Ogun textiles food cement beverages:","Kano textiles leather Kaduna refinery textiles Aba footwear garments Onitsha plastics trade","Location market port labour power raw material capital infrastructure","Industry."],
["Industries products 【entity-Dangote¦canonical_name=Dangote】 cement Obajana Ibese refinery Lekki:","Petrochemicals Eleme Warri steel Ajaokuta aluminium Ikot Abasi paper Jebba Iwopin","Problems power finance import inputs technology policy smuggling","Industry."],
["Transport Nigeria roads dominant rail Lagos Kano Port Harcourt Maiduguri:","Standard gauge Lagos Ibadan Abuja Kaduna Itakpe Warri ports Lagos Apapa Tin Can Onne","Air Lagos Abuja Kano Port Harcourt inland water Niger Benue","Transport."],
["Communication Nigeria mobile GSM internet fibre satellite NigComSat:","NIPOST postal radio television digital banking e-commerce rural divide power cost","Transport communication complement trade information","Communication."],
["Nigeria trade exports crude oil gas cocoa sesame cashew:","Imports machinery vehicles refined products wheat electronics chemicals China EU USA India","Balance trade oil price dependence diversification AfCFTA ECOWAS","Trade."],
["Regional trade Nigeria neighbours food livestock manufactured goods:","Smuggling border porosity currency insecurity infrastructure customs ECOWAS free movement","International trade ports shipping air cargo","Trade."],
["Tourism Nigeria Obudu Yankari Olumo Idanre Erin Ijesha:","Osun Osogbo Lekki Conservation Argungu Durbar Calabar Carnival Nike Art","Problems infrastructure security marketing funding maintenance seasonality","Tourism."],
["Importance tourism Nigeria jobs forex culture conservation regional:","Leakage imported inputs foreign ownership poor local linkages environmental damage","Ecotourism community based domestic tourism","Tourism."],
["ECOWAS Economic Community West African States founded1975 Lagos Treaty:","Objectives economic integration free movement trade customs union peace development","Members Nigeria Ghana Senegal Côte d’Ivoire Mali Niger Burkina Faso etc","Regional."],
["ECOWAS benefits larger market trade investment free movement:","Infrastructure corridors energy WAPP peacekeeping ECOMOG bargaining power","Problems language currency political instability border smuggling overlapping blocs funding","Evaluation."],
["ECOWAS institutions Commission Abuja Parliament Court Justice:","ECOWAS Bank Investment Development EBID WAHO health agency","African Union continental AfCFTA trade","Institutions."],
["Free movement ECOWAS citizens visa-free90days residence establishment:","Challenges border security crime smuggling xenophobia documentation implementation","Single currency Eco proposed convergence criteria","Integration."],
["Nigeria energy oil gas hydro solar biomass coal:","Power generation transmission distribution gas hydro Shiroro Kainji solar north rural mini-grid","Problems gas supply vandalism debt metering renewable transition","Energy."],
["Mineral development Nigeria solid minerals diversification gold lithium:","Artisanal mining environmental health formalisation value addition local processing","Oil dependence revenue volatility Niger Delta pollution","Resources."],
["Urban centres Nigeria Lagos primate commercial port industry:","Abuja capital administrative Kano commerce Ibadan education historical Port Harcourt oil","Problems housing traffic flooding waste unemployment informal settlement","Settlement."],
["Rural development Nigeria agriculture roads water electricity health:","Cooperatives microfinance extension storage agro-processing digital inclusion youth jobs","Rural-urban migration ageing farming","Development."],
["AfCFTA African Continental Free Trade Area Nigeria market access:","Rules origin infrastructure standards non-tariff barriers industrial competitiveness smuggling","ECOWAS regional building bloc","Trade."]
]);

const notes={
"Practical Geography Maps and GIS":`<h3>Practical Geography Maps GIS</h3><p>Map types topographical atlas plan, scale RF statement linear large small, distance area gradient bearing back bearing, contours relief profile intervisibility grid reference eastings northings, statistics bar pie choropleth dot flow isoline, chain prismatic compass traverse, GIS hardware software data layers vector raster remote sensing GPS applications Nigeria problems cost data skills power.</p>`,
"Earth as Planet Latitude Longitude and Time":`<h3>Earth Planet Coordinates Time</h3><p>Solar system rotation day night Coriolis revolution seasons tilt solstice equinox leap year, oblate spheroid proof, latitude parallels climate distance111km degree, longitude meridians time15° hour east ahead west behind Nigeria GMT+1 date line, great circle spheres crust mantle core eclipses tides.</p>`,
"Rocks Tectonics Volcanoes and Earthquakes":`<h3>Rocks Tectonics Volcano Earthquake</h3><p>Igneous granite basalt sedimentary sandstone limestone metamorphic marble slate rock cycle uses, plate tectonics divergent convergent transform compression fold anticline syncline tension fault rift horst, volcano shield composite caldera intrusive dyke sill batholith, earthquake focus epicentre magnitude Ring Fire plateau karst desert coastal landforms.</p>`,
"Denudation Weathering Erosion and Rivers":`<h3>Denudation Rivers</h3><p>Weathering physical freeze-thaw exfoliation chemical hydrolysis oxidation carbonation tropical laterite inselberg, mass movement creep landslide, river hydraulic abrasion attrition corrosion upper V waterfall middle meander floodplain lower levee delta drainage patterns capture wind glacial wave erosion deposition rejuvenation.</p>`,
"Oceans Lakes and Water Bodies":`<h3>Oceans Lakes Water</h3><p>Pacific Atlantic Indian Southern Arctic salinity shelf slope ridge trench, warm Gulf Guinea cold Canary Benguela Humboldt currents upwelling El Niño, lakes rift crater glacial oxbow lagoon reservoir Chad Victoria Tanganyika, ocean uses pollution waves longshore drift estuary delta coral mangrove groundwater water cycle flood.</p>`,
"Weather Climate and Climate Change":`<h3>Weather Climate Change</h3><p>Weather short climate30years elements factors latitude altitude continentality currents relief winds, rainfall convectional relief frontal pressure ITCZ trade monsoon harmattan air masses, Greek Köppen Af Am Aw BWh Cfb ET, instruments thermometer barometer rain gauge anemometer, greenhouse enhanced warming impacts mitigation adaptation urban heat island.</p>`,
"Vegetation and Soils":`<h3>Vegetation Soils</h3><p>Rainforest layers buttress lianas savanna fire drought desert xerophyte Mediterranean sclerophyll temperate grassland taiga tundra mangrove succession human deforestation. Soil CLORPT profile O A E B C R texture structure pH laterite ferruginous alluvial Nigeria erosion fertility desertification conservation ecosystem.</p>`,
"Environmental Resources Hazards and Conservation":`<h3>Resources Hazards Conservation</h3><p>Renewable solar wind hydro biomass non-renewable fossil minerals, ecosystem energy nutrient balance carrying capacity, hazards earthquake volcano flood drought erosion deforestation pollution desertification oil spill, conservation parks EIA NESREA sustainable development waste water biodiversity climate adaptation resource curse.</p>`,
"Population Distribution Growth and Migration":`<h3>Population Migration</h3><p>Density distribution Amazon sparse NE USA India Japan Southern Africa factors climate soil industry transport, birth death natural increase demographic transition pyramid dependency ageing, over under optimum population, migration push pull rural-urban refugee IDP nomadism brain drain remittances census life expectancy policy.</p>`,
"Settlement Rural and Urban":`<h3>Settlement</h3><p>Dispersed nucleated linear rural farming factors water defence route, urban classification function hierarchy central place threshold range Burgess Hoyt multiple nuclei CBD bid rent, urban problems slum congestion pollution flooding, rural-urban linkages Western Europe USA Middle East West Africa site situation sprawl informal smart sustainable city.</p>`,
"Agriculture Industry Transport Trade and Tourism":`<h3>Economic Activities</h3><p>Primary secondary tertiary quaternary, agriculture subsistence shifting plantation mixed pastoral irrigation problems, manufacturing location Weber raw market labour power agglomeration tropical Africa problems, transport road rail water air pipeline communication ICT, world trade commodities routes tourism types importance problems solutions globalisation.</p>`,
"Nigeria Physical Geography and Population":`<h3>Nigeria Physical Population</h3><p>West Africa Gulf Guinea4-14N3-15E923,768km²36 states FCT peoples Hausa-Fulani Yoruba Igbo minorities, relief coastal Jos Adamawa Mandara Niger Benue geology basement sedimentary oil coal tin, climate rainfall ITCZ harmattan drainage Niger Benue Chad vegetation mangrove rainforest Guinea Sudan Sahel soils population dense sparse migration resources conservation regions.</p>`,
"Nigeria Economic Geography and ECOWAS":`<h3>Nigeria Economy ECOWAS</h3><p>Agriculture cocoa rubber oil palm groundnut cotton yam cassava irrigation Hadejia Bakolori problems, manufacturing Lagos Ogun Kano Aba cement refinery steel problems power finance, transport roads rail ports air communication GSM, trade oil exports imports tourism Obudu Yankari Olumo, ECOWAS1975 objectives free movement benefits problems institutions Eco AfCFTA energy minerals urban rural development.</p>`
};

registerSubject("Geography",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();