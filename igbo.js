
(function(){
const questions=[];
function add(topic,rows,passage){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:passage||""});});}

const PASSAGE1="Ada bụ nwa akwụkwọ na ụlọ akwụkwọ sekọndịrị. Kwa ụtụtụ, ọ na-eteta n'oge, kwadoo onwe ya, gaa ụlọ akwụkwọ. Ọ hụrụ ịgụ asụsụ Igbo n'anya nke ukwuu n'ihi na onye nkuzi ya na-akọwa ihe ọmụmụ nke ọma. N'anyasị, ọ na-enyere nne ya aka n'ụlọ, mechaa mee ọrụ ụlọ ya. Ada chọrọ ịbụ dọkịta ka o wee nyere ndị ọrịa nọ n'obodo ya aka.";
const PASSAGE2="Ndị ọrụ ugbo n'ala Igbo na-akọ ji, ede, akpụ na ọka. Mgbe mmiri ozuzo dara nke ọma, ihe ọkụkụ na-eto nke ọma. Mgbe owuwe ihe ubi gasịrị, ha na-ere ụfọdụ n'ahịa, debe nke ọzọ maka nri ezinụlọ. Ụfọdụ ndị ọrụ ugbo na-azụkwa ewu, atụrụ na ọkụkọ.";

add("Aghotaazaa Comprehension",[
["Ada bụ nwa akwụkwọ na ebe ole?","Ụlọ akwụkwọ sekọndịrị","Ụlọ akwụkwọ praịmarị","Mahadum","Ụlọ akwụkwọ ọta akara","Passage1."],
["Gịnị ka Ada na-eme kwa ụtụtụ?","Ọ na-eteta n'oge kwadoo onwe ya","Ọ na-aga ahịa","Ọ na-egwu egwu","Ọ na-ehi ụra","Passage."],
["Gịnị mere o ji hụ ịgụ Igbo n'anya?","Onye nkuzi na-akọwa nke ọma","Ọ dị mfe nke ukwuu","Enyi ya hụrụ ya n'anya","Enweghị ọrụ ụlọ","Passage."],
["Gịnị ka ọ na-eme n'anyasị?","Ọ na-enyere nne ya aka","Ọ na-aga ahịa naanị ya","Ọ na-ekiri egwuregwu","Ọ na-ehi ụra","Passage."],
["Gịnị ka Ada chọrọ ịbụ?","Dọkịta","Onye nkuzi","Onye ahịa","Onye ọrụ ugbo","Passage."],
["Gịnị mere o ji chọọ ịbụ dọkịta?","Inyere ndị ọrịa aka","Ime njem","Inweta ego naanị","Nne ya bụ dọkịta","Passage."],
["Ụtụtụ pụtara:","Morning","Evening","Midnight","Afternoon","Vocabulary."],
["Ọrụ ụlọ pụtara:","Homework","House building","Farm work","Market work","Vocabulary."],
["Ndị ọrịa pụtara:","Sick people / patients","Healthy people","Students","Farmers","Vocabulary."],
["Onye nkuzi pụtara:","Teacher","Student","Mother","Doctor","Vocabulary."]
],PASSAGE1);

add("Aghotaazaa Comprehension",[
["Ndị ọrụ ugbo na-akọ gịnị?","Ji ede akpụ ọka","Osikapa ji abana","Owuwe ahụekere","Wheat grape apple","Passage2."],
["Mgbe mmiri ozuzo dara nke ọma gịnị na-eme?","Ihe ọkụkụ na-eto nke ọma","Ahịa na-emechi","Anụmanụ na-agba ọsọ","Ndị ọrụ ugbo na-ehi ụra","Passage."],
["Mgbe owuwe ihe ubi gasịrị ha na-ere ụfọdụ ebe ole?","N'ahịa","N'ụlọ akwụkwọ","N'ụlọ ọgwụ","N'ụka","Passage."],
["Gịnị mere ha ji edebe nke ọzọ?","Maka nri ezinụlọ","Maka egwuregwu","Maka njem","Maka iwu ụlọ","Passage."],
["Anụmanụ ole ka akpọrọ aha?","Ewu atụrụ ọkụkọ","Ịnyịnya kamel nkịta","Ọkụkọ ọbọgwụ","Azụ agwọ","Passage."],
["Owuwe ihe ubi pụtara:","Harvest","Planting","Weeding","Rain","Vocabulary."],
["Ihe ọkụkụ pụtara:","Crops","Farm tools","Farm land","Farmers","Vocabulary."],
["Ahịa pụtara:","Market","Road","Farm","River","Vocabulary."],
["Ezinụlọ pụtara:","Family","School","Village","Market","Vocabulary."],
["Ịzụ anụmanụ pụtara:","Animal rearing","Hunting","Selling only","Slaughter","Vocabulary."]
],PASSAGE2);

