
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("Nigeria Area Land Peoples Early Civilization",[
["Geographical zones Nigeria coastal forest savanna Sahel highland:","Peoples adaptation farming fishing herding trade environment settlement","Relations trade migration marriage war religion integration","Land peoples."],
["Nok culture central Nigeria terracotta heads iron smelting:","Early agriculture settlement art technology 500BC-AD200 Jos Plateau","Daima Lake Chad mound pottery iron fishing farming","Early centres."],
["Ife Yoruba sacred city Oduduwa bronze terracotta naturalism:","Oba divine kingship art religion urbanisation trade forest belt","Benin Edo Oba bronze plaques ivory walls palace art","Civilization."],
["Igbo-Ukwu bronze intricate ritual burial trade beads:","Eastern forest art metalwork 9th century Eze Nri religious political influence","Iwo Eleru rock shelter early human remains hunting gathering","Centres."],
["Monuments city walls Benin Kano Sungbo Eredo palace:","Durbi-ta-Kusheyi Katsina tomb Kuyambana Zaria queen walls defence shelter","Caves rock formations settlement refuge","Monuments."],
["Kanem-Borno Kanuri Lake Chad Sayfawa dynasty Islam trade:","Hausa states Kano Katsina Zaria Gobir Daura Bayajidda legend city states","Central Sudan trans-Saharan salt gold slaves leather","States."],
["Hausa Bakwai seven states Daura Kano Katsina Zaria:","Gobir Rano Biram Banza Bakwai Zamfara Kebbi Nupe Gwari","Sarkin king Islam trade craft agriculture cavalry","Hausa."],
["Niger-Benue Nupe Bida brass glass cavalry trade:","Jukun Kwararafa Wukari Igala Idah Attah Idoma Tiv segmentary Ebira iron","Middle Belt intergroup relations","States."],
["Igbo eastern forest decentralised village democracy age grade:","Umuna lineage title Ozo Eze Nri Aro trade oracle Ibibio Efik coastal","Political organisation republican consensus","Igbo."],
["Yoruba western forest Ife Oyo Ijebu Egba Ekiti Ondo:","Oba council Ogboni age grade urban agriculture craft trade religion Orisha","Edo Benin centralised Oba Iyase Uzama guilds","Yoruba Edo."],
["Coastal Niger Delta Efik Calabar Ijo Itsekiri Urhobo:","Fishing salt canoe trade house system delta city states European contact","Bonny Opobo Brass Warri Benin River","Coastal."],
["Economic activities agriculture hunting fishing husbandry horticulture:","Industries pottery salt iron blacksmith leather wood cloth dye food processing","Specialisation regional exchange markets","Economy."],
["Trade local regional long distance trans-Saharan routes:","Gold salt slaves kola leather ivory cloth horses books cowries currency","Markets Kano Katsina Bornu Salaga","Trade."],
["Expansion states warfare diplomacy marriage trade religion migration:","Tribute vassal province administration succession conflict fragmentation","Interstate relations alliance rivalry","State formation."],
["Origin traditions migration myth charter legitimacy identity:","Oduduwa Ife Bayajidda Daura Kisra Songhai Tsoede Nupe","Historical source oral archaeology linguistics written","Traditions."],
["Social organisation family lineage clan age grade title society:","Marriage kinship inheritance gender roles slavery pawnship caste craft guild","Religion traditional Islam Christianity later","Society."],
["Political organisation centralised monarchy decentralised village:","Council checks succession kingmaker military judicial tribute tax","Age grade Igbo Yoruba Ekpe Efik Ogboni","Government."],
["Iron technology Nok smelting tools weapons agriculture expansion:","Blacksmith guild Awka Igbo Bida Nupe Kano leather dye pits","Salt Uburu Awka Niger Delta","Industry."],
["Agriculture yam cassava later Americas maize groundnut cocoa:","Columbian exchange crops livestock disease population diet economy","Indigenous millet sorghum rice oil palm kola","Crops."],
["Integration peoples Nigeria trade language religion intermarriage:","Hausa lingua franca north Yoruba Igbo Pidgin later markets festivals","Conflict competition land succession slave raiding","Relations."]
]);

