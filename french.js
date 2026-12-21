
(function(){
const questions=[];
function add(topic,rows,passage){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:passage||""});});}

const PASSAGE1="Amina habite à Lagos avec sa famille. Chaque matin, elle se lève à six heures, prend son petit déjeuner et va à l'école en bus. Elle aime beaucoup le français parce que son professeur explique bien les leçons. Le samedi, elle aide sa mère au marché et l'après-midi, elle joue avec ses amies. Amina veut devenir médecin pour aider les malades de son quartier.";
const PASSAGE2="Le voyage en train était long mais agréable. Moussa regardait les champs, les villages et les rivières par la fenêtre. À côté de lui, une vieille dame lisait un journal. Quand le train est arrivé à la gare, son frère l'attendait avec un grand sourire. Ils sont rentrés à la maison en taxi parce qu'il pleuvait beaucoup.";

add("Written Comprehension",[
["Où habite Amina ?","À Lagos","À Abuja","À Paris","Au village","Passage 1."],
["À quelle heure Amina se lève-t-elle ?","À six heures","À sept heures","À cinq heures","À huit heures","Passage."],
["Comment Amina va-t-elle à l'école ?","En bus","À pied","En voiture","À vélo","Passage."],
["Pourquoi Amina aime-t-elle le français ?","Son professeur explique bien","C'est facile","Son amie l'aime","Elle voyage en France","Passage."],
["Que fait Amina le samedi matin ?","Elle aide sa mère au marché","Elle va à l'école","Elle dort tard","Elle joue au football","Passage."],
["Que veut devenir Amina ?","Médecin","Professeur","Commerçante","Chauffeur","Passage."],
["Pourquoi veut-elle devenir médecin ?","Pour aider les malades","Pour gagner beaucoup d'argent","Pour voyager","Parce que sa mère est médecin","Passage."],
["Avec qui joue-t-elle l'après-midi ?","Ses amies","Son frère","Sa mère","Son professeur","Passage."],
["Le petit déjeuner means:","Breakfast","Lunch","Dinner","Snack at night","Vocabulary."],
["Le quartier means:","Neighbourhood","Market","School","Hospital","Vocabulary."]
],PASSAGE1);

add("Written Comprehension",[
["Comment était le voyage de Moussa ?","Long mais agréable","Court et ennuyeux","Dangereux","Très cher","Passage 2."],
["Que regardait Moussa par la fenêtre ?","Les champs et les villages","La télévision","Un livre","Les avions","Passage."],
["Que faisait la vieille dame ?","Elle lisait un journal","Elle dormait","Elle mangeait","Elle chantait","Passage."],
["Qui attendait Moussa à la gare ?","Son frère","Sa mère","Son ami","Un chauffeur","Passage."],
["Pourquoi sont-ils rentrés en taxi ?","Il pleuvait beaucoup","Le bus était en panne","C'était loin","Ils étaient fatigués","Passage."],
["La gare means:","Train station","Airport","Market","Bus stop only","Vocabulary."],
["Agréable means:","Pleasant","Long","Fast","Expensive","Vocabulary."],
["La fenêtre means:","Window","Door","Seat","Ticket","Vocabulary."],
["Un sourire means:","A smile","A bag","A coat","A greeting card","Vocabulary."],
["Il pleuvait means:","It was raining","It was sunny","It was cold","It was windy","Imparfait pleuvoir."]
],PASSAGE2);