add("Udaasusu Sounds Orthography Dialect",[
["Ụdaume pụtara:","Vowels","Consonants","Tone","Syllable","Phonology."],
["Mgbochiume pụtara:","Consonants","Vowels","Nasals only","Tone marks","Phonology."],
["Igbo vowels ụdaume are:","a e i ị o ọ u ụ","a b c d e","Only a i u","a e o only","8 vowels."],
["Dotted vowels in Igbo are:","ị ọ ụ","a e i","o u a","e i o","Orthography."],
["Digraphs mkpụrụedemede abụọ include:","ch gb gh gw kp kw nw ny sh","aa ee ii","ba da ga","ai au ei","Orthography."],
["Ụdaimi syllabic nasal example:","m in mmiri, n in nna type syllabic nasal","a in ada","b in baa","o in obodo","Sound patterns."],
["Myiriụdaume semi-vowels are:","w and y","m and n only as vowels","a and e","b and d","Semi-vowel."],
["Ndakọrịta ụdaume vowel harmony means:","Vowels in word belong to compatible group","Consonant deletion","Tone change only","Capital letter","Harmony groups a ị ọ ụ / e i o u."],
["Vowel harmony group one:","a ị ọ ụ","e i o u","a e i o","ị i ọ o","Harmony."],
["Vowel harmony group two:","e i o u","a ị ọ ụ","a e ị i","ọ o ụ u","Harmony."],
["Olilo ụdaume vowel assimilation is:","Vowel changes to resemble neighbouring vowel","Vowel deleted","Consonant added","Tone marked","Process."],
["Ndapụ ụdaume vowel elision is:","Vowel dropped in speech/writing context","Vowel doubled","Vowel capitalised","Vowel harmonised only","Process."],
["Ụdaolu pụtara:","Tone / pitch of voice","Spelling","Syllable","Alphabet","Tone high low downstep."],
["Tone in Igbo can change:","Meaning of word","Only spelling","Number only","Gender only","Tonal language."],
["Nkeji mkpụrụokwu pụtara:","Syllable","Word","Sentence","Letter","Syllable structure CV."],
["Igbo syllable structure is mainly:","Open CV, vowel or syllabic nasal","Closed CVC always","CCC cluster","No vowel needed","Syllable."],
["Nsupe pụtara:","Spelling","Grammar","Tone","Dialect","Spelling rules."],
["Correct spelling school:","Ụlọ akwụkwọ","Ulo akwukwo without dots in standard","Ụlọakwụkwọ joined always wrong division","Ụl akwụkwọ","Word division."],
["Igbo Izugbe pụtara:","Standard Igbo","Dialect only","Old Igbo only","English Igbo","Dialect standard."],
["Olundị / olumba pụtara:","Dialect","Standard language","Written literature","Proverb","Dialect."]
]);

