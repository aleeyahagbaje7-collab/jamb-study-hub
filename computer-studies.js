
(function(){
const questions=[];
function add(topic,rows){rows.forEach(function(r,i){let opts=[r[1],r[2],r[3],r[4]];const s=i%4;opts=opts.slice(s).concat(opts.slice(0,s));questions.push({topic:topic,q:r[0],o:opts,a:opts.indexOf(r[1]),e:r[5]||"",passage:""});});}

add("Evolution and Classification of Computers",[
["Abacus early counting beads arithmetic frame:","Slide rule logarithms Napier bones multiplication Pascaline adding Leibniz stepped reckoner","Jacquard loom punched card pattern Babbage Analytical Engine programmable","History."],
["Charles Babbage Analytical Engine mill store punched card:","Ada Lovelace first algorithm programmer notes Bernoulli numbers","Difference Engine tables polynomial","History."],
["Hollerith census machine punched card tabulation1890:","ENIAC1945 vacuum tube electronic general purpose EDVAC stored program von Neumann","UNIVAC I1951 first commercial computer census","20th century."],
["First generation1940s vacuum tube large heat unreliable machine language:","Second transistor1950s smaller assembly magnetic core tape","Third integrated circuit1960s OS keyboard monitor","Generations."],
["Fourth generation1970s microprocessor VLSI personal computer:","Fifth AI parallel processing natural language robotics quantum research","Moore law transistor doubling cost performance","Generations."],
["Classification size supercomputer mainframe minicomputer microcomputer:","Super weather nuclear simulation mainframe bank government transaction mini department","Micro PC laptop tablet smartphone wearable embedded","Size."],
["Personal computer desktop laptop tablet handheld server workstation:","Server provides service network workstation CAD engineering high performance","Wearable smartwatch embedded washing machine car controller","Types."],
["Digital computer discrete binary data general purpose:","Analog continuous physical quantity speedometer thermometer hybrid ECG petrol pump","Special purpose ATM calculator washing machine","Type purpose."],
["General purpose computer varied tasks software program:","Special purpose single dedicated function embedded control","Programmable stored instructions data memory","Purpose."],
["Computer characteristics speed accuracy storage reliability consistency:","Automation diligence versatility communication multimedia no intelligence GIGO","Limitation power dependency virus cost health","Characteristics."],
["Data raw facts information processed meaningful decision:","Input process output storage feedback IPO cycle","Garbage in garbage out accuracy data quality","Concept."],
["Hardware physical tangible component keyboard CPU monitor:","Software instruction program intangible OS application firmware","Peopleware user operator programmer analyst","Constituents."],
["Firmware software permanently ROM BIOS embedded device:","Middleware connects application OS database network service","Device driver hardware OS communication printer graphics","Software."],
["Embedded system dedicated function inside larger device:","Real time system immediate response airbag pacemaker industrial control","Batch payroll processing delayed group transaction","Systems."],
["Mainframe high volume transaction reliability virtualisation:","Supercomputer FLOPS parallel processor climate genomics cryptography","Cloud server virtual machine scalable resource","Classification."],
["Workstation high resolution graphics engineering CAD simulation:","Thin client network server processing minimal local storage","All-in-one desktop monitor component touchscreen","Types."],
["Quantum computer qubit superposition entanglement specialised problem:","Classical bit0/1 binary transistor logic gate","AI accelerator GPU tensor neural network","Emerging."],
["History Nigeria computer education NITDA ICT policy:","Mainframe university government bank1970s PC internet1990s mobile2000s","Digital economy fintech e-government broadband","Nigeria."],
["Inventor Pascal calculator1642 addition subtraction carry:","Leibniz multiplier1673 multiplication division square root","Burroughs adding machine1886 commercial accounting","Founders."],
["Stored program concept instructions data same memory von Neumann:","Fetch decode execute cycle CPU control unit program counter","Harvard architecture separate instruction data memory microcontroller","Architecture."]
]);

add("Hardware CPU Memory Input Output Storage",[
["CPU central processing unit brain executes instruction:","ALU arithmetic logic CU control registers cache clock bus","Motherboard circuit board connects component chipset socket slot","CPU."],
["ALU addition subtraction comparison AND OR logic:","Control unit fetch decode direct data signal timing","Register fast temporary storage inside CPU","Components."],
["Register PC program counter next instruction address:","MAR memory address MDR data CIR current instruction accumulator result","Stack pointer return address flag status condition","Registers."],
["Fetch decode execute instruction cycle clock pulse:","Bus data address control pathway width speed transfer","Cache SRAM fast frequently used instruction data locality","Operation."],
["RAM random access volatile working memory read write:","ROM read only non-volatile firmware BIOS boot instruction","Cache volatile SRAM DRAM main memory refresh capacitor","Memory."],
["Primary memory RAM ROM cache direct CPU fast:","Secondary storage HDD SSD USB optical permanent large slower","Virtual memory disk swap RAM extension paging","Storage hierarchy."],
["HDD magnetic platter spinning head mechanical capacity cheap:","SSD flash NAND no moving fast shock resistant expensive per GB","NVMe PCIe SSD interface SATA older connection","Storage."],
["Optical CD700MB DVD4.7GB Blu-ray25GB laser pit land:","USB flash drive portable EEPROM memory card SD phone camera","Magnetic tape backup archive sequential access","Media."],
["Storage unit bit binary digit byte8 bits nibble4:","KB1024 byte MB GB TB PB binary relationship","Word CPU data size32/64 bit bus register","Units."],
["2KB bytes calculation2048 byte bits16384:","1MB1024KB 1GB1024MB","1000 exact decimal marketing","Calculation."],
["Input device keyboard mouse scanner microphone camera:","Keyboard QWERTY function numeric cursor alphanumeric modifier Ctrl Alt","Mouse optical pointer click drag scroll GUI","Input."],
["Scanner OCR optical character recognition image text:","Barcode reader POS QR code webcam video biometric fingerprint face","Joystick game light pen stylus touchscreen digitizer tablet","Input."],
["Output monitor LCD LED OLED resolution refresh rate:","Printer inkjet spray laser toner dot matrix impact plotter large drawing","Speaker headphone projector Braille display actuator","Output."],
["Inkjet printer liquid ink photo colour nozzle clog:","Laser toner drum fuser fast text cost page dot matrix multipart carbon","Thermal receipt printer heat paper","Printers."],
["Monitor resolution1920x1080 pixel picture element aspect ratio:","GPU graphics processing parallel rendering video memory HDMI DisplayPort","Refresh rate Hz frame per second gaming","Display."],
["Peripheral external device input output storage communication:","Port USB HDMI Ethernet audio VGA serial parallel PS/2","Interface connection standard protocol plug driver","Peripherals."],
["Motherboard form factor ATX microATX expansion PCIe slot:","PSU power supply AC DC voltage rail UPS battery backup surge protector","Cooling fan heat sink thermal paste liquid airflow dust","Components."],
["Logic gate AND output1 both input1 OR either:","NOT inverter opposite NAND NOT AND NOR NOT OR XOR different","Truth table input output combination Boolean algebra","Logic."],
["XOR gate inputs different output1 comparator equality:","Half adder XOR sum AND carry full adder carry input","Multiplexer select input decoder encoder","Circuits."],
["Factors computer speed CPU clock core cache RAM bus:","Storage SSD software background process heat throttling network","Overclock increase clock heat instability warranty","Performance."]
]);

add("Software Operating System Utilities Translators",[
["System software manages hardware platform application run:","Operating system utility driver translator firmware middleware","Application software user task word spreadsheet browser game","Software."],
["Operating system resource manager interface hardware user:","Functions process memory file device security user interface boot error","Examples 【entity-Windows¦canonical_name=Windows】 Linux macOS 【entity-Android¦canonical_name=Android】 iOS Unix","OS."],
["GUI graphical user interface window icon menu pointer WIMP:","CLI command line text prompt precise script menu driven selection","Touch voice gesture natural interface accessibility","Interface."],
["Multitasking multiple process time sharing CPU scheduling:","Multiprocessing multiple CPU core parallel multithreading thread process","Real time OS deadline embedded aviation medical","OS types."],
["Single user single task DOS early PC:","Multiuser server account permission time sharing Unix Linux","Distributed OS network computer resource transparency","Types."],
["File management OS create copy move delete permission:","Memory management allocation paging virtual memory protection","Process scheduling ready running waiting terminated PCB","Functions."],
["Booting start computer POST BIOS UEFI load OS kernel:","Kernel core OS scheduler memory driver system call shell interface","Safe mode minimal driver troubleshoot startup","Boot."],
["Utility software antivirus backup compression disk cleanup defragment:","File manager archive ZIP PDF reader disk partition formatter diagnostic","System maintenance performance security recovery","Utility."],
["Translator convert programming language machine code:","Compiler whole program object code fast error list C Java bytecode","Interpreter line by line Python BASIC slow interactive","Translators."],
["Assembler assembly mnemonic opcode machine language:","Linker combine object library loader memory executable","Debugger breakpoint step variable inspect error","Tools."],
["Open source source code licence modify distribute Linux LibreOffice:","Proprietary closed source licence restriction 【entity-Microsoft¦canonical_name=Microsoft Teams】 Office 【entity-Adobe¦canonical_name=Adobe】","Freeware no cost closed shareware trial payment","Licence."],
["Off-the-shelf package ready made general market Office:","Bespoke custom software specific organisation requirement cost","In-house development internal IT control maintenance","Acquisition."],
["General purpose package word spreadsheet database presentation:","Specialist accounting payroll CAD statistical SPSS hospital banking","Integrated package Office suite common interface file exchange","Application."],
["Device driver printer graphics network hardware communication:","Plug and Play automatic detection driver installation USB","Driver update compatibility security signed","System."],
["Middleware database connectivity message queue API service:","API application programming interface rules software communication","Library reusable code function framework structure","Software."],
["Software version update patch bug security feature:","Upgrade major version backward compatibility file format","Beta testing pre-release user feedback bug","Lifecycle."],
["Licence EULA terms use copy install user device:","Piracy unauthorised copy copyright infringement BSA","Site licence organisation volume education subscription SaaS","Legal."],
["Cloud software SaaS browser subscription 【entity-Google Workspace¦canonical_name=Google Workspace】 Microsoft365:","On-premise local install server maintenance licence capital cost","Hybrid cloud local public integration","Delivery."],
["Mobile OS 【entity-Android¦canonical_name=Android】 Google open Linux kernel 【entity-Play Store¦canonical_name=Play Store】:","iOS 【entity-Apple¦canonical_name=Apple】 closed App Store iPadOS watchOS embedded RTOS","App permission location camera microphone privacy","Mobile."],
["Virtual machine hypervisor guest OS isolated host hardware:","Container Docker application dependency lightweight kernel share","Emulator mimic different hardware architecture game console","Virtualisation."]
]);

add("Data Representation Number Bases Digitisation",[
["Data type integer whole real decimal string text:","Boolean true false character char date multimedia image audio video","Array list record structure object class","Types."],
["Binary base2 digits0 1 computer transistor on off:","Decimal base10 octal base8 hexadecimal base16 0-9 A-F","Conversion place value power base","Number base."],
["Binary1011 decimal value11 8+2+1:","Decimal13 binary1101 divide2 remainder reverse","Hexadecimal2F decimal47 2x16+15","Conversion."],
["Hexadecimal F decimal15 binary1111 nibble:","FF255 byte maximum 00 minimum colour RGB FF0000 red","Memory address MAC IPv6 hexadecimal","Representation."],
["ASCII character code A65 a97 0 48 7bit128:","Unicode universal character emoji language UTF-8 variable byte","EBCDIC IBM mainframe character code","Encoding."],
["Bit binary digit byte8 character storage:","Word length CPU processing register bus data width","Parity bit error detection even odd checksum CRC","Coding."],
["Signed integer two complement negative binary arithmetic:","Floating point sign exponent mantissa scientific notation real number","Overflow result exceeds bit capacity carry","Representation."],
["Logic Boolean AND OR NOT truth table:","De Morgan NOT(A AND B)=NOT A OR NOT B","Boolean algebra simplification circuit gate cost","Logic."],
["Digitisation convert analogue physical digital binary:","Scanner OCR camera ADC analogue digital converter sampling quantisation","Manual heads-up tracing automatic vectorisation GIS map","Digitisation."],
["Image pixel resolution bitmap raster JPEG PNG GIF:","Vector graphic mathematical shape scale logo SVG CAD","Colour depth bit per pixel RGB24 true colour","Media."],
["Audio sampling rate44.1kHz bit depth16 MP3 WAV:","Video frame rate resolution codec MP4 compression H264","Lossy discard data small file lossless exact FLAC PNG","Formats."],
["File format extension .docx .xlsx .pptx .pdf .jpg:","Compression ZIP reduce size archive backup transmission","Metadata data about data author date GPS EXIF","Files."],
["Properties good information accuracy relevance timeliness completeness:","Reliability source bias consistency accessibility cost benefit","Data quality validation verification garbage in out","Information."],
["Data processing collect input validate sort calculate store output:","Batch transaction real time online processing POS ATM reservation","Manual mechanical electronic data processing EDP","Processing."],
["Validation check range type format presence length check digit:","Verification double entry proofread visual check source document","Error transcription transposition omission","Quality."],
["Sensor analogue temperature pressure light ADC digital:","Actuator motor relay heater output control feedback system","Data logger automatic recording weather scientific","Capture."],
["Barcode linear product number scanner POS inventory:","QR code two dimensional URL payment contact error correction","RFID radio tag inventory toll passport NFC payment","Identification."],
["Biometric fingerprint face iris voice unique characteristic:","False acceptance rejection enrolment template privacy spoofing","Authentication something know have are","Security data."],
["Compression lossy JPEG MP3 smaller quality loss:","Lossless ZIP PNG FLAC exact reconstruction algorithm dictionary","Streaming buffer adaptive bitrate network speed","Media."],
["Database data structured table record field query:","Big data volume velocity variety veracity analytics cloud","Data mining pattern machine learning prediction","Data."]
]);

add("Application Packages Word Spreadsheet Database Presentation",[
["Word processing create edit format save print document:","【entity-Microsoft¦canonical_name=Microsoft Teams】 Word 【entity-Google Docs¦canonical_name=Google Workspace】 LibreOffice Writer WordPerfect","Features spellcheck mail merge table image header footer style","Word."],
["Word formatting font size bold italic underline alignment justify:","Paragraph line spacing indent bullet numbering page margin orientation section","Find replace Ctrl H copy Ctrl C paste V undo Z","Operations."],
["Mail merge main document data source recipient letter label:","Table row column cell merge split formula sort","Header footer page number footnote endnote citation bibliography","Word."],
["Spreadsheet row column cell grid calculation Excel Sheets:","Formula =SUM A1:A10 average MAX MIN IF COUNT VLOOKUP XLOOKUP","Cell reference relative absolute $A$1 mixed","Spreadsheet."],
["Spreadsheet chart bar column line pie scatter trend:","Function predefined formula argument syntax error #DIV/0 #VALUE","Data sort filter pivot table conditional formatting validation","Excel."],
["Workbook worksheet sheet tab cell address A1 column row:","Range A1:B5 contiguous selection print area freeze pane","Goal seek what-if scenario solver optimisation","Spreadsheet."],
["Database organised collection related data table record field:","DBMS Access MySQL Oracle SQL Server create query form report","Primary key unique identifier foreign key relationship","Database."],
["Database table row record column field attribute data type:","Query select criteria SQL SELECT FROM WHERE ORDER BY","Form input interface report formatted output print","Access."],
["Database normalisation reduce redundancy anomaly table design:","One-to-many relationship customer order referential integrity cascade","Index speed search primary unique composite","Design."],
["Presentation PowerPoint slide text image chart animation transition:","Slide master theme layout speaker notes handout presenter view","Design rule contrast font size bullet concise visual","Presentation."],
["Graphics package Photoshop raster GIMP Canva design:","Vector Illustrator CorelDRAW logo illustration scalable","CAD AutoCAD engineering architecture 3D model","Graphics."],
["Desktop publishing layout magazine brochure InDesign Publisher:","Accounting Sage QuickBooks payroll inventory tax report","Statistical SPSS R analysis survey research","Specialist."],
["Browser Chrome Edge Firefox web page HTML rendering:","Search engine Google Bing index query keyword operator","Email client Outlook Thunderbird attachment folder filter","Internet package."],
["PDF portable document format fixed layout Adobe Reader:","Create export print sign annotate form fill security password","OCR scanned PDF searchable text","Document."],
["Keyboard shortcut Ctrl S save Ctrl P print Ctrl A select all:","Ctrl X cut Ctrl C copy Ctrl V paste Ctrl Z undo Ctrl Y redo","Alt Tab switch window Windows D desktop","Shortcuts."],
["File saving Save As name location format version:","AutoSave cloud OneDrive 【entity-Google Drive¦canonical_name=Google Workspace】 version history recovery","Print preview page setup orientation margin scale duplex","Operations."],
["Accessibility screen reader magnifier speech recognition captions:","Alt text image heading structure colour contrast keyboard navigation","Inclusive design disability user interface","Packages."],
["Collaboration comment track changes suggestion sharing permission:","Real time co-authoring cloud document version conflict","Export import compatibility format conversion","Collaboration."],
["Macro automate repetitive task VBA script security risk:","Template predesigned document style placeholder consistent","Wizard step guide chart mail merge database","Automation."],
["Application areas office education publishing journalism business:","Hospital eHospital banking core system government Remita school management","Package selection cost training compatibility support hardware","Uses."]
]);

add("Managing Files Maintenance Safety and Security",[
["File named collection data storage extension type:","Folder directory organise hierarchy path C Users Documents file","File name rules invalid character slash colon asterisk","Files."],
["File operation create open save copy move rename delete:","Search sort filter property size date type permission attribute read-only hidden","Recycle Bin deleted restore permanent Shift Delete","Management."],
["Backup copy data recovery external cloud version 3-2-1 rule:","Full incremental differential backup schedule test restore","Archive long term inactive record retention legal","Backup."],
["Computer maintenance cleaning dust ventilation cable inspection:","Software update antivirus disk cleanup defragment HDD not SSD trim","Preventive corrective adaptive perfective maintenance","Maintenance."],
["Safety ergonomic posture chair monitor eye level break20-20-20:","RSI repetitive strain wrist keyboard mouse lighting glare","Electrical shock liquid cable overload surge UPS earthing","Health safety."],
["Malware virus worm Trojan ransomware spyware adware:","Antivirus signature heuristic quarantine update scan firewall","Phishing fake email link credential social engineering","Security."],
["Password strong length unique passphrase manager MFA two factor:","Biometric fingerprint face PIN OTP authenticator app","Never share password reuse personal information dictionary","Authentication."],
["Firewall monitor network traffic rule allow block port:","Encryption scramble data key AES RSA HTTPS VPN tunnel","Access control permission least privilege user group admin","Security."],
["Cybercrime hacking identity theft fraud cyberbullying stalking:","Nigeria Cybercrimes Act2015 amended2024 offence penalty","Report evidence preserve screenshot platform police 【entity-EFCC¦canonical_name=EFCC】","Law."],
["Data protection Nigeria Data Protection Act2023 NDPC:","Personal data consent purpose limitation security breach notification right access erasure","Privacy policy cookie tracking location permission","Privacy."],
["Software piracy copyright licence crack keygen malware risk:","Open source licence GPL 【entity-MIT¦canonical_name=MIT】 attribution share alike","Plagiarism academic work citation reference originality","Ethics."],
["Computer virus self replicate host file boot sector macro:","Worm network self spread Trojan disguise legitimate ransomware encrypt demand","Rootkit hide privilege keylogger record keystroke","Malware."],
["Social engineering manipulation trust urgency authority fear:","Phishing spear phishing whaling vishing voice smishing SMS","Verify sender domain link hover unexpected attachment","Threat."],
["Public Wi-Fi risk interception VPN HTTPS avoid banking:","Device lock screen update app permission Bluetooth NFC disable","Lost phone Find My remote wipe IMEI SIM lock","Mobile safety."],
["Ergonomic workstation feet flat back support elbow90:","Monitor arm length top eye level document holder headset","Break stretch hydration sleep eye strain headache","Health."],
["Environmental e-waste toxic lead mercury recycling disposal:","Energy saving sleep shutdown power setting carbon footprint green computing","Refurbish donate reuse component harvest","Environment."],
["Troubleshooting identify problem theory test plan implement document:","Power cable restart update driver safe mode event log backup","Hardware diagnostic POST beep memory test disk SMART","Support."],
["Disk formatting prepare file system NTFS FAT32 exFAT:","Partition divide storage logical drive letter mount point","Fragmentation HDD scattered file defragment SSD wear levelling","Storage."],
["Cloud storage OneDrive 【entity-Google Drive¦canonical_name=Google Workspace】 【entity-Dropbox¦canonical_name=Dropbox】 sync share:","Risk account compromise internet dependency provider privacy jurisdiction","Local NAS network attached storage home backup","Storage."],
["Digital footprint post comment search location permanent record:","Online reputation employer school admission screenshot context","Think before post privacy setting audience tag","Ethics."]
]);

add("ICT Internet Networks and Online Skills",[
["ICT information communication technology computer network media:","Telecommunication phone radio television satellite internet mobile broadband","Application education health banking government agriculture commerce","ICT."],
["Network connected computer share resource communication:","LAN local building WAN wide geographic MAN city PAN personal Bluetooth","Client server peer-to-peer topology bus star ring mesh","Networks."],
["Topology star central switch failure cable node:","Bus backbone terminator collision ring token passing mesh redundant route","Hybrid combination topology scalability cost","Topology."],
["Network device modem router switch hub access point repeater:","NIC network interface card MAC address Ethernet Wi-Fi adapter","Gateway protocol conversion firewall security proxy cache","Devices."],
["Internet global network TCP IP packet routing web email:","WWW web page HTTP HTTPS URL browser server hyperlink HTML","ISP internet service provider broadband fibre DSL satellite mobile","Internet."],
["IP address logical network device IPv4 32bit IPv6 128bit:","DNS domain name translate IP google.com server record","DHCP automatic IP configuration gateway subnet mask","Protocol."],
["Protocol rule communication TCP reliable UDP fast streaming:","HTTP web FTP file SMTP email POP3 IMAP receive DNS name","OSI model seven layer physical data network transport session presentation application","Protocols."],
["URL uniform resource locator protocol domain path file:","https secure TLS encryption certificate padlock domain validation","Hyperlink anchor page bookmark tab history cache cookie","Web."],
["Search engine crawler index ranking algorithm keyword query:","Boolean AND OR NOT quote exact phrase site filter filetype","Evaluate source author date evidence bias domain","Search."],
["Email electronic mail address username domain @ server:","To Cc Bcc subject attachment signature spam junk phishing","SMTP send IMAP sync folder POP download","Email."],
["Online communication chat video conference 【entity-Zoom¦canonical_name=Zoom】 【entity-Teams¦canonical_name=Microsoft Teams】 Meet:","Social media Facebook Instagram X TikTok WhatsApp community","Netiquette respect privacy capital shouting flaming spam","Communication."],
["E-learning LMS Moodle 【entity-Google Classroom¦canonical_name=Google Workspace】 virtual class MOOC:","E-commerce online buying payment delivery Jumia Konga 【entity-Amazon¦canonical_name=Amazon】","E-banking transfer USSD mobile app ATM POS token","Applications."],
["Cloud computing on demand server storage software internet:","IaaS infrastructure PaaS platform SaaS software deployment public private hybrid","Advantage scalability cost access risk security dependency","Cloud."],
["Bandwidth data transfer rate bps Mbps latency delay:","Broadband high speed always on fibre optic light signal","Wireless Wi-Fi radio 2.4 5GHz Bluetooth short range NFC","Transmission."],
["Transmission media twisted pair coaxial fibre optic wireless:","Fibre high bandwidth low attenuation electromagnetic interference immune","Satellite remote area latency VSAT Starlink LEO","Media."],
["Network security WPA3 Wi-Fi password SSID encryption:","VPN virtual private network tunnel remote access encryption","Intrusion detection prevention IDS IPS SIEM log","Security."],
["Website HTML structure CSS style JavaScript behaviour:","Web server hosting domain registrar DNS record SSL certificate","Responsive design mobile tablet desktop accessibility SEO","Web development."],
["Online resource e-book journal database video tutorial OER:","Open educational resource licence Creative Commons attribution","Digital library catalogue repository archive DOI","Resources."],
["Digital divide access device internet skill income geography:","Inclusion rural broadband affordable device literacy language disability","ICT policy NITDA NCC USPF infrastructure","Society."],
["IoT internet things sensor device smart home agriculture:","5G high speed low latency massive device mobile network","Edge computing process near source reduce latency bandwidth","Emerging ICT."]
]);

add("Problem Solving Programming and Algorithms",[
["Problem solving define analyse design algorithm code test debug:","Algorithm finite step instruction unambiguous input output termination","Flowchart symbol oval start parallelogram input rectangle process diamond decision","Algorithm."],
["Pseudocode plain language structured BEGIN INPUT PROCESS OUTPUT END:","Sequence selection IF THEN ELSE iteration WHILE FOR REPEAT loop","Variable named storage constant fixed value assignment =","Design."],
["Programming language instruction computer syntax semantics:","Low level machine assembly hardware specific high level Python Java C readable","Translator compiler interpreter assembler machine code","Languages."],
["Data type integer float string boolean char array:","Operator arithmetic + - * / % comparison == != logical AND OR NOT","Expression value statement instruction block indentation brace","Programming."],
["Control structure sequence selection iteration repetition:","IF condition THEN ELSE nested switch case multiple choice","FOR counted loop WHILE condition pre-test DO WHILE post-test","Control."],
["Array indexed collection same type element position0:","String character sequence length substring concatenation index","List Python dynamic dictionary key value tuple immutable","Data structure."],
["Function reusable named block parameter argument return:","Procedure subroutine no return value scope local global variable","Recursion function calls itself base case stack overflow","Modular."],
["Debugging find fix error syntax runtime logic:","Syntax grammar compile runtime crash division zero logic wrong result","Test data normal boundary invalid expected actual trace table","Testing."],
["Dry run trace table variable value step algorithm:","Desk check manual simulation input output condition loop","Validation input range type presence user prompt","Testing."],
["Flowchart decision diamond yes no branch loop arrow:","Connector circle off-page document predefined process subroutine","Start stop terminator input output parallelogram","Symbols."],
["Algorithm efficiency time space complexity Big O notation:","Linear search sequential binary search sorted half divide","Bubble sort swap adjacent selection insertion quick merge sort","Algorithms."],
["Binary search sorted list middle compare halve range:","Linear search unsorted each element simple small data","Sorting arrange ascending descending key record","Search sort."],
["Programming paradigm procedural object oriented functional event driven:","OOP class object encapsulation inheritance polymorphism abstraction","Java C++ Python object method attribute constructor","Paradigm."],
["HTML markup structure tag element attribute hyperlink image:","CSS selector property value colour font layout flex grid","JavaScript variable function event DOM interactive web","Web programming."],
["BASIC beginner language PRINT INPUT LET IF GOTO:","Pascal structured BEGIN END procedure strong type education","C system programming pointer memory Unix operating system","Languages."],
["Python indentation readable interpreter library data science AI:","Java platform independent JVM bytecode object oriented Android legacy","JavaScript browser Node server full stack web","Modern."],
["Database programming SQL query table insert update delete:","CRUD create read update delete application data operation","API JSON data exchange REST HTTP method GET POST","Development."],
["Software development lifecycle requirement design implementation testing deployment:","Waterfall sequential Agile iterative Scrum sprint user feedback","Maintenance bug fix enhancement adaptation environment","SDLC."],
["Version control Git repository commit branch merge GitHub:","Collaboration pull request code review issue conflict resolution","Backup history revert blame author change","Tools."],
["Computational thinking decomposition pattern abstraction algorithm:","Decomposition break problem pattern similarity abstraction ignore detail","Automation solution repeat computer human","Skills."]
]);

add("AI Robotics Ethics Careers and Emerging Technology",[
["Artificial intelligence machine simulate human intelligence learning reasoning:","Machine learning data pattern prediction deep learning neural network layers","Narrow AI specific task general AI hypothetical human level","AI."],
["AI application chatbot recommendation face recognition translation:","Expert system knowledge base inference engine rule diagnosis","Natural language processing text speech sentiment generation LLM","Applications."],
["Robot programmable machine sense decide act actuator:","Sensor camera ultrasonic infrared motor servo gripper end effector","Industrial robot welding assembly warehouse surgical drone autonomous vehicle","Robotics."],
["Robotics component controller power sensor actuator program:","Degrees freedom movement joint Cartesian SCARA articulated arm","Safety cage collaborative cobot human robot interaction","Robotics."],
["Automation machine perform task reduce human labour:","Advantage speed consistency danger disadvantage job displacement cost skill","Augmentation human AI collaboration productivity","Impact."],
["AI ethics bias data discrimination transparency accountability:","Privacy surveillance deepfake misinformation copyright training data","Human oversight explainability regulation safety alignment","Ethics."],
["Computer ethics right wrong technology use privacy property:","ACM code public interest honesty competence confidentiality conflict","Digital citizenship respect law safety empathy responsibility","Ethics."],
["Human issue health eye strain RSI obesity addiction sleep:","Social isolation cyberbullying misinformation echo chamber polarisation","Job change reskilling digital literacy inclusion accessibility","Issues."],
["Career programmer software engineer web developer data analyst:","Network administrator cybersecurity analyst database administrator systems analyst","UI UX designer QA tester DevOps cloud architect AI engineer","Careers."],
["IT support technician help desk hardware software troubleshooting:","Project manager requirement budget team risk stakeholder delivery","Technical writer documentation manual tutorial API guide","Careers."],
["Qualification computer science degree certification CompTIA Cisco Microsoft:","Portfolio project GitHub internship soft skill communication teamwork","Professional body NCS Nigeria Computer Society CPN regulation","Career path."],
["Emerging blockchain distributed ledger block hash consensus:","Cryptocurrency Bitcoin Ethereum wallet private key volatility fraud","Smart contract self executing code agreement Ethereum","Technology."],
["Virtual reality immersive headset simulated environment gaming training:","Augmented reality overlay digital real world phone filter glasses","Mixed reality interaction physical digital object","XR."],
["3D printing additive manufacturing layer filament resin prototype:","Bioprinting tissue organ research material limitation ethics","CNC subtractive machining cutting material precision","Manufacturing."],
["Biotechnology bioinformatics genome sequence data drug discovery:","Nanotechnology nanoscale material medicine electronics environment risk","Quantum computing qubit cryptography optimisation simulation","Emerging."],
["Smart city sensor traffic waste energy water governance:","Smart agriculture soil moisture drone weather precision irrigation yield","Telemedicine remote consultation wearable health record AI diagnosis","Applications."],
["Digital economy fintech e-commerce remote work gig platform:","Nigeria startup Flutterwave Paystack Andela talent technology hub Yaba","Policy NITDA startup act broadband data protection","Nigeria."],
["Green computing energy efficient device e-waste recycling cloud:","Carbon footprint data centre cooling renewable energy PUE","Circular economy repair reuse refurbish modular design","Environment."],
["Future skill critical thinking creativity collaboration adaptability:","Lifelong learning online course certification mentorship practice project","AI literacy prompt evaluate output verify source bias","Skills."],
["Technology impact education access personalised learning assessment:","Health diagnosis record telemedicine finance inclusion agriculture weather market","Risk inequality privacy job security misinformation dependency","Evaluation."]
]);

const notes={
"Evolution and Classification of Computers":`<h3>Evolution Classification</h3><p>Abacus slide rule Napier Pascal Leibniz Jacquard Babbage Ada Hollerith ENIAC EDVAC UNIVAC. Generations vacuum tube transistor integrated circuit microprocessor AI. Size super mainframe mini micro, type digital analog hybrid, purpose general special, PC laptop tablet server workstation wearable embedded. Characteristics speed accuracy storage reliability, data information IPO hardware software peopleware firmware.</p>`,
"Hardware CPU Memory Input Output Storage":`<h3>Hardware CPU Memory</h3><p>CPU ALU control register PC MAR MDR CIR accumulator fetch decode execute bus cache clock. RAM volatile ROM firmware primary secondary HDD SSD NVMe optical USB tape unit bit byte KB MB GB. Input keyboard mouse scanner camera biometric, output monitor printer inkjet laser speaker plotter GPU, motherboard PSU UPS port logic AND OR NOT NAND NOR XOR adder.</p>`,
"Software Operating System Utilities Translators":`<h3>Software OS Translators</h3><p>System application software OS Windows Linux Android iOS GUI CLI multitasking process memory file device security boot BIOS UEFI kernel. Utility antivirus backup compression defragment driver middleware API. Compiler interpreter assembler linker debugger open source proprietary off shelf bespoke general specialist cloud SaaS virtual machine container.</p>`,
"Data Representation Number Bases Digitisation":`<h3>Data Representation</h3><p>Data information quality type integer real string boolean multimedia binary decimal octal hexadecimal conversion ASCII Unicode parity two complement floating point Boolean logic digitisation ADC scanner OCR image pixel vector audio sampling video codec file format compression validation sensor barcode QR RFID biometric database big data.</p>`,
"Application Packages Word Spreadsheet Database Presentation":`<h3>Application Packages</h3><p>Word processing format mail merge table header spellcheck, spreadsheet cell formula SUM IF chart pivot absolute reference, database table record field primary foreign key SQL query form report normalisation, presentation slide master animation, graphics Photoshop vector CAD desktop publishing accounting statistics browser PDF shortcut collaboration accessibility macro template.</p>`,
"Managing Files Maintenance Safety and Security":`<h3>Files Maintenance Security</h3><p>File folder path operation backup 3-2-1 archive maintenance cleaning update antivirus ergonomic posture RSI electrical safety malware virus worm Trojan ransomware phishing password MFA firewall encryption cybercrime Nigeria Cybercrimes Data Protection Act piracy social engineering public Wi-Fi e-waste troubleshooting formatting cloud digital footprint.</p>`,
"ICT Internet Networks and Online Skills":`<h3>ICT Internet Networks</h3><p>LAN WAN MAN PAN topology star bus ring mesh modem router switch NIC MAC internet TCP IP WWW URL ISP DNS DHCP protocol HTTP FTP SMTP OSI search engine email video social e-learning e-commerce e-banking cloud bandwidth fibre wireless WPA3 VPN website HTML CSS JavaScript OER digital divide IoT 5G.</p>`,
"Problem Solving Programming and Algorithms":`<h3>Problem Solving Programming</h3><p>Algorithm flowchart pseudocode sequence selection iteration variable constant data type operator array string function recursion debugging syntax runtime logic test trace binary linear search sorting Big O paradigm OOP HTML CSS JavaScript BASIC Pascal C Python Java SQL CRUD SDLC Agile Git computational thinking decomposition abstraction.</p>`,
"AI Robotics Ethics Careers and Emerging Technology":`<h3>AI Robotics Ethics Careers</h3><p>AI machine deep learning neural network chatbot expert system NLP robot sensor actuator industrial cobot automation bias privacy deepfake ethics health addiction career programmer analyst cybersecurity database UX DevOps qualification NCS blockchain VR AR 3D printing bioinformatics nanotechnology quantum smart city fintech green computing future skill.</p>`
};

registerSubject("Computer Studies",{
 topics:Object.keys(notes),
 notes:notes,
 questions:questions
});
})();