
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("Drama: Types and Techniques",[
["Drama is literature meant mainly to be:","Performed on stage before audience","Read silently only","Sung only","Memorised","Playwright script actors."],
["Tragedy ends usually in:","Death suffering downfall hero","Marriage happiness","Laughter","Dance","Serious catastrophe."],
["Comedy aims mainly to:","Amuse laughter happy ending","Mourn death","Teach science","Frighten","Humour satire."],
["Tragicomedy combines:","Tragic and comic elements","Poetry prose","Music dance only","History biography","Mixed tone."],
["Melodrama features:","Exaggerated emotion sensational plot clear good evil","Subtle realism","No plot","Silent mime","Excess sentiment."],
["Farce comedy based on:","Absurd improbable situations physical humour","Tragic flaw","Elegy","Epic hero","Slapstick."],
["Soliloquy character speaks thoughts:","Alone on stage audience hears","To another dialogue","Aside brief audience","Chorus song","Inner mind."],
["Aside remark heard by audience but supposedly not:","Other characters on stage","Audience","Speaker","Chorus","Brief."],
["Dialogue is conversation between:","Two or more characters","One alone monologue","Narrator reader","Poet persona","Exchange."],
["Monologue long speech by:","One character","Chorus","Two characters","Audience","May others present."],
["Flashback presents:","Earlier event interrupting present","Future foreshadowing","Dream only","Stage direction","Past."],
["Mime acting using:","Gesture movement without speech","Dialogue","Song","Costume only","Body."],
["Decor refers stage:","Scenery setting visual background","Costume clothes","Music","Lighting only","Set design."],
["Act major division play, scene division within act by:","Place time characters change","Chapter","Stanza","Paragraph","Structure."],
["Protagonist is:","Main character central conflict","Opponent antagonist","Minor character","Narrator","Hero heroine."],
["Antagonist opposes:","Protagonist","Audience","Playwright","Chorus","Conflict."],
["Tragic flaw hamartia hero error/weakness causing:","Downfall","Comedy","Marriage","Victory","Pride ambition."],
["Catharsis audience emotional:","Pity fear purgation relief tragedy","Laughter","Anger only","Boredom","Aristotle."],
["Chorus group comments sings dances explains:","Action themes audience","Main plot alone","Stage scenery","Costume","Greek/African drama."],
["Dramatic irony audience knows something:","Character does not know","Playwright hides all","Actor forgets","No conflict","Suspense humour."]
]);

add("Prose: Types and Narrative Techniques",[
["Prose ordinary written language not structured as:","Verse poetry lines metre","Story","Dialogue","Paragraph","Fiction nonfiction."],
["Novel long fictional narrative with:","Complex plot characters themes","14 lines","Stage acts","Facts only","Extended."],
["Novella is:","Shorter than novel longer short story","Poem","Biography","Play","Medium length."],
["Short story brief fiction focused:","Single effect incident limited characters","Many subplots years","Stage","Facts life","Concise."],
["Biography life story written by:","Another person","Subject autobiography","Poet","Fictional narrator","Nonfiction."],
["Autobiography author writes:","Own life story first person","Another life","Invented hero","History nation","Memoir part life."],
["Memoir focuses:","Particular period experiences author life","Whole life cradle grave","Another person","Fiction","Personal recollection."],
["First person narrator uses:","I we participant witness","He she omniscient","You second","No narrator","Limited knowledge."],
["Omniscient narrator knows:","All characters thoughts events","Only one mind limited","Nothing","Reader mind","God-like third person."],
["Third person limited narrator follows mainly:","One character perspective","All minds omniscient","I narrator","Audience","He she."],
["Setting is:","Time place social environment story","Theme message","Plot sequence","Character traits","Temporal spatial."],
["Plot is:","Arrangement sequence events cause effect","Setting","Theme","Dialogue","Exposition climax resolution."],
["Climax point highest:","Tension turning point conflict","Beginning exposition","Ending resolution","Character introduction","Peak."],
["Denouement/resolution:","Outcome untying conflict ending","Beginning","Climax","Flashback","Conclusion."],
["Round character:","Complex developed changes","Flat one trait","Minor only","Symbol","Dynamic."],
["Flat character:","Simple one-dimensional little change","Complex","Protagonist always","Round","Stereotype."],
["Static character remains:","Same throughout","Changes dynamic","Dies","Narrates","No development."],
["Theme central:","Idea message underlying work","Plot event","Setting place","Title","Love power oppression."],
["Conflict struggle between:","Opposing forces character self society nature fate","Author reader","Chapters","Words","Internal external."],
["Stream consciousness presents:","Flow thoughts feelings mind associations","Dialogue only","Stage action","Facts chronology","Interior monologue."]
]);