add("Utoasusu Grammar",[
["Ụtọasụsụ pụtara:","Grammar","Literature","Culture","Spelling only","Grammar."],
["Nkejiasụsụ pụtara:","Parts of speech","Sentence types","Literary devices","Dialects","Grammar."],
["Mkpọaha pụtara:","Noun / nominal","Verb","Adverb","Adjective","Parts of speech."],
["Ngwaa pụtara:","Verb","Noun","Pronoun","Conjunction","Parts of speech."],
["Nkọwa pụtara:","Adjective / qualifier","Verb","Noun","Adverb","Parts of speech."],
["Nkwuwa pụtara:","Adverb","Adjective","Noun","Pronoun","Parts of speech."],
["Mgbakwunye pụtara:","Affix","Enclitic only","Clause","Phrase","Morphology."],
["Nsokwunye pụtara:","Enclitic","Prefix only","Root","Sentence","Grammar."],
["Mọfịm pụtara:","Morpheme smallest meaningful unit","Whole sentence","Syllable only","Letter","Morphology."],
["Free morpheme nnọọrọonwe can:","Stand alone as word","Never stand alone","Only suffix","Only tone","Morpheme."],
["Bound morpheme ndabe:","Cannot stand alone, affix","Is full noun always","Is sentence","Is proverb","Morpheme."],
["Nkebiokwu pụtara:","Phrase","Clause","Sentence","Word","Syntax."],
["Nkebiahịrị pụtara:","Clause","Phrase","Word","Paragraph","Syntax."],
["Ahịrịokwu pụtara:","Sentence","Clause only","Phrase only","Word","Syntax."],
["Ahịrị mfe pụtara:","Simple sentence","Compound sentence","Complex sentence","Question only","Sentence types."],
["Ahịrị ukwu pụtara:","Compound sentence","Simple sentence","Complex only","Phrase","Sentence types."],
["Ahịrị mgbagwọ pụtara:","Complex sentence","Simple sentence","Compound only","Word","Sentence types."],
["Mụ / m pụtara:","I / me","You","He/she","We","Pronoun."],
["Gị pụtara:","You singular","I","We","They","Pronoun."],
["Ọ pụtara:","He/she/it singular subject","We","You plural","They","Pronoun no gender."],
["Anyị pụtara:","We / us","I","You singular","They","Pronoun."],
["Unu pụtara:","You plural","We","They","He","Pronoun."],
["Ha pụtara:","They / them","We","You plural","She only","Pronoun."],
["Igbo pronoun gender:","No he/she gender distinction ọ for both","Masculine feminine separate always","Neuter only","Four genders","Grammar."],
["Word derivation mmụbaokwu includes:","Coinage loan loan-blend compounding affixation","Tone only","Spelling only","Translation only","Derivation mbite loan."]
]);

add("Edemede Essay Translation Vocabulary",[
["Edemede pụtara:","Essay / composition","Comprehension","Grammar","Literature","Essay."],
["Essay parts are:","Introduction body conclusion mmalite ahụ mmechi","Title only","Body only","Conclusion only","Essay principles."],
["Akọmakọ edemede pụtara:","Narrative essay","Descriptive","Argumentative","Letter","Essay types."],
["Nkọwa edemede pụtara:","Descriptive essay","Narrative","Dialogue","Speech","Essay types."],
["Mgbagha / arụmarụụka pụtara:","Argumentative essay","Descriptive","Narrative","Letter","Essay types."],
["Ekwumekwu pụtara:","Speech making","Letter writing","Dialogue","Narrative","Essay types."],
["Edemleta pụtara:","Letter writing","Essay narrative","Speech","Dialogue","Essay types."],
["Mkparịtaụka pụtara:","Dialogue / conversation","Argument","Description","Letter","Essay types."],
["Ntụgharị pụtara:","Translation","Transcription only","Summary only","Memorisation","Translation English Igbo."],
["Translation problem includes:","Idiom proverb culture word no exact equivalent","Alphabet size","Paper","Handwriting only","Translation."],
["English school in Igbo:","Ụlọ akwụkwọ","Ahịa","Ụlọ ọgwụ","Ụka","Vocabulary."],
["English hospital in Igbo:","Ụlọ ọgwụ","Ụlọ akwụkwọ","Ọfịs","Ụlọ","Vocabulary."],
["English market in Igbo:","Ahịa","Ụzọ","Ugbo","Osimiri","Vocabulary."],
["English water in Igbo:","Mmiri","Ọkụ","Ikuku","Ala","Vocabulary."],
["English fire in Igbo:","Ọkụ","Mmiri","Ìhè only","Ọchịchịrị","Vocabulary."],
["Thank you in Igbo:","Daalụ / Imela","Nnọọ","Ụtụtụ ọma","Ka ọ dị","Expression."],
["Good morning in Igbo:","Ụtụtụ ọma","Anyasị ọma","Ehihie ọma","Ka chi fọọ night","Greeting."],
["Welcome in Igbo:","Nnọọ","Daalụ","Biko","Ndo sorry","Greeting."],
["Please in Igbo:","Biko","Daalụ","Nnọọ","Ee yes","Expression."],
["How are you in Igbo:","Kedu ka ị mere? / Ọ dị gị mma?","Gịnị bụ aha gị only","Daalụ","Ka ọ dị","Greeting."]
]);

