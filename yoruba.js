
/* subjects/yoruba.js - COMPLETE */
(function(){
const questions=[];
function add(topic,rows,passage){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:passage||""});});}

const PASSAGE1="Tẹ́mìtọ́pẹ́ jẹ́ akẹ́kọ̀ọ́ ní ilé-ẹ̀kọ́ girama. Lójoojúmọ́, ó máa ń jí ní kùtùkùtù, múra sílẹ̀, lọ sí ilé-ẹ̀kọ́. Ó nífẹ̀ẹ́ sí kíkà èdè Yorùbá gan-an nítorí olùkọ́ rẹ̀ máa ń ṣàlàyé ẹ̀kọ́ dáadáa. Ní ìrọ̀lẹ́, ó máa ń ran ìyá rẹ̀ lọ́wọ́ nílé, kí ó tó ṣe iṣẹ́ ilé rẹ̀. Tẹ́mìtọ́pẹ́ fẹ́ di dókítà kí ó lè ran àwọn aláìsàn ní ìlú rẹ̀ lọ́wọ́.";
const PASSAGE2="Àwọn àgbẹ̀ ní ilẹ̀ Yorùbá máa ń gbin iṣu, ẹ̀gẹ́, àgbàdo àti ẹ̀wà. Tí òjò bá rọ̀ dáadáa, irè oko máa ń dára. Lẹ́yìn ìkórè, wọ́n máa ń ta díẹ̀ ní ọjà, kí wọ́n sì pa èyí tó kù mọ́ fún oúnjẹ ẹbí. Àwọn àgbẹ̀ kan tún máa ń sin ewúrẹ́, àgùntàn àti adìyẹ.";

add("Ayewo Aka Comprehension",[
["Tẹ́mìtọ́pẹ́ jẹ́ akẹ́kọ̀ọ́ níbo?","Ilé-ẹ̀kọ́ girama","Ilé-ẹ̀kọ́ alákọ̀ọ́bẹ̀rẹ̀","Yunifásítì","Ilé-ẹ̀kọ́ kékeré","Passage1."],
["Kí ni ó máa ń ṣe lójoojúmọ́ ní kùtùkùtù?","Ó máa ń jí múra sílẹ̀ lọ sí ilé-ẹ̀kọ́","Ó máa ń lọ sí ọjà","Ó máa ń ṣeré","Ó máa ń sùn","Passage."],
["Kí ló dé tí ó fi nífẹ̀ẹ́ sí Yorùbá?","Olùkọ́ rẹ̀ máa ń ṣàlàyé dáadáa","Ó rọrùn gan-an","Ọ̀rẹ́ rẹ̀ nífẹ̀ẹ́ sí i","Kò sí iṣẹ́ ilé","Passage."],
["Kí ni ó máa ń ṣe ní ìrọ̀lẹ́?","Ó máa ń ran ìyá rẹ̀ lọ́wọ́","Ó máa ń lọ sí ọjà nìkan","Ó máa ń wo eré","Ó máa ń sùn","Passage."],
["Kí ni Tẹ́mìtọ́pẹ́ fẹ́ di?","Dókítà","Olùkọ́","Oníṣòwò","Àgbẹ̀","Passage."],
["Kí ló dé tí ó fi fẹ́ di dókítà?","Láti ran àwọn aláìsàn lọ́wọ́","Láti rìn ìrìn àjò","Láti rí owó nìkan","Ìyá rẹ̀ jẹ́ dókítà","Passage."],
["Kùtùkùtù túmọ̀ sí:","Early morning","Evening","Midnight","Afternoon","Vocabulary."],
["Iṣẹ́ ilé túmọ̀ sí:","Homework","House building","Farm work","Market work","Vocabulary."],
["Àwọn aláìsàn túmọ̀ sí:","Sick people / patients","Healthy people","Students","Farmers","Vocabulary."],
["Akẹ́kọ̀ọ́ túmọ̀ sí:","Student / learner","Teacher","Mother","Doctor","Vocabulary."]
],PASSAGE1);