add("Nouns Articles and Adjectives",[
["Le livre, la table: le/la are:","Definite articles","Indefinite articles","Partitive articles","Demonstratives","Articles."],
["Un garçon, une fille, des enfants:","Indefinite articles","Definite articles","Possessive adjectives","Relative pronouns","Articles."],
["Je bois ___ eau. (some water)","de l'","du","de la","des","Partitive before vowel."],
["Je mange ___ pain. (some bread)","du","de la","des","de l'","Partitive masculine."],
["Elle prend ___ salade. (some salad)","de la","du","des","au","Partitive feminine."],
["À + le =","au","aux","du","des","Contraction."],
["À + les =","aux","au","à la","des","Contraction."],
["De + le =","du","au","des","de la","Contraction."],
["De + les =","des","du","aux","de les","Contraction."],
["Plural of cheval:","chevaux","chevals","chevales","chevauxs","-al to -aux."],
["Plural of journal:","journaux","journals","journales","journalx","-al to -aux."],
["Plural of beau (masculine):","beaux","beaus","belles","beaues","Adjective plural."],
["Feminine of beau:","belle","beauve","bellee","beause","Irregular."],
["Feminine of heureux:","heureuse","heureuxe","heureusee","heureuxse","-eux to -euse."],
["Feminine of acteur:","actrice","acteure","actoresse","actricee","-teur to -trice."],
["Une ___ maison (big, feminine before noun)","grande","grand","grands","grandes","Agreement."],
["Les ___ arts (beautiful)","beaux","beau","belle","belles","Masculine plural."],
["C'est mon livre. Mon is:","Possessive adjective","Demonstrative","Interrogative","Indefinite","Adjectives."],
["Quelle heure est-il ? Quelle is:","Interrogative adjective","Possessive","Demonstrative","Numeral","Adjectives."],
["Dixième means:","Tenth","Ten","Tenth part only","Ninety","Ordinal."]
]);

add("Pronouns",[
["Je, tu, il, nous, vous, ils are:","Subject personal pronouns","Object pronouns","Possessive pronouns","Relative pronouns","Pronouns."],
["Je ___ vois. (I see him)","le","lui","il","se","Direct object."],
["Je ___ parle. (I speak to him)","lui","le","il","y","Indirect object."],
["Elle ___ donne le livre. (to me)","me","moi","je","se","Indirect object me."],
["Les photos, je ___ ai vues. (them, feminine)","les","leur","elles","en","Direct object agreement vues."],
["Tu vas à Paris ? Oui, j'___ vais.","y","en","le","lui","Y replaces à + place."],
["Tu veux du pain ? Oui, j'___ veux.","en","y","le","lui","En replaces de + noun."],
["C'est le livre ___ je lis.","que","qui","dont","où","Relative object."],
["C'est l'homme ___ parle.","qui","que","dont","quoi","Relative subject."],
["La ville ___ j'habite est grande.","où","que","qui","dont","Relative place."],
["Le livre ___ j'ai besoin est ici.","dont","que","qui","où","Avoir besoin de, dont."],
["Ce livre est ___ . (mine)","le mien","mon","moi","me","Possessive pronoun."],
["Cette maison est ___ . (hers)","la sienne","sa","elle","se","Possessive pronoun."],
["___ livre est sur la table ? (which)","Quel","Qui","Que","Quoi","Interrogative adjective."],
["___ est-ce ? C'est mon frère. (who)","Qui","Que","Quel","Dont","Interrogative pronoun."],
["Il pleut. Il here is:","Impersonal pronoun","Personal subject only","Demonstrative","Reflexive","Impersonal."],
["On parle français ici. On means:","People / one / we","He only","They feminine","It","Indefinite pronoun."],
["Je me lève. Me is:","Reflexive pronoun","Direct object only","Possessive","Relative","Reflexive verb."],
["Nous nous regardons means:","We look at each other / ourselves","We look at them","They look at us","I look at you","Reciprocal reflexive."],
["Donne-___ le livre ! (give it to me)","le-moi","me le","moi le","le me","Imperative order."],
["Ne ___ donne pas ! (don't give it to me)","me le","le-moi","moi-le","le me","Negative imperative normal order."]
]);