add("External Influences Islam Trans-Saharan Slave Trade",[
["Islam introduction West Africa trans-Saharan merchants scholars:","Kanem-Borno Hausaland Mali Songhai spread peaceful trade court urban","Impact law education architecture dress calendar literacy Arabic Ajami","Islam."],
["Trans-Saharan trade gold salt slaves ivory leather kola:","Routes Bornu Fezzan Kano Katsina Agadez Timbuktu caravans camel oasis","North Africa Arab Berber Tuareg middlemen","Trade."],
["Islamic scholarship Timbuktu Sankore Kano Katsina Bornu:","Quranic school mallam ulama manuscript astronomy law medicine","Sharia court Alkali emir administration","Education."],
["European contact Portuguese1472 Benin Warri Lagos coast:","Trade pepper ivory slaves cloth metal guns alcohol cowries missionaries","Dutch French British rivalry forts factories","Contact."],
["Trans-Atlantic slave trade demand Americas plantation sugar cotton:","Organisation African rulers merchants European ships Middle Passage triangular trade","Impact depopulation warfare insecurity economy society diaspora","Slave trade."],
["Triangular trade Europe manufactured Africa slaves Americas raw:","Middle Passage mortality resistance rebellion ship conditions seasoning","Plantation slavery racial ideology abolition","Trade."],
["Slave trade ports Badagry Lagos Bonny Calabar Old Calabar:","Aro network Igbo hinterland Oyo Dahomey Benin Delta house merchants","Jaja Opobo Nana Itsekiri later palm oil","Ports."],
["Impact slave trade population loss young productive warfare:","Gun slave cycle state militarisation craft decline agriculture insecurity moral social","African agency resistance abolition returnees Sierra Leone Liberia","Impact."],
["Abolition Britain1807 slave trade1833 slavery emancipation:","Squadron patrol legitimate commerce palm oil missionary exploration consuls","African resistance economic interest enforcement treaty","Abolition."],
["Legitimate commerce palm oil kernels groundnut cotton ivory:","Industrial revolution lubricant soap candle machinery demand Europe","Merchant companies Royal Niger Company UAC","Commerce."],
["Christian missionaries CMS Wesleyan Baptist Catholic education:","Badagry Abeokuta Calabar Onitsha Niger Mission Crowther Ajayi translation","Impact literacy printing health new elite cultural conflict","Missions."],
["Exploration Niger Mungo Park Clapperton Lander brothers:","Objective river course trade geography empire science missionary route","Quinine malaria steamship technology penetration","Exploration."],
["Consular authority British consul Bight Benin Biafra Lagos:","Treaties protectorate gunboat diplomacy jurisdiction merchant disputes","Lagos annexation1861 Kosoko Dosunmu palm oil slave suppression","Penetration."],
["Trading companies Royal Niger Company Goldie charter1886:","Monopoly Niger trade customs army treaties conquest administration transfer1900","UAC Lever Brothers palm produce cocoa","Companies."],
["European impact coast hinterland new crops goods weapons:","Mission education urbanisation dependency slave trade decline palm oil state conflict","Resistance adaptation selective borrowing","Impact."],
["North African influence architecture mosque palace dress food:","Arabic loanwords Hausa Kanuri scholarship law diplomacy pilgrimage Hajj","Berber Tuareg desert trade security","Influence."],
["Islam and traditional religion syncretism Bori Hausa:","Reform jihad criticism mixing innovation tax oppression later Sokoto","Sufi Qadiriyya Tijaniyya brotherhood","Religion."],
["Cowrie currency manilla brass rod cloth salt barter:","Monetisation trade tax bridewealth savings inflation supply European import","Kola currency prestige gift","Money."],
["Firearms European trade warfare state expansion slave raiding:","Cavalry north infantry forest canoe delta military organisation","Diplomacy treaty hostage marriage alliance","Warfare."],
["Returnees Saro Sierra Leone Aguda Brazil Cuba Lagos:","Skills carpentry masonry printing Christianity Islam architecture nationalism","Creole society Freetown Liberia Americo-Liberian","Diaspora."]
]);