add("Poetry: Types and Devices",[
["Poetry condensed language using imagery rhythm:","Sound emotion imagination","Stage only","Facts report","Dialogue only","Verse/free."],
["Sonnet poem has:","14 lines","8 lines octave only","3 lines haiku","Couplets only","Shakespearean Petrarchan."],
["Shakespearean sonnet structure:","3 quatrains final couplet ABAB CDCD EFEF GG","Octave sestet Petrarchan","Ballad stanzas","Blank verse","English sonnet."],
["Ode formal lyric poem:","Praising addressing subject elevated","Mourning elegy","Story ballad","Praise panegyric similar","Celebration."],
["Elegy poem expresses:","Mourning lament death loss","Praise hero panegyric","Love song lyric","Story epic","Sorrow."],
["Ballad narrative poem often:","Story song quatrains refrain folk","14 lines","Praise","Mourning","Dramatic incident."],
["Epic long narrative poem:","Heroic deeds national hero supernatural","Short lyric","Sonnet","Elegy","Grand scale."],
["Lyric short poem expresses:","Personal emotion feeling musical","Long story","Stage play","Facts","Subjective."],
["Panegyric poem/speech of:","Praise admiration person","Mourning","Satire attack","Love complaint","Encomium."],
["Blank verse unrhymed:","Iambic pentameter","Free verse no metre","Couplets rhymed","Prose","Shakespeare drama."],
["Free verse poetry without regular:","Metre rhyme scheme","Imagery","Lines","Emotion","Freedom."],
["Persona is:","Speaker voice poem not necessarily poet","Author biography","Reader","Character novel","Mask."],
["Imagery language appeals to:","Senses sight sound smell taste touch","Logic only","Grammar","Plot","Pictures mind."],
["Rhyme similarity sounds at:","Line ends usually","Beginning alliteration","Middle assonance","No sound","Scheme ABAB."],
["Rhythm pattern of:","Stressed unstressed beats metre","Rhyme only","Images","Stanzas","Music."],
["Alliteration repetition initial:","Consonant sounds nearby words","Vowel assonance","End rhyme","Words refrain","Peter Piper."],
["Assonance repetition:","Vowel sounds","Initial consonants","End sounds","Phrases","Internal music."],
["Onomatopoeia word imitates:","Sound buzz hiss bang","Image","Smell","Movement","Sound sense."],
["Refrain repeated:","Line phrase stanza intervals","Rhyme scheme","Metaphor","Title","Song ballad."],
["Enjambment sentence meaning runs:","Beyond line end next line","Stops caesura pause","Rhymes","Repeats","Run-on line."]
]);

add("General Literary Principles and Figures of Speech",[
["Simile comparison using:","Like as","Direct is metaphor","Exaggeration hyperbole","Human qualities personification","As brave as lion."],
["Metaphor direct comparison saying one thing:","Is another","Like as","Opposite irony","Part whole synecdoche","Time is thief."],
["Personification giving human qualities to:","Non-human object abstract idea","Person","Animal only","Place name","Wind whispered."],
["Hyperbole deliberate:","Exaggeration emphasis","Understatement litotes","Opposite irony","Comparison simile","Million years."],
["Irony expression meaning opposite:","Intended literal / outcome contrary expectation","Exaggeration","Repetition","Sound","Verbal situational dramatic."],
["Satire uses humour irony ridicule to:","Criticise expose folly vice society","Praise panegyric","Mourn elegy","Tell story","Reform."],
["Symbol object represents:","Deeper idea meaning beyond itself","Sound","Rhyme","Character","Dove peace."],
["Allegory story characters events represent:","Abstract moral political ideas extended metaphor","Facts biography","Stage directions","Rhyme","Animal Farm."],
["Foreshadowing hints clues about:","Future events","Past flashback","Setting","Theme only","Suspense."],
["Suspense feeling anxious uncertainty about:","What happens next","Past","Author life","Rhyme","Tension."],
["Paradox statement seemingly contradictory but:","Reveals truth","False always","Exaggeration","Comparison","Less is more."],
["Oxymoron combines contradictory words:","Deafening silence bitter sweet","Simile","Alliteration","Refrain","Two words."],
["Euphemism mild expression replaces:","Harsh unpleasant term passed away died","Exaggeration","Insult","Technical","Politeness."],
["Metonymy name associated thing substitutes:","Crown for monarchy pen writing","Part whole synecdoche","Comparison","Human quality","Association."],
["Synecdoche part represents:","Whole hands workers / whole part","Associated crown","Opposite","Exaggeration","Part-whole."],
["Apostrophe addressing absent dead abstract as if:","Present can hear O Death","Audience aside","God prayer only","Reader","Direct address."],
["Allusion indirect reference to:","Known person event text myth history","Sound","Rhyme","Setting","Biblical classical."],
["Pun play on words similar sound different:","Meaning humour","Image","Exaggeration","Repetition","Wordplay."],
["Anaphora repetition at beginning successive:","Lines clauses phrases","End epistrophe","Sounds alliteration","Words refrain","Emphasis."],
["Mood atmosphere feeling created in:","Reader audience","Author only","Character trait","Plot","Tone author attitude."]
]);

