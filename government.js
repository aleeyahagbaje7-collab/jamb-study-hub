
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("Definition, Basic Concepts and Forms of Government",[
["Government as institution means:","Machinery/agency through which state will is formulated and implemented","Only president","Political party","Court only","Arms institutions."],
["Power is ability to:","Influence/control behaviour of others even against will","Obey law","Vote","Hold office only","Coercion may be used."],
["Authority is power that is:","Recognised legitimate right to command","Force only","Influence secret","Wealth","Accepted obedience."],
["Legitimacy means government authority is:","Accepted as rightful by people","Feared only","Foreign imposed","Military","Consent."],
["Sovereignty is:","Supreme final authority of state internally and externally","Power of president only","Independence party","Court power","No higher authority."],
["State elements are:","Population territory government sovereignty","Nation language religion","Army police court","Capital flag anthem","Four elements."],
["Nation is group people with common:","Language culture history descent identity","Government territory only","Citizenship passport","Army","May span states."],
["Nation-state is where:","Nation and state boundaries largely coincide","Many nations one state","No government","Colony","Ideal type."],
["Political socialisation is process learning:","Political values attitudes behaviour","Voting only","Party membership","Law making","Family school media agents."],
["Political participation includes:","Voting campaigning party activity protest","Sleeping","Paying tax only duty","Obeying only","Active involvement."],
["Political culture is people's:","Attitudes beliefs values towards politics","Constitution text","Party manifesto","Election result","Orientation."],
["Monarchy rule by:","King/【entity-queen¦canonical_name=Queen】 hereditary","Few rich","People","Military","Absolute or constitutional."],
["Aristocracy rule by:","Nobility/elite few best","One king","All people","Priests theocracy","Oligarchy few."],
["Oligarchy rule by:","Small group","One person autocracy","Majority","Workers","Few powerful."],
["Autocracy rule by:","One person unlimited power","Parliament","People","Judges","Dictatorship form."],
["Democracy is government:","Of people by people for people, popular sovereignty","By king","By military","By few","Lincoln definition."],
["Republic head of state is:","Elected president not hereditary monarch","King","【entity-Queen¦canonical_name=Queen】","Emperor","Republicanism."],
["Direct democracy citizens:","Participate directly decisions referendum","Elect representatives only","No vote","King decides","Ancient Athens small."],
["Representative democracy citizens elect:","Representatives to govern","King hereditary","Judges only","Civil servants","Modern large states."],
["Theocracy rule by:","Religious leaders / divine law","Military","Rich plutocracy","Elders gerontocracy","Iran example often."]
]);

add("Arms, Structures and Systems of Governance",[
["Legislature main function:","Law making","Implement laws","Interpret laws","Command army","Parliament."],
["Executive function:","Implement policies laws day to day administration","Make laws only","Judge cases","Conduct elections 【entity-INEC¦canonical_name=INEC】","President ministers."],
["Judiciary function:","Interpret laws settle disputes protect rights","Make budget","Command police executive","Campaign","Courts."],
["Bicameral legislature has:","Two chambers Senate House Reps","One chamber unicameral","Three chambers","No chamber","Nigeria US."],
["Unitary system power concentrated at:","Centre, local units subordinate","States coordinate","Regions sovereign","Local only","UK France."],
["Federal system power shared between:","Central and state governments constitutionally","Centre only","States only","Local only","Nigeria US."],
["Confederal system member states retain:","Sovereignty loose union centre weak","No power","Unitary","Monarchy","【entity-EU¦canonical_name=EU】-like / old US."],
["Federalism suitable for:","Large diverse country","Small homogeneous unitary","City state","Colony","Nigeria diversity."],
["Presidential system president is:","Head state and government separately elected fixed term","Head state only","Chosen parliament","Hereditary","Separation powers."],
["Parliamentary system prime minister is:","Head government from majority party parliament","Head state king/president","Directly elected fixed","Judge","Collective responsibility."],
["In parliamentary system executive and legislature are:","Fused ministers from parliament","Strictly separated","Judiciary fused","No relation","Vote no confidence."],
["Vote of no confidence removes:","Prime minister/government parliamentary","President presidential fixed","King","Judges","Parliamentary."],
["Presidential system impeachment removes:","President for misconduct legislature","Prime minister daily","Civil servant","Governor court only","Checks."],
["Monarchical system head is:","King/【entity-queen¦canonical_name=Queen】 hereditary","President elected","Prime minister","Speaker","Constitutional/absolut."],
["Separation powers prevents:","Concentration tyranny abuse","Law making","Elections","Federalism","Montesquieu."],
["Checks balances legislature checks executive by:","Oversight impeachment budget approval","Judging cases","Implementing","Appointing judges only","Mutual control."],
["Judicial review power courts to:","Declare laws/actions unconstitutional","Make laws","Execute budget","Declare war","Protect constitution."],
["Delegated legislation made by:","Executive/agencies under authority parliament","Courts judgments","Citizens referendum","Traditional rulers","Bye-laws local."],
["Act is law made by:","National Assembly","State House law","Local bye-law","Military decree","Edict state military."],
["Decree is law made by:","Military government","Parliament Act","Local council","Court","Edict state military governor."]
]);