add("Ayewo Aka Comprehension",[
["Àwọn àgbẹ̀ máa ń gbin kí ni?","Iṣu ẹ̀gẹ́ àgbàdo ẹ̀wà","Ìrẹsì iṣu","Òwú ẹ̀pà","Àlìkámà èso","Passage2."],
["Tí òjò bá rọ̀ dáadáa kí ni ó máa ń ṣẹlẹ̀?","Irè oko máa ń dára","Ọjà máa ń tì","Ẹranko máa ń sá","Àgbẹ̀ máa ń sùn","Passage."],
["Lẹ́yìn ìkórè wọ́n máa ń ta díẹ̀ níbo?","Ní ọjà","Ní ilé-ẹ̀kọ́","Ní ilé-ìwòsàn","Ní ṣọ́ọ̀ṣì","Passage."],
["Kí ló dé tí wọ́n fi pa èyí tó kù mọ́?","Fún oúnjẹ ẹbí","Fún eré","Fún ìrìn àjò","Fún kíkọ́ ilé","Passage."],
["Ẹranko wo ni a dárúkọ?","Ewúrẹ́ àgùntàn adìyẹ","Ẹṣin ràkúnmí ajá","Adìyẹ pẹ́pẹ́yẹ","Ẹja ejò","Passage."],
["Ìkórè túmọ̀ sí:","Harvest","Planting","Weeding","Rain","Vocabulary."],
["Irè oko túmọ̀ sí:","Farm produce / crops","Farm tools","Farm land","Farmers","Vocabulary."],
["Ọjà túmọ̀ sí:","Market","Road","Farm","River","Vocabulary."],
["Ẹbí túmọ̀ sí:","Family","School","Town","Market","Vocabulary."],
["Ìsìn ẹranko túmọ̀ sí:","Animal rearing","Hunting","Selling only","Slaughter","Vocabulary."]
],PASSAGE2);

add("Eto Ohun Sound System Orthography",[
["Fáwẹ́lì túmọ̀ sí:","Vowels","Consonants","Tone","Syllable","Sound system."],
["Kọ́nsónáǹtì túmọ̀ sí:","Consonants","Vowels","Nasals only","Tone marks","Sound system."],
["Yoruba oral vowels are:","a e ẹ i o ọ u","a b d e f","Only a i u","a e o only","7 oral vowels."],
["Nasal vowels in Yoruba include:","an ẹn in ọ̣n un","a e i o u oral only","ba da ga","ai au","Nasalised vowels."],
["Dotted letters in Yoruba orthography:","ẹ ọ ṣ","a e i","o u a","e i o","Current orthography."],
["Ṣ sound is like English:","sh in ship","s in sit","ch in church","j in judge","Orthography ṣ."],
["Gb is:","Double articulation labiovelar consonant","Two separate syllables always","Vowel","Nasal","Consonants gb kp."],
["Kp is:","Labiovelar plosive","Vowel cluster","Tone","Syllabic nasal","Consonants."],
["Tone ohùn in Yoruba are:","High mid low","High only","Low only","Rising falling only","Tone do re mi."],
["High tone mark is:","Acute ´","Grave `","No mark mid","Dot below","Tone marking."],
["Low tone mark is:","Grave `","Acute ´","No mark","Dot below","Tone marking."],
["Mid tone is usually:","Unmarked","Acute","Grave","Double dot","Tone marking."],
["Tone can change:","Meaning of word","Only spelling","Number only","Gender only","Tonal language."],
["Syllable structure in Yoruba is mainly:","Open CV, V, or syllabic nasal N","Closed CVC always","CCC cluster","No vowel","Syllable."],
["Syllabic nasal example:","n in nlá, m in ṃbọ̀ type","a in ata","b in bàbá","o in oko","Syllable nasal."],
["Elision ìpajẹ ohùn is:","Sound/vowel dropped in connected speech","Sound doubled","Tone added","Capital letter","Sound process."],
["Co-vowel occurrence / vowel harmony relates to:","Which vowels can occur together in word","Consonant deletion only","Tone only","Spelling capital","Sound process."],
["Correct orthography school:","Ilé-ẹ̀kọ́","Ile eko without marks in standard exam","Iléẹ̀kọ́ joined wrong","Il ẹ̀kọ́","Orthography."],
["Organs of speech include:","Lips teeth tongue palate vocal cords","Eyes ears hands","Heart lungs only","Brain only","Production sounds."],
["Voiced consonants involve:","Vocal cord vibration","No vibration","Nasal air only","Lip rounding only","Phonation."]
]);