add("African Drama: Women of Owu",[
["Women of Owu playwright:","Femi Osofisan","Wole Soyinka","Ola Rotimi","Efua Sutherland","Nigerian dramatist."],
["Play based historical destruction of:","Owu kingdom Yoruba wars 19th century","Benin","Sokoto","Oyo only","Ife Modakeke allies."],
["Women of Owu central sufferers after war:","Captive Owu women widows","Soldiers victors","Children only","Priests","War victims."],
["Erelu Afin is:","Senior wife / queen mother figure Owu leading women","Slave girl","Ife general","Goddess","Dignified leader."],
["Orisaye is daughter of Erelu who:","Kills herself / dies rather than captivity dishonour","Marries victor happily","Escapes Lagos","Becomes queen Ife","Tragic resistance."],
["Anlugbua is:","Owu god / ancestral deity invoked","Ife king","British officer","Woman captive","Spiritual."],
["Lawumi is:","Priestess / old woman spiritual voice warnings","Young bride","General","Slave trader","Prophetic."],
["Play chorus mainly:","Women of Owu lament comment","Soldiers","Children","Gods","Collective suffering."],
["Major theme war consequences on:","Women children innocent civilians","Generals glory","Trade profit","Farming","Anti-war."],
["Osofisan adapts Euripides Greek tragedy:","The Trojan Women","Oedipus Rex","Antigone","Medea","Women after Troy/Owu."],
["Victorious allied forces include Ife and:","Ijebu / allied Yoruba forces","British army","Fulani jihad","Benin","Historical coalition."],
["Women await fate to be:","Shared as slaves wives concubines victors","Crowned queens","Freed immediately","Sent school","Captivity."],
["Erelu leadership shows:","Courage dignity maternal protection resistance","Cowardice","Greed","Comic relief","Moral strength."],
["Theme slavery and dehumanisation women treated as:","Spoils war property","Citizens equal","Rulers","Priestesses","Objectification."],
["Play criticises male leaders whose pride ambition caused:","Needless war destruction","Peace","Prosperity","Unity","Power politics."],
["Socio-political context reflects Nigerian:","Civil war ethnic conflict military violence leadership failure","Colonial school","Oil boom only","Democracy success","Contemporary relevance."],
["Dramatic technique songs dances chants dirges create:","African ritual lament atmosphere communal voice","Comedy farce","Realist silence","Mime only","Yoruba performance."],
["Gods in play appear:","Indifferent powerless / questioned suffering","Save all women","Punish victors immediately","Comic","Faith crisis."],
["Ending women led away emphasises:","Continuing suffering no easy redemption anti-war message","Happy marriage","Victory celebration","Restoration Owu","Tragic."],
["Women of Owu genre best:","Tragedy historical anti-war drama","Farce","Melodrama romance","Comedy manners","Serious."]
]);