add("Sokoto Caliphate Kanem-Borno Yoruba Benin Nupe Igbo Efik",[
["Sokoto Jihad1804 Usman dan Fodio Gobir reform Islam:","Causes religious corruption tax oppression Hausa rulers Fulani grievance scholarship","Hijra Gudu community army flag bearers emirates","Jihad."],
["Sokoto Caliphate administration Sultan Sokoto emir province:","Waziri Alkali sharia tax zakat jangali tribute district village head","Relations Bornu Yoruba Nupe Cameroon Adamawa","Administration."],
["Achievements Sokoto unity education literature law trade:","Arabic Hausa Fulfulde scholarship women Nana Asma'u agriculture security craft","Impact Islam spread state building slavery raiding displacement","Impact."],
["Collapse Sokoto internal succession emirate autonomy corruption:","British conquest1903 Lugard Maxim gun Kano Sokoto Sultan Attahiru flight Burmi","Colonial indirect rule emirs retained","Collapse."],
["Kanem-Borno Sayfawa decline succession civil war Fulani jihad:","Shehu al-Kanemi scholar military reform Kukawa Bornu diplomacy Sokoto war","Rabeh Zubayr Sudanese conqueror1893 Dikwa French battle1900","Borno."],
["Old Oyo Empire cavalry tribute Dahomey Yoruba states:","Decline succession Bashorun Gaha Afonja Ilorin Fulani revolt provincial autonomy","Fall1830s wars refugee Ibadan Abeokuta Ijaye","Oyo."],
["Yoruba wars19th century Ibadan Ijaye Egba Ijebu Ekiti:","Causes Oyo fall slave trade guns land leadership Kiriji Ekitiparapo16years","Impact depopulation mission British intervention peace treaty1886","Wars."],
["Peace treaty1886 British mediation Yoruba states boundaries:","Aftermath trade mission colonial penetration Lagos hinterland protectorate1893","Ibadan Ilorin Modakeke Ife conflict","Treaty."],
["Benin kingdom Oba palace guild bronze ivory trade Europeans:","Internal succession Iyase chiefs expansion Lagos Dahomey Niger Delta relations","British punitive expedition1897 Oba Ovonramwen exile looted bronzes","Benin."],
["Nupe kingdom Tsoede Edegi Bida cavalry brass glass:","Jihad Mallam Dendo emirate Bida Sokoto relations trade Niger confluence","British Royal Niger Company conquest1897","Nupe."],
["Igbo political village assembly age grade title Aro Confederacy:","Aro oracle Ibini Ukpabi trade slave palm oil British Aro expedition1901-02","Resistance Ekumeku women war later colonial taxation","Igbo."],
["Efik Calabar Old Town Creek Town Duke Town trade:","Ekpe society house system palm oil mission Hope Waddell education slavery abolition","British protectorate1884 consular court","Efik."],
["Itsekiri Warri Nana Olomu palm oil Benin River trade:","British exile Nana1894 Gold Coast merchant resistance monopoly","Jaja Opobo Bonny palm oil exile1887 St Vincent","Delta merchants."],
["Ilorin emirate Afonja Fulani Alimi Sokoto allegiance:","Yoruba Muslim city wars Ibadan Oyo refugee trade north south bridge","British conquest1897 Royal Niger","Ilorin."],
["Adamawa emirate Modibbo Adama jihad Cameroon Yola:","Cattle Fulani trade slave raiding German British partition boundary","Bauchi Yakubu Zaria Katsina Kano emirates","Emirates."],
["Hausa states after jihad emir Fulani Hausa population administration:","Kano trade dye leather textile Katsina scholarship Zaria slave agriculture","Talakawa commoners tax grievance NEPU later","Society."],
["Women leaders Nana Asma'u Sokoto education poetry Yan Taru:","Queen Amina Zaria expansion cavalry walls Hausa history tradition","Madam Tinubu Lagos Abeokuta trade politics","Women."],
["Military organisation cavalry north infantry forest canoe delta:","Guns bow spear shield fortification wall diplomacy tribute intelligence","Warfare slave raiding state expansion defence","Military."],
["Economy19th century palm oil kola ivory groundnut cotton:","Craft Kano dye leather Bida brass Awka blacksmith Benin bronze","Markets caravan canoe porterage currency cowrie manilla","Economy."],
["Resistance European penetration Benin Jaja Nana Sokoto Bornu:","Diplomacy trade boycott warfare religion migration alliance adaptation","Conquest technology Maxim gun steamship quinine divide rule","Resistance."]
]);