add("Atumatuokwu Literary Devices Oral Literature",[
["Atụmatụokwu pụtara:","Literary devices / figures of speech","Parts of speech","Dialects","Essay types","Literature."],
["Mbụrụ pụtara:","Metaphor","Simile","Hyperbole","Personification","Device."],
["Myiri pụtara:","Simile comparison using like/as dị ka","Metaphor direct","Hyperbole","Alliteration","Device."],
["Egbeokwu pụtara:","Hyperbole exaggeration","Simile","Metaphor","Proverb","Device."],
["Mmemmadụ pụtara:","Personification giving human qualities","Metaphor","Alliteration","Assonance","Device."],
["Bịambia mgbochiume pụtara:","Alliteration consonant repetition","Assonance vowel","Parallelism","Metaphor","Device."],
["Bịambịa ụdaume pụtara:","Assonance vowel repetition","Alliteration","Simile","Hyperbole","Device."],
["Kwunkwugha pụtara:","Parallelism / repetition structure","Metaphor","Riddle","Proverb","Device."],
["Ilu pụtara:","Proverb","Riddle","Folktale","Song","Oral literature wisdom."],
["Agụmagụ ọnụ pụtara:","Oral literature","Written literature","Printed novel","Newspaper","Literature."],
["Ifo pụtara:","Folktale","Myth","Legend","Poem","Oral genres."],
["Nkọmịrịkọ pụtara:","Myth","Folktale","Riddle","Chant","Oral genres."],
["Nkọkịrịkọ pụtara:","Legend","Myth","Song","Drama","Oral genres."],
["Abụ pụtara:","Poem / song poetry","Prose","Drama","Proverb","Oral/written."],
["Uri pụtara:","Song","Chant","Riddle","Folktale","Oral genres."],
["Mbem pụtara:","Chant","Song only","Riddle","Legend","Oral genres."],
["Agwụgwa pụtara:","Riddle","Proverb","Folktale","Poem","Oral genres."],
["Ejije ọnụ pụtara:","Oral drama","Written drama","Prose","Poetry","Oral genres."],
["Okwuntụhị pụtara:","Tongue-twister","Riddle","Proverb","Chant","Oral genres."],
["Oral literature function:","Entertainment education moral history identity","Tax only","Court only","Market price","Functions."]
]);