add("Non-African Drama: The 【entity-Tempest¦canonical_name=Tempest】",[
["The 【entity-Tempest¦canonical_name=Tempest】 playwright:","William Shakespeare","John Donne","Ernest Hemingway","Femi Osofisan","Romance tragicomedy."],
["Prospero former Duke of:","Milan usurped brother Antonio","Naples Alonso","Verona","Denmark","Exiled island magician."],
["Miranda is Prospero's:","Daughter raised island","Wife","Servant spirit Ariel","Mother","Innocent."],
["Ariel is:","Air spirit servant Prospero freed Sycorax","Slave monster Caliban","Prince Naples","Boatswain","Magic messenger."],
["Caliban son of witch:","Sycorax native island enslaved Prospero","Miranda","Alonso","Antonio","Earthy resentful."],
["Antonio usurped Prospero with help King:","Alonso Naples","Ferdinand","Sebastian","Gonzalo","Betrayal."],
["Ferdinand son of:","Alonso King Naples loves Miranda","Prospero","Antonio","Caliban","Prince."],
["Prospero creates 【entity-tempest¦canonical_name=Tempest】 to:","Shipwreck enemies island revenge reconciliation","Kill all","Escape island alone","Marry Miranda Caliban","Magic storm."],
["Gonzalo loyal counsellor helped Prospero exile with:","Food water books magic volumes","Army","Ship gold only","Sword","Kind old man."],
["Stephano is drunken:","Butler plots Caliban Trinculo kill Prospero","King","Spirit","Prince","Comic subplot."],
["Trinculo is:","Jester clown companion Stephano","Duke","Sailor Gonzalo","Spirit","Comic."],
["Sebastian brother Alonso plots with Antonio to:","Kill Alonso usurp Naples","Marry Miranda","Free Caliban","Escape","Ambition repeated."],
["Prospero magic symbolises:","Power knowledge art control nature people","Weakness","Religion only","Wealth","Books staff."],
["Theme forgiveness Prospero finally:","Forgives enemies renounces magic frees Ariel","Kills Antonio","Remains revenge","Marries Alonso","Reconciliation."],
["Theme colonialism Prospero treatment Caliban reflects:","Dispossession enslavement native islander language","Equality","Democracy","Trade","Postcolonial reading."],
["Caliban famous complaint taught language profit:","Curse Prospero","Love Miranda","Rule Milan","Sing freedom","Language power."],
["Miranda Ferdinand love at first sight represents:","Innocence natural harmony future reconciliation","Political greed","Comic drunkenness","Revenge","Romance."],
["Island setting allows:","Magic isolation transformation self-knowledge","City politics court only","War battlefield","School","Pastoral romance."],
["Prospero epilogue asks audience:","Release him applause forgiveness prayer","Kill Caliban","Marry Miranda","Give money","Break fourth wall."],
["Genre 【entity-Tempest¦canonical_name=Tempest】 often:","Romance tragicomedy","Pure tragedy death","Farce","History play","Magic reconciliation."]
]);

add("African Prose: A Woman in Her Prime",[
["A Woman in Her Prime author:","Asare Konadu Ghanaian","【entity-Chimamanda Adichie¦canonical_name=Chimamanda Adichie】","Ayi Kwei Armah","Ama Ata Aidoo","Ghana novel."],
["Protagonist Pokuwaa is woman in:","Brenhoma village Ghana Akan society","Lagos city","Enugu","Accra university","Rural."],
["Pokuwaa main personal problem:","Childlessness barrenness despite marriages","Poverty school fees","Blindness","Exile","Motherhood pressure."],
["Pokuwaa first husband:","Kwadwo Fordwour divorced / left due childlessness","Yaw Boakye","Kofi Dodu","Teacher","Marriages."],
["Pokuwaa later husband who dies:","Kofi Dodu","Kwadwo","Yaw","Chief","Widowhood."],
["Yaw Boakye is man Pokuwaa:","Loves / relationship hopes child marriage later","Father","Brother chief","Priest","Young lover."],
["Society values woman primarily for:","Childbearing motherhood fertility","Education career","Wealth trade only","Beauty","Gender expectations."],
["Pokuwaa mother Maame / family pressure emphasises:","Marriage children social status","School abroad","Politics","Trade","Tradition."],
["Novel setting traditional Akan beliefs rituals gods:","Tano shrine sacrifices fertility rites","Christian church only","Islamic","City hospital","Religion."],
["Pokuwaa visits shrine / priest seeking:","Child fertility solution spiritual","Husband wealth","Cure blindness","Land","Traditional religion."],
["Theme tradition versus individual desire Pokuwaa seeks:","Personal fulfilment love motherhood within customs","Political power","Education abroad","Business empire","Conflict."],
["Pokuwaa character traits:","Resilient determined loving frustrated independent","Passive weak only","Cruel","Comic","Round character."],
["Childlessness stigma causes Pokuwaa:","Shame gossip marital instability emotional pain","Celebration","Wealth","Leadership","Social."],
["Konadu portrayal village life includes:","Farming festivals funeral marriage customs proverbs","Factory city","University politics","War","Cultural realism."],
["Narrative point view mainly:","Third person omniscient / limited Pokuwaa","First person Pokuwaa diary","Second person","Drama dialogue","Prose."],
["Ending Pokuwaa hope centred on:","Relationship Yaw possibility pregnancy / new beginning","Death","Exile","Becoming queen","Ambiguous hopeful."],
["Title prime suggests woman at:","Peak maturity age expected motherhood fulfilment","Old age","Childhood","Widowhood only","Irony."],
["Socio-cultural context Ghanaian:","Akan matrilineal family marriage fertility customs","Yoruba monarchy","Igbo republican","Hausa emirate","Ethnic setting."],
["Major themes:","Motherhood marriage tradition gender fertility love resilience","War colonialism","Oil corruption","Science","Domestic."],
["Pokuwaa marriages fail mainly blamed on:","Woman barrenness though male factor ignored","Her adultery","Poverty","Education","Patriarchy."]
]);