add("Verbs Present and Reflexive",[
["Je ___ étudiant. (être)","suis","es","est","sommes","Être present."],
["Nous ___ à l'école. (aller)","allons","allez","vont","vas","Aller present."],
["Ils ___ un livre. (avoir)","ont","avons","avez","a","Avoir present."],
["Tu ___ français ? (parler)","parles","parle","parlons","parlez","-er verb tu."],
["Elle ___ ses devoirs. (finir)","finit","finis","finissons","finissent","-ir verb elle."],
["Nous ___ le bus. (attendre)","attendons","attendez","attendent","attends","-re verb nous."],
["Je ___ aller au marché. (vouloir)","veux","veut","voulons","voulez","Vouloir je."],
["Ils ___ venir demain. (pouvoir)","peuvent","pouvons","pouvez","peut","Pouvoir ils."],
["Vous ___ la réponse ? (savoir)","savez","savons","sais","savent","Savoir vous."],
["Elle ___ à six heures. (se lever)","se lève","me lève","te lèves","nous levons","Reflexive elle."],
["Nous ___ les mains. (se laver)","nous lavons","vous lavez","se lavent","me lave","Reflexive nous."],
["Il ___ beau aujourd'hui. (faire weather)","fait","est","a","va","Il fait beau."],
["J'___ faim. (avoir expression)","ai","suis","fais","vais","Avoir faim."],
["Tu ___ raison. (avoir)","as","es","fais","vas","Avoir raison."],
["Elle ___ 15 ans. (age)","a","est","fait","va","Age with avoir."],
["Nous ___ de Lagos. (venir de)","venons","venez","viennent","viens","Venir nous."],
["Je ___ le français. (connaître a language/person)","connais","sais","connaît","connaissons","Connaître je."],
["Ils ___ leurs devoirs. (faire)","font","faisons","faites","fait","Faire ils."],
["Vous ___ où ? (aller)","allez","allons","vont","vas","Aller vous."],
["Lève-___ ! (get up, tu imperative reflexive)","toi","te","tu","vous","Imperative reflexive."]
]);

add("Verbs Past Future and Conditional",[
["Hier, je ___ au marché. (aller, passé composé)","suis allé","ai allé","allais","irai","Être verb passé composé."],
["Elle ___ un livre. (lire, passé composé)","a lu","est lue","lisait","lira","Avoir + lu."],
["Nous ___ à la maison. (rester)","sommes restés","avons resté","restions","resterons","Être verb agreement."],
["Quand j'étais enfant, je ___ au village. (habiter, imparfait)","habitais","ai habité","habiterai","habite","Habit past imparfait."],
["Il ___ quand je suis arrivé. (dormir, imparfait)","dormait","a dormi","dormira","dort","Background action."],
["Demain, nous ___ à Abuja. (voyager, futur)","voyagerons","voyagions","avons voyagé","voyageons","Futur simple nous."],
["Je ___ médecin un jour. (être, futur)","serai","suis","étais","serais","Être futur je."],
["Ils ___ bientôt. (venir, futur)","viendront","venaient","sont venus","viennent","Venir futur ils."],
["Je vais ___ ce soir. (near future study)","étudier","étudie","étudiais","étudierai","Aller + infinitive."],
["Si j'avais de l'argent, j'___ une voiture. (acheter, conditionnel)","achèterais","achèterai","achetais","ai acheté","Si imparfait, conditionnel."],
["Je ___ un café, s'il vous plaît. (vouloir polite)","voudrais","veux tu","voulais hier","voudrai demain","Conditional politeness."],
["Après avoir mangé, il ___ . (partir plus-que-parfait idea: he had left before)","était parti","part","partira","partait","Plus-que-parfait être."],
["Elle avait déjà ___ quand je suis venu. (manger)","mangé","mange","mangera","mangeant","Plus-que-parfait avoir."],
["Passé composé of se lever (elle):","Elle s'est levée","Elle a se levé","Elle est levé","Elle se levait hier","Reflexive être agreement."],
["Futur of avoir (nous):","Nous aurons","Nous avons","Nous avions","Nous aurions","Avoir futur stem aur-."],
["Futur of faire (je):","Je ferai","Je fais","Je faisais","Je ferais","Faire futur stem fer-."],
["Conditionnel of être (il):","Il serait","Il sera","Il était","Il est","Être conditional ser-."],
["Imparfait formation nous form present parlons to je:","Je parlais","Je parlai","Je parlerai","J'ai parlé","Stem parl- + ais."],
["Ils ont ___ leurs devoirs. (finir participe passé)","fini","finis","finissant","finir","Participe passé fini."],
["La lettre a été ___ par Marie. (écrire passive)","écrite","écrit","écrivant","écrire","Passive agreement feminine."]
]);