add("Agumagu Ederede Written Literature Set Texts",[
["Agụmagụ ederede pụtara:","Written literature","Oral literature","Folktale only","Song only","Literature."],
["Iduuazị pụtara:","Prose","Poetry","Drama","Proverb","Written genres."],
["Ejije pụtara:","Drama / play","Prose","Poetry","Essay","Written genres."],
["Jụọ Obinna author bụ:","Tony U. Ubesie","Inno Nwadike","J.C. Maduekwe","Chinua Achebe","Set prose 1993 OUP."],
["Jụọ Obinna genre bụ:","Prose novel iduuazị","Poetry collection","Drama","Essay","Set text."],
["Akọnuche author bụ:","Inno Ụzọma Nwadike","Tony Ubesie","J.C. Maduekwe","Flora Nwapa","Set poetry 2014."],
["Akọnuche genre bụ:","Poetry abụ collection","Prose novel","Drama","Folktale","Set text."],
["Otu Mkpịsị Aka author bụ:","J. C. Maduekwe","Tony Ubesie","Inno Nwadike","Cyprian Ekwensi","Set drama 1979."],
["Otu Mkpịsị Aka genre bụ:","Drama ejije","Poetry","Prose","Essay","Set text."],
["Selected poem Ọchịchị theme relates to:","Governance / leadership rule","Motherhood only","Kola nut only","School only","Akọnuche poems list."],
["Selected poem Nne Ọma relates to:","Good mother motherhood","Governance","Greed","Truth only","Akọnuche."],
["Selected poem Oke Ọchịchọ relates to:","Excessive desire / greed ambition","Mother","Kola","Land Igbo","Akọnuche."],
["Selected poem Eziokwu relates to:","Truth","Beauty","Woman","Wisdom only","Akọnuche."],
["Selected poem Ala Igbo relates to:","Igbo land homeland","Mother","Governance","School","Akọnuche."],
["Selected poem Ọjị relates to:","Kola nut cultural importance","Truth","Greed","Mother","Akọnuche."],
["Selected poem Amamihe relates to:","Wisdom","Beauty","Woman life","Governance","Akọnuche."],
["Selected poem Ụlọakwụkwọ relates to:","School education","Kola","Mother","Land","Akọnuche."],
["Chinua Achebe famous Igbo-culture novel in English:","Things Fall Apart","Jụọ Obinna","Akọnuche","Otu Mkpịsị Aka","General literature."],
["Analysing set text includes:","Theme character figurative language moral lesson author","Only title","Only page number","Only publisher price","Objectives."],
["Moral lesson from literature means:","Lesson for daily life conduct","Grammar rule","Spelling rule","Author birthplace only","Objectives."]
]);

add("Omenala Customs and Institutions",[
["Omenala pụtara:","Culture / customs tradition","Language grammar","Literature only","Religion only","Customs."],
["Ewumewu pụtara:","Institutions / established customs","Essay","Dialect","Proverb","Customs institutions."],
["Ekele ụtụtụ pụtara:","Morning greeting","Evening greeting","Funeral greeting","Work greeting","Greetings."],
["Alụmdi na nwunye pụtara:","Marriage","Divorce","Birth","Funeral","Customs."],
["Ịgba alụkwaghịm pụtara:","Divorce","Marriage","Naming","Title taking","Customs."],
["Ọmụmụ pụtara:","Childbirth / birth","Marriage","Death","Naming only","Customs."],
["Ịgụ aha pụtara:","Naming child","Circumcision","Weaning","Marriage proposal","Birth customs."],
["Ibi ugwu pụtara:","Circumcision","Naming","Child outing","Marriage","Birth customs."],
["Ikupụta nwa pụtara:","Child outing / presentation after birth confinement","Naming only","Weaning","Funeral","Birth customs."],
["Echichi pụtara:","Title taking / coronation installation","Marriage","Funeral","Birth","Institutions Nze Ọzọ Eze."],
["Nze na Ọzọ bụ:","Titled men / title society holders","Age grade only","Women group only","Masquerade only","Institutions."],
["Eze / Igwe / Obi bụ:","Traditional ruler king","Age grade","Priest only","Women leader only","Authority."],
["Iyọm / Lọọlọ relates to:","Queen / wife of traditional ruler title","Age grade","Masquerade","Priest","Institutions."],
["Ịkwa ozu pụtara:","Funeral / burial ceremony for dead","Naming","Marriage","Title taking","Death customs."],
["Ịgba mkpe pụtara:","Mourning observance","Wedding feast","Naming feast","Harvest festival","Death customs."],
["Ụmụnna pụtara:","Kindred / patrilineal extended family group","Age grade","Women daughters group","Town union only","Institutions."],
["Ụmụada / ụmụọkpụ bụ:","Daughters of kindred married out group","Sons only","Age grade boys","Title men","Institutions."],
["Ọgbọ / ebiri / uke pụtara:","Age grade","Kindred","Family","Title society","Institutions."],
["Ọhanaeze pụtara:","Community / general assembly of people","Family only","Age grade only","Masquerade","Institutions."],
["Ezinaụlọ pụtara:","Family / household","Community","Kindred only","Age grade","Institutions."],
["Arụ / nsọala pụtara:","Abomination / taboo against land deity","Sacred thing good only","Festival","Title","Beliefs."],
["Nnabata ọbịa pụtara:","Welcoming guest hospitality","Funeral","Marriage","Title taking","Customs ọjị kola."],
["Ọjị pụtara:","Kola nut","Palm wine","White chalk nzu","Yam","Hospitality ritual."],
["Ịtụ nzu pụtara:","Presenting / marking with white chalk welcome purity","Breaking kola only","Pouring libation only","Naming","Customs."],
["Ịgọ ọfọ pụtara:","Prayer / blessing with ọfọ staff truth justice","Divination only","Sacrifice only","Oath only","Worship customs."]
]);