add("British Conquest Colonial Rule Amalgamation Indirect Rule",[
["British conquest motives economic palm oil markets raw materials:","Strategic rival France Germany prestige missionary humanitarian slave suppression","Methods treaty protectorate gunboat expedition divide rule company charter","Conquest."],
["Lagos annexation1861 treaty Dosunmu British colony:","Oil Rivers Protectorate1885 Niger Coast1893 Southern Nigeria1900","Northern Nigeria Protectorate1900 Lugard Royal Niger Company transfer","Protectorates."],
["Resistance Benin1897 Ijebu1892 Aro1901 Sokoto1903:","Ekumeku Asaba Satiru1906 Egba tax1918 Aba Women1929 anti-colonial","Aftermath exile deposition taxation forced labour colonial administration","Resistance."],
["Amalgamation1914 Northern Southern Nigeria Lugard governor:","Reasons administrative cost southern revenue north deficit railway unified market","Effects uneven development north south tension federalism minority","Amalgamation."],
["Colonial administration governor executive legislative council officials:","Residents district officers native authority emir chief warrant chief court treasury","Indirect rule Lugard use traditional rulers cheap personnel legitimacy","Administration."],
["Indirect rule north emirate success existing centralised Islam tax:","Southwest Oba council adaptation southeast warrant chief failure artificial authority","Effects preserve tradition retard democracy abuse tax court corruption","Indirect rule."],
["Native Authority Ordinance local government tax court treasury:","Native court customary law appeal district officer prison police messenger","Clifford reforms1922 elected Lagos Calabar legislative council","Local."],
["Aba Women Movement1929 taxation warrant chief market women:","Nwanyeruwa Oloko census palm produce price depression protest shooting50","Result inquiry warrant chief reform women representation taxation delay","Resistance."],
["Colonial economy currency taxation forced labour cash crop:","Palm produce cocoa groundnut cotton tin coal railway port marketing board","Infrastructure rail Lagos Kano Port Harcourt Enugu road telegraph","Economy."],
["Taxation direct north Jangali cattle south income capitation:","Forced labour road railway mine porter ordinance resistance migration","Currency British West African pound cowrie manilla suppression","Economy."],
["Mining tin Jos coal Enugu lead zinc gold labour migration:","Agriculture export crop food neglect soil erosion price fluctuation peasant production","Industry limited processing import manufactured dependency UAC monopoly","Colonial economy."],
["Banking Bank British West Africa Barclays currency board:","Commerce import export firms shipping insurance marketing boards cocoa palm groundnut","Cooperative thrift credit later","Finance."],
["Western education mission government school Yaba Higher College:","University Ibadan1948 teacher training clerks elite nationalism curriculum Eurocentric","Health hospital dispensary sanitation malaria sleeping sickness leprosy","Social."],
["Urbanisation Lagos Kano Ibadan Enugu Port Harcourt railway mining:","Improvement unions ethnic hometown association labour union newspaper social integration","Housing segregation Sabon Gari township sanitation crime","Urban."],
["World War I Nigeria troops carrier tax recruitment German Cameroon:","World War II Burma soldiers Atlantic Charter self determination inflation shortage","Ex-servicemen nationalism labour strike1945","Wars."],
["Labour movement Railway Workers Union Imoudu general strike1945:","Cost living allowance colonial wage discrimination nationalist support","Trade union ordinance registration","Labour."],
["Press nationalism West African Pilot Azikiwe Daily Service:","Newspaper censorship sedition ordinance political education public opinion","Herbert Macaulay Lagos Daily News NNDP","Press."],
["Women colonial Funmilayo Ransome-Kuti Abeokuta Women Union:","Tax protest Alake abdication women education suffrage NCNC NEPU","Margaret Ekpo Calabar Aba women politics","Women."],
["Minority agitation Willink Commission1957 fears domination:","Calabar Ogoja Rivers COR state Middle Belt Tiv United Middle Belt Congress","Federalism region creation later state1967","Minorities."],
["Decolonisation factors nationalism war Labour government UN India:","Economic cost colonial resistance education party election constitutional conference","British gradual transfer power regional self government1957","Independence path."]
]);

add("Nationalism Constitutions Parties Independence",[
["Nationalism desire self government nation identity anti-colonial:","Factors education press urbanisation war taxation discrimination Pan-Africanism","Stages cultural political constitutional mass party","Nationalism."],
["Herbert Macaulay father Nigerian nationalism NNDP1923:","Clifford Constitution1922 elected Lagos3 Calabar1 legislative council","Elective principle limited franchise property male","Constitution."],
["Nnamdi Azikiwe NCNC1944 West African Pilot Pan-African:","Youth movement NYM1934 Samuel Akinsanya Awolowo split ethnic tension","General strike1945 Richards constitution protest","Nationalists."],
["Richards Constitution1946 regional councils North West East:","Unofficial majority legislative council regionalism governor veto consultation inadequate","Macpherson1951 regional legislature central council party election","Constitutions."],
["Macpherson Constitution1951 federal quasi regional autonomy:","Crisis1953 Action Group self government motion Enahoro northern opposition Kano riot","Lyttleton1954 true federalism regional premier marketing board","Constitution."],
["Lyttleton Constitution1954 federal Nigeria regions residual power:","Lagos federal territory regional public service judiciary marketing board","Conferences1957 London1958 minority Willink independence date","Federalism."],
["Political parties NCNC Azikiwe national east base:","Action Group Awolowo west NPC Ahmadu Bello north NEPU Aminu Kano radical","Regionalism ethnic party alliance coalition government","Parties."],
["Ahmadu Bello Sardauna Sokoto NPC Northern Premier:","Tafawa Balewa prime minister federal coalition NPC NCNC1959 election","Awolowo opposition leader Action Group free education west","Leaders."],
["Regional self government Western Eastern1957 Northern1959:","Free primary education Awolowo Western1955 health agriculture cooperative","Eastern NCNC Azikiwe Okpara development corporation","Regions."],
["1959 general election NPC largest seats coalition NCNC:","Independence1 October1960 Balewa prime minister Azikiwe governor general","Republic1963 Azikiwe president Queen head state removed","Independence."],
["Constitutional conferences1957 1958 independence minority safeguards:","Fundamental human rights federal supreme court citizenship revenue allocation","Lagos status boundary commission plebiscite Cameroon1961","Conferences."],
["Southern Cameroons plebiscite1961 join Cameroon Republic:","Northern Cameroons join Nigeria Sardauna province boundary","Bakassi dispute Cameroon ICJ2002 later","Territory."],
["Nationalist women Funmilayo Ransome-Kuti Margaret Ekpo:","Hajiya Gambo Sawaba NEPU northern women education voting restriction","Women suffrage south1950s north1979","Women."],
["Trade union Michael Imoudu railway strike1945 nationalism:","Student WASU London Pan-African Congress Manchester1945 Nkrumah Padmore","Ex-servicemen Burma veterans association","Movements."],
["Pan-Africanism unity African peoples diaspora anti-colonial:","Du Bois Garvey Nkrumah Azikiwe Manchester1945 decolonisation OAU1963","Negritude Senghor cultural identity French Africa","Ideology."],
["Federalism division power centre region constitution revenue:","Minority fear domination state creation revenue derivation population need","Unitary Ironsi1966 decree backlash federal restored Gowon","System."],
["Revenue allocation derivation population need national interest:","Phillips Raisman Binns commissions marketing board regional revenue oil later","Resource control Niger Delta agitation","Finance."],
["Census politics population revenue seats regional power:","1952-53 census northern majority controversy1962-63 census crisis","Ethnic competition party regional base","Population."],
["Independence factors nationalist party election constitution war:","British policy Labour decolonisation international UN pressure economic","Challenges unity minority revenue economy education manpower","Evaluation."],
["First Republic parliamentary Westminster Balewa prime minister:","President Azikiwe ceremonial regional premier Awolowo Akintola Okpara Bello","Opposition Action Group crisis treason trial1962","Republic."]
]);