add("African Prose: Purple Hibiscus",[
["Purple Hibiscus author:","Chimamanda Ngozi Adichie","Asare Konadu","Buchi Emecheta","Chinua Achebe","Nigerian novel."],
["Narrator protagonist:","Kambili Achike teenage girl first person","Jaja","Eugene","Aunty Ifeoma","Bildungsroman."],
["Kambili brother:","Jaja Chukwuka","Obiora","Chima","Father Benedict","Rebel."],
["Eugene Papa is wealthy devout Catholic but:","Abusive authoritarian violent home","Gentle liberal","Poor farmer","Traditional priest","Hypocrisy."],
["Mama Beatrice suffers:","Domestic abuse miscarriages silence","Freedom","Political power","Illness only","Oppression."],
["Aunty Ifeoma home Nsukka represents:","Freedom laughter intellectual openness poverty dignity","Fear silence wealth","Religious fanaticism","Military","Contrast Enugu."],
["Father Amadi young priest encourages Kambili:","Confidence voice singing self-expression love","Silence fear","Abuse","Leave school","Awakening."],
["Papa-Nnukwu grandfather traditional religion Eugene rejects:","Heathen father denied home visits","Catholic priest","Muslim","Chief","Religious intolerance."],
["Opening Palm Sunday Jaja refuses:","Communion church defies Papa","School","Food","Mass attendance","Rebellion begins."],
["Eugene throws missal / violence symbolises:","Religious fanaticism authoritarian control","Love","Democracy","Poverty","Abuse."],
["Purple hibiscus flower at Ifeoma symbolises:","Freedom uniqueness rebellion hope different life","Death","Wealth","Catholic purity only","Rare hybrid."],
["Kambili silence voice theme finding:","Self-expression confidence identity","Singing career only","Politics","Marriage","Growth."],
["Jaja takes blame Mama poisoning Eugene to:","Protect mother prison sacrifice","Gain inheritance","Escape school","Please Papa","Love."],
["Eugene death caused Mama slowly:","Poisoning tea after abuse miscarriage","Car accident","Jaja shooting","Illness natural","Climax revelation."],
["Setting mainly:","Enugu Nsukka Abba Nigeria military era","Lagos Accra","London","Village Ghana","Postcolonial Nigeria."],
["Ade Coker editor Eugene newspaper Standard killed by:","Letter bomb military government","Eugene","Jaja","Accident","Press freedom."],
["Theme religion contrast Eugene fanatic Catholicism vs Ifeoma Amadi:","Loving tolerant faith","Traditional only","No religion","Islam","Hypocrisy."],
["Theme family patriarchy domestic violence control through:","Religion wealth fear schedules punishment","Democracy","Poverty","Education","Power."],
["Kambili relationship Amaka cousin initially:","Tension mockery silence later understanding","Best friends immediate","Sisters","Enemies death","Nsukka."],
["Ending tone hopeful Kambili Mama await Jaja release planning:","New life America visit freedom future","Death all","Return Eugene rule","Marriage Amadi","Growth."]
]);