add("Political Ideologies and Constitution",[
["Capitalism based on:","Private ownership means production profit free market","State ownership","Communal ownership","No private property","Laissez-faire."],
["Socialism advocates:","State/public ownership major means production welfare equality","Private profit only","No government","Hereditary rule","Mixed economy variant."],
["Communism Marx classless society:","Common ownership no private property state withers","Capitalist profit","Monarchy","Religion rule","Dictatorship proletariat stage."],
["Feudalism based on:","Land ownership lords vassals serfs hierarchy","Factory capitalism","Democracy","Communal equality","Medieval."],
["Communalism traditional African:","Communal ownership land resources cooperation","Private accumulation","State terror","Fascism","Community welfare."],
["Totalitarianism state controls:","All aspects life no opposition","Only economy","Nothing","Religion only","Dictatorship."],
["Fascism extreme:","Nationalism authoritarian dictator anti-democracy","Equality communism","Liberal freedom","Social welfare","Mussolini Italy."],
["Nazism German fascism based:","Racial superiority Aryan anti-Semitism Hitler","Class equality","Democracy","Capitalism free","Nazi Germany."],
["Liberalism emphasises:","Individual freedom rights limited government rule law","State total control","Hereditary","Collective ownership only","Liberty."],
["Constitution is:","Supreme fundamental law rules government rights","Party manifesto","Act parliament ordinary","Court judgment","Framework."],
["Written constitution is:","Codified single document Nigeria US","Unwritten conventions UK","Rigid always","Flexible always","Document."],
["Unwritten constitution sources:","Conventions statutes judicial decisions customs UK","Single document","No laws","Decrees only","Partly written acts."],
["Rigid constitution amendment is:","Difficult special procedure","Easy ordinary law","Impossible","By president","Federal written."],
["Flexible constitution amended by:","Ordinary legislative process","Referendum always","Special majority","Court","UK."],
["Constitution sources include:","Legislation judicial precedent conventions customs","Rumours","Party slogans","Newspapers only","Constituent assembly."],
["Constitution functions:","Define organs powers rights limits amendment","Elect president","Collect tax only","Create parties","Supreme law."],
["Constitutionalism means government:","Limited by constitution rule law","Above constitution","Military decree","Unlimited","Limited government."],
["Rule of law Dicey:","Supremacy law equality before law rights courts","Rule by king","Police state","No courts","No one above law."],
["Separation powers constitution prevents:","Arbitrary concentration power","Federalism","Rights","Elections","Checks balances."],
["Supremacy constitution Nigeria section1 any inconsistent law is:","Void to extent inconsistency","Valid","Superior","Decree","1999 constitution."]
]);