add("Nigeria Since Independence Civil War Military Republics",[
["First Republic crisis Action Group1962 Awolowo treason:","Census1962-63 election1964-65 Western election1965 violence Tiv riot","Coup15 Jan1966 Nzeogwu Ironsi Balewa Bello Akintola killed","Crisis."],
["Ironsi regime unitary decree34 provinces public service unification:","Northern fear domination countercoup July1966 Gowon head state pogrom Igbo","Aburi Accord1967 confederation interpretation failure Ojukwu","1966."],
["Civil War1967-70 Biafra secession Ojukwu Eastern Region:","Causes coup pogrom Aburi oil minority state creation12 states Gowon","Course blockade famine relief Uli airstrip surrender Jan1970 Effiong","War."],
["Effects civil war death displacement infrastructure ethnic distrust:","Reconciliation rehabilitation reconstruction no victor no vanquished Gowon","Indigenisation oil boom military centralisation state creation","Effects."],
["Gowon regime1966-75 state12 NYSC1973 indigenisation:","Oil boom Udoji salary inflation corruption census1973 transition delay overthrow Murtala","Foreign policy Africa centre ECOWAS1975","Gowon."],
["Murtala Mohammed1975 reform purge corruption capital Abuja:","Assassination1976 Dimka Obasanjo transition constitution1979 local government reform","Operation Feed Nation land use decree1978","Murtala Obasanjo."],
["Second Republic1979 Shagari NPN presidential system constitution:","Parties UPN Awolowo NPP Azikiwe PRP Kano GNPP Waziri","Oil glut austerity corruption election1983 rigging Buhari coup Dec1983","Republic."],
["Buhari regime1983-85 War Against Indiscipline WAI:","Currency change import licence detention decree4 press Shagari ministers tribunal","Economic hardship IMF debate Babangida coup1985","Buhari."],
["Babangida1985-93 SAP structural adjustment deregulation privatisation:","Political transition SDP NRC Option A4 June12 1993 Abiola annulment","Deregulation media banking university cult corruption settlement","Babangida."],
["Interim National Government Shonekan1993 court illegality:","Abacha coup Nov1993 SDP Abiola detention Ogoni Saro-Wiwa execution1995","Sanctions Commonwealth suspension human rights Vision2010 death1998","Abacha."],
["Abdulsalami1998 transition constitution1999 election Obasanjo PDP:","Fourth Republic1999 presidential federalism derivation13% Niger Delta NDDC","Anti-corruption EFCC ICPC debt relief Paris Club2005","Transition."],
["Obasanjo1999-2007 telecom GSM banking consolidation debt relief:","Sharia Zamfara1999 ethnic religious crisis Odi Zaki Biam third term failure","Yar'Adua2007 amnesty Niger Delta electoral reform death2010","Fourth Republic."],
["Jonathan2010-15 transformation SURE-P fuel subsidy protest2012:","Boko Haram insurgency Chibok2014 election2015 Buhari APC defeat incumbent","Buhari2015-23 recession COVID EndSARS2020 insecurity currency redesign","Recent."],
["Nigeria international ECOWAS1975 headquarters Abuja ECOMOG Liberia:","AU OAU1963 Commonwealth OPEC1971 UN peacekeeping Congo Sudan Mali","Foreign policy Africa centrepiece anti-apartheid Bakassi diplomacy","International."],
["Conflict resolution Nigeria ECOMOG Liberia Sierra Leone Guinea-Bissau:","AU mediation Darfur Sudan Chad Lake Chad Multinational Joint Task Force Boko Haram","Peacekeeping UNIFIL UNAMSIL MINUSMA","Role."],
["State creation1967 12 1976 19 1987 21 1991 30 1996 36:","FCT Abuja1991 minority self determination development cost bureaucracy indigene settler","Local government774 constitution recognition","Federalism."],
["Oil economy1970s boom petrodollar Dutch disease agriculture neglect:","Subsidy refinery import corruption Niger Delta pollution militancy amnesty","Diversification solid mineral agriculture technology creative economy","Economy."],
["Democracy challenges election rigging godfather money violence:","【entity-INEC¦canonical_name=INEC】 BVAS IReV judiciary tribunal voter apathy party internal democracy","Civil society media youth protest accountability","Politics."],
["Insecurity Boko Haram ISWAP banditry kidnapping farmer herder:","Causes governance poverty ideology arms climate land unemployment","Responses military amnesty ranching state police community development","Security."],
["National unity NYSC federal character quota unity school:","Language English Pidgin intermarriage sport music Nollywood constitution citizenship","Ethnic religious regional identity indigeneity","Integration."]
]);