add("Negation Questions Imperative and Passive",[
["Je ne parle ___ français. (not)","pas","plus","rien","jamais","Ne...pas."],
["Il ne mange ___ . (nothing)","rien","pas","personne","plus","Ne...rien."],
["Elle ne voit ___ . (nobody)","personne","rien","pas","jamais","Ne...personne."],
["Nous n'avons ___ d'argent. (no more)","plus","pas","rien","que","Ne...plus."],
["Il ne boit ___ de café. (never)","jamais","rien","personne","plus","Ne...jamais."],
["Je n'ai ___ un frère. (only)","que","pas","rien","plus","Ne...que only."],
["___ ne vient. (nobody comes)","Personne","Rien","Aucun livre","Pas","Personne ne..."],
["___ n'est vrai. (nothing is true)","Rien","Personne","Aucun","Pas","Rien ne..."],
["Tu viens ? with est-ce que:","Est-ce que tu viens ?","Tu est-ce viens ?","Viens est-ce tu ?","Est tu viens que ?","Question form."],
["Inversion: Vous parlez français ?","Parlez-vous français ?","Vous parlez-vous ?","Parlez français vous ?","Français parlez-vous ?","Inversion."],
["___ habites-tu ? À Lagos. (where)","Où","Quand","Comment","Pourquoi","Question word."],
["___ coûte ce livre ? (how much)","Combien","Comment","Quand","Quel","Question word."],
["___ est ton nom ? (what)","Quel","Que","Qui","Quoi","Quel + noun."],
["___ fais-tu ? Je lis. (what)","Que","Quel","Qui","Où","Que object."],
["Imperative tu of parler:","Parle !","Parles !","Parlez !","Parlons !","-er tu drop s."],
["Imperative nous of aller:","Allons !","Allez !","Va !","Aller !","Nous imperative."],
["Negative imperative: Ne ___ pas ! (parler tu)","parle","parles","parlez","parlant","Ne parle pas."],
["Passive: Le professeur corrige les copies.","Les copies sont corrigées par le professeur","Les copies corrigent le professeur","Le professeur est corrigé les copies","Les copies ont corrigé","Passive être + participe."],
["Passive past: On a construit la maison en 2020.","La maison a été construite en 2020","La maison construit en 2020","La maison est construire","On est construite","Passive passé composé."],
["Word order affirmative: Je / le livre / lis / souvent","Je lis souvent le livre","Je le livre lis souvent","Souvent je livre le lis","Lis je souvent livre","Subject verb adverb object."]
]);

add("Adverbs Prepositions Conjunctions Comparison",[
["Lent (slow) to adverb:","lentement","lentment","lente","lentementment","Adjective to -ment."],
["Heureux to adverb:","heureusement","heureuxment","heureuse","heurement","Feminine + ment."],
["Bien is opposite of:","mal","vite","mieux","lentement","Adverbs."],
["Comparative of bon:","meilleur","plus bon","bonner","le bon","Irregular comparison."],
["Superlative of bon (masculine):","le meilleur","le plus bon","meilleur que","bon le plus","Superlative."],
["Il est plus grand ___ moi.","que","de","à","comme","Plus...que."],
["Elle est aussi intelligente ___ sa sœur.","que","de","à","par","Aussi...que."],
["C'est le plus grand ___ la classe.","de","que","à","dans","Superlative de."],
["Je vais ___ école. (to school)","à l'","au","en","chez","À + l'école."],
["Il habite ___ Nigeria. (in Nigeria masculine country)","au","en","à la","aux","Au + masculine country."],
["Elle habite ___ France.","en","au","à la","aux","En + feminine country."],
["Nous voyageons ___ avion.","en","par le","à","sur","En avion, par avion also used."],
["Le livre est ___ la table. (on)","sur","sous","dans","chez","Preposition place."],
["La pharmacie est ___ côté de la banque.","à","au","en","de","À côté de."],
["Je reste à la maison ___ il pleut. (because)","parce qu'","mais","donc","ou","Conjunction cause."],
["Il étudie ___ réussir. (in order to)","pour","parce que","malgré","sans","Pour + infinitive purpose."],
["___ la pluie, nous sommes sortis. (despite)","Malgré","À cause de","Pour","Sans","Concession malgré."],
["À cause de means:","Because of (negative cause)","Thanks to","Despite","In order to","Cause."],
["Grâce à means:","Thanks to","Because of bad","Despite","Without","Positive cause."],
["Hier, aujourd'hui, demain are adverbs of:","Time","Place","Manner","Quantity","Adverb types."]
]);