add("Girama Grammar Morphology Syntax",[
["Gírámà túmọ̀ sí:","Grammar","Literature","Culture","Spelling only","Grammar."],
["Ọ̀rọ̀-orúkọ túmọ̀ sí:","Noun","Verb","Adverb","Adjective","Word classes."],
["Ọ̀rọ̀-ìṣe túmọ̀ sí:","Verb","Noun","Pronoun","Conjunction","Word classes."],
["Ọ̀rọ̀-àpèjúwe túmọ̀ sí:","Adjective / descriptive word","Verb","Noun","Adverb","Word classes."],
["Ọ̀rọ̀-àpọ́nlé / àrọ́pò orúkọ túmọ̀ sí:","Pronoun","Adjective","Noun","Conjunction","Word classes."],
["Àpọ́nlé ìṣe / adverb function:","Modifies verb manner time place","Names person","Joins clauses only","Shows possession only","Word classes."],
["Ọ̀rọ̀-asopọ̀ túmọ̀ sí:","Conjunction","Preposition","Pronoun","Verb","Word classes àti ṣùgbọ́n."],
["Mo túmọ̀ sí:","I","You","He/she","We","Pronoun."],
["Ìwọ / o túmọ̀ sí:","You singular","I","We","They","Pronoun."],
["Ó túmọ̀ sí:","He/she/it","We","You plural","They","Pronoun no gender."],
["Awa / a túmọ̀ sí:","We","I","You singular","They","Pronoun."],
["Ẹ̀yin / ẹ túmọ̀ sí:","You plural / respectful you","We","They","He","Pronoun respect."],
["Àwọn / wọ́n túmọ̀ sí:","They","We","You plural","She only","Pronoun."],
["Yoruba pronoun gender:","No he/she distinction ó for both","Masculine feminine separate","Neuter only","Four genders","Grammar."],
["Morphology ìṣẹ̀dá ọ̀rọ̀ studies:","Word formation derivation","Sentence meaning only","Sound only","Culture","Morphology."],
["Prefix àfọ̀mọ́ ìbẹ̀rẹ̀ example:","Ò- in òṣìṣẹ́ worker type nominal prefix","-ni suffix only","Tone only","Reduplication only","Word formation."],
["Reduplication ìtúnwí is:","Repeating word/part, pupa-pupa, díẹ̀díẹ̀","Deleting vowel","Loan word","Tone mark","Word formation."],
["Loan-word integration ìyáwọ̀ ọ̀rọ̀ example:","Tábìlì from table, mótò from motor adapted to Yoruba sounds","Ilé native","Omi native","Ìwé native","Loan words."],
["Phrase àpólà ọ̀rọ̀ is:","Group of words without finite verb clause","Complete sentence always","Single letter","Proverb","Syntax."],
["Clause abala gbólóhùn is:","Part of sentence with subject predicate","Single word","Phrase only","Paragraph","Syntax."],
["Simple sentence gbólóhùn abala kan has:","One clause","Many subordinate clauses","No verb","Question only","Sentence types."],
["Complex sentence has:","Main clause plus subordinate clause","One word","Two equal clauses only","No clause","Sentence types."],
["Tense/aspect marker ń in Mo ń lọ means:","Progressive I am going","Past completed","Future will","Negation","Grammar aspect."],
["Marker ti in Ó ti lọ means:","Perfective has gone already","Progressive","Future","Habitual only","Aspect."],
["Marker yóò in Ó yóò lọ means:","Future will go","Past","Progressive now","Negative","Tense."]
]);