add("West North Africa Jihads Egypt Sudan Sierra Leone Liberia",[
["Seku Ahmadu Macina Empire1818 jihad Bambara Segu:","Theocratic state Hamdallahi law education agriculture Fulani Torodbe","Al-Hajj Umar Tall Tukulor jihad1852 Senegal Mali Guinea French resistance","Jihads."],
["Samori Toure Mandinka Wassoulou Empire army trade guns:","Resistance French1891-98 scorched earth diplomacy British Sierra Leone capture Gabon exile","State organisation Sofa cavalry infantry workshop","Samori."],
["Sierra Leone Freetown1787 freed slaves British colony:","Creole Krio mission education Fourah Bay College1827 West Africa elite","Protectorate1896 hut tax Bai Bureh rebellion1898","Sierra Leone."],
["Liberia1822 American Colonization Society freed slaves Monrovia:","Independence1847 Americo-Liberian constitution indigenous Kru Grebo conflict","Rubber Firestone1926 Tubman open door Doe civil war1989 Taylor","Liberia."],
["Christian missionaries West Africa CMS Basel Wesleyan Catholic:","Education printing translation agriculture health abolition new elite cultural change","Crowther Niger Mission African bishop Ajayi","Missions."],
["Muhammad Ali Egypt1805 Ottoman governor modernisation army:","Reforms land tax irrigation cotton industry education navy Mamluk massacre1811","Expansion Sudan Syria conflict Britain France Convention London1840","Egypt."],
["Khedive Ismail1863-79 Suez Canal1869 modernisation debt:","Fiscal extravagance loans European control Dual Control revolt Urabi1882","British occupation1882 Tel el-Kebir strategic Suez India route","Egypt."],
["Suez Canal Ferdinand de Lesseps France Egypt shares Disraeli1875:","Importance trade Europe Asia imperial strategy nationalisation Nasser1956 crisis","British French Israeli invasion UN withdrawal","Canal."],
["Mahdiyya Sudan Muhammad Ahmad Mahdi1881 revolt Egyptian Turkish:","Causes tax oppression corruption religion slave trade Gordon Khartoum1885 death","Khalifa Abdullahi Omdurman1898 Kitchener Anglo-Egyptian condominium","Sudan."],
["Ethiopia Theodore II1855 unification reform army church:","British expedition1868 Magdala suicide Yohannes IV Menelik II expansion Addis Ababa","Adwa1896 defeat Italy independence treaty Wichale dispute","Ethiopia."],
["Menelik II modernisation arms railway Addis Djibouti diplomacy:","Ethiopian independence symbol Pan-African Haile Selassie League Nations Italian invasion1935","Theodore unification centralisation feudal resistance","Ethiopia."],
["Omani Empire East Africa Zanzibar Seyyid Said capital1840:","Clove plantation slave ivory trade caravan interior Tippu Tip Swahili coast","Relations Europeans Britain anti-slave treaty German partition","Omani."],
["Mfecane Shaka Zulu military revolution Nguni dispersal:","Causes population drought trade competition Dingiswayo Mthethwa Zwide Ndwandwe","Consequences Ndebele Mzilikazi Gaza Soshangane Lesotho Moshoeshoe refugee","Mfecane."],
["Great Trek1836 Boer Voortrekker British Cape frontier:","Causes anglicisation slave emancipation land frontier war Xhosa","Republics Transvaal Orange Free State Blood River1838 Zulu Dingane","Trek."],
["Frontier wars Cape Colony Xhosa land cattle British annexation:","Boer African relations commando labour republic expansion diamond gold discovery","Anglo-Boer War1899-1902 Union South Africa1910","Southern Africa."],
["Asante Empire Osei Tutu Golden Stool Kumasi gold trade:","British wars1874 Wolseley Kumasi annexation1901 Yaa Asantewaa1900 resistance","Fante Confederation1868 coastal educated nationalism","Gold Coast."],
["Dahomey kingdom Fon Abomey Amazon army slave palm oil:","French conquest1894 Behanzin exile Porto-Novo protectorate","Benin Republic independence1960","Dahomey."],
["Ashanti Fante British Gold Coast cocoa migrant farmer:","Bond1844 jurisdiction indirect rule chiefs educated elite ARPS Casely Hayford","Nkrumah CPP1949 positive action independence1957 Ghana","Ghana."],
["Senegal French Four Communes citizen assimilation Blaise Diagne:","French West Africa Dakar capital federation Mali Senegal independence1960 Senghor","Indirect direct rule comparison","French."],
["Morocco Algeria Tunisia North Africa French protectorate colony:","Algeria settler1830 FLN war1954-62 independence Evian Accords","Tunisia Bourguiba Morocco Mohammed V exile independence1956","Maghreb."]
]);