add("Non-African Prose: The Old Man and the Sea",[
["The Old Man and the Sea author:","Ernest Hemingway","John Steinbeck","William Faulkner","Mark Twain","Novella Nobel."],
["Santiago old Cuban:","Fisherman poor unlucky salao","Farmer","Sailor navy","Boxer","Protagonist."],
["Manolin is:","Young boy apprentice loves helps Santiago","Son Santiago","Shark","Tourist","Mentor reversed."],
["Santiago gone days without fish:","84 days","40","7","100","Unlucky."],
["He hooks huge:","Marlin far out Gulf Stream","Shark first","Tuna","Whale","Epic struggle."],
["Struggle marlin lasts:","Three days / two nights days","One hour","Week month","One afternoon","Endurance."],
["Santiago respects marlin as:","Brother worthy opponent noble","Evil monster","Food only","God","Man nature."],
["Hands cramp cut line symbolise:","Suffering ageing determination sacrifice","Weakness quit","Magic","Youth","Pain."],
["He kills marlin with:","Harpoon","Gun","Knife only","Net","Lashes boat."],
["Sharks attracted by marlin:","Blood trail attack eat flesh","Singing","Boat colour","Manolin","Mako galanos."],
["First shark Santiago kills:","Mako shark harpoon lost","Hammerhead","Whale shark","No shark","Defence."],
["He fights sharks with knife oar club till:","Skeleton marlin remains","Marlin saved whole","Boat sinks","He dies","Loss."],
["Return shore skeleton proves:","Great fish size struggle dignity despite loss","Failure nothing","Lie","Shark caught","Victory defeat."],
["Theme endurance human spirit man can be destroyed but not:","Defeated","Killed","Tired","Poor","Famous line."],
["Santiago dreams lions on:","African beaches youth strength","Boat","Havana","Mountains","Vitality."],
["Joe DiMaggio baseball hero Santiago admires:","Endurance excellence pain bone spur","Fishing","Boxing","Politics","Role model."],
["Sea la mar feminine Santiago loves nature:","Respect interdependence cruelty beauty","Hatred only","Fear city","Indifference","Nature."],
["Style Hemingway:","Simple concise understated iceberg dialogue sparse","Ornate Victorian","Stream consciousness Joyce","Poetic rhyme","Minimalist."],
["Manolin parents forbid fishing Santiago because:","Unlucky salao","Danger sharks only","School","Poor pay","Superstition."],
["Ending Manolin plans fish again Santiago:","Hope companionship continuity","Death funeral","Marlin feast","Leaves Cuba","Renewal."]
]);

add("African Poetry: Prescribed Poems",[
["Hard Lines poet:","Gbemisola Adeoti","P.O.C. Umeh","Shola Owonibi","Jared Angira","Nigerian."],
["Hard Lines theme mainly:","Hardship suffering poor masses economic hardship Nigeria","Love nature","War hero praise","Childhood","Social criticism."],
["Ambassadors of Poverty poet:","P.O.C. Umeh","Adeoti","Owonibi","Cheney-Coker","Satire leaders."],
["Ambassadors of Poverty criticises leaders who:","Represent impoverish people corruption greed abroad/home","Help poor","Farm","Teach","Political satire."],
["Homeless Not Hopeless poet:","Shola Owonibi","Jared Angira","Syl Cheney-Coker","Adeoti","Street child."],
["Homeless Not Hopeless persona likely:","Street homeless child/person resilient hope dignity","King","Soldier","Farmer rich","Poverty hope."],
["Myopia poet:","Syl Cheney-Coker Sierra Leone","Angira Kenya","Umeh","Owonibi","Short-sightedness metaphor."],
["Myopia theme leaders/people:","Short-sighted vision failure see future consequences","Eye disease medical only","Love blindness","Nature","Political metaphor."],
["Expelled poet:","Jared Angira Kenyan","Cheney-Coker","Adeoti","Umeh","Expulsion."],
["Expelled theme persona expelled from:","School / society alienation injustice identity search","Heaven","Home marriage","Country war only","Marginalisation."],
["Serenade traditional poem is:","Love song evening serenade praise beloved","Elegy death","War epic","Satire leaders","Traditional oral."],
["African poems common preoccupation:","Poverty corruption leadership social injustice resilience identity","Romantic nature only","Industrial London","Greek myth","Postcolonial society."],
["Persona voice Hard Lines likely speaks for:","Suffering ordinary people","Rich elite","Colonial governor","Children playing","Collective."],
["Ambassadors title ironic because ambassadors should represent nation positively but leaders represent:","Poverty shame corruption","Wealth progress","Culture pride","Peace","Irony satire."],
["Homeless not hopeless paradox contrast:","Material homelessness spiritual hope dignity","Rich despair","Blind sight","Death life","Oxymoron title."],
["Myopia literal defect vision metaphor for:","Lack foresight political moral blindness","Sharp insight","Love","Memory","Symbol."],
["Expelled imagery school/society suggests:","Exclusion punishment alienation","Graduation joy","Marriage","Harvest","Rejection."],
["Serenade diction imagery likely:","Romantic praise nature beauty beloved","Political corruption","Poverty statistics","War weapons","Love lyric."],
["African poetry devices frequent:","Imagery symbolism irony satire repetition proverb oral rhythm","Sonnet rhyme only","Blank verse only","No imagery","Aesthetic."],
["Socio-political relevance African poems expose:","Bad governance poverty inequality call change","Escape society","Praise colonialism","No moral","Literature society."]
]);