add("Vocabulary Synonyms Antonyms Faux Amis",[
["Librairie means:","Bookshop","Library","Book","Reading room","Faux ami, bibliothèque library."],
["Bibliothèque means:","Library","Bookshop","Bookcase only","School","Vocabulary."],
["Rester means:","To stay / remain","To rest","To run","To return","Faux ami, se reposer rest."],
["Blesser means:","To wound / injure","To bless","To kiss","To help","Faux ami."],
["Actuellement means:","Currently","Actually","Actively","Finally","Faux ami."],
["Éventuellement means:","Possibly","Eventually","Certainly","Finally","Faux ami."],
["Synonym of heureux:","content","triste","fatigué","malade","Synonym happy."],
["Antonym of grand:","petit","gros","long","haut","Opposite."],
["Antonym of ouvrir:","fermer","commencer","entrer","prendre","Opposite open close."],
["Synonym of commencer:","débuter","finir","arrêter","fermer","Synonym begin."],
["Le travail means:","Work","Travel","Trouble","Table","Vocabulary."],
["Voyager means:","To travel","To work","To see","To visit a person only","Vocabulary."],
["La santé means:","Health","City","Saint","Money","Vocabulary."],
["Malade means:","Sick / ill","Bad","Tired","Angry","Vocabulary."],
["Acheter opposite vendre:","Buy opposite sell","Sell opposite buy is same pair reversed","Give opposite take","Open opposite close","Antonym pair."],
["Monter opposite:","descendre","entrer","sortir","arriver","Go up down."],
["Tôt opposite:","tard","vite","lentement","maintenant","Early late."],
["Toujours opposite:","jamais","souvent","parfois","déjà","Always never."],
["Déjà means:","Already","Never","Soon","Again only","Vocabulary."],
["Encore means:","Still / again / more","Already finished","Never","Only","Vocabulary."]
]);

add("Idioms Proverbs Sounds and Culture",[
["Tel père, tel ___ .","fils","frère","ami","enfant","Proverb like father like son."],
["Petit à petit, l'oiseau fait son ___ .","nid","œuf","arbre","chant","Proverb little by little."],
["Avoir une faim de loup means:","To be very hungry","To fear wolves","To eat meat only","To be angry","Idiom."],
["Mourir de peur means:","To be terrified","To die truly","To be sick","To run away","Idiom hyperbole."],
["Enchanté ! means:","Pleased to meet you","Goodbye","Thank you very much","Excuse me","Conventional expression."],
["C'est dommage means:","It's a pity / shame","It's damaged","It's expensive","It's forbidden","Expression."],
["Stationnement interdit means:","No parking","Parking free","Stop here","Entrance forbidden","Sign."],
["Mon père est un lion is:","Métaphore","Simile with comme","Hyperbole number","Proverb","Figure speech."],
["Elle est maigre comme un clou is:","Simile / comparaison","Métaphore","Hyperbole","Idiom proverb","Comme comparison."],
["Liaison in les enfants:","s sound links to enfants","No sound change","Enfants silent","Les becomes le","Sound liaison."],
["Eau pronounced like:","o","é","a-ou","eu","Letter sound eau = o."],
["Ai in maison pronounced like:","è / e sound","a-i separate","o","ou","Letter sound."],
["Tu vs tout sound difference:","Tu has u sound, tout ou sound","Same sound","Tu silent t","Tout nasal","Discrimination."],
["Fais vs fée:","Similar è sound, spelling different","Completely different vowel","Fais nasal","Fée silent","Homophone near."],
["Maison and saison rhyme in:","aison sound","First letter","Nasal on only","Silent e","Sound similarity."],
["Francophone West Africa countries include:","Senegal Mali Niger Benin Togo Côte d'Ivoire Burkina Faso Guinea","Nigeria Ghana Liberia Sierra Leone only","Egypt Libya Sudan only","Angola Mozambique only","Culture geography."],
["Capital of Senegal:","Dakar","Bamako","Niamey","Abidjan","Francophone Africa."],
["Capital of Mali:","Bamako","Dakar","Ouagadougou","Conakry","Francophone Africa."],
["France national day 14 juillet celebrates:","Bastille Day French Revolution","Independence from Britain","End World War II","New Year","Culture France."],
["French education baccalauréat is:","Secondary school leaving examination","Primary certificate","University degree only","Driving licence","Education France."]
]);