add("Imperialism Scramble Colonial Rule Decolonisation Apartheid",[
["New Imperialism1880s European expansion Africa Asia Pacific:","Causes industrial raw market investment strategic prestige missionary technology quinine Maxim","Scramble Berlin Conference1884-85 effective occupation notification free trade Congo Niger","Imperialism."],
["Berlin Conference Bismarck partition rules no African representation:","Leopold Congo Free State rubber atrocity Casement report Belgian Congo1908","Boundary artificial ethnic division landlocked state","Scramble."],
["African resistance Samori Menelik Yaa Asantewaa Maji Maji:","Primary resistance military diplomacy religion secondary protest union party","Hehe Mkwawa German Tanganyika Herero Nama genocide Namibia","Resistance."],
["British colonial rule indirect rule native authority protectorate:","French assimilation association direct rule commune citizen indigénat forced labour","Portuguese assimilado forced labour Angola Mozambique Belgian paternalism Congo","Patterns."],
["German colonial Tanganyika Cameroon Togo South West Africa:","Loss World War I League Nations mandate Britain France Belgium South Africa","Italian Libya Eritrea Somalia Ethiopia invasion1935","Colonial."],
["Colonial economy cash crop mining taxation forced labour migrant:","Marketing board price stabilisation exploitation infrastructure port railway extraction","Land alienation Kenya Rhodesia South Africa settler reserve","Economy."],
["Decolonisation factors WWII Atlantic Charter 【entity-UN¦canonical_name=UN】 Labour government:","Nationalist party trade union veteran education urbanisation Pan-African Manchester1945","Strategies constitutional election strike boycott armed struggle Kenya Algeria Angola","Decolonisation."],
["Ghana independence1957 Nkrumah CPP first sub-Saharan colony:","Guinea1958 Sekou Toure reject French Community de Gaulle withdrawal","1960 Year Africa17 states Nigeria Congo Senegal Mali","Independence."],
["Congo crisis1960 Lumumba Katanga secession Tshombe UN:","Belgian hasty independence army mutiny Mobutu coup1965 resource uranium copper","Cold War US USSR intervention Lumumba murder1961","Congo."],
["Kenya Mau Mau1952 land Kikuyu settler emergency Kenyatta:","Lancaster House independence1963 Kenyatta president land settlement Harambee","Tanganyika Nyerere TANU Ujamaa Arusha Declaration1967","East Africa."],
["Apartheid South Africa1948 National Party racial segregation:","Laws Population Registration Group Areas pass Bantu Education Homeland Bantustan","Afrikaner nationalism Broederbond Dutch Reformed Church1948 election","Apartheid."],
["Resistance apartheid ANC Youth League Mandela Sisulu Tambo:","Defiance Campaign1952 Freedom Charter1955 Sharpeville1960 MK armed struggle Soweto1976","Black Consciousness Steve Biko death1977 trade union COSATU UDF","Resistance."],
["External reaction apartheid UN sanctions Commonwealth OAU Frontline:","Nigeria anti-apartheid oil embargo sports boycott divestment disinvestment","Mandela release1990 negotiations CODESA election1994 ANC government","Dismantling."],
["Post-apartheid South Africa constitution1996 Truth Reconciliation:","Land inequality unemployment crime HIV corruption state capture Zuma Ramaphosa","Rainbow nation Mandela reconciliation affirmative action BEE","Development."],
["Nation building problems ethnic religious pluralism boundary dispute:","Military coup corruption neo-colonialism debt underdevelopment civil war refugee","Physical drought desertification flood climate disease infrastructure","Problems."],
["Neo-colonialism indirect control economic political cultural former power:","Multinational resource contract aid debt Franc CFA military base elite dependency","Nkrumah theory African socialism non-alignment","Concept."],
["Military intervention Africa coup corruption ethnic army faction:","Consequences instability human rights economic policy reversal legitimacy","Democratic transition election term limit AU unconstitutional change sanction","Politics."],
["Civil wars Africa Liberia Sierra Leone Rwanda Sudan Congo:","Refugee displacement child soldier resource diamond timber ethnic identity","Peacekeeping ECOWAS AU UN transitional justice amnesty","Conflict."],
["Rwanda genocide1994 Hutu extremist Tutsi moderate Hutu800k:","Belgian identity card colonial favour civil war RPF Arusha Accords radio propaganda","ICTR tribunal gacaca reconciliation 【entity-Kagame¦canonical_name=Kagame】 government","Genocide."],
["African unity OAU1963 Addis Ababa Nkrumah gradualist Casablanca Monrovia:","AU2002 Durban peace security council AfCFTA2018 Agenda2063 free movement","Challenges sovereignty finance conflict trade infrastructure","Unity."]
]);