add("Akaoru Emume Beliefs Current Affairs",[
["Akaọrụ pụtara:","Occupations / handwork trades","Festivals","Beliefs","Games","Occupations."],
["Ọrụ ugbo pụtara:","Farming","Fishing","Blacksmithing","Trading","Occupation."],
["Ịkụ azụ pụtara:","Fishing","Farming","Hunting","Carving","Occupation."],
["Ịkpụ ụzụ pụtara:","Blacksmithing","Pottery","Weaving","Trading","Occupation."],
["Ịzụ ahịa pụtara:","Trading","Farming","Hunting","Fishing","Occupation."],
["Ịchụ nta pụtara:","Hunting","Fishing","Farming","Carving","Occupation."],
["Ịkpụ ite pụtara:","Pottery making pots","Blacksmithing","Weaving","Trading","Occupation."],
["Dibịa bụ:","Traditional healer / diviner medicine person","King","Age grade","Trader","Occupation belief."],
["Emume pụtara:","Festival / celebration ceremony","Occupation","Game","Belief only","Festivals."],
["Iri ji / ịwa ji pụtara:","New Yam festival","Masquerade festival","Funeral","Naming","Festival."],
["Ọfala bụ:","Traditional festival / royal annual festival in some Igbo towns","New Yam only everywhere","Christian feast","Market day","Festival."],
["Iru mgbede relates to:","Maiden fattening / pre-marriage seclusion ceremony traditional","Funeral","Title taking men","Age grade work","Customs festival."],
["Mmọnwụ pụtara:","Masquerade ancestral spirit manifestation","King","Priest only","Age grade","Abamaba masquerade."],
["Mgba pụtara:","Wrestling","Boxing","Moonlight game","Board game okwe","Games egwuregwu."],
["Egwu ọnwa pụtara:","Moonlight play / games","Wrestling","Fishing festival","Title taking","Games."],
["Ịgba afa pụtara:","Divination","Sacrifice","Prayer blessing","Oath taking","Worship."],
["Ịchụ aja pụtara:","Offering sacrifice","Divination","Naming","Marriage","Worship."],
["Ọfọ bụ:","Sacred staff symbol truth justice authority","Kola nut","White chalk","Masquerade costume","Worship objects."],
["Ikenga bụ:","Personal god / carved figure strength achievement right hand","Kola","Ọfọ staff","Shrine only","Worship objects."],
["Ahịajiọkụ lecture relates to:","Igbo culture language annual lecture","Yoruba festival","Hausa poetry","English exam","Current affairs Odenigbo."]
]);