add("Non-African Poetry and Unseen Appreciation",[
["The Sun Rising poet:","John Donne metaphysical","Walter Raleigh","Langston Hughes","John Fletcher","Love poem."],
["Sun Rising speaker scolds sun for:","Disturbing lovers morning shining window","Setting","Eclipse","Heat farm","Apostrophe."],
["Donne lovers bedroom becomes:","Whole world universe centre love","Prison","Church","Market","Hyperbole conceit."],
["Metaphysical conceit elaborate comparison:","Intellectual surprising analogy lovers world sun","Simple simile","Rhyme","Ballad story","Donne."],
["The Soul's Errand poet:","Sir Walter Raleigh","Donne","Hughes","Fletcher","Soul messenger."],
["Soul's Errand speaker sends soul tell:","Court church world truth corruption mortality fearless","Lover beauty","Sun rise","Rivers ancestry","Satire."],
["Raleigh poem refrain soul errand message:","Tell truth spare not / it is my mind","Love forever","Homeless hope","Rivers deep","Courage."],
["Negro Speaks of Rivers poet:","Langston Hughes Harlem Renaissance","Donne","Raleigh","Fletcher","African American."],
["Hughes rivers Euphrates Congo Nile Mississippi symbolise:","Black history ancestry endurance civilisation suffering","Travel holiday","Fishing","British empire","Identity."],
["Refrain Hughes My soul has grown deep like:","Rivers","Oceans","Mountains","Night","Experience wisdom."],
["Upon an Honest Man's Fortune poet:","John Fletcher","Donne","Hughes","Raleigh","Fortune virtue."],
["Honest Man's Fortune theme virtue honesty amid:","Fortune adversity worldly success death integrity","Love sun","Rivers","Poverty leaders","Moral."],
["Unseen poetry appreciation first identify:","Persona subject theme tone","Author biography only","Rhyme only","Title memorise","Meaning."],
["Tone poem is poet/persona:","Attitude emotion voice angry joyful mournful","Reader mood only","Rhyme scheme","Setting","Diction reveals."],
["Diction choice words connotation creates:","Tone imagery meaning","Plot","Stage","Character","Language."],
["Structure poem stanza line length rhyme affects:","Pace emphasis meaning aesthetic","Author life","Theme only","Setting","Form."],
["Unseen prose extract determine narrator point view setting conflict:","Characterisation theme devices","Poet rhyme","Play act","Biography","Appreciation."],
["Unseen drama extract stage directions dialogue reveal:","Character conflict mood setting action","Stanza rhyme","Narrator omniscience","Essay argument","Performance."],
["Literary appreciation relate extract to life:","Social moral relevance human experience","Memorise author","Ignore context","Grammar only","Application."],
["Symbol in unseen passage interpret through:","Context repetition associations theme","Dictionary only","Title only","Author name","Evidence."]
]);