const notes={
"Nigeria Area Land Peoples Early Civilization":`<h3>Nigeria Area Early Civilization</h3><p>Zones coastal forest savanna Sahel peoples environment integration. Nok terracotta iron Daima Ife bronze Benin plaques Igbo-Ukwu Iwo Eleru monuments walls palace. Kanuri Hausa Niger-Benue Nupe Jukun Igala Tiv Igbo Ibibio Yoruba Edo Efik Ijo Itsekiri Urhobo origins organisation relations. Agriculture industries pottery salt iron leather cloth trade local regional trans-Saharan expansion.</p>`,
"External Influences Islam Trans-Saharan Slave Trade":`<h3>Islam Slave Trade Europeans</h3><p>Islam trans-Saharan merchant scholar Kanem Hausaland education law architecture trade gold salt caravan. Portuguese Benin coast trans-Atlantic slave trade triangular Middle Passage ports Badagry Bonny Calabar impact depopulation warfare abolition1807 legitimate palm oil missionaries exploration Niger consuls Royal Niger Company returnees Saro Aguda.</p>`,
"Sokoto Caliphate Kanem-Borno Yoruba Benin Nupe Igbo Efik":`<h3>19th Century States</h3><p>Sokoto Jihad1804 dan Fodio emirate administration Sultan Waziri Alkali achievement collapse1903. Borno Shehu al-Kanemi Rabeh. Oyo fall Yoruba wars Kiriji treaty1886 Benin1897 Nupe Bida Igbo Aro Efik Calabar Ekpe Itsekiri Nana Jaja Ilorin Adamawa women Amina Nana Asma'u Tinubu military economy resistance.</p>`,
"British Conquest Colonial Rule Amalgamation Indirect Rule":`<h3>Conquest Colonial Rule</h3><p>Motives economic strategic missionary methods treaty gunboat company resistance Benin Ijebu Aro Sokoto Ekumeku Satiru Aba Women1929. Lagos1861 protectorates amalgamation1914 Lugard indirect rule native authority court treasury north south difference colonial economy tax forced labour cash crop tin coal railway education urbanisation unions war strike press women minority Willink.</p>`,
"Nationalism Constitutions Parties Independence":`<h3>Nationalism Constitutions Independence</h3><p>Nationalism education press war Pan-African Macaulay NNDP Clifford1922 Azikiwe NCNC Richards1946 Macpherson1951 crisis1953 Lyttleton1954 federalism parties AG NPC NEPU Bello Balewa Awolowo regional self government1957 conferences minority election1959 independence1960 republic1963 census revenue women union.</p>`,
"Nigeria Since Independence Civil War Military Republics":`<h3>Nigeria Since Independence</h3><p>First Republic Action Group census election coup1966 Ironsi countercoup Aburi Civil War Biafra1967-70 Gowon Murtala Obasanjo Second Republic Shagari Buhari Babangida SAP June12 ING Shonekan Abacha Abdulsalami Fourth Republic Obasanjo Yar'Adua Jonathan Buhari international ECOWAS AU Commonwealth OPEC UN conflict resolution state creation oil insecurity unity.</p>`,
"West North Africa Jihads Egypt Sudan Sierra Leone Liberia":`<h3>Africa 19th Century</h3><p>Seku Ahmadu Macina Al-Hajj Umar Samori Toure Sierra Leone Freetown Liberia Monrovia missionaries Muhammad Ali Egypt Ismail Suez British occupation1882 Mahdi Sudan Gordon Omdurman Ethiopia Theodore Menelik Adwa Omani Zanzibar Mfecane Shaka Great Trek Boer Asante Dahomey Gold Coast Senegal Maghreb.</p>`,
"Imperialism Scramble Colonial Rule Decolonisation Apartheid":`<h3>Imperialism Decolonisation Apartheid</h3><p>New Imperialism scramble Berlin1884-85 resistance Samori Maji Maji colonial British indirect French assimilation Portuguese Belgian German economy cash crop mining land. Decolonisation WWII UN nationalism Ghana1957 Guinea1958 Congo Kenya Mau Mau. Apartheid1948 laws ANC Mandela Sharpeville Soweto sanctions release1990 election1994 nation building neo-colonialism military civil war Rwanda AU.</p>`
};

registerSubject("History",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();