add("Democratic Principles, Citizenship and Electoral Process",[
["Accountability public office means officials:","Answerable explain actions face sanctions","Above law","Secret","Hereditary","Transparency."],
["Collective responsibility parliamentary cabinet:","Ministers jointly responsible parliament decisions","Each alone president","Judges responsible","Civil servants","Resign together."],
["Individual responsibility minister responsible for:","Own ministry actions","All government","Judiciary","Opposition","Personal."],
["Representative government based on:","Elected representatives accountable people","Hereditary","Military","Appointment","Democracy."],
["Centralisation power concentrated:","Centre","Local decentralisation","States","Citizens","Decentralisation devolution."],
["Citizenship by birth jus soli based:","Place of birth","Parentage jus sanguinis","Marriage","Naturalisation","Soil."],
["Citizenship by descent jus sanguinis:","Parent citizenship","Birthplace","Residence","Investment","Blood."],
["Naturalisation citizenship granted to:","Foreigner meeting residence conditions oath","Newborn","Marriage only","Refugee automatic","Registration."],
["Dual citizenship Nigeria allowed for citizen by:","Birth/descent generally","Naturalisation may renounce","Renunciation","Deprivation","Constitution."],
["Renunciation citizenship is:","Voluntarily giving up","State removes deprivation","Dual","Birth","Declaration."],
["Citizen duties include:","Obey law pay tax defend nation vote respect rights","Only rights no duties","Rule country","Make laws","Obligations."],
["Citizen rights include:","Life liberty fair hearing expression movement","Tax evasion","Arms unlimited","Disobey law","Fundamental rights."],
["State duties to citizens:","Security welfare justice protect rights","Oppress","Tax only","No services","Social contract."],
["Universal adult suffrage voting right for:","All adult citizens 18 Nigeria","Men only","Property owners","Educated only","Franchise."],
["Simple majority/plurality electoral system winner:","Highest votes even less50%","Proportional seats","Second ballot","Electoral college","First past post."],
["Proportional representation seats allocated according:","Votes share party","Winner takes all","Constituency only","Appointment","Minorities represented."],
["Second ballot system if no majority:","Runoff top candidates","Proportional","Appointment","Lottery","France."],
["Alternative vote voters:","Rank candidates preferences","Vote party list","One X plurality","Electoral college","Preferential."],
["Free fair election ingredients:","Independent electoral body secret ballot universal suffrage no intimidation","Rigging","Vote buying","Military","Credible."],
["INEC functions Nigeria:","Conduct elections register voters parties delineate constituencies","Judge election petitions tribunal","Make laws","Command police","Electoral commission."]
]);

add("Political Parties, Pressure Groups, Public Opinion and Civil Service",[
["Political party is organised group seeking:","Win elections control government implement manifesto","Influence only pressure","Make profit company","Religious worship","Power."],
["Party functions:","Contest elections political education aggregate interests recruit leaders","Judge cases","Implement civil service neutral","Conduct elections INEC","Link people government."],
["Manifesto is party:","Programme policies promises election","Constitution","Membership card","Slogan only","Platform."],
["One-party system only:","One legal ruling party","Two parties","Many parties","No party","Authoritarian tendency."],
["Two-party system dominated by:","Two major parties US UK","One","Many coalition","No party","Alternative government."],
["Multi-party system many parties often leads:","Coalition government representation diversity","Stable single always","Dictatorship","No opposition","Nigeria."],
["Pressure group seeks to:","Influence government policy without contesting power","Win election govern","Make laws","Judge","Interest group."],
["Pressure group types:","Economic professional religious ethnic student labour","Political parties","Arms government","Courts","NLC ASUU 【entity-NBA¦canonical_name=NBA】."],
["Pressure group methods:","Lobbying strike protest litigation media negotiation","Contest election","Form cabinet","Pass Act","Influence."],
["Difference party pressure group:","Party seeks power pressure influences policy","Both contest","Pressure broader","Party narrower interest","Key distinction."],
["Public opinion is:","Aggregate views people on public issues","Government decree","Newspaper editorial only","Party manifesto","Formation media discussion."],
["Public opinion measured by:","Opinion polls surveys elections referendum media","Census only","Court","Budget","Sampling."],
["Public opinion functions:","Guide government check abuse legitimacy policy feedback","Make laws","Replace elections","Command army","Limitations ignorance manipulation."],
["Civil service is:","Permanent professional administrative staff ministries","Elected politicians","Public corporations all","Military","Neutral anonymity."],
["Civil service characteristics:","Permanence neutrality anonymity impartiality expertise","Partisan","Temporary election","Profit","Merit recruitment."],
["Civil service functions:","Implement policy advise minister continuity administration","Make party manifesto","Judge","Campaign ruling party","Government machinery."],
["Public service broader includes:","Civil service plus parastatals agencies armed forces police teachers","Ministries only","Private sector","Parties","Wider."],
["Civil service problems Nigeria:","Corruption inefficiency red tape political interference poor pay","Too neutral","Excess expertise","No structure","Reforms."],
["Ombudsman Public Complaints Commission investigates:","Administrative injustice complaints citizens","Elections","Corruption 【entity-EFCC¦canonical_name=EFCC】","Boundary","Maladministration."],
["Spoils system appointment based:","Party loyalty patronage","Merit","Seniority","Examination","Opposite merit system."]
]);