add("Aroko Essay Translation Vocabulary",[
["Àròkọ túmọ̀ sí:","Essay / composition","Comprehension","Grammar","Literature","Essay writing."],
["Essay parts are:","Ìfáàrà àárín ìparí introduction body conclusion","Title only","Body only","Conclusion only","Essay."],
["Àròkọ àlàyé túmọ̀ sí:","Expository / explanatory essay","Narrative","Argumentative","Letter","Essay types."],
["Àròkọ ìtàn / àròyé túmọ̀ sí:","Narrative essay","Descriptive","Dialogue","Speech","Essay types."],
["Àròkọ àpèjúwe túmọ̀ sí:","Descriptive essay","Narrative","Argumentative","Letter","Essay types."],
["Àròkọ àríyànjiyàn túmọ̀ sí:","Argumentative essay","Descriptive","Narrative","Letter","Essay types."],
["Lẹ́tà túmọ̀ sí:","Letter writing","Speech","Dialogue","Narrative","Essay types."],
["Ìtumọ̀ / ògbufọ̀ túmọ̀ sí:","Translation","Transcription only","Summary only","Memorisation","Translation."],
["Translation problem includes:","Idiom proverb culture word no exact equivalent","Alphabet size","Paper","Handwriting only","Translation."],
["English school in Yoruba:","Ilé-ẹ̀kọ́","Ọjà","Ilé-ìwòsàn","Ṣọ́ọ̀ṣì","Vocabulary."],
["English hospital in Yoruba:","Ilé-ìwòsàn","Ilé-ẹ̀kọ́","Ọ́fíìsì","Ilé","Vocabulary."],
["English market in Yoruba:","Ọjà","Ọ̀nà","Oko","Odò","Vocabulary."],
["English water in Yoruba:","Omi","Iná","Afẹ́fẹ́","Ilẹ̀","Vocabulary."],
["English fire in Yoruba:","Iná","Omi","Ìmọ́lẹ̀ only","Òkùnkùn","Vocabulary."],
["Thank you in Yoruba:","E ṣé / O ṣé","Káàbọ̀","Ẹ kú àárọ̀","Ó dàbọ̀","Expression."],
["Good morning in Yoruba:","Ẹ kú àárọ̀","Ẹ kú ìrọ̀lẹ́","Ẹ kú ọ̀sán","Ó dàárọ̀ night","Greeting."],
["Welcome in Yoruba:","Káàbọ̀","E ṣé","Jọ̀wọ́","Pẹ̀lẹ́ sorry","Greeting."],
["Please in Yoruba:","Jọ̀wọ́ / Ẹ jọ̀wọ́","E ṣé","Káàbọ̀","Bẹ́ẹ̀ ni yes","Expression."],
["How are you in Yoruba:","Báwo ni? / Ṣé àlàáfíà ni?","Kí ni orúkọ rẹ only","E ṣé","Ó dàbọ̀","Greeting."],
["Respect greeting for elder uses:","Ẹ plural/respect form","Ìwọ singular familiar always","Orúkọ nìkan","Kò sí ìkíni","Culture language."]
]);