const notes={
"Drama: Types and Techniques":`<h3>Drama Types Techniques</h3><p>Tragedy serious downfall catharsis tragic flaw, comedy humour happy, tragicomedy mixed, melodrama exaggerated emotion, farce absurd physical. Techniques characterisation dialogue monologue soliloquy aside flashback mime costume music dance decor acts scenes chorus dramatic irony protagonist antagonist conflict theme plot socio-political context.</p>`,
"Prose: Types and Narrative Techniques":`<h3>Prose</h3><p>Fiction novel novella short story, non-fiction biography autobiography memoir. Point view first third limited omniscient, setting temporal spatial social, character round flat dynamic static, plot exposition conflict climax resolution, theme language style stream consciousness symbolism irony satire.</p>`,
"Poetry: Types and Devices":`<h3>Poetry</h3><p>Sonnet14 ode praise lyric emotion elegy mourning ballad narrative song panegyric praise epic heroic blank verse unrhymed iambic pentameter free verse. Devices structure stanza imagery rhyme rhythm metre diction persona alliteration assonance onomatopoeia refrain enjambment caesura symbolism.</p>`,
"General Literary Principles and Figures of Speech":`<h3>Literary Principles</h3><p>Simile metaphor personification hyperbole irony satire symbol allegory foreshadowing suspense paradox oxymoron euphemism metonymy synecdoche apostrophe allusion pun anaphora mood tone protagonist antagonist stream consciousness. Identify device quote evidence explain effect theme.</p>`,
"African Drama: Women of Owu":`<h3>Women of Owu Femi Osofisan</h3><p>Adaptation Euripides Trojan Women historical destruction Owu Yoruba wars. Captive women Erelu Afin Orisaye Lawumi chorus lament await slavery wives spoils, gods questioned, male pride ambition war, women children innocent suffering, slavery dehumanisation, songs dirges ritual African theatre, relevance civil war ethnic military leadership Nigeria, tragic anti-war no happy restoration.</p>`,
"Non-African Drama: The Tempest":`<h3>The Tempest Shakespeare</h3><p>Prospero exiled Duke Milan magician island Miranda Ariel spirit Caliban Sycorax son, Antonio Alonso usurpation shipwreck Ferdinand love, Gonzalo loyalty, Stephano Trinculo comic plot, Sebastian ambition. Themes power magic art revenge forgiveness reconciliation colonial dispossession language nature nurture innocence, romance tragicomedy epilogue audience release.</p>`,
"African Prose: A Woman in Her Prime":`<h3>A Woman in Her Prime Asare Konadu</h3><p>Pokuwaa Brenhoma Ghana Akan village childlessness marriages Kwadwo Fordwour Kofi Dodu death Yaw Boakye love hope. Motherhood fertility social value stigma patriarchy male factor ignored, Tano shrine rituals tradition family pressure farming festivals proverbs cultural realism, resilience identity love, title prime expected fulfilment irony.</p>`,
"African Prose: Purple Hibiscus":`<h3>Purple Hibiscus Chimamanda Ngozi Adichie</h3><p>Kambili first-person narrator Jaja Eugene abusive wealthy Catholic fanatic Mama Beatrice domestic violence, Aunty Ifeoma Nsukka freedom Father Amadi confidence Papa-Nnukwu traditional religion, purple hibiscus freedom uniqueness, Ade Coker press military, Mama poison Eugene Jaja prison sacrifice, themes religion hypocrisy patriarchy silence voice family political oppression hope.</p>`,
"Non-African Prose: The Old Man and the Sea":`<h3>The Old Man and the Sea Ernest Hemingway</h3><p>Santiago Cuban fisherman 84 days unlucky Manolin boy, hooks giant marlin Gulf Stream three-day struggle respect brother, cramped hands suffering DiMaggio lions youth, kills harpoon sharks blood eat flesh skeleton return. Endurance dignity man destroyed not defeated nature interdependence pride isolation minimalist iceberg style hope.</p>`,
"African Poetry: Prescribed Poems":`<h3>African Prescribed Poems</h3><p>Gbemisola Adeoti Hard Lines hardship poor, P.O.C. Umeh Ambassadors of Poverty satire corrupt leaders, Shola Owonibi Homeless Not Hopeless street dignity resilience, Syl Cheney-Coker Myopia political short-sightedness, Jared Angira Expelled exclusion alienation, Traditional Serenade love praise. Themes poverty governance injustice identity hope imagery irony symbolism satire repetition oral rhythm.</p>`,
"Non-African Poetry and Unseen Appreciation":`<h3>Non-African Poems Unseen</h3><p>John Donne Sun Rising lovers scold sun bedroom world metaphysical conceit, Walter Raleigh Soul's Errand soul tell court world truth corruption mortality, Langston Hughes Negro Speaks Rivers Euphrates Congo Nile Mississippi black ancestry deep soul, John Fletcher Upon Honest Man's Fortune virtue fortune adversity.</p><p>Unseen appreciation persona subject theme tone mood diction imagery structure rhyme rhythm devices evidence socio-political relevance life application drama prose poetry extracts.</p>`
};

registerSubject("Literature-in-English",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();