add("Pre-colonial Polities and Colonial Rule",[
["Hausa pre-jihad states were:","City-states Kano Katsina Zaria Gobir kings sarki","Empire one","Acephalous Igbo","Yoruba 【entity-Oyo¦canonical_name=Oyo】","Hausa Bakwai."],
["Fulani jihad led by:","Usman dan Fodio 1804 Sokoto Caliphate","Ahmadu Bello","El-Kanemi","Jaja","Islamic reform."],
["Sokoto Caliphate emirates ruled by:","Emirs under Sultan","Oba","Igwe","Alaafin","Centralised Islamic."],
["Yoruba 【entity-Oyo¦canonical_name=Oyo】 empire king:","Alaafin checked by Oyomesi Ogboni","Sultan","Obi","Emir","Checks balances."],
["Igbo precolonial system largely:","Decentralised acephalous village democracy age grades title societies","Central king empire","Emirate","Monarchy absolute","Umunnna."],
["Tiv political system based:","Segmentary lineage elders council decentralised","Emirate","Kingdom 【entity-Oyo¦canonical_name=Oyo】","City state","No central king."],
["British acquisition Nigeria methods:","Trade treaties conquest company rule protectorate annexation","Referendum","Gift","Election","Gradual penetration."],
["Royal Niger Company rule ended:","1900 British government took over","1861 Lagos","1914 amalgamation","1960","Chartered company."],
["Lagos annexed British colony:","1861","1900","1914","1884","King Dosunmu treaty."],
["Amalgamation Northern Southern Nigeria:","1914 Lord Lugard","1900","1861","1946","Protectorates."],
["Indirect rule British used:","Traditional rulers native authorities especially North","Direct French assimilation","Elected parliament","Missionaries only","Lugard."],
["Indirect rule succeeded North because:","Centralised emirate system Islam tax","Decentralised Igbo","No rulers","Coastal trade","Existing structure."],
["Indirect rule problem East:","Warrant chiefs artificial decentralised Igbo","Emirs strong","No tax","Language only","Women riot1929."],
["French assimilation policy aimed make Africans:","French citizens culture language Four Communes","Indirect chiefs","Independent","British subjects","Direct rule."],
["French association later allowed:","Respect indigenous culture limited participation","Full assimilation all","Indirect emirs","No colonies","Policy shift."],
["British colonial policy objective mainly:","Economic exploitation raw materials markets administrative convenience","Develop democracy immediately","Industrialise Nigeria","Equality","Impact."],
["Positive impact colonial rule:","Western education infrastructure unified Nigeria modern administration","Exploitation","Cultural erosion","Dependency","Mixed impact."],
["Negative impact:","Exploitation forced labour cultural disruption artificial boundaries dependency","Schools","Roads","Unity","Costs."],
["Crown colony governed directly by:","British Crown governor legislative council","Company","Traditional king sovereign","French","Lagos colony."],
["Protectorate British controlled:","External affairs defence internal traditional rulers","Full annexation colony","Independent","Company only","Northern Southern."]
]);

add("Nationalism and Constitutional Development",[
["Nationalism is:","Love loyalty nation desire self-government independence","Tribalism","Colonial loyalty","Religion","Anti-colonial."],
["Cultural nationalism promoted:","African culture identity pride","Armed struggle","Party politics","Trade union","Early stage."],
["Political nationalism demanded:","Self-government independence constitutional reforms","Culture only","Missionary","Economic boycott only","Parties."],
["Herbert Macaulay founded:","NNDP 1923 first political party Nigeria","NCNC","Action Group","NPC","Father Nigerian nationalism."],
["Nnamdi Azikiwe founded newspaper/party:","West African Pilot NCNC leader","Action Group","NPC","NEPU","Zik."],
["Obafemi Awolowo founded:","Action Group 1951 Western premier","NCNC","NPC","NNDP","Free education West."],
["Ahmadu Bello leader:","NPC Northern premier Sardauna Sokoto","Action Group","NCNC","NEPU Aminu Kano","North."],
["Aminu Kano founded:","NEPU radical Northern talakawa","NPC","AG","NCNC","Commoners."],
["External factors nationalism:","WWII Atlantic Charter Pan-Africanism UN independence India Ghana","Colonial education only","Trade","Missionaries","World events."],
["Clifford Constitution1922 introduced:","Elective principle Lagos Calabar legislative council","Federalism","Universal suffrage","Independence","First election."],
["Richards Constitution1946 introduced:","Regional councils North West East","Federal true","Elective Lagos only","Republic","Regionalism."],
["Macpherson Constitution1951:","Central legislature regional assemblies Nigerian ministers","Federal Lyttleton","Independence","Military","More participation."],
["Lyttleton Constitution1954 established:","Federal system regions residual powers Lagos federal capital","Unitary","Republic","Elective principle","True federalism."],
["Independence Constitution1960 Nigeria:","Parliamentary federal Queen head state Governor-General Azikiwe","Republic president","Presidential","Military","Oct1 1960."],
["1963 Republican Constitution:","President head state Azikiwe parliamentary retained","Presidential system","Monarchy Queen","Unitary","First Republic."],
["1979 Constitution introduced:","Presidential system federal character fundamental rights","Parliamentary","Monarchy","Confederal","Second Republic Shagari."],
["1989 Constitution for:","Third Republic presidential two parties SDP NRC","First","Fourth","Military","Babaginda transition."],
["1999 Constitution current:","Presidential federal Fourth Republic amended","Parliamentary","Unitary","Monarchy","Obasanjo civilian."],
["Federal character principle ensures:","Fair representation states ethnic groups appointments","One region dominate","Merit only","Quota religion","1979."],
["Nationalist strategies:","Newspapers parties petitions conferences strikes boycotts","Armed war mainly","Colonial collaboration","Silence","Constitutional struggle."]
]);