add("Litireso Alenu Oral Literature",[
["Lítírésọ̀ ẹnu túmọ̀ sí:","Oral literature","Written literature","Printed novel","Newspaper","Literature."],
["Àlọ́ túmọ̀ sí:","Folktale / tale","Proverb","Riddle","Praise poem","Oral prose."],
["Àlọ́ àpagbè is:","Folktale with song/refrain","Proverb only","Riddle only","History only","Oral prose set text."],
["Àkójọpọ̀ Àlọ́ Àpagbè author/compiler:","A. Amọo 2010","A. Babalọla","O. Ajéwọlé","L. Tẹ̀là","Set oral prose."],
["Oríkì túmọ̀ sí:","Praise poetry / panegyric","Folktale","Riddle","Proverb","Oral poetry."],
["Àwọn Oríkì Orílẹ̀ Mẹ́tàdínlọ́gbọ̀n author:","A. Babalọla 2001","A. Amọo","O. Fádíyà","L. Tẹ̀là","Set oral poetry."],
["Òwe túmọ̀ sí:","Proverb","Riddle","Folktale","Song","Oral literature wisdom."],
["Ààlọ́ / ìbáṣepọ̀ ìbéèrè riddle in Yoruba:","Àlọ́ ìbáṣepọ̀ / àrọ̀ riddle form","Òwe proverb","Oríkì praise","Ìjálá hunter chant","Oral genres."],
["Ìjálá is:","Hunters chant poetry","Bride chant","Funeral dirge only","Children game song","Oral poetry."],
["Ẹ̀sà egúngún is:","Masquerade chant poetry","Hunter chant","Praise of lineage only","Riddle","Oral poetry."],
["Rárà is:","Chant / praise lament performance poetry","Folktale","Proverb","Riddle","Oral poetry."],
["Orin túmọ̀ sí:","Song","Story","Proverb","Riddle","Oral literature."],
["Àrọ̀ / orin arẹ̀mọ̀ relates to:","Lullaby / soothing song for child","Hunter chant","Masquerade chant","War song","Oral songs."],
["Ìtàn àtijọ́ / ìtàn ìṣẹ̀dá myth legend function:","Explain origin history values","Tax only","Market price","Court only","Oral prose."],
["Figurative language àfiwé simile uses:","Bí / gẹ́gẹ́ bí like as comparison","Direct identity only","Exaggeration only","Repetition only","Literary devices."],
["Àfiwé tààrà metaphor is:","Direct comparison identity without like","Simile with bí","Hyperbole","Personification only","Devices."],
["Ìsọ̀rọ̀ àṣejù hyperbole is:","Exaggeration for effect","Simile","Metaphor","Alliteration","Devices."],
["Ìfọ̀rọ̀dá ènìyàn personification:","Giving human qualities to non-human","Exaggeration","Repetition consonant","Proverb","Devices."],
["Oral literature transmission is by:","Memory performance generation to generation","Printing only","Radio only","Writing only","Oral literature."],
["Oral literature function:","Entertainment education moral history identity","Tax only","Court only","Market pricing","Functions."]
]);

add("Litireso Akosile Written Literature Set Texts",[
["Lítírésọ̀ àkọsílẹ̀ túmọ̀ sí:","Written literature","Oral literature","Folktale only","Song only","Literature."],
["Ìtàn àròsọ / prose in Yoruba literature:","Prose narrative","Poetry","Drama","Proverb","Written genres."],
["Ewì túmọ̀ sí:","Poetry","Prose","Drama","Essay","Written genres."],
["Eré oníṣe túmọ̀ sí:","Drama / play","Prose","Poetry","Essay","Written genres."],
["Ìgbẹ̀yìn L'aláyọ̀ N Ta author:","O. Ajéwọlé 2005","O. Fádíyà","L. Tẹ̀là","A. Babalọla","Set written prose."],
["Ìgbẹ̀yìn L'aláyọ̀ N Ta genre:","Prose","Poetry","Drama","Oral tale collection","Set text."],
["Ìyá Àtàtà author:","O. Fádíyà 2008","O. Ajéwọlé","L. Tẹ̀là","A. Amọo","Set written poetry."],
["Ìyá Àtàtà genre/theme focus:","Poetry about mother / exemplary mother","Drama war","Prose folktale","Essay letter","Set text ìyá mother."],
["Ègún Orí Ìkúnlẹ̀ author:","L. Tẹ̀là 2007","O. Ajéwọlé","O. Fádíyà","A. Babalọla","Set drama."],
["Ègún Orí Ìkúnlẹ̀ genre:","Drama","Poetry","Prose","Oral chant","Set text."],
["D.O. Fagunwa famous Yoruba novel:","Ògbójú Ọdẹ Nínú Igbó Irúnmalẹ̀","Ìyá Àtàtà","Ègún Orí Ìkúnlẹ̀","Àkójọpọ̀ Àlọ́","Written literature."],
["Amos Tutuola English novel from Yoruba folklore:","The Palm-Wine Drinkard","Things Fall Apart","Ìgbẹ̀yìn L'aláyọ̀","Oríkì Orílẹ̀","General literature."],
["Wole Soyinka is known for:","Drama poetry Nobel Literature 1986","Yoruba folktale compiler only","Hausa novel","Igbo poetry set text","General literature."],
["Analysing set text includes:","Theme character narrative technique figurative language moral","Only title","Only page number","Only price","Objectives."],
["Theme kókó ọ̀rọ̀ means:","Central idea/message of work","Author name","Publisher","Chapter number","Literature."],
["Character ẹ̀dá ìtàn means:","Person/figure in story drama","Theme","Setting only","Proverb","Literature."],
["Setting ìtòlẹ́sẹẹsẹ / àyíká ìtàn means:","Place time environment of story","Character only","Moral only","Title","Literature."],
["Moral lesson ẹ̀kọ́ ìwà means:","Lesson for conduct daily life","Grammar rule","Spelling rule","Author birthplace","Objectives."],
["Narrative technique includes:","Flashback dialogue description suspense narration","Tone mark only","Alphabet","Counting","Literature."],
["Figurative expression in text means:","Idiom proverb metaphor simile imagery","Literal instruction only","Page number","Publisher address","Literature."]
]);

