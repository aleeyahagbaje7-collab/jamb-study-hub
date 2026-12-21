
(function(){
const questions=[];
function Q(topic,q,o,a,e,passage){questions.push({topic:topic,q:q,o:o,a:a,e:e,passage:passage||""});}

/* ---------- COMPREHENSION AND SUMMARY ---------- */
const P1="When the rains failed for the second year, farmers in the village of Kura changed their methods. Instead of planting only maize, they began to grow millet and sorghum, which need less water. They also dug small pits around their crops to trap rainwater. By the end of the season, their harvest was smaller than in good years, but no family went hungry.";
Q("Comprehension and Summary","Why did the farmers change their methods?",["Maize became too expensive","The rains failed for two years","The government ordered them","Millet sells for more money"],1,"The passage begins with the rains failing for the second year.",P1);
Q("Comprehension and Summary","Millet and sorghum were chosen because they:",["Grow very tall","Need less water","Are eaten by animals","Mature in one month"],1,"The passage says they need less water.",P1);
Q("Comprehension and Summary","The pits were dug in order to:",["Hide the seeds","Trap rainwater","Catch animals","Mark farm boundaries"],1,"The pits trapped rainwater around the crops.",P1);
Q("Comprehension and Summary","The harvest that season was:",["Bigger than ever","Completely destroyed","Smaller, but enough to feed families","Sold to another village"],2,"Smaller than in good years, but no family went hungry.",P1);
Q("Comprehension and Summary","The main idea of the passage is:",["Maize is a bad crop","Farmers adapted to drought and survived","Rain is not important for farming","Villages should dig pits"],1,"The whole passage is about adapting to failed rains.",P1);

const P2="Adaeze loved the library because it was quiet. At home, her younger brothers were always shouting and the television was never off. In the library, she could hear herself think. She read about faraway countries and imagined visiting them one day. Her teacher noticed that her essays had become richer and asked her secret. Adaeze only smiled and pointed at the library card in her bag.";
Q("Comprehension and Summary","Adaeze loved the library mainly because it was:",["Big","Quiet","Near her house","Full of computers"],1,"The first sentence gives the reason: it was quiet.",P2);
Q("Comprehension and Summary","At home, Adaeze was disturbed by:",["Her brothers and the television","Her teacher","Traffic noise","Her neighbours"],0,"Her brothers shouting and the television never off.",P2);
Q("Comprehension and Summary","'She could hear herself think' means she could:",["Talk to herself loudly","Concentrate properly","Hear other readers","Sing quietly"],1,"It is an expression meaning she could concentrate.",P2);
Q("Comprehension and Summary","Her teacher noticed that Adaeze's essays had become:",["Shorter","Richer","Harder to read","Less frequent"],1,"The passage says her essays had become richer.",P2);
Q("Comprehension and Summary","Adaeze's secret was:",["A new teacher","Reading in the library","Writing every night","Her brothers helping her"],1,"She pointed at her library card.",P2);

const P3="Plastic bags are convenient, but they create a serious problem. A single bag may be used for only a few minutes, yet it can remain in the soil for hundreds of years. When it rains, discarded bags block drains and cause flooding in many towns. Some countries have banned thin plastic bags, and shoppers now carry reusable cloth bags instead.";
Q("Comprehension and Summary","The writer's main complaint about plastic bags is that they:",["Are too costly","Last too long in the soil","Are difficult to carry","Come in many colours"],1,"Used for minutes but remain for hundreds of years.",P3);
Q("Comprehension and Summary","Blocked drains lead to:",["Cleaner streets","Flooding","More rainfall","Better farming"],1,"Discarded bags block drains and cause flooding.",P3);
Q("Comprehension and Summary","Some countries have responded by:",["Making bags thinner","Banning thin plastic bags","Taxing cloth bags","Building more drains"],1,"The passage says some countries have banned them.",P3);
Q("Comprehension and Summary","'Discarded' as used in the passage means:",["New","Thrown away","Recycled","Expensive"],1,"Discarded means thrown away.",P3);
Q("Comprehension and Summary","The best summary of the passage is:",["Plastic bags are useful for shopping","Plastic bags harm the environment and some places ban them","Rain causes flooding in towns","Cloth bags are fashionable"],1,"It covers the problem and the response.",P3);

const P4="Before the bridge was built, traders crossed the river by canoe. The journey was slow and, in the rainy season, dangerous. Goods often arrived wet or did not arrive at all. The new bridge changed everything. Lorries now cross in minutes, markets on both sides have grown, and prices of food have fallen because transport is cheaper.";
Q("Comprehension and Summary","Before the bridge, traders crossed the river by:",["Lorry","Canoe","Train","Foot"],1,"They crossed by canoe.",P4);
Q("Comprehension and Summary","Crossing by canoe was dangerous especially:",["At night","In the rainy season","On market days","In the dry season"],1,"The passage says in the rainy season.",P4);
Q("Comprehension and Summary","Food prices fell because:",["Farmers grew more food","Transport became cheaper","Markets closed","Rain increased"],1,"Prices fell because transport is cheaper.",P4);
Q("Comprehension and Summary","'Changed everything' suggests the bridge:",["Was very long","Had a great effect","Was painted brightly","Took years to build"],1,"It had a great effect on trade and prices.",P4);
Q("Comprehension and Summary","The main idea of the passage is:",["Canoes are dangerous","The bridge improved trade and lowered prices","Markets are growing everywhere","Lorries are faster than canoes"],1,"That covers the whole passage.",P4);

Q("Comprehension and Summary","In summary writing, you should:",["Copy sentences from the passage","Give the main points in your own words","Add your own opinions","Include every example"],1,"Summary means main points, briefly, in your own words.");
Q("Comprehension and Summary","The topic sentence of a paragraph usually:",["Ends the paragraph","States the main idea of the paragraph","Gives an example","Asks a question"],1,"It states the paragraph's main idea.");
Q("Comprehension and Summary","To find the meaning of a difficult word in a passage, you should:",["Skip the whole passage","Use the surrounding words as clues","Guess randomly","Read only the last line"],1,"Context clues around the word help you.");
Q("Comprehension and Summary","Which of these is a fact, not an opinion?",["Lagos is the best city","Lagos is in Nigeria","Everyone should live in Lagos","Lagos is too noisy"],1,"It can be verified; the others are opinions.");
Q("Comprehension and Summary","An inference is:",["Copying the text","A conclusion drawn from evidence in the text","The title of the passage","A difficult word"],1,"You work it out from what the text suggests.");

/* ---------- CLOZE PASSAGE ---------- */
const C1="Cloze passage: Reading is one of the best habits a student can __1__. It improves vocabulary and __2__ the mind to new ideas. Students who read __3__ usually write better essays than those who read only when an exam is __4__. To gain the full benefit, a reader should not rush. He should __5__ difficult words, think about the writer's __6__, and sometimes read a paragraph __7__ to be sure he understood it. A small notebook for new words is also __8__. With time, reading stops feeling like work and __9__ a pleasure. That is when it begins to __10__ a student's results in every subject.";
Q("Cloze Passage","Choose the word that best fills gap 1.",["develop","developed","developing","develops"],0,"Can + base verb: can develop.",C1);
Q("Cloze Passage","Choose the word that best fills gap 2.",["open","opens","opened","opening"],1,"It opens the mind: singular verb.",C1);
Q("Cloze Passage","Choose the word that best fills gap 3.",["regular","regularly","regularity","regulate"],1,"An adverb is needed: read regularly.",C1);
Q("Cloze Passage","Choose the word that best fills gap 4.",["near","nearly","nearness","nearer"],0,"When an exam is near.",C1);
Q("Cloze Passage","Choose the word that best fills gap 5.",["look up","look at","look after","look into"],0,"Look up a word means check its meaning.",C1);
Q("Cloze Passage","Choose the word that best fills gap 6.",["intention","intend","intended","intentional"],0,"The writer's intention is a noun.",C1);
Q("Cloze Passage","Choose the word that best fills gap 7.",["again","against","ago","alone"],0,"Read a paragraph again.",C1);
Q("Cloze Passage","Choose the word that best fills gap 8.",["use","useful","uselessly","usage"],1,"Is also useful.",C1);
Q("Cloze Passage","Choose the word that best fills gap 9.",["become","becomes","becoming","became"],1,"It becomes a pleasure.",C1);
Q("Cloze Passage","Choose the word that best fills gap 10.",["improve","improves","improved","improving"],0,"Begins to improve.",C1);

const C2="Cloze passage: When Musa moved to the city, he was __1__ by the noise and the crowds. Everything moved __2__ than in his village. At first he felt __3__ and missed his family. But his landlady was kind and __4__ him like a son. She advised him to be __5__ with money and to avoid bad friends. Musa listened. He found work in a printing shop, where he __6__ quickly because he was hardworking. Within two years he had __7__ enough to rent a small room of his own. He still visits the village __8__ he can, and he always __9__ gifts for his mother. City life, he says, is hard at the beginning but __10__ those who are patient.";
Q("Cloze Passage","Choose the word that best fills gap 1.",["overwhelm","overwhelmed","overwhelming","overwhelms"],1,"He was overwhelmed by the noise.",C2);
Q("Cloze Passage","Choose the word that best fills gap 2.",["fast","faster","fastest","fastly"],1,"Comparative: faster than.",C2);
Q("Cloze Passage","Choose the word that best fills gap 3.",["lonely","loneliness","alone","lone"],0,"He felt lonely.",C2);
Q("Cloze Passage","Choose the word that best fills gap 4.",["treat","treated","treats","treating"],1,"Past tense: treated him like a son.",C2);
Q("Cloze Passage","Choose the word that best fills gap 5.",["care","careful","carefully","caring"],1,"Be careful with money.",C2);
Q("Cloze Passage","Choose the word that best fills gap 6.",["rise","rose","risen","rising"],1,"Past tense: he rose quickly.",C2);
Q("Cloze Passage","Choose the word that best fills gap 7.",["save","saved","saves","saving"],1,"Had saved enough.",C2);
Q("Cloze Passage","Choose the word that best fills gap 8.",["whenever","wherever","whatever","whoever"],0,"Whenever he can.",C2);
Q("Cloze Passage","Choose the word that best fills gap 9.",["bring","brings","brought","bringing"],1,"He always brings gifts.",C2);
Q("Cloze Passage","Choose the word that best fills gap 10.",["reward","rewards","rewarded","rewarding"],1,"It rewards those who are patient.",C2);

/* ---------- READING TEXT ---------- */
const RT="Reading Text: Wounds to Wings";
Q("Reading Text: Wounds to Wings","Who is the author of Wounds to Wings?",["Kabir Alabi Garba","Samuel Adekoya","Chinua Achebe","Wole Soyinka"],1,"The author is Samuel Adekoya (Adekoya Samuel Ebunoluwa).");
Q("Reading Text: Wounds to Wings","The subtitle of the novel is:",["A Journey of Reclamation and Rise","From Village to City","The Doctor's Story","Wings of Hope"],0,"A Journey of Reclamation and Rise.");
Q("Reading Text: Wounds to Wings","The story is narrated by:",["Uncle Deji","Jerry","Ade Deji","Mrs Bunmi"],2,"Ade Deji narrates in the first person.");
Q("Reading Text: Wounds to Wings","The novel is told in the:",["Second person","First person","Third person only","Form of letters"],1,"Ade tells his own story.");
Q("Reading Text: Wounds to Wings","How many chapters does the novel have?",["8","10","11","15"],2,"It has 11 chapters.");
Q("Reading Text: Wounds to Wings","The first chapter is titled:",["Fragility","Reality Check","The Tides","Homecoming"],1,"Chapter 1 is Reality Check.");
Q("Reading Text: Wounds to Wings","Ade's WAEC result was:",["Nine A's","Eight A's and one B","Seven A's and two B's","Five A's and four B's"],1,"Eight A's and one B.");
Q("Reading Text: Wounds to Wings","Ade dreams of becoming:",["A lawyer","An ophthalmologist","A nurse","A teacher"],1,"An eye doctor, an ophthalmologist.");
Q("Reading Text: Wounds to Wings","Ade's dream was inspired by an encounter with:",["A blind drummer","A famous surgeon","His uncle","A teacher"],0,"A blind drummer whose condition moved him.");
Q("Reading Text: Wounds to Wings","What tragedy opens the novel?",["Ade fails his exam","Ade's father collapses with a seizure on a celebratory trip","Ade is expelled","The family house burns"],1,"His father has a seizure at the wheel on the zoo trip.");
Q("Reading Text: Wounds to Wings","After his father's death, Ade goes to live with:",["His grandmother","Uncle Deji's family","Mrs Bunmi","Jerry"],1,"He lives with Uncle Deji and his wife.");
Q("Reading Text: Wounds to Wings","Mrs Deji is best described as:",["Ade's chief oppressor","Ade's teacher","A kind neighbour","Ade's sister"],0,"She mistreats Ade in the household.");
Q("Reading Text: Wounds to Wings","【entity-Simi¦canonical_name=Simi】 is Ade's:",["Mother","Young cousin who shows him kindness","Classmate","Aunt"],1,"【entity-Simi¦canonical_name=Simi】 is his young cousin.");
Q("Reading Text: Wounds to Wings","Ade is thrown out of the house after being accused over:",["Stolen money","Cocaine found in his bag","A broken television","Missing documents"],1,"Cocaine found in his bag.");
Q("Reading Text: Wounds to Wings","While homeless, Ade refuses:",["A job offer","To join Jerry's robbery gang","Food from strangers","To go to school"],1,"He refuses Jerry's robbery gang.");
Q("Reading Text: Wounds to Wings","Mr Nagoma is:",["A lawyer","A driver from Katsina","A police officer","A doctor"],1,"A driver from Katsina who helps Ade.");
Q("Reading Text: Wounds to Wings","Mrs Bunmi is:",["A hotel owner falsely accused of murder","Ade's aunt","A school principal","A judge"],0,"A hotel owner facing a false murder charge.");
Q("Reading Text: Wounds to Wings","Ade helps Mrs Bunmi by:",["Paying her lawyer","Testifying with a voice recording","Hiding her","Writing a letter"],1,"His recording helps free her in court.");
Q("Reading Text: Wounds to Wings","A major theme of the novel is:",["Resilience through suffering","The beauty of village life","Politics","Romantic love"],0,"Turning wounds into wings: resilience.");
Q("Reading Text: Wounds to Wings","By the end, Ade is looking back as:",["A lawyer","An adult ophthalmologist","A driver","A teacher"],1,"He narrates as an adult eye doctor.");

/* ---------- LEXIS AND STRUCTURE ---------- */
Q("Lexis and Structure","Neither the teacher nor the students _____ absent yesterday.",["was","is","were","has been"],2,"With neither...nor, the verb agrees with the nearer subject, students.");
Q("Lexis and Structure","Each of the boys _____ a new book.",["have","has","are having","were having"],1,"Each is singular, so has.");
Q("Lexis and Structure","She has lived here _____ 2019.",["for","since","from","by"],1,"Since is used with a point in time.");
Q("Lexis and Structure","I have known him _____ ten years.",["since","for","from","at"],1,"For is used with a length of time.");
Q("Lexis and Structure","The man _____ car was stolen reported to the police.",["who","whom","whose","which"],2,"Whose shows possession.");
Q("Lexis and Structure","This is the house _____ I was born.",["which","where","who","whom"],1,"Where refers to a place.");
Q("Lexis and Structure","He is taller _____ his brother.",["then","than","to","from"],1,"Comparatives use than.");
Q("Lexis and Structure","Of the three sisters, Ada is the _____.",["taller","tallest","more tall","most taller"],1,"Superlative for three or more: tallest.");
Q("Lexis and Structure","If I _____ rich, I would travel the world.",["am","was","were","be"],2,"Unreal condition uses were for all persons.");
Q("Lexis and Structure","She asked me where I _____.",["live","lived","lives","living"],1,"Reported speech moves the tense back: lived.");
Q("Lexis and Structure","The letter _____ yesterday.",["wrote","was written","has write","is write"],1,"Passive voice: was written.");
Q("Lexis and Structure","You are coming, _____?",["isn't it","aren't you","don't you","won't you"],1,"Positive statement, negative tag: aren't you.");
Q("Lexis and Structure","He hardly ever comes late, _____?",["does he","doesn't he","is he","has he"],0,"Hardly is negative, so the tag is positive.");
Q("Lexis and Structure","I look forward _____ you soon.",["to see","to seeing","see","seen"],1,"Look forward to is followed by -ing.");
Q("Lexis and Structure","She is good _____ Mathematics.",["in","at","on","for"],1,"Good at a subject or skill.");
Q("Lexis and Structure","The plane took _____ at noon.",["up","off","out","over"],1,"Take off means leave the ground.");
Q("Lexis and Structure","Please turn _____ the light, it is dark.",["on","off","down","away"],0,"Turn on the light.");
Q("Lexis and Structure","He gave _____ smoking last year.",["up","out","in","away"],0,"Give up means stop a habit.");
Q("Lexis and Structure","'To let the cat out of the bag' means:",["To free an animal","To reveal a secret","To make a mistake","To start a fight"],1,"It means reveal a secret.");
Q("Lexis and Structure","'Once in a blue moon' means:",["Every night","Very rarely","At midnight","Very often"],1,"It means very rarely.");
Q("Lexis and Structure","_____ honest man is trusted by all.",["A","An","The","No article"],1,"Honest begins with a vowel sound, so an.");
Q("Lexis and Structure","She plays _____ piano very well.",["a","an","the","no article"],2,"Musical instruments take the.");
Q("Lexis and Structure","By this time tomorrow, we _____ the exam.",["will finish","will have finished","finish","finished"],1,"Future perfect: will have finished.");
Q("Lexis and Structure","Hardly had he arrived _____ the rain started.",["than","when","then","that"],1,"Hardly...when is the correct pair.");
Q("Lexis and Structure","No sooner had she left _____ he came in.",["when","than","then","that"],1,"No sooner...than is the correct pair.");
Q("Lexis and Structure","The committee _____ divided in their opinions.",["is","are","was","has"],1,"When members act separately, use plural are.");
Q("Lexis and Structure","Mathematics _____ my favourite subject.",["are","is","were","have"],1,"Mathematics is singular here.");
Q("Lexis and Structure","He denied _____ the money.",["to take","taking","take","taken"],1,"Deny is followed by -ing.");
Q("Lexis and Structure","I would rather you _____ now.",["go","went","gone","going"],1,"Would rather + past tense for another person.");
Q("Lexis and Structure","Scarcely had the match started _____ it began to rain.",["than","when","then","so"],1,"Scarcely...when.");
Q("Lexis and Structure","'Only Amina submitted on Monday' means:",["Amina submitted on no other day","Nobody else submitted on Monday","Amina submitted one paper","Monday was the only day"],1,"Only before Amina singles her out.");
Q("Lexis and Structure","Choose the correctly spelt word:",["Occassion","Occasion","Ocassion","Occassionn"],1,"Occasion has double c, single s.");
Q("Lexis and Structure","Choose the correctly spelt word:",["Neccessary","Necesary","Necessary","Necessery"],2,"Necessary: one c, double s.");
Q("Lexis and Structure","'He is too weak to walk' means:",["He can walk slowly","He cannot walk because of weakness","He walks weakly","He refuses to walk"],1,"Too...to means cannot.");
Q("Lexis and Structure","In 'The list of applicants is ready', the subject is:",["Applicants","List","Ready","Of applicants"],1,"List is the head noun, singular.");

/* ---------- ORAL FORMS ---------- */
Q("Oral Forms","The rise and fall of the voice in speech is called:",["Stress","Intonation","Rhythm","Tempo"],1,"Intonation is the rise and fall of pitch.");
Q("Oral Forms","Which word has stress on the first syllable?",["Photography","Photograph","Democratic","Understand"],1,"PHO-to-graph: first syllable.");
Q("Oral Forms","Which word has stress on the second syllable?",["Teacher","Banana","Photograph","Hospital"],1,"Ba-NA-na: second syllable.");
Q("Oral Forms","Which word has stress on the third syllable?",["Economy","Education","Computer","Important"],1,"Ed-u-CA-tion: third syllable.");
Q("Oral Forms","The stress in 'computer' falls on the:",["First syllable","Second syllable","Third syllable","Last letter"],1,"Com-PU-ter.");
Q("Oral Forms","The 'ch' in 'school' sounds like:",["ch in church","k","sh","s"],1,"School begins with a k sound.");
Q("Oral Forms","The 'ch' in 'chef' sounds like:",["k","ch in church","sh","t"],2,"Chef begins with sh.");
Q("Oral Forms","The 'ph' in 'phone' sounds like:",["p","f","v","b"],1,"Ph sounds like f.");
Q("Oral Forms","Which letter is silent in 'knight'?",["n","k","g","t"],1,"The k is silent.");
Q("Oral Forms","Which letter is silent in 'island'?",["i","s","l","d"],1,"The s is silent.");
Q("Oral Forms","Which letter is silent in 'hour'?",["h","o","u","r"],0,"The h is silent, so we say an hour.");
Q("Oral Forms","Which pair are homophones?",["Cat and dog","Sea and see","Big and large","Run and ran"],1,"Sea and see sound the same.");
Q("Oral Forms","Which pair are homophones?",["Their and there","Good and bad","Hot and cold","Book and pen"],0,"Their and there sound the same.");
Q("Oral Forms","A vowel sound is produced:",["With complete blockage of air","Without significant obstruction of air","Only through the nose","By the teeth"],1,"Air flows freely for vowels.");
Q("Oral Forms","Which word begins with a vowel sound?",["University","Hour","European","One"],1,"Hour begins with a vowel sound because h is silent.");
Q("Oral Forms","Which word begins with a consonant sound?",["Apple","Egg","University","Ink"],2,"University begins with a y sound.");
Q("Oral Forms","A falling intonation is normally used for:",["Yes/no questions","Statements and commands","Unfinished lists","Surprise only"],1,"Statements usually fall at the end.");
Q("Oral Forms","A rising intonation is normally used for:",["Commands","Yes/no questions","Statements","Reading numbers"],1,"Yes/no questions usually rise.");
Q("Oral Forms","The final sound in 'dogs' is:",["s","z","iz","t"],1,"Dogs ends with a z sound.");
Q("Oral Forms","The final sound in 'cats' is:",["z","s","iz","d"],1,"Cats ends with an s sound.");
Q("Oral Forms","The past tense ending in 'wanted' sounds like:",["t","d","id","ed"],2,"After t or d, -ed sounds like id.");
Q("Oral Forms","Which word rhymes with 'light'?",["Late","Night","Lit","Left"],1,"Light and night rhyme.");
Q("Oral Forms","Stress in a sentence falls mainly on:",["Every word equally","Important words like nouns and main verbs","Only small words","The last word always"],1,"Content words carry sentence stress.");
Q("Oral Forms","Which word has a different vowel sound?",["Cat","Hat","Car","Bat"],2,"Car has a different vowel sound.");
Q("Oral Forms","Which word has the same vowel sound as 'see'?",["Sit","Sea","Set","Sat"],1,"See and sea have the same sound.");
Q("Oral Forms","In 'I said BLUE, not green', the emphatic stress on BLUE shows:",["Colour blindness","Correction of a mistake about colour","That blue is pretty","A question"],1,"Emphatic stress corrects or contrasts.");
Q("Oral Forms","Emphatic stress means:",["Shouting every word","Stressing a word for emphasis or contrast","Speaking slowly","Whispering"],1,"Stress placed on a word for emphasis.");
Q("Oral Forms","In 'SHE bought the book, not her brother', stress on SHE emphasises:",["The book","Who bought it","When it happened","The price"],1,"It emphasises the doer.");
Q("Oral Forms","A diphthong is:",["Two consonants together","A vowel sound that glides from one position to another","A silent letter","A long word"],1,"Like the vowel in boy or day.");
Q("Oral Forms","Which word contains a diphthong?",["Cat","Boy","Sit","Bed"],1,"Boy glides between two vowel positions.");

/* ---------- SYNONYMS ---------- */
const synonyms=[
["Abundant","Plentiful"],["Brief","Short"],["Candid","Frank"],["Diligent","Hardworking"],
["Eager","Keen"],["Fragile","Delicate"],["Genuine","Real"],["Humble","Modest"],
["Idle","Lazy"],["Jovial","Cheerful"],["Lucid","Clear"],["Meticulous","Careful"],
["Novel","New"],["Precise","Exact"],["Rapid","Fast"],["Scarce","Rare"],
["Tranquil","Peaceful"],["Urgent","Pressing"],["Vivid","Bright"],["Wary","Cautious"],
["Ancient","Very old"],["Bold","Brave"],["Calm","Relaxed"],["Dense","Thick"],
["Essential","Necessary"],["Generous","Giving"],["Immense","Huge"],["Mighty","Powerful"],
["Adulation","Admiration"],["Frantic","Hectic"]
];
synonyms.forEach(function(pair,i){
 const ds=[1,2,3].map(k=>synonyms[(i+k)%synonyms.length][1]);
 let opts=[pair[1]].concat(ds);
 const shift=i%4;opts=opts.slice(shift).concat(opts.slice(0,shift));
 Q("Synonyms","Choose the option nearest in meaning to '"+pair[0]+"'.",opts,opts.indexOf(pair[1]),pair[0]+" means "+pair[1].toLowerCase()+".");
});

/* ---------- ANTONYMS ---------- */
const antonyms=[
["Ancient","Modern"],["Brave","Cowardly"],["Create","Destroy"],["Deep","Shallow"],
["Expand","Contract"],["Flexible","Rigid"],["Generous","Stingy"],["Hollow","Solid"],
["Include","Exclude"],["Junior","Senior"],["Kind","Cruel"],["Local","Foreign"],
["Major","Minor"],["Narrow","Wide"],["Obey","Disobey"],["Permanent","Temporary"],
["Quick","Slow"],["Transparent","Opaque"],["Urban","Rural"],["Victory","Defeat"],
["Weak","Strong"],["Accept","Reject"],["Arrive","Depart"],["Begin","End"],
["Bright","Dull"],["Cheap","Expensive"],["Danger","Safety"],["Illustrious","Obscure"],
["Culpable","Innocent"],["Altruistic","Selfish"]
];
antonyms.forEach(function(pair,i){
 const ds=[1,2,3].map(k=>antonyms[(i+k)%antonyms.length][1]);
 let opts=[pair[1]].concat(ds);
 const shift=i%4;opts=opts.slice(shift).concat(opts.slice(0,shift));
 Q("Antonyms","Choose the option opposite in meaning to '"+pair[0]+"'.",opts,opts.indexOf(pair[1]),"The opposite of "+pair[0].toLowerCase()+" is "+pair[1].toLowerCase()+".");
});

/* ---------- NOTES ---------- */
const notes={
"Comprehension and Summary":`
<h3>Comprehension and Summary</h3>
<p>In JAMB Use of English, comprehension passages test whether you truly understood what you read, not whether you can copy lines from the passage. Many wrong options are copied word for word from the passage but do not answer the question. That is the biggest trap.</p>
<h4>How to attack a passage</h4>
<ol>
<li><b>Read the questions first, quickly.</b> This tells your brain what to look for.</li>
<li><b>Read the passage once for the general idea.</b> Ask yourself: what is this mainly about?</li>
<li><b>Read again slowly</b> and underline names, numbers, reasons and results.</li>
<li><b>Answer from understanding,</b> then check the passage to confirm.</li>
</ol>
<p>Passages can be <b>description</b> (what something is like), <b>narration</b> (a story of events), <b>exposition</b> (explaining something) or <b>argumentation/persuasion</b> (supporting a claim).</p>
<h4>Types of questions JAMB asks</h4>
<ul>
<li><b>Main idea:</b> the central point of the whole passage. If an option covers only one paragraph, it is too narrow.</li>
<li><b>Detail questions:</b> who, where, when, why. The answer is in the text, but often reworded.</li>
<li><b>Vocabulary in context:</b> the meaning of a word <i>as used in the passage</i>.</li>
<li><b>Inference:</b> what the writer suggests without saying directly, supported by evidence.</li>
<li><b>Writer's attitude:</b> praising, criticising, worried or neutral? Look at the adjectives.</li>
<li><b>Grammatical function:</b> what job a word or phrase does in the sentence.</li>
</ul>
<div class="example"><b>Example:</b> "She could hear herself think in the library" means the place was quiet enough for her to concentrate, not that she talked to herself.</div>
<h4>Summary writing</h4>
<p>A summary gives the <b>main points only</b>, briefly, in <b>your own words</b>. Remove examples and repetitions, keep causes, main actions and results, and never add your opinion. Combining separate pieces of information into one complete point is called <b>synthesis of ideas</b>.</p>
<div class="trap"><b>JAMB trap:</b> An option that copies a full sentence from the passage is often wrong for main idea and summary questions. The correct option usually paraphrases.</div>
<h4>Fact and opinion</h4>
<p>A <b>fact</b> can be proved: "Lagos is in Nigeria." An <b>opinion</b> is a judgement: "Lagos is the best city." Words like <i>best, worst, should, too</i> often signal opinion.</p>
`,
"Cloze Passage":`
<h3>Cloze Passage</h3>
<p>A cloze passage is a passage with numbered gaps. You choose the word that best fills each gap. In the JAMB structure this carries <b>10 questions</b>, so it is one of the biggest single blocks of English marks.</p>
<h4>The three checks for every gap</h4>
<ol>
<li><b>Grammar:</b> does the option fit the sentence structure? After <i>can</i> you need a base verb; after <i>had</i> you need a past participle; <i>faster</i> needs <i>than</i> after it.</li>
<li><b>Collocation:</b> do the words naturally go together? We <i>look up</i> a word, we are <i>accused of</i> stealing, we are <i>good at</i> a subject.</li>
<li><b>Context:</b> does it fit the meaning of the whole passage? Read the sentences before and after the gap.</li>
</ol>
<div class="example"><b>Example:</b> "The suspect was accused ___ stealing." All the options may be prepositions, but only <b>of</b> collocates with accused in this sense.</div>
<h4>Method</h4>
<ul>
<li>Read the whole passage once without filling gaps, to get the topic and tone.</li>
<li>Then fill gap by gap, reading the full sentence each time with your choice inside it.</li>
<li>Watch tense consistency: if the passage is telling a past story, most verbs stay past.</li>
<li>Watch word class: a gap after <i>very</i> needs an adjective or adverb, not a noun.</li>
</ul>
<div class="trap"><b>JAMB trap:</b> Wrong options are usually real English words that fit somewhere else. They fail one of the three checks. If two options seem right, the collocation check usually separates them.</div>
`,
"Reading Text: Wounds to Wings":`
<h3>Reading Text: Wounds to Wings</h3>
<p><b>Author:</b> Samuel Adekoya (Adekoya Samuel Ebunoluwa). <b>Subtitle:</b> <i>A Journey of Reclamation and Rise</i>. This is the prescribed reading text for the 2027 UTME, and questions from it form part of Section A. Read the actual book when you receive it at registration; these notes are for revision.</p>
<h4>The story</h4>
<p>The novel is narrated in the <b>first person</b> by <b>Ade Deji</b>, looking back as an adult ophthalmologist. Ade scores <b>eight A's and one B</b> in WAEC. On a celebratory trip to the zoo, his father suffers a seizure at the wheel and dies. Ade goes to live with <b>Uncle Deji</b> and his wife <b>Mrs Deji</b>, who mistreats him. He is thrown out after cocaine is found in his bag and becomes homeless. He refuses to join his friend <b>Jerry's</b> robbery gang, is helped by <b>Mr Nagoma</b>, a driver from Katsina, and saves <b>Mrs Bunmi</b>, a hotel owner falsely accused of murder, by testifying in court with a voice recording. He eventually fulfils his childhood dream of becoming an <b>ophthalmologist</b>, a dream inspired by an encounter with a blind drummer.</p>
<h4>Characters to remember</h4>
<ul>
<li><b>Ade Deji:</b> narrator and main character, resilient and determined.</li>
<li><b>Ade's father:</b> his first mentor, whose sudden death changes everything.</li>
<li><b>Uncle Deji:</b> his father's sibling, in whose home Ade suffers.</li>
<li><b>Mrs Deji:</b> Ade's chief oppressor in that household.</li>
<li><b>Simi:</b> his young cousin, who shows him kindness.</li>
<li><b>Jerry:</b> his friend, who turns to robbery; Ade refuses to join.</li>
<li><b>Mr Nagoma:</b> a driver from Katsina who helps him.</li>
<li><b>Mrs Bunmi:</b> hotel owner freed through Ade's testimony.</li>
</ul>
<h4>Themes</h4>
<ul>
<li><b>Resilience:</b> turning wounds into wings; suffering does not have the final word.</li>
<li><b>Injustice and exploitation:</b> Ade is cheated, accused and thrown out.</li>
<li><b>Mentorship and kindness:</b> his father, 【entity-Simi¦canonical_name=Simi】, Mr Nagoma and Mrs Bunmi at different points.</li>
<li><b>Integrity:</b> refusing crime even while homeless.</li>
</ul>
<p>The book has <b>11 chapters</b>, beginning with <i>Reality Check</i>, then <i>Fragility</i> and <i>The Tides</i>. As you read, keep a small chapter log: main event, who was involved, and what changed for Ade. JAMB questions test exactly those details.</p>
<div class="trap"><b>Warning:</b> These notes come from published summaries. Details like exact names, numbers and chapter titles are the kind JAMB tests, so confirm them in the book itself.</div>
`,
"Lexis and Structure":`
<h3>Lexis and Structure</h3>
<p>Lexis is vocabulary: words, idioms and phrasal verbs. Structure is grammar: how sentences are built. This section also includes <b>sentence interpretation</b> and <b>mechanics</b> (correct spelling and punctuation).</p>
<h4>Concord (subject and verb agreement)</h4>
<ul>
<li><b>Each, every, either, neither, everyone, somebody</b> take singular verbs. <i>Each of the boys <b>has</b> a book.</i></li>
<li>With <b>neither...nor</b> and <b>either...or</b>, the verb agrees with the nearer subject.</li>
<li><b>Mathematics, Physics, news</b> are singular.</li>
<li>Find the true subject: in <i>The list of applicants <b>is</b> ready</i>, the subject is <b>list</b>, not applicants.</li>
<li>A <b>committee</b> is singular as one body, plural when members act separately.</li>
</ul>
<h4>Tenses</h4>
<ul>
<li><b>Since</b> + point in time; <b>for</b> + length of time.</li>
<li><b>Future perfect:</b> <i>By tomorrow, we <b>will have finished</b>.</i></li>
<li><b>Reported speech</b> moves tense back.</li>
</ul>
<h4>Patterns JAMB repeats</h4>
<ul>
<li><b>If I were</b> you... (unreal condition)</li>
<li><b>Hardly / Scarcely ... when</b>; <b>No sooner ... than</b></li>
<li><b>Look forward to seeing</b> you; <b>deny taking</b>; <b>would rather you went</b></li>
<li><b>Too weak to walk</b> = cannot walk because of weakness</li>
</ul>
<h4>Sentence interpretation</h4>
<p>Choose the option that says exactly what the sentence says. Watch small words: <i>Only Amina submitted on Monday</i> means nobody else submitted; <i>Amina submitted only on Monday</i> means she submitted on no other day. The position of <b>only</b> changes the meaning.</p>
<h4>Question tags</h4>
<p>Positive statement, negative tag: <i>You are coming, <b>aren't you?</b></i> Words like <b>hardly, never, nobody</b> are already negative, so their tag is positive.</p>
<h4>Articles and spelling</h4>
<ul>
<li><b>An</b> hour, an honest man (vowel sound); <b>a</b> university (y sound); play <b>the</b> piano.</li>
<li>Common spelling traps: <b>occasion</b> (double c, single s), <b>necessary</b> (one c, double s), <b>accommodate</b>, <b>embarrass</b>, <b>separate</b>.</li>
</ul>
<h4>Phrasal verbs and idioms</h4>
<ul>
<li><b>Take off, give up, turn on/off, look after, put off, bring up.</b></li>
<li><b>Let the cat out of the bag</b> = reveal a secret. <b>Once in a blue moon</b> = very rarely. <b>Break the ice</b> = ease awkwardness.</li>
</ul>
<div class="trap"><b>JAMB trap:</b> "Good <b>in</b> Mathematics" is wrong; it is good <b>at</b>. Learn prepositions with their words: afraid of, interested in, married to, different from.</div>
`,
"Oral Forms":`
<h3>Oral Forms</h3>
<p>Oral forms test how English sounds, not how it is spelt. The syllabus covers vowels, consonants, rhymes and homophones, word stress and emphatic stress, two questions each.</p>
<h4>Vowels and consonants</h4>
<p>A <b>vowel</b> is made with air flowing freely. A <b>monophthong</b> is a single steady vowel sound (cat, sit). A <b>diphthong</b> glides between two vowel positions (boy, day, go). A <b>triphthong</b> glides through three (fire, hour in some accents). A <b>consonant</b> involves blockage or narrowing; consonant <b>clusters</b> are groups like <i>str</i> in street.</p>
<p>This is why we say <b>an hour</b> (vowel sound) but <b>a university</b> (y consonant sound).</p>
<h4>Word stress</h4>
<ul>
<li><b>PHO</b>-to-graph (1st), pho-<b>TO</b>-gra-phy (2nd)</li>
<li>ba-<b>NA</b>-na, com-<b>PU</b>-ter, im-<b>POR</b>-tant (2nd)</li>
<li>ed-u-<b>CA</b>-tion, un-der-<b>STAND</b> (3rd)</li>
</ul>
<h4>Emphatic stress</h4>
<p>Emphatic stress is stress placed on a word in a sentence for <b>emphasis or contrast</b>. <i>I said <b>BLUE</b>, not green</i> corrects the colour. <i><b>SHE</b> bought the book</i> emphasises who did it. JAMB asks what the stress tells you, so ask: what is being corrected or contrasted?</p>
<h4>Same letters, different sounds</h4>
<ul>
<li><b>ch</b>: church (ch), school (k), chef (sh)</li>
<li><b>ph</b> = f; <b>c</b>: cat (k), city (s); <b>g</b>: go (g), giant (j)</li>
</ul>
<h4>Silent letters and homophones</h4>
<ul>
<li><b>k</b>night, <b>w</b>rite, <b>h</b>our, i<b>s</b>land, com<b>b</b>, lis<b>t</b>en</li>
<li>Homophones: <b>sea/see, their/there, here/hear, right/write, son/sun, weak/week</b></li>
</ul>
<h4>Endings and intonation</h4>
<ul>
<li>Plural <b>-s</b>: cats (s), dogs (z), classes (iz). Past <b>-ed</b>: worked (t), played (d), wanted (id).</li>
<li><b>Falling</b> intonation: statements and commands. <b>Rising</b>: yes/no questions.</li>
</ul>
<div class="trap"><b>JAMB trap:</b> Do not choose by spelling. "Car" looks like "cat" but the vowel sound is different. Sound every option in your head.</div>
`,
"Synonyms":`
<h3>Synonyms</h3>
<p>Synonyms are words with the same or nearly the same meaning. In JAMB the word appears in a sentence, and you pick the option that can replace it <b>without changing the meaning of that sentence</b>.</p>
<h4>How to answer</h4>
<ol>
<li>Read the whole sentence, not just the underlined word.</li>
<li>Cover the options and think of your own replacement first.</li>
<li>Test each option inside the sentence.</li>
</ol>
<div class="example"><b>Example:</b> "The principal gave <b>adulation</b> to the best student." Adulation is praise, so <b>admiration</b> fits.</div>
<p>JAMB often hides an antonym among the options. If the word is positive, eliminate negative options first.</p>
<h4>Words JAMB repeats</h4>
<ul>
<li><b>Diligent</b> = hardworking, <b>candid</b> = frank, <b>lucid</b> = clear, <b>meticulous</b> = careful</li>
<li><b>Scarce</b> = rare, <b>abundant</b> = plentiful, <b>fragile</b> = delicate, <b>genuine</b> = real</li>
<li><b>Tranquil</b> = peaceful, <b>frantic</b> = hectic, <b>wary</b> = cautious, <b>humble</b> = modest</li>
</ul>
<div class="trap"><b>JAMB trap:</b> "Novel" can mean a story book or new. "Idle" can mean lazy or not working. The sentence decides.</div>
`,
"Antonyms":`
<h3>Antonyms</h3>
<p>Antonyms are words opposite in meaning. Many students lose marks by picking a synonym because they read too fast. Check the instruction twice: it asks for <b>opposite</b>.</p>
<h4>How to answer</h4>
<ol>
<li>Confirm the question asks for opposite.</li>
<li>Find the meaning of the word in that sentence.</li>
<li>Eliminate options that mean the same, then pick the true opposite.</li>
</ol>
<div class="example"><b>Example:</b> "He was <b>culpable</b> for the offence." Culpable means guilty, so the opposite is <b>innocent</b>.</div>
<p>The opposite must match exactly: <b>illustrious</b> (famous) opposes <b>obscure</b> (unknown), not infamous, which means famous for bad reasons. <b>Altruistic</b> (selfless) opposes <b>selfish</b>.</p>
<h4>Pairs JAMB repeats</h4>
<ul>
<li>Ancient/modern, expand/contract, flexible/rigid, generous/stingy</li>
<li>Hollow/solid, include/exclude, major/minor, permanent/temporary</li>
<li>Transparent/opaque, urban/rural, victory/defeat, accept/reject</li>
</ul>
<p>Prefixes that reverse meaning: <b>un-, in-, im-, dis-, mis-, anti-</b>. But careful: <i>inflammable</i> means easily burnt.</p>
<div class="trap"><b>JAMB trap:</b> Two options may both look like opposites. Choose the one opposing the meaning in the sentence.</div>
`
};

registerSubject("English",{
 topics:["Comprehension and Summary","Cloze Passage","Reading Text: Wounds to Wings","Lexis and Structure","Oral Forms","Synonyms","Antonyms"],
 notes:notes,
 questions:questions
});
})();