add("Post-Independence Nigeria: Parties, Federalism and Institutions",[
["First Republic period:","1960-1966 parliamentary Tafawa Balewa PM","1979-83","1999-date","1966-79 military","Azikiwe president1963."],
["First Republic parties:","NPC North NCNC East AG West regional","PDP APC","NPN UPN NPP","SDP NRC","Regional based."],
["Second Republic 1979-1983 president:","Shehu Shagari NPN","Obasanjo PDP","【entity-Buhari¦canonical_name=Buhari】 military","Azikiwe","Presidential."],
["Second Republic parties:","NPN UPN NPP GNPP PRP","NPC NCNC AG","PDP APC","【entity-SDP¦canonical_name=SDP】 NRC","National spread requirement."],
["Third Republic aborted parties:","【entity-SDP¦canonical_name=SDP】 NRC two-party Babangida","PDP ANPP","NPC AG","NPN UPN","June12 1993 Abiola."],
["Fourth Republic began:","1999 Obasanjo PDP","1979","1963","1993","Current democracy."],
["Nigerian legislature National Assembly:","Senate109 House Representatives360","Senate36 House774","One chamber","State assemblies only","Bicameral."],
["Nigeria states number current:","36 states FCT","12","19","30","Created stages."],
["State creation first after regions:","1963 Mid-Western Region","1967 Gowon12 states","1976 19","1996 36","Midwest."],
["Gowon created states1967:","12 states","36","19","4 regions","Civil war."],
["Revenue allocation problem federalism:","Sharing federation account derivation population equality","No revenue","States rich all","Oil only North","Fiscal federalism."],
["Derivation principle oil producing states get:","13% derivation currently constitution","50% now","0%","100%","Resource control debate."],
["Exclusive legislative list matters:","Federal only defence currency foreign affairs","States only","Local","Concurrent both","Residual states."],
["Concurrent list both federal state:","Education health agriculture etc","Defence","Currency","Marriage only residual","Shared."],
["Local governments Nigeria number:","774","36","109","360","Third tier."],
["Local government functions:","Primary health education markets roads sanitation","Defence","Currency","Foreign policy","Grassroots."],
["1976 Local Government Reform recognised LG as:","Third tier government uniform structure","Traditional only","State department","Federal agency","Obasanjo military."],
["Problems local government:","Poor finance autonomy state control corruption capacity","Too powerful","Excess revenue","No functions","Joint account."],
["Public corporations parastatals purpose:","Provide essential services development state enterprises","Private profit only","Party finance","Courts","NNPC NPA etc."],
["Privatisation transfer ownership:","Public enterprise to private sector","Private to government nationalisation","Merger states","Deregulation only","Commercialisation profit oriented public."]
]);