add("Asa Culture Beliefs Institutions",[
["Àṣà túmọ̀ sí:","Culture / custom tradition","Language grammar","Literature only","Religion only","Culture."],
["Olódùmarè in Yoruba belief is:","Supreme God creator","Minor deity only","Ancestor only","Masquerade","Belief èrò ìgbàgbọ́."],
["Òrìṣà / irúnmọlẹ̀ are:","Deities / divinities","Ancestors only","Chiefs","Age grades","Belief."],
["Àkùdàáyà / emèrè relates to:","Spirit child / born-to-die belief concept","King","Festival","Occupation","Belief."],
["Àjẹ́ in traditional belief relates to:","Witchcraft / powerful spiritual force belief","Queen mother only","Age grade","Trader","Belief."],
["Ọba túmọ̀ sí:","King / traditional ruler","Chief only","Age grade","Priest only","Political institution."],
["Ìjòyè túmọ̀ sí:","Chiefs / title holders","Commoners only","Age grade children","Traders only","Political institution oyè."],
["Oyè jíjẹ túmọ̀ sí:","Chieftaincy title taking/installation","Marriage","Funeral","Naming","Institutions."],
["Ẹgbẹ́ túmọ̀ sí:","Society / association group","Family only","Kingdom","Market","Institutions."],
["Ọgbà in ètò ìṣèlú context relates to:","Age-grade / peer group organisation","Garden only literal always","Marriage","Funeral","Institutions."],
["Ìgbéyàwó túmọ̀ sí:","Marriage / wedding","Naming","Funeral","Title taking","Ceremonies ayẹyẹ."],
["Ìsọmọlórúkọ túmọ̀ sí:","Child naming ceremony","Marriage","Funeral","House warming only","Ceremonies."],
["Ìwúyè túmọ̀ sí:","Graduation / freedom ceremony after apprenticeship/training","Naming","Marriage","Funeral","Ceremonies."],
["Òkú àgbà is:","Elaborate funeral for aged person","Funeral for young untimely death","Funeral for deity worshipper","No funeral","Burial ètò ìsìnkú."],
["Òkú ọ̀fọ́ is:","Funeral for young / untimely death lamentation","Aged elaborate funeral","Deity funeral","Naming","Burial."],
["Ògún pínpín túmọ̀ sí:","Inheritance sharing","Funeral rite only","Marriage gift","Title taking","Inheritance."],
["Ìwà ọmọlúàbí túmọ̀ sí:","Good character / virtuous responsible personhood","Wealth only","Bravery only","Beauty only","Home training ẹ̀kọ́ ilé."],
["Ẹ̀kọ́ ilé túmọ̀ sí:","Home training / upbringing","School education only","Apprenticeship only","Religious school only","Culture values."],
["Àáró is:","Communal cooperative farm work rotation help","Money lending only","Funeral society","Age grade game","Mutual help ìranra-ẹni-lọ́wọ́."],
["Ẹ̀bẹ̀sẹ́ / owó yíyá relates to:","Rotating savings / borrowing money mutual help","Wrestling","Funeral","Marriage","Mutual help."],
["Ètò ìwòsàn túmọ̀ sí:","Healthcare system / treatment of sick","Political system","Burial system","Counting system","Culture."],
["Ìgbẹ̀bí aboyún relates to:","Care/delivery support for pregnant woman","Funeral","Naming","Title taking","Healthcare."],
["Eré òṣùpa is:","Moonlight games/play","Daytime wrestling only","Board game only","Farm work","Recreation."],
["Bojúbojú is:","Hide-and-seek moonlight game","Wrestling","Ayo board game","Spinning top","Games."],
["Ayò is:","Traditional board game mancala","Wrestling","Hide and seek","Top spinning","Games ojúmọmọ."]
]);