const notes={
"Aghotaazaa Comprehension":`<h3>Aghọtaazaa</h3><p>Comprehension passage about150 words, difficult words figurative idiomatic inference conclusion. Passage1 Ada nwa akwụkwọ sekọndịrị ụtụtụ onye nkuzi Igbo anyasị nne ọrụ ụlọ dọkịta ndị ọrịa. Passage2 ọrụ ugbo ji ede akpụ ọka mmiri ozuzo owuwe ihe ubi ahịa nri ezinụlọ ewu atụrụ ọkụkọ.</p>`,
"Udaasusu Sounds Orthography Dialect":`<h3>Ụdaasụsụ Orthography</h3><p>Ụdaume vowels a e i ị o ọ u ụ dotted ị ọ ụ mgbochiume consonants digraph ch gb gh gw kp kw nw ny sh ụdaimi syllabic nasal m n myiriụdaume w y ndakọrịta ụdaume vowel harmony groups a ị ọ ụ and e i o u olilo assimilation ndapụ elision ụdaolu tone nkeji mkpụrụokwu syllable CV nsupe spelling ụlọ akwụkwọ Igbo Izugbe standard olundị dialect.</p>`,
"Utoasusu Grammar":`<h3>Ụtọasụsụ Grammar</h3><p>Nkejiasụsụ parts of speech mkpọaha noun ngwaa verb nkọwa adjective nkwuwa adverb mgbakwunye affix nsokwunye enclitic mọfịm morpheme free bound nkebiokwu phrase nkebiahịrị clause ahịrịokwu sentence mfe simple ukwu compound mgbagwọ complex pronouns mụ gị ọ anyị unu ha no gender mmụbaokwu derivation coinage mbite loan.</p>`,
"Edemede Essay Translation Vocabulary":`<h3>Edemede Ntụgharị</h3><p>Edemede essay mmalite ahụ mmechi akọmakọ narrative nkọwa descriptive mgbagha argumentative ekwumekwu speech edemleta letter mkparịtaụka dialogue ntụgharị translation idiom proverb culture vocabulary ụlọ akwụkwọ ụlọ ọgwụ ahịa mmiri ọkụ daalụ ụtụtụ ọma nnọọ biko kedu.</p>`,
"Atumatuokwu Literary Devices Oral Literature":`<h3>Atụmatụokwu Agụmagụ Ọnụ</h3><p>Mbụrụ metaphor myiri simile dị ka egbeokwu hyperbole mmemmadụ personification bịambia mgbochiume alliteration bịambịa ụdaume assonance kwunkwugha parallelism ilu proverb ifo folktale nkọmịrịkọ myth nkọkịrịkọ legend abụ poem uri song mbem chant agwụgwa riddle ejije ọnụ oral drama okwuntụhị tongue-twister.</p>`,
"Agumagu Ederede Written Literature Set Texts":`<h3>Agụmagụ Ederede</h3><p>Iduuazị prose Jụọ Obinna Tony U. Ubesie 1993 abụ poetry Akọnuche Inno Ụzọma Nwadike 2014 poems Ọchịchị Nne Ọma Oke Ọchịchọ Eziokwu Ala Igbo Ọjị Amamihe Ụlọakwụkwọ ejije drama Otu Mkpịsị Aka J.C. Maduekwe 1979 theme character figurative moral author publisher.</p>`,
"Omenala Customs and Institutions":`<h3>Omenala Ewumewu</h3><p>Ekele greetings alụmdi na nwunye marriage ịgba alụkwaghịm divorce ọmụmụ birth ịgụ aha naming ibi ugwu circumcision echichi title Nze Ọzọ Eze Igwe Obi Iyọm ịkwa ozu funeral ụmụnna kindred ụmụada daughters ọgbọ age grade ọhanaeze community ezinaụlọ family arụ nsọala taboo nnabata ọbịa ọjị kola ịtụ nzu ịgọ ọfọ.</p>`,
"Akaoru Emume Beliefs Current Affairs":`<h3>Akaọrụ Emume Nkwenye</h3><p>Ọrụ ugbo farming ịkụ azụ fishing ịkpụ ụzụ blacksmith ịzụ ahịa trading ịchụ nta hunting ịkpụ ite pottery dibịa healer emume festival iri ji New Yam ọfala iru mgbede mmọnwụ masquerade mgba wrestling egwu ọnwa ịgba afa divination ịchụ aja sacrifice ọfọ ikenga Ahịajiọkụ Odenigbo lectures.</p>`
};

registerSubject("Igbo",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();