add("Military Rule, Public Commissions and Governance Problems",[
["First military coup Nigeria:","15 Jan1966 Nzeogwu Ironsi took power","1960","1975 Murtala","1983 【entity-Buhari¦canonical_name=Buhari】","Ended First Republic."],
["Counter-coup July1966 brought:","Yakubu Gowon","Ironsi","Obasanjo","Abacha","Northern officers."],
["Civil war Nigeria period:","1967-1970 Biafra secession","1960-63","1979-83","1993-99","Ojukwu."],
["Factors military intervention:","Corruption tribalism election crisis weak institutions ambition","Strong democracy","Economic boom only","Foreign order","Reasons."],
["Military regime structure:","Supreme Military Council Head State military governors decrees","Parliament president courts supreme","Elected assembly","Federal character only","Centralised command."],
["Unification Decree34 1966 Ironsi attempted:","Unitary system abolish regions","Federalism strengthen","Republic","Local reform","Provoked counter coup."],
["Military achievements claimed:","State creation NYSC infrastructure discipline national unity projects","Democracy rights","Free press","Rule law","Mixed."],
["NYSC established:","1973 Gowon national integration youth service","1960","1979","1999","After civil war."],
["SAP Structural Adjustment Programme introduced:","1986 Babangida economic reforms IMF World Bank","1976","1966","1999","Devaluation privatisation."],
["Military disengagement transition programmes by:","Obasanjo1979 Babangida1993 Abubakar1999","Ironsi","Abacha completed","Buhari1985","Hand over civilian."],
["June12 1993 election winner presumed:","MKO Abiola 【entity-SDP¦canonical_name=SDP】 annulled Babangida","Tofa NRC","Obasanjo","Shagari","Crisis."],
["【entity-EFCC¦canonical_name=EFCC】 established fight:","Economic financial crimes corruption money laundering","Elections","Boundary","Public complaints","2003 Obasanjo."],
["ICPC fights:","Corrupt practices public sector","Financial crimes only 【entity-EFCC¦canonical_name=EFCC】 overlap","Elections","Census","2000."],
["【entity-INEC¦canonical_name=INEC】 predecessor electoral commissions:","FEDECO NEC NECON","【entity-EFCC¦canonical_name=EFCC】","NPC census","PSC","Elections."],
["National Boundary Commission handles:","Boundary disputes states communities","Elections","Corruption","Revenue","Interstate."],
["Federal Character Commission ensures:","Equitable representation federal appointments","Elections","Census","Judiciary","Federal character."],
["Code Conduct Bureau receives:","Asset declaration public officers ethics","Tax","Votes","Complaints ombudsman","Anti-corruption."],
["Problems public commissions:","Funding political interference overlap corruption weak enforcement","Too independent","No laws","Excess staff only","Constraints."],
["Decree military law superior constitution under military because constitution:","Suspended/modified","Supreme always","Court","Parliament","Military supremacy."],
["Diarchy / military democracy argument etc military rule demerits:","Human rights abuse no accountability corruption instability","Democracy","Rule law","Free elections","Authoritarian."]
]);

add("Foreign Policy and Nigeria in Africa",[
["Foreign policy is state actions towards:","External environment other states international organisations","Domestic only","Local government","Parties","National interest."],
["Determinants foreign policy:","Geography economy military leadership ideology history population","Weather only","Party colour","Religion only","Factors."],
["Nigeria foreign policy centrepiece:","Africa","Europe","America","Asia","Afrocentric."],
["Nigeria non-alignment Cold War meant:","Not join Western Eastern military blocs","Isolation no relations","Join NATO","Join Warsaw","Neutral diplomacy."],
["Technical Aid Corps TAC sends Nigerian:","Professionals experts developing countries Africa Caribbean","Soldiers war","Oil","Students only","1987 Babangida."],
["Nigeria peacekeeping role in:","Liberia Sierra Leone ECOMOG UN missions","Vietnam","Korea only","World war","Regional security."],
["ECOMOG was ECOWAS:","Monitoring group military intervention Liberia Sierra Leone","Trade bank","Court","Parliament","Nigeria led."],
["NEPAD New Partnership Africa Development aims:","Good governance economic development poverty reduction Africa","Military alliance","Oil cartel","Colonial","AU programme 2001."],
["Nigeria major powers relations based:","Trade oil aid diplomacy US UK China etc","Isolation","War","Colonial rule","Bilateral."],
["South-South cooperation Nigeria with:","Developing countries","Developed only","Military blocs","Oil companies","Global South."],
["Nigeria anti-apartheid supported:","South Africa liberation ANC sanctions","Apartheid regime","Rhodesia white","Colonial Portugal","Frontline."],
["Nigeria recognised MPLA Angola under:","Murtala Muhammed1975","Balewa","Shagari","Abacha","Bold Africa policy."],
["Bakassi Peninsula dispute Nigeria with:","Cameroon ICJ ceded Cameroon","Chad","Niger","Benin","Oil territory."],
["Nigeria foreign policy objectives constitution:","African integration peace security self-reliance respect sovereignty","Conquest Africa","Isolation","Colonial","Section19."],
["Diplomacy is:","Negotiation relations between states peaceful","War","Propaganda only","Trade embargo","Ambassadors."],
["Ambassador represents state in:","Foreign country diplomatic mission","UN only permanent rep","Local state","Party","High Commissioner Commonwealth."],
["Consul mainly protects:","Citizens commercial interests abroad","Military command","Head state","Elections","Consular services."],
["National interest core:","Security survival economic welfare sovereignty","Party victory","Leader wealth","Foreign approval","Guiding policy."],
["Foreign policy formulation Nigeria by:","President Ministry Foreign Affairs National Assembly oversight","INEC","Judiciary","Local govt","Executive led."],
["Nigeria in Commonwealth relations with:","Former British colonies member states","French colonies only","Oil producers","West Africa","English language."]
]);