add("Onka Occupations Food Games",[
["Òǹkà Yorùbá túmọ̀ sí:","Yoruba numerals counting system","Proverbs","Greetings","Titles","Numerals 1-20000."],
["Ẹ̀ẹ́kan / ọ̀kan túmọ̀ sí:","One 1","Two","Ten","Twenty","Numerals."],
["Méjì túmọ̀ sí:","Two 2","One","Three","Ten","Numerals."],
["Mẹ́ta túmọ̀ sí:","Three 3","Two","Four","Five","Numerals."],
["Mẹ́rin túmọ̀ sí:","Four 4","Three","Five","Six","Numerals."],
["Márùn-ún túmọ̀ sí:","Five 5","Four","Six","Seven","Numerals."],
["Mẹ́fà túmọ̀ sí:","Six 6","Five","Seven","Eight","Numerals."],
["Méje túmọ̀ sí:","Seven 7","Six","Eight","Nine","Numerals."],
["Mẹ́jọ túmọ̀ sí:","Eight 8","Seven","Nine","Ten","Numerals."],
["Mẹ́sàn-án túmọ̀ sí:","Nine 9","Eight","Ten","Eleven","Numerals."],
["Mẹ́wàá túmọ̀ sí:","Ten 10","Nine","Twenty","Hundred","Numerals."],
["Ogún túmọ̀ sí:","Twenty 20","Ten","Thirty","Hundred","Numerals vigesimal."],
["Ọgbọ̀n túmọ̀ sí:","Thirty 30","Twenty","Forty","Fifty","Numerals."],
["Ogójì túmọ̀ sí:","Forty 40","Thirty","Fifty","Sixty","Numerals."],
["Ọgọ́rùn-ún túmọ̀ sí:","One hundred 100","Twenty","Two hundred","Thousand","Numerals."],
["Ẹgbẹ̀rún túmọ̀ sí:","One thousand 1000","Hundred","Two thousand","Twenty thousand","Numerals."],
["Ọ̀kẹ́ kan túmọ̀ sí:","Twenty thousand 20000","One thousand","Hundred","Ten","Numerals syllabus."],
["Iṣẹ́ àgbẹ̀ túmọ̀ sí:","Farming","Fishing","Blacksmithing","Trading","Occupations àbínibí."],
["Ìṣọ̀nà / iṣẹ́ ọ̀nà relates to:","Art craft / artistic work","Farming","Hunting","Fishing","Occupations."],
["Ìlù lílù túmọ̀ sí:","Drumming","Dancing only","Singing only","Carving","Occupations."],
["Ìyán túmọ̀ sí:","Pounded yam","Beans cake","Yam flour food àmàlà","Corn pap","Food oúnjẹ."],
["Ẹ̀wà túmọ̀ sí:","Beans","Yam","Cassava","Maize","Food."],
["Àbàrí relates to:","Maize-based food pudding type","Pounded yam","Beans","Palm wine","Food syllabus."],
["Ìjàkadì túmọ̀ sí:","Wrestling","Board game","Hide and seek","Top","Games."],
["Òkòtó túmọ̀ sí:","Spinning top game","Wrestling","Ayo","Moonlight tale","Games."]
]);