const notes={
"Written Comprehension":`<h3>Written Comprehension</h3><p>Two passages in JAMB on love life death politics marriage health communication travel corruption and general topics. Read questions first, find key words, watch negation, pronoun reference, tense and inference. Passage1 Amina Lagos école bus français marché médecin. Passage2 Moussa train gare frère taxi pluie. Vocabulary petit déjeuner quartier gare agréable fenêtre sourire.</p>`,
"Nouns Articles and Adjectives":`<h3>Nouns Articles Adjectives</h3><p>Noun masculine feminine singular plural cheval chevaux journal journaux. Definite le la les, indefinite un une des, partitive du de la de l' des. Contraction à+le au, à+les aux, de+le du, de+les des. Adjective agreement grande beaux belle heureuse actrice, possessive mon, interrogative quel, demonstrative ce, numeral dix ordinal dixième.</p>`,
"Pronouns":`<h3>Pronouns</h3><p>Subject je tu il nous vous ils, direct le la les, indirect lui leur me te nous vous, y place à, en de quantity, relative qui subject que object où place dont de, possessive le mien la sienne, interrogative qui que quel, impersonal il pleut on, reflexive me te se nous vous, imperative donne-le-moi negative ne me le donne pas.</p>`,
"Verbs Present and Reflexive":`<h3>Present Reflexive Verbs</h3><p>Être suis es est sommes êtes sont, avoir ai as a avons avez ont, aller vais vas va allons allez vont. Regular parler finir attendre, irregular vouloir pouvoir savoir venir connaître faire. Reflexive se lever se laver agreement, expressions il fait beau avoir faim raison age, imperative lève-toi.</p>`,
"Verbs Past Future and Conditional":`<h3>Past Future Conditional</h3><p>Passé composé avoir/être + participe passé suis allé a lu sommes restés s'est levée. Imparfait habit background habites parlais dormait. Futur simple voyagerons serai viendront aurons ferai, near future aller + infinitive. Conditionnel voudrais achèterais si imparfait. Plus-que-parfait avait mangé était parti, passive a été écrite.</p>`,
"Negation Questions Imperative and Passive":`<h3>Negation Questions Passive</h3><p>Ne pas plus rien personne jamais que, personne ne, rien ne. Question est-ce que, inversion parlez-vous, où quand comment pourquoi combien quel que. Imperative parle allons ne parle pas. Passive être + participe agreement les copies sont corrigées, la maison a été construite. Word order subject verb adverb object.</p>`,
"Adverbs Prepositions Conjunctions Comparison":`<h3>Adverbs Prepositions Comparison</h3><p>Adverb lentement heureusement bien mal mieux pire time hier demain place ici partout manner facilement. Comparison plus que moins que aussi que meilleur le meilleur. Preposition à de avec sur dans chez à côté de au milieu de, country au Nigeria en France, transport en avion. Conjunction mais ou et donc car parce que pour afin que malgré à cause de grâce à.</p>`,
"Vocabulary Synonyms Antonyms Faux Amis":`<h3>Vocabulary Faux Amis</h3><p>Librairie bookshop bibliothèque library, rester stay, blesser wound, actuellement currently, éventuellement possibly. Synonym heureux content commencer débuter, antonym grand petit ouvrir fermer monter descendre tôt tard toujours jamais. Vocabulary travail voyager santé malade acheter vendre déjà encore.</p>`,
"Idioms Proverbs Sounds and Culture":`<h3>Idioms Sounds Culture</h3><p>Proverb tel père tel fils, petit à petit l'oiseau fait son nid. Idiom faim de loup, mourir de peur, enchanté, c'est dommage, stationnement interdit. Métaphore lion, simile comme un clou, hyperbole. Sounds liaison les enfants, eau o, ai è, tu tout, maison saison. Francophone Senegal Dakar Mali Bamako Niger Benin Togo Côte d'Ivoire, France 14 juillet baccalauréat.</p>`
};

registerSubject("French",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();