add("International Organisations",[
["United Nations founded:","1945 San Francisco after WWII","1919 League","1960","1963 OAU","New York HQ."],
["UN main organs include:","General Assembly Security Council ECOSOC ICJ Secretariat Trusteeship","AU Assembly","ECOWAS Court","Commonwealth Secretariat","Six principal."],
["UN Security Council permanent veto members:","US UK France Russia China","Nigeria Germany Japan India Brazil","All members","Africa EU","P5."],
["UN General Assembly each member vote:","One vote equal","Veto","Population weighted","Oil weighted","All193."],
["ICJ International Court Justice located:","The Hague Netherlands","New York","Geneva","Addis Ababa","World Court."],
["UN specialised agencies:","WHO UNESCO UNICEF FAO ILO IMF World Bank","ECOWAS AU OPEC","NATO","Commonwealth","Functions."],
["OAU founded:","1963 Addis Ababa","2002 AU","1975 ECOWAS","1945 UN","African unity."],
["African Union AU replaced OAU:","2002 Durban launched","1963","1999 Sirte declaration only","1975","Headquarters Addis."],
["AU objectives:","African unity peace security development integration human rights","Oil prices","Trade West only","Colonial","Pan-African."],
["AU Peace Security Council handles:","Conflict prevention peacekeeping Africa","Trade","Health","Elections only","Intervention."],
["ECOWAS founded:","1975 Lagos Treaty West Africa","1963","2002","1960","Economic integration."],
["ECOWAS objectives:","Free movement trade economic integration peace West Africa","Oil cartel","Military NATO","Global","15 originally members."],
["ECOWAS headquarters:","Abuja Nigeria","Accra","Dakar","Addis","Commission."],
["ECOWAS problems:","Smuggling poor infrastructure multiple currencies political instability coups","Too much trade","One currency achieved","No members","Integration challenges."],
["OPEC founded1960 regulates:","Petroleum production prices oil exporting countries","Trade Africa","Peace","Health","HQ Vienna."],
["Nigeria joined OPEC:","1971","1960 founding","1975","1999","Oil producer."],
["Commonwealth association of:","Former British territories independent states voluntary","French colonies","Oil states","West Africa","Head King Charles symbolic."],
["Commonwealth Games held every:","4 years","2 years","1 year","5 years","Sport."],
["APPO African Petroleum Producers Organisation promotes:","Cooperation African oil gas producers","Peacekeeping","Trade West","Health","Former APPA."],
["International organisations problems:","Sovereignty funding veto power politics non-compliance","Too strong world government","No members","Excess unity","Limitations."]
]);