const notes={
"Ayewo Aka Comprehension":`<h3>Ayẹ̀wò Àkà</h3><p>Comprehension prose and verse, central issue conclusion meaning function phrase sentence. Passage1 Tẹ́mìtọ́pẹ́ akẹ́kọ̀ọ́ ilé-ẹ̀kọ́ girama kùtùkùtù olùkọ́ Yorùbá ìrọ̀lẹ́ ìyá iṣẹ́ ilé dókítà aláìsàn. Passage2 àgbẹ̀ iṣu ẹ̀gẹ́ àgbàdo ẹ̀wà òjò irè oko ìkórè ọjà oúnjẹ ẹbí ewúrẹ́ àgùntàn adìyẹ.</p>`,
"Eto Ohun Sound System Orthography":`<h3>Ètò Ohùn Orthography</h3><p>Fáwẹ́lì vowels a e ẹ i o ọ u nasal an ẹn in ọ̣n un kọ́nsónáǹtì consonants dotted ẹ ọ ṣ sh gb kp labiovelar ohùn tone high acute mid unmarked low grave meaning syllable CV V syllabic nasal elision co-vowel occurrence organs speech voiced vibration ilé-ẹ̀kọ́.</p>`,
"Girama Grammar Morphology Syntax":`<h3>Gírámà</h3><p>Ọ̀rọ̀-orúkọ noun ọ̀rọ̀-ìṣe verb àpèjúwe adjective àrọ́pò orúkọ pronoun asopọ̀ conjunction mo ìwọ ó awa ẹ̀yin àwọn no gender ìṣẹ̀dá ọ̀rọ̀ morphology prefix reduplication pupa-pupa loan tábìlì mótò phrase clause sentence simple complex aspect ń progressive ti perfective yóò future.</p>`,
"Aroko Essay Translation Vocabulary":`<h3>Àròkọ Ìtumọ̀</h3><p>Àròkọ essay ìfáàrà àárín ìparí àlàyé expository ìtàn narrative àpèjúwe descriptive àríyànjiyàn argumentative lẹ́tà letter ìtumọ̀ translation idiom proverb culture ilé-ẹ̀kọ́ ilé-ìwòsàn ọjà omi iná e ṣé ẹ kú àárọ̀ káàbọ̀ jọ̀wọ́ báwo ni respect ẹ.</p>`,
"Litireso Alenu Oral Literature":`<h3>Lítírésọ̀ Ẹnu</h3><p>Àlọ́ folktale àlọ́ àpagbè Àkójọpọ̀ Àlọ́ Àpagbè Amọo 2010 oríkì praise Àwọn Oríkì Orílẹ̀ Babalọla 2001 òwe proverb ìjálá hunter ẹ̀sà egúngún rárà chant orin song àfiwé simile bí metaphor hyperbole personification transmission memory function moral identity.</p>`,
"Litireso Akosile Written Literature Set Texts":`<h3>Lítírésọ̀ Àkọsílẹ̀</h3><p>Prose Ìgbẹ̀yìn L'aláyọ̀ N Ta Ajéwọlé 2005 ewì poetry Ìyá Àtàtà Fádíyà 2008 eré oníṣe drama Ègún Orí Ìkúnlẹ̀ Tẹ̀là 2007 Fagunwa Ògbójú Ọdẹ Tutuola Palm-Wine Drinkard Soyinka Nobel theme character setting narrative technique figurative moral.</p>`,
"Asa Culture Beliefs Institutions":`<h3>Àṣà Ìgbàgbọ́ Ìṣèlú</h3><p>Olódùmarè supreme God òrìṣà irúnmọlẹ̀ àkùdàáyà emèrè àjẹ́ ọba king ìjòyè chiefs oyè jíjẹ ẹgbẹ́ society ọgbà age group ìgbéyàwó marriage ìsọmọlórúkọ naming ìwúyè graduation òkú àgbà òkú ọ̀fọ́ ògún pínpín inheritance ìwà ọmọlúàbí ẹ̀kọ́ ilé àáró ẹ̀bẹ̀sẹ́ ìwòsàn ìgbẹ̀bí aboyún eré òṣùpa bojúbojú ayò.</p>`,
"Onka Occupations Food Games":`<h3>Òǹkà Iṣẹ́ Oúnjẹ Eré</h3><p>Numerals ọ̀kan1 méjì2 mẹ́ta3 mẹ́rin4 márùn5 mẹ́fà6 méje7 mẹ́jọ8 mẹ́sàn9 mẹ́wàá10 ogún20 ọgbọ̀n30 ogójì40 ọgọ́rùn100 ẹgbẹ̀rún1000 ọ̀kẹ́20000 iṣẹ́ àgbẹ̀ farming ìṣọ̀nà art ìlù drumming ìyán pounded yam ẹ̀wà beans àbàrí ìjàkadì wrestling òkòtó top.</p>`
};

registerSubject("Yoruba",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();