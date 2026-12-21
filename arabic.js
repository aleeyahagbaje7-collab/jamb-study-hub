
(function(){
const questions=[];
function add(topic,rows,passage){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:passage||""});});}

const PASSAGE1="فاطمة طالبة في المدرسة الثانوية. تستيقظ كل صباح مبكرا وتستعد وتذهب إلى المدرسة. تحب دراسة اللغة العربية كثيرا لأن معلمها يشرح الدرس جيدا. في المساء تساعد أمها في البيت ثم تؤدي واجبها المنزلي. تريد فاطمة أن تكون طبيبة لتساعد المرضى في مدينتها.";
const PASSAGE2="يزرع الفلاحون في شمال نيجيريا الدخن والذرة والفول. إذا نزل المطر جيدا يكون المحصول جيدا. بعد الحصاد يبيعون بعضه في السوق ويحتفظون بالباقي لطعام الأسرة. بعض الفلاحين يربون أيضا الأبقار والماعز والأغنام.";

add("Fahm al-Maqru Comprehension",[
["فاطمة طالبة في أين؟","المدرسة الثانوية","المدرسة الابتدائية","الجامعة","الروضة","Passage1."],
["ماذا تفعل فاطمة كل صباح؟","تستيقظ مبكرا وتستعد وتذهب إلى المدرسة","تذهب إلى السوق","تلعب","تنام","Passage."],
["لماذا تحب دراسة العربية؟","لأن معلمها يشرح الدرس جيدا","لأنها سهلة جدا","لأن صديقتها تحبها","لا واجب فيها","Passage."],
["ماذا تفعل في المساء؟","تساعد أمها في البيت","تذهب إلى السوق وحدها","تشاهد اللعب","تنام","Passage."],
["ماذا تريد فاطمة أن تكون؟","طبيبة","معلمة","تاجرة","فلاحة","Passage."],
["لماذا تريد أن تكون طبيبة؟","لتساعد المرضى","لتسافر","لتحصل على المال فقط","أمها طبيبة","Passage."],
["صباح يعني:","Morning","Evening","Midnight","Afternoon","Vocabulary."],
["الواجب المنزلي يعني:","Homework","House building","Farm work","Market work","Vocabulary."],
["المرضى يعني:","Sick people / patients","Healthy people","Students","Farmers","Vocabulary."],
["طالبة يعني:","Female student","Male student","Teacher","Mother","Gender."]
],PASSAGE1);

add("Fahm al-Maqru Comprehension",[
["ماذا يزرع الفلاحون؟","الدخن والذرة والفول","الأرز واليام","القطن والفول السوداني فقط","القمح والعنب","Passage2."],
["إذا نزل المطر جيدا ماذا يحدث؟","يكون المحصول جيدا","يغلق السوق","تهرب الحيوانات","ينام الفلاحون","Passage."],
["بعد الحصاد أين يبيعون بعضه؟","في السوق","في المدرسة","في المستشفى","في المسجد","Passage."],
["لماذا يحتفظون بالباقي؟","لطعام الأسرة","للعب","للسفر","للبناء","Passage."],
["ما الحيوانات المذكورة؟","الأبقار والماعز والأغنام","الخيل والجمال والكلاب","الدجاج والبط","السمك والثعابين","Passage."],
["الحصاد يعني:","Harvest","Planting","Weeding","Rain","Vocabulary."],
["المحصول يعني:","Crop / produce","Farm tools","Farm land","Farmers","Vocabulary."],
["السوق يعني:","Market","Road","Farm","River","Vocabulary."],
["الأسرة يعني:","Family","School","Town","Market","Vocabulary."],
["تربية الحيوانات تعني:","Animal rearing","Hunting","Selling only","Slaughter","Vocabulary."]
],PASSAGE2);

add("Al-Tarjama Translation Vocabulary",[
["الترجمة تعني:","Translation rendering meaning between languages","Copying spelling only","Summary only","Memorisation","Translation."],
["English school in Arabic:","مدرسة","سوق","مستشفى","مسجد","Vocabulary."],
["English hospital in Arabic:","مستشفى","مدرسة","مكتب","بيت","Vocabulary."],
["English market in Arabic:","سوق","طريق","مزرعة","نهر","Vocabulary."],
["English water in Arabic:","ماء","نار","هواء","أرض","Vocabulary."],
["English fire in Arabic:","نار","ماء","نور فقط","ظلام","Vocabulary."],
["English book in Arabic:","كتاب","قلم","باب","كرسي","Vocabulary."],
["English pen in Arabic:","قلم","كتاب","ورقة","حقيبة","Vocabulary."],
["Thank you in Arabic:","شكرا لك","أهلا وسهلا","صباح الخير","إلى اللقاء","Expression."],
["Good morning in Arabic:","صباح الخير","مساء الخير","ليلة سعيدة","مع السلامة","Greeting."],
["Welcome in Arabic:","أهلا وسهلا / مرحبا","شكرا","من فضلك","آسف","Greeting."],
["Please in Arabic:","من فضلك","شكرا","أهلا","نعم","Expression."],
["How are you in Arabic:","كيف حالك؟","ما اسمك فقط","شكرا","إلى اللقاء","Greeting."],
["كتاب جديد means:","A new book","The new book only definite","New books","Book is new sentence only","Adjective agreement."],
["الكتاب الجديد means:","The new book","A new book","Books new","Book newness","Definite adjective."],
["في البيت means:","In the house","To the house","From the house","On the house","Preposition fi."],
["إلى المدرسة means:","To the school","In the school","From school","With school","Preposition ila."],
["من السوق means:","From the market","To market","In market","On market","Preposition min."],
["على المكتب means:","On the desk","Under desk","In desk","From desk","Preposition ala."],
["Idiom translation problem is:","Figurative meaning not word by word","Alphabet size","Paper","Handwriting","Translation idioms."]
]);

add("Al-Nahw Pronouns Gender Dual Plural",[
["اسم الإشارة هذا means:","This masculine near","This feminine","That masculine far","These","Demonstrative."],
["هذه means:","This feminine near","This masculine","That feminine far","Those","Demonstrative."],
["ذلك means:","That masculine far","This masculine","This feminine","These","Demonstrative."],
["تلك means:","That feminine far","That masculine","This feminine","These feminine","Demonstrative."],
["هؤلاء means:","These people","That","This masculine","Those far only","Demonstrative plural."],
["الاسم الموصول الذي is for:","Masculine singular who/which","Feminine singular","Dual feminine","Plural feminine","Relative pronoun."],
["التي is for:","Feminine singular","Masculine singular","Masculine plural","Dual masculine","Relative."],
["الذين is for:","Masculine plural people","Feminine plural","Dual","Singular feminine","Relative."],
["اللاتي / اللواتي is for:","Feminine plural","Masculine plural","Dual masculine","Singular","Relative."],
["من الاستفهامية means:","Who?","What?","Where?","When?","Interrogative."],
["ما / ماذا means:","What?","Who?","Where?","How?","Interrogative."],
["أين means:","Where?","When?","Why?","How?","Interrogative."],
["متى means:","When?","Where?","Who?","What?","Interrogative."],
["كيف means:","How?","Why?","When?","Where?","Interrogative."],
["لماذا means:","Why?","How?","What?","Who?","Interrogative."],
["Feminine marker ة in طالبة shows:","Feminine gender","Plural","Dual","Definite","Gender mudhakkar muannath."],
["Dual المثنى of كتاب is:","كتابان / كتابين","كتب","كتابون","كتابات","Dual an/ayn."],
["Sound masculine plural جمع المذكر السالم of معلم:","معلمون / معلمين","معلمات","علماء","معلمونات","Plural un/in."],
["Sound feminine plural of معلمة:","معلمات","معلمون","علمات","معلمين","Plural at."],
["Broken plural جمع التكسير of كتاب:","كتب","كتابون","كتابات","كتابان","Broken plural."],
["Broken plural of رجل:","رجال","رجلون","رجلان","رجلت","Broken plural."],
["Separable pronoun أنا means:","I","You masculine","He","We","Dhamir munfasil."],
["أنتَ means:","You masculine singular","You feminine","I","He","Pronoun."],
["أنتِ means:","You feminine singular","You masculine","She","We","Pronoun."],
["هو means:","He","She","We","They masculine","Pronoun."],
["هي means:","She","He","We","You plural","Pronoun."],
["نحن means:","We","I","You plural","They","Pronoun."],
["هم means:","They masculine","They feminine","We","You plural masculine","Pronoun."],
["هن means:","They feminine","They masculine","We","She","Pronoun."],
["Attached pronoun ـه in كتابه means:","His book","Her book","My book","Your book","Dhamir muttasil."]
]);

add("Al-Nahw Sentence Idafa Tawabi Prepositions",[
["المبتدأ والخبر are:","Subject and predicate nominal sentence","Verb and object","Preposition and noun","Adjective only","Nominal sentence."],
["الطالب مجتهد: الطالب is:","Mubtada subject nominative","Khabar predicate","Object","Verb","Nominal sentence."],
["الطالب مجتهد: مجتهد is:","Khabar predicate","Mubtada","Object","Preposition","Nominal sentence."],
["المضاف والمضاف إليه construct phrase example:","كتاب الطالب the student's book","الكتاب جديد","في البيت","طالب مجتهد","Idafa first no al no tanwin."],
["In كتاب الطالب, الطالب is:","Mudaf ilayh genitive","Mubtada","Object accusative","Verb","Idafa."],
["النعت adjective follows noun in:","Gender number definiteness case","Only meaning","Only spelling","Nothing","Tawabi na't."],
["العطف conjunction example:","و in محمد وعلي","في","إن","كان","Tawabi atf."],
["البدل permutative example type:","Noun substituting clarifying previous noun","Adjective only","Conjunction","Emphasis only","Tawabi badal."],
["التوكيد emphasis example:","نفسه / كلهم جاء الطلاب كلهم","في البيت","كتاب الطالب","إن الطالب","Tawabi tawkid."],
["حروف الجر prepositions cause following noun:","Genitive majrur kasra","Nominative","Accusative","Jussive","Prepositions fi ila min ala an bi li ka."],
["بـ in بالقلم means:","With / by means of pen","In pen","To pen","From pen","Preposition bi."],
["لـ in للطالب means:","For / belonging to student","With student","From student","On student","Preposition li."],
["عن in سألت عن الدرس means:","About / concerning","In","To","With instrument","Preposition an."],
["كان وأخواتها effect:","Mubtada stays nominative ism kana, khabar accusative","Both accusative","Both genitive","Verb jussive","Nawasikh kana."],
["كان الجو جميلا: جميلا is:","Khabar kana accusative","Ism kana","Object","Mudaf ilayh","Kana."],
["إن وأخواتها effect:","Ism inna accusative, khabar nominative","Ism nominative khabar accusative","Both genitive","Both jussive","Nawasikh inna."],
["إن الطالبَ مجتهدٌ: الطالب is:","Ism inna accusative","Khabar inna","Mubtada nominative","Object","Inna."],
["ظن وأخواتها take:","Two objects originally mubtada khabar","One genitive","No object","Dual only","Zanna."],
["المفعول به direct object is:","Accusative mansub","Nominative","Genitive","Jussive","Mansubat."],
["كتب الطالب الدرسَ: الدرس is:","Direct object maf'ul bihi","Subject fa'il","Predicate","Mudaf ilayh","Accusative nouns."],
["الحال adverb of circumstance example:","جاء الطالب مسرعا came hurrying","في الصباح ظرف","يا طالب منادى","إلا طالبا مستثنى","Hal accusative indefinite."],
["الظرف maf'ul fihi indicates:","Time or place صباحا أمام","Circumstance state","Exception","Vocative","Mansubat."],
["المستثنى بإلا example:","حضر الطلاب إلا طالبا","يا محمد","جاء مسرعا","عشرون طالبا تمييز","Istithna."],
["التمييز specification example:","عشرون طالبا twenty students clarifying","يا طالب","إلا طالبا","مسرعا حال","Tamyiz."],
["المنادى vocative example:","يا طالبُ O student","حضر طالب","كتاب الطالب","إن الطالب","Munada."]
]);

add("Al-Sarf Verbs Derivatives Numerals",[
["الفعل الماضي perfect verb example:","كتبَ he wrote","يكتب he writes","اكتب write!","كاتب writer","Verb tenses."],
["الفعل المضارع imperfect example:","يكتبُ he writes/is writing","كتب","اكتب","مكتوب","Verb."],
["فعل الأمر imperative example:","اكتبْ write! masculine","يكتب","كتب","لا تكتب only prohibition","Imperative."],
["المضارع المرفوع indicative ends typically:","Damma يكتبُ","Fatha after lan","Sukun after lam","Kasra","Mudari marfu."],
["لن يكتبَ: verb is subjunctive mansub because:","Lan particle of nasb future negation","Lam jussive","Inna","Kana","Mudari mansub an lan kay."],
["لم يكتبْ: verb is jussive majzum because:","Lam negates past jussive","Lan","An","Inna","Mudari majzum lam la nahiya."],
["لا تكتبْ means:","Do not write prohibition la nahiya jussive","He does not write","Write!","He wrote","Jussive."],
["Transitive verb فعل متعدي:","Takes direct object كتب الدرس","No object ذهب","Only preposition","Nominal","Transitive intransitive lazim."],
["Intransitive verb فعل لازم example:","ذهب جلس نام no direct object","كتب الدرس","قرأ الكتاب","أكل الطعام","Lazim."],
["Trilateral verb ثلاثي مجرد root has:","Three root letters ك ت ب","Four letters","Two letters","Five letters","Sarf."],
["Derived verb مزيد فيه example:","استكتب / كاتب / أكتب added letters","كتب bare","كاتب noun","كتاب noun","Derived forms."],
["المصدر verbal noun of كتب is:","كتابة writing","كاتب writer","مكتوب written","مكتب office","Masdar."],
["اسم الفاعل active participle of كتب:","كاتب writer","مكتوب","كتابة","مكتب","Derivatives."],
["اسم المفعول passive participle of كتب:","مكتوب written","كاتب","كتابة","أكبر","Derivatives."],
["اسم التفضيل comparative/superlative of كبير:","أكبر bigger/biggest","كبير جدا only","كبراء","مكبر","Derivatives af'al."],
["اسم الآلة noun of instrument example:","مفتاح key, مكنسة broom","مكتب place","كاتب person","كتابة action","Instrument mif'al."],
["اسم المكان noun of place of كتب:","مكتب office place of writing","كاتب","مكتوب","كتابة","Place maf'al."],
["اسم النسبة relative adjective from نيجيريا:","نيجيري Nigerian","نيجيريا","نيجيريون plural only","منيجير","Nisba iyy."],
["الفاعل subject doer is:","Nominative marfu كتب الطالبُ","Accusative","Genitive","Jussive","Active voice."],
["نائب الفاعل passive subject example:","كُتب الدرسُ lesson was written","كتب الطالب الدرس active","إن الدرس","في الدرس","Passive voice."],
["Conditional sentence جملة شرطية uses:","إن / إذا / من + condition and result","يا vocative","إلا exception","كان only","Shart."],
["إن تدرس تنجح means:","If you study you succeed","Study!","You studied","Do not study","Conditional jussive."],
["واحد means:","One 1","Two","Ten","Twenty","Numerals 1-1000."],
["اثنان means:","Two 2","One","Three","Ten","Numerals."],
["ثلاثة means:","Three 3","Two","Four","Five","Numerals gender polarity."],
["عشرة means:","Ten 10","Nine","Twenty","Hundred","Numerals."],
["عشرون means:","Twenty 20","Ten","Thirty","Hundred","Numerals."],
["مائة means:","One hundred 100","Twenty","Two hundred","Thousand","Numerals."],
["ألف means:","One thousand 1000","Hundred","Two thousand","Ten","Numerals."],
["Numerals 3-10 gender rule:","Polarity opposite gender to counted noun ثلاثة كتب / ثلاث طالبات","Same gender always","No gender","Dual only","Numeral intricacies."],
["Composition إنشاء topics include:","Education culture health politics economy sports current affairs","Only grammar rules","Only numerals","Only literature dates","Composition section."]
]);

add("Al-Adab Literature Periods Figures",[
["الأدب العربي Arabic literature divisions:","Poetry شعر and prose نثر","Grammar only","History only","Religion only","Introduction literature."],
["الشعر poetry is:","Metrical rhymed speech","Unmetrical prose","Letter only","Speech only","Literature genres."],
["النثر prose is:","Non-metrical speech writing","Rhymed verse only","Song only","Proverb only","Literature."],
["Pre-Islamic period العصر الجاهلي dates in syllabus:","About 500-610 CE","610-1798","1798 to date","1900-2000","Periods."],
["Islamic periods العصور الإسلامية dates:","610-1798 CE","500-610","1798 to date","500 BCE","Periods."],
["Modern period العصر الحديث begins:","1798 CE to date","610 CE","500 CE","1960 only","Periods syllabus."],
["الشنفرى is known for:","Pre-Islamic poet Lamiyyat al-Arab أقيموا بني أمي","Modern Egyptian poet","West African prose","Abbasid prose writer","Set figure Jahili."],
["أكثم بن صيفي التميمي known for:","Pre-Islamic orator speech before Kisra","Modern poet","Andalusian philosopher","West African novelist","Set figure."],
["علي بن أبي طالب set text:","Speech on jihad with sincerity خطبة الجهاد بالإخلاص","Poem praising Umar ibn Abd al-Aziz","Letter to friend","Modern education poem","Islamic period."],
["الحجاج بن يوسف الثقفي set text:","Admonitory speech خطبة وعظية أيها الناس","Lamiyya poem","Modern poem الموكب","West African poem","Islamic period."],
["عبد الله بن المقفع known for:","Prose writer Kalila wa Dimna, letter on treating friend أبذل لصديقك","Pre-Islamic poet","Modern poet Shawqi","West African poet","Islamic period prose."],
["جرير بن عطية set poem:","Praising Caliph Umar ibn Abd al-Aziz مدح","Satirising only in syllabus text","Modern education","Kola poem","Umayyad poet."],
["أحمد شوقي known as:","Modern Egyptian poet Amir al-Shu'ara, poem العلم والتعليم وواجب المعلم","Pre-Islamic poet","Abbasid prose","West African novelist","Modern period."],
["جبران خليل جبران set poem:","الموكب الخير في الناس مصنوع","العلم والتعليم","Lamiyya","مدح عمر بن عبد العزيز","Modern period."],
["عباس محمود العقاد set book:","اللغة الشاعرة","الموكب","كليلة ودمنة","عبث الطفولة","Modern period."],
["أسماء بنت الشيخ عثمان بن فودي is:","West African Arabic poet, poem أعيني جودا وابكيا لحبيبتي","Egyptian modern poet","Pre-Islamic orator","Andalusian writer","West Africa literature."],
["عثمان بن فودي associated with:","Sokoto Caliphate scholar reformer West Africa","Egypt modern poetry","Pre-Islamic Arabia","Andalusia","West Africa."],
["علي عبد القادر العسلي set work:","قصة عبث الطفولة story","اللغة الشاعرة","الموكب","خطبة الحجاج","West Africa literature."],
["محمد الأمين سامبوا غساما poem:","الافتخار بالقارة الإفريقية العريقة pride in ancient African continent","العلم والتعليم","أقيموا بني أمي","أبذل لصديقك","West Africa."],
["Arabic literature in West Africa shows:","Arabic used for poetry prose scholarship Islam culture local themes","No local authors","Only translation from English","Only oral folktale","West Africa objectives."]
]);

const notes={
"Fahm al-Maqru Comprehension":`<h3>Fahm al-Maqru فهم المقروء</h3><p>Passage about70 words current affairs sports education politics economy health culture ethics main theme title lesson word meaning. Passage1 Fatima طالبة ثانوية صباح معلم العربية مساء أم واجب منزلي طبيبة مرضى. Passage2 فلاحون شمال نيجيريا دخن ذرة فول مطر محصول حصاد سوق طعام أسرة أبقار ماعز أغنام.</p>`,
"Al-Tarjama Translation Vocabulary":`<h3>Al-Tarjama الترجمة</h3><p>English Arabic Arabic English idiom standard usage vocabulary مدرسة مستشفى سوق ماء نار كتاب قلم شكرا صباح الخير أهلا من فضلك كيف حالك كتاب جديد الكتاب الجديد prepositions في إلى من على بـ لـ عن figurative idiom not word by word.</p>`,
"Al-Nahw Pronouns Gender Dual Plural":`<h3>Demonstratives Relative Gender Plural</h3><p>هذا هذه ذلك تلك هؤلاء الذي التي الذين اللاتي من ما أين متى كيف لماذا feminine ة dual كتابان sound masculine معلمون sound feminine معلمات broken كتب رجال pronouns أنا أنتَ أنتِ هو هي نحن هم هن attached كتابه.</p>`,
"Al-Nahw Sentence Idafa Tawabi Prepositions":`<h3>Sentence Idafa Nawasikh Mansubat</h3><p>مبتدأ خبر الطالب مجتهد مضاف مضاف إليه كتاب الطالب نعت عطف بدل توكيد حروف جر genitive كان الجو جميلا إن الطالبَ مجتهدٌ ظن two objects مفعول به حال مسرعا ظرف مستثنى إلا تمييز عشرون طالبا منادى يا طالب.</p>`,
"Al-Sarf Verbs Derivatives Numerals":`<h3>Verbs Sarf Numerals Composition</h3><p>ماضي كتب مضارع يكتب أمر اكتب مرفوع منصوب لن يكتبَ مجزوم لم يكتبْ لا تكتبْ متعدي لازم ثلاثي مزيد مصدر كتابة اسم فاعل كاتب مفعول مكتوب تفضيل أكبر آلة مفتاح مكان مكتب نسبة نيجيري فاعل نائب فاعل شرط إن تدرس تنجح numerals واحد اثنان ثلاثة عشرة عشرون مائة ألف gender polarity إنشاء composition.</p>`,
"Al-Adab Literature Periods Figures":`<h3>Al-Adab الأدب العربي</h3><p>شعر نثر Jahili 500-610 Shanfara Lamiyya Aktham ibn Sayfi Islamic 610-1798 Ali ibn Abi Talib Hajjaj Ibn al-Muqaffa Jarir praising Umar ibn Abd al-Aziz Modern 1798-date Ahmad Shawqi العلم والتعليم Jibran al-Mawkib Aqqad al-Lugha al-Sha'ira West Africa Asma bint Uthman dan Fodio Ali al-Asali Abath al-Tufula Muhammad al-Amin pride in Africa.</p>`
};

registerSubject("Arabic",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();