const notes={
"Definition, Basic Concepts and Forms of Government":`<h3>Basic Concepts and Forms</h3><p>Government institution machinery state, characteristics territory population sovereignty legitimacy. Power influence, authority legitimate power, legitimacy acceptance, sovereignty supreme internal external. Society people interactions, state political organisation four elements, nation cultural identity, nation-state coincide. Political socialisation learning values family school media religion peers, participation voting campaign protest, culture attitudes.</p><p>Forms monarchy hereditary, aristocracy elite, oligarchy few, autocracy one, democracy people direct/representative, republic elected head, theocracy religion, plutocracy rich.</p>`,
"Arms, Structures and Systems of Governance":`<h3>Arms Structures Systems</h3><p>Legislature law making oversight representation budget impeachment, unicameral/bicameral. Executive implement policy administration command armed forces foreign. Judiciary interpret adjudicate rights judicial review independence.</p><p>Unitary centre supreme, federal constitutionally shared centre/states, confederal sovereign members weak centre. Presidential separated fixed elected head state/government, parliamentary fused prime minister majority collective responsibility no confidence, monarchical hereditary head.</p>`,
"Political Ideologies and Constitution":`<h3>Ideologies and Constitution</h3><p>Communalism communal ownership, feudalism land hierarchy, capitalism private profit market, socialism public ownership welfare, communism classless common ownership, totalitarian total state control, fascism/nazism authoritarian nationalism racism, liberalism individual freedom limited government.</p><p>Constitution supreme framework sources legislation precedent convention custom, written/unwritten rigid/flexible functions organs rights limits amendment supremacy constitutionalism rule law.</p>`,
"Democratic Principles, Citizenship and Electoral Process":`<h3>Democracy Citizenship Elections</h3><p>Principles separation powers checks balances rule law constitutionalism representative accountability ethics individual/collective responsibility centralisation/decentralisation.</p><p>Citizenship birth soil descent blood naturalisation registration marriage, dual renunciation deprivation rights duties state obligations. Suffrage universal adult, elections free fair secret independent commission, systems plurality proportional second ballot alternative vote electoral college advantages disadvantages, INEC functions problems.</p>`,
"Political Parties, Pressure Groups, Public Opinion and Civil Service":`<h3>Parties Pressure Public Opinion Civil Service</h3><p>Parties seek power manifesto organisation functions contest education recruitment aggregation, one two multi party systems merits demerits coalition.</p><p>Pressure groups influence policy types economic professional ideological methods lobby strike protest, differ parties seek power. Public opinion formation media leaders measurement polls functions limitations manipulation ignorance. Civil service permanent neutral anonymous expert implement advise, public service broader parastatals agencies, problems corruption red tape interference.</p>`,
"Pre-colonial Polities and Colonial Rule":`<h3>Pre-colonial and Colonial</h3><p>Hausa city states, Sokoto emirate central Islamic, Yoruba Oyo Alaafin checks Oyomesi Ogboni, Igbo decentralised village age grade title, Tiv segmentary lineage elders.</p><p>British trade missionaries company crown colony protectorate conquest amalgamation1914 indirect rule traditional rulers success North problem East warrant chiefs. French assimilation citizens culture association respect culture direct rule. Impact exploitation dependency boundaries, education infrastructure unification administration.</p>`,
"Nationalism and Constitutional Development":`<h3>Nationalism Constitutions</h3><p>Nationalism cultural political economic, leaders Macaulay NNDP Azikiwe NCNC Awolowo AG Ahmadu Bello NPC Aminu Kano NEPU Solanke Tarka Balewa, strategies press parties petitions strikes conferences external WWII Pan-African 【entity-UN¦canonical_name=UN】.</p><p>Clifford1922 elective, Richards1946 regions, Macpherson1951 ministers, Lyttleton1954 federal, Independence1960 parliamentary Queen,1963 republic,1979 presidential federal character,1989 third,1999 fourth amended.</p>`,
"Post-Independence Nigeria: Parties, Federalism and Institutions":`<h3>Post-Independence Nigeria</h3><p>Republics First1960-66 regional NPC NCNC AG, Second1979-83 NPN UPN NPP, Third aborted SDP NRC June12, Fourth1999 PDP APC etc. Institutions legislature executive judiciary commissions.</p><p>Federalism rationale diversity tiers federal state local774, state creation1963 Midwest1967 12 1976 19 1987 21 1991 30 1996 36, problems census revenue allocation derivation13 ethnic conflicts federal character, lists exclusive concurrent residual. Public corporations privatisation commercialisation deregulation, local government1976 reform functions finance problems traditional rulers.</p>`,
"Military Rule, Public Commissions and Governance Problems":`<h3>Military and Commissions</h3><p>Intervention causes corruption tribalism crises ambition, structure Supreme Military Council decrees governors, coups1966 civil war1967-70, impact states NYSC1973 SAP1986 infrastructure rights abuse centralisation, disengagement1979 1993 annulment1999.</p><p>Commissions civil service electoral boundary federal character public complaints ombudsman ICPC EFCC code conduct objectives problems funding interference overlap.</p>`,
"Foreign Policy and Nigeria in Africa":`<h3>Foreign Policy</h3><p>Definition external actions national interest determinants geography economy military leadership history ideology. Nigeria Africa centrepiece, non-alignment Cold War, TAC experts, peacekeeping ECOMOG, anti-apartheid Angola, NEPAD governance development, relations major/developing powers, diplomacy ambassador consul.</p>`,
"International Organisations":`<h3>International Organisations</h3><p>UN1945 organs General Assembly Security Council P5 veto ECOSOC ICJ Hague Secretariat agencies WHO UNESCO FAO. OAU1963 AU2002 Addis unity peace development. ECOWAS1975 Lagos Abuja West Africa integration free movement problems coups currencies smuggling. OPEC1960 Vienna oil production prices Nigeria1971. Commonwealth former British voluntary, APPO African petroleum cooperation. Origin objectives structure achievements problems prospects each.</p>`
};

registerSubject("Government",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();