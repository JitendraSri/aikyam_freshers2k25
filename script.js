document.addEventListener('DOMContentLoaded', () => {
    // Initialize countdown timer
    initCountdownTimer();
    
    // Get form and elements
    const form = document.getElementById('certificateForm');
    const rollNoInput = document.getElementById('rollNo');
    const canvas = document.getElementById('certificateCanvas');
    const downloadLink = document.getElementById('downloadLink');
    const certificateResult = document.getElementById('certificateResult');
    const notRegisteredMessage = document.getElementById('notRegisteredMessage');
    
    // Canvas and context are only required on the certificate page.
    // Do NOT early return if canvas is missing; we still handle redirects from index.html
    const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    
// --- STUDENT DATA SORTED BY ROLL NUMBER ---
// Lazy initializer to avoid heavy object allocation on pages that don't need it immediately
function getStudentsData() {
    if (window.__studentsData) return window.__studentsData;
    window.__studentsData = {
        "008/CAI/2025": "MANDALAPU DEEPAK SAI",
        "010/CAI/2025": "JAVVADI HEMA HASINI NAGA DURGA",
        "014/CAI/2025": "RUDRAPAKA TANMAYA NAGA KRISHNA DATTA UMA MAHESH",
        "018/CAI/2025": "THALAM SNEHITHA",
        "023/CAI/2025": "TURUBILLI JOSHNA PRIYA",
        "025/CAI/2025": "MALLIDI RAJA REDDY",
        "030/CAI/2025": "AVULA REKHA SRUJANA",
        "032/CAI/2025": "PUTTA DEVENDAR SRI MANI VENKAT",
        "033/CAI/2025": "CHOWTUPALLI BHAVYA VEERA MANASA",
        "034/CAI/2025": "ARUGOLLU PRAVALIKA PRIYA",
        "039/CAI/2025": "PRASADI GNANA DEEPIKA",
        "040/CAI/2025": "KUPPILA SAI CHAITANYA",
        "042/CAI/2025": "KONAGALA LEELA PALLAVI",
        "043/CAI/2025": "NALLA REKHA",
        "044/CAI/2025": "BEMINENI VANITHA",
        "045/CAI/2025": "JUJJUVARAPU SAI GANESH",
        "046/CAI/2025": "KAMISETTI GAYATHRI PRASANNA KUMARI",
        "047/CAI/2025": "DUVVAPU MOHAN DURGA VINAY",
        "050/CAI/2025": "MUDDALA VENKATA HANU RAM",
        "051/CAI/2025": "AAKULA CHANDRA LEKHA",
        "055/CAI/2025": "ATRU SURYA VENKATA SATYA SANTOSH",
        "058/CAI/2025": "SINGULURI LAKSHMI PRASANNA",
        "059/CAI/2025": "UMMIDI JAYA CHAITANYA SAI",
        "066/CAI/2025": "SUNKARI SRAVANI",
        "072/CAI/2025": "MALLULA CHANDRA MOUNI PRIYANKA",
        "075/CAI/2025": "KOTHAPALLI SIRISHMA DEVI",
        "079/CAI/2025": "RAMISETTI NAGA AKSHAYA",
        "081/CAI/2025": "CHITTURI JHANSI LAKSHMI",
        "082/CAI/2025": "VALLURI VENKATA JASWANTH",
        "083/CAI/2025": "MORA JANAVI",
        "085/CAI/2025": "AISETTI KANAKA DURGA",
        "088/CAI/2025": "VANAMA BHARGAVA SAI",
        "093/CAI/2025": "THOKALA KRISHNA KIREETI",
        "098/CAI/2025": "SUDA RAKESH",
        "099/CAI/2025": "LALAM BALA BHARATHI",
        "101/CAI/2025": "MUNAKALA RAMYA SRI",
        "107/CAI/2025": "BALE SWETHA",
        "108/CAI/2025": "PAREPALLI JOGI NAGA HARSHA",
        "110/CAI/2025": "PEDDINTI HARSHITHA",
        "114/CAI/2025": "VEERAMALLU KOTA SATYA VIDYA DHARANI",
        "115/CAI/2025": "DIGUMALLA DURGA MADHURI",
        "120/CAI/2025": "THOTA TEJA SUBRAHMANYA SAI CHARAN",
        "121/CAI/2025": "THOTA HARIKA",
        "122/CAI/2025": "CHUKKALA AKSHAYA",
        "127/CAI/2025": "CHILAPARTHI ABHISHEIK",
        "135/CAI/2025": "DANGETI SIRI NAGA MRUDULA",
        "137/CAI/2025": "JONNA RENUSHA",
        "139/CAI/2025": "TAKASI KALYANI",
        "142/CAI/2025": "GEDDAPU SWARNA RISHI",
        "146/CAI/2025": "NAGALLA LAKSHMI DHANU SRI",
        "147/CAI/2025": "PYLA GOWRI GREESHMANTH",
        "152/CAI/2025": "PADALA SAI VEER SATWIK REDDY",
        "154/CAI/2025": "CHAKKA HEMA SAI LAKSHMI VYSHNAVI",
        "155/CAI/2025": "KASETTI CHARAN KRISHNA",
        "168/CAI/2025": "KAGITHA BHARGAVI VENKATA NARASA VENI",
        "174/CAI/2025": "MANNE BINDU MADHURI",
        "177/CAI/2025": "THOTA VENKATA SAHITHI",
        "180/CAI/2025": "MANIKALA BHAVYA SAI SRI",
        "181/CAI/2025": "PAREPALLI LOKESH",
        "185/CAI/2025": "BUDDANA SAMHITHA",
        "186/CAI/2025": "CHALLA PRIYADEEPIKA",
        "191/CAI/2025": "MUDDANA PRAVALLIKA",
        "193/CAI/2025": "CHEBROLU TARUNIMA",
        "198/CAI/2025": "KAMISETTI MOUYASRI",
        "214/CAI/2025": "NALLURI RAMA PRASANNA AJAY",
        "216/CAI/2025": "SAJJAPURAPU JYOTHIKA DURGA",
        "009/CAI/2025": "CHITROTU NAGA VENKATA SUMA",
        "012/CAI/2025": "VANKAYALA PAVANA SRI NAINA",
        "013/CAI/2025": "BANDARU KHYATHI SRI",
        "016/CAI/2025": "SAYYAPUREDDY SESHA CHANDRIKA",
        "035/CAI/2025": "MANDA KEERTHANA",
        "036/CAI/2025": "MEDIDI MANIKANTA",
        "037/CAI/2025": "YANDAMURI HARSHA",
        "038/CAI/2025": "MAMIDISETTI MOHANA MANJUSHA",
        "041/CAI/2025": "VALLURI HEMA HARSHITHA",
        "049/CAI/2025": "MADICHARLA GEETHA MADHURI",
        "052/CAI/2025": "PINDI SIVANI",
        "054/CAI/2025": "THOTA NAVYA SRI",
        "065/CAI/2025": "GOLUGURI DURGA GANESH NARASIMHA REDDY",
        "067/CAI/2025": "VANAPALLI MOUNIKA SRILAKSHMI",
        "070/CAI/2025": "VEERAMALLU GEETHA NANDINI",
        "076/CAI/2025": "GANJI PRIYA NANDINI",
        "077/CAI/2025": "THOTA SUPRIYA",
        "080/CAI/2025": "PALLAPOTHU NAGA CHETANA VARSHINI",
        "084/CAI/2025": "PADALA CHANAKYA PADDAYYA PRANITH",
        "086/CAI/2025": "KOLA RAM CHARAN",
        "090/CAI/2025": "MALLAPUREDDY LAKSHMI NARAYANA",
        "092/CAI/2025": "VANKADARU PRIYANKA",
        "096/CAI/2025": "NALLA HARIKA CHANDRA",
        "103/CAI/2025": "PYLA AMRUTHA",
        "104/CAI/2025": "AIREDDY VARA DURGA PRAVEEN",
        "109/CAI/2025": "THOTA VENKATA SAI KUMAR",
        "116/CAI/2025": "ALUGOLU JAGADEEP",
        "117/CAI/2025": "JONNALAGADDA CHANDANA",
        "118/CAI/2025": "DULAM SIVA SURYA BHASKAR",
        "119/CAI/2025": "KATHIRI SIVA NAGA LAKSHMI SOWJANYA",
        "123/CAI/2025": "KETALI AKHIL",
        "124/CAI/2025": "KALLAKURI MANI KUMAR",
        "128/CAI/2025": "TADELA RENUKA SIVA SAI",
        "133/CAI/2025": "KOTTAPALLI VENKATA SATYA HARSHITA",
        "136/CAI/2025": "BANKURI DURGA SURESH",
        "145/CAI/2025": "PODURI LAKHITHA",
        "150/CAI/2025": "GOLTHI MIDULA NAGA",
        "153/CAI/2025": "VEERAMALLA PADMA JAHNAVI",
        "156/CAI/2025": "PUTTA DEEPTHI SUVARNA",
        "157/CAI/2025": "VEERLA MOHITH NARAYANA",
        "159/CAI/2025": "JATTIBOINA SUCHITRA",
        "160/CAI/2025": "KAKITHA SATYA VENKATA BHAVANI",
        "163/CAI/2025": "DATTU GREESHMA",
        "164/CAI/2025": "KASANI SUDEEPTHI",
        "167/CAI/2025": "JUTTIGA BHAVYA SRI",
        "170/CAI/2025": "KOMATI SRI LAKSHMI",
        "176/CAI/2025": "JAKKAMSETTI NAVYASRI",
        "178/CAI/2025": "VAIKUNTA SAI POLA SRI",
        "179/CAI/2025": "MOHAMMED AFREEN BHANU",
        "183/CAI/2025": "ATTILI GEETHA SUSMITHA",
        "184/CAI/2025": "YANDRAPU NIHATHI LAKSHMISRI",
        "187/CAI/2025": "GOTHAM CHANDANA",
        "188/CAI/2025": "DARLA MOHANA SAILU",
        "192/CAI/2025": "CHEGONDI KRISHNA SRAVYA",
        "194/CAI/2025": "BODDIREDDY YASWANTH KUMAR",
        "196/CAI/2025": "VELAGALA SRI SAI JANAKI",
        "197/CAI/2025": "ATTILI VENKATA BHAVATH",
        "201/CAI/2025": "MUPPIDI VIKAS PRAJWAL",
        "203/CAI/2025": "GEDELA JEEVAN KUMAR",
        "204/CAI/2025": "PASUPULETI MANOHAR",
        "205/CAI/2025": "AKULA YEDUKONDALU",
        "217/CAI/2025": "NANDINA DINESH VEERA VENKATA CHANDRAMOULI",
        "218/CAI/2025": "KADALI LOKESH",
        "219/CAI/2025": "MEKA PRAVEEN",
        "220/CAI/2025": "PASUPULETI RAJESH",
        "221/CAI/2025": "DAMPANABOINA PAVANI",
        "001/CAI/2025": "NIMMAKAYALA BINDU SRI DEEPTHI",
        "002/CAI/2025": "PADALA MANIKANTA REDDY",
        "003/CAI/2025": "PULAMOLU PRABHU KUMAR",
        "004/CAI/2025": "DAKARAPU BINDHU MADHURI",
        "005/CAI/2025": "TAMARADA NIKHILA",
        "006/CAI/2025": "GANGISETTI SWETHA SRUJANA SRI",
        "007/CAI/2025": "KANKIPATI SAI JAYANTH",
        "011/CAI/2025": "NULAKANI VENKATA PAVAN KUMAR",
        "015/CAI/2025": "RUDRAPAKA BHUMIKA PHANI RATHNAM",
        "017/CAI/2025": "KODAVATI BALA VENKATA SAI",
        "019/CAI/2025": "ALLURI MAHITHA",
        "020/CAI/2025": "GRANDHI CHIRU SATISH KUMAR",
        "021/CAI/2025": "CHINTALAPUDI THANMAYAE",
        "022/CAI/2025": "NARAYANA VIJAYA HARIKA",
        "024/CAI/2025": "KOPPULA MADHU SRIKARI",
        "026/CAI/2025": "DASARI EEKSHANA",
        "027/CAI/2025": "MATTA MANI SAI TEJA",
        "028/CAI/2025": "BONGU POORNA VENKATA DURGA NARESH",
        "029/CAI/2025": "CHINNAM SAI CHARAN TEJA",
        "031/CAI/2025": "KAMISETTI DEVI SRI PRIYA",
        "053/CAI/2025": "TADEPALLI VINODH",
        "056/CAI/2025": "BATHILI SRAVANTHI",
        "057/CAI/2025": "KOTHAPALLI NEHA PRADEEPTHI",
        "060/CAI/2025": "GANJI ANITHA",
        "062/CAI/2025": "BAYYE GOWTHAM",
        "063/CAI/2025": "SHEIK ABDUL RAHIM NAWAZ",
        "064/CAI/2025": "TOKALA VENKATA PRAHARSHA",
        "073/CAI/2025": "CHIRRA HASINI",
        "078/CAI/2025": "SYAMBABU JODALA",
        "087/CAI/2025": "BHIMADOLU SIRISHA",
        "089/CAI/2025": "KOTTAPALLI HARSHITHA",
        "091/CAI/2025": "YAJJALA SHARON",
        "097/CAI/2025": "KONDREDDY SOWJANYA",
        "102/CAI/2025": "MERUGU MOSES",
        "106/CAI/2025": "BUDUPULA SANJANA",
        "111/CAI/2025": "MANDA SINDHU",
        "126/CAI/2025": "SHAIK HUSAMUDDIN",
        "129/CAI/2025": "NALLI SARANYA",
        "138/CAI/2025": "MOHAMMAD SADIK AMRIN",
        "140/CAI/2025": "GUNDE MANOJ",
        "141/CAI/2025": "SHAIK RASHEENA",
        "151/CAI/2025": "SARELLA PRAVEEN KUMAR",
        "161/CAI/2025": "KANKIPATI YASWANTH",
        "162/CAI/2025": "TAGARAM ARAVIND",
        "165/CAI/2025": "LENKA SATYA SAI HEMANTH KUMAR",
        "171/CAI/2025": "DOREPALLI BHAGYA SRI",
        "172/CAI/2025": "UDDARAJU AKSHAYA",
        "173/CAI/2025": "THOLAM TEJA SRI MANIKANTA",
        "182/CAI/2025": "DOULURI NAVYA",
        "189/CAI/2025": "TURAKA VIJAY KUMAR",
        "190/CAI/2025": "BULA KEERTHIKA KEZIA",
        "195/CAI/2025": "PALIVELA VALLI PUSHPA SARANYA",
        "199/CAI/2025": "NARASINGA SHALEM CHRISH",
        "200/CAI/2025": "KADAVAKOLLU AMRUTHA SRIVARSHINI",
        "206/CAI/2025": "DONTHU JAHNAVI",
        "207/CAI/2025": "MANUKONDA VENNELA",
        "208/CAI/2025": "MUGGALLA MOHAN",
        "209/CAI/2025": "METUKUMELLI LAKSHMI",
        "211/CAI/2025": "AYINAM SRI NAGA TULASI MANI KRANTHI",
        "212/CAI/2025": "PRATHIPATI KARISHMA",
        "213/CAI/2025": "KANCHERLA LAVANYA",
        "215/CAI/2025": "MATTA REETIKA",
        "24A81A4316": "GANNAMANI ROHITH KUMAR",
        "001/AIM/2025": "GONUGUNTA HITESH",
        "005/AIM/2025": "JONUBOINA BINDHU SRI",
        "023/AIM/2025": "CHITLA TARUN KUMAR",
        "026/AIM/2025": "PERUMALLA MAHESH",
        "031/AIM/2025": "BODA SRI LAXMI VENKATA AKSHAYA",
        "043/AIM/2025": "CHILAKA HIMA NAGA CHANDU",
        "049/AIM/2025": "ADABALA SIVA RAMA KRISHNA",
        "055/AIM/2025": "PENUMOLU NAGA LAKSHMI",
        "056/AIM/2025": "VENDRA VARSHITHA SRI MALLIKA",
        "058/AIM/2025": "KORIPALLI LIKHITHA",
        "061/AIM/2025": "SATTINEEDI MAHIJA VEERA NAGA SATYA",
        "063/AIM/2025": "MURAHARI JASWANTHKUMAR",
        "064/AIM/2025": "GUBILI RAGA SATWIKA",
        "065/AIM/2025": "DUSANAPUDI SWETHA",
        "066/AIM/2025": "KONA UMA MAHESWARI",
        "068/AIM/2025": "GEDI NAVYA SRI",
        "072/AIM/2025": "KARRE MOULIKA",
        "074/AIM/2025": "SUTHANI SATYA DURGA SARADHA",
        "089/AIM/2025": "DEVANI NAGA SATYA SAIRAM",
        "090/AIM/2025": "CHAMALLAMUDI ROHITHA",
        "092/AIM/2025": "GUMMAPU NIKHIL",
        "098/AIM/2025": "UPPULURI SATYA HARSHINI",
        "101/AIM/2025": "KUMPATLA PAVANI DURGA",
        "104/AIM/2025": "VENDRA BHAVANI NAGA GEETIKA",
        "105/AIM/2025": "PINDI KUSUMA NAGA VENKATA DURGA",
        "108/AIM/2025": "VEERANKI NAGA DURGA RAO",
        "109/AIM/2025": "MADYAHNAPU SAI SRUJANA",
        "115/AIM/2025": "MEKALA NAGALAKSHMI",
        "119/AIM/2025": "SHAIK SIRAJ REHMAN",
        "120/AIM/2025": "ADAPA SANJAY NAGA KUMAR",
        "121/AIM/2025": "VENDRA BINDUSREE",
        "123/AIM/2025": "GADAMSETTI ROHINI",
        "126/AIM/2025": "YADALA TANUJA",
        "131/AIM/2025": "KAMMILI LOKESH VARMA",
        "137/AIM/2025": "APPANA UMA SRI PRABHAMANI",
        "144/AIM/2025": "GUMMALLA ANUSHA",
        "145/AIM/2025": "DWARAMPUDI SRAVYA SUSHMITHA",
        "147/AIM/2025": "TALLAPALLI LAKSHMI NARASIMHA",
        "151/AIM/2025": "KAMISETTI NAGA NISHITHA SAI",
        "152/AIM/2025": "CHODIPALLI HIMABINDU",
        "154/AIM/2025": "ANNAMDEVARA SATYA BHANODHAY",
        "156/AIM/2025": "GUMMULURI CHAITANYA BHASKAR",
        "157/AIM/2025": "KOMALI VENKATA SATYA SAI",
        "158/AIM/2025": "KANDRIKAGG NAGA VENKATA SATYA DURGA",
        "159/AIM/2025": "KONISETTI BALA JYOTHI",
        "162/AIM/2025": "KOTA KUHAL SAI LAKSHMI RAM TEJ",
        "167/AIM/2025": "RAJULAPATI DEVIKA JAGADEESWARI",
        "168/AIM/2025": "KOLLA MOHITHA LAKSHMI",
        "172/AIM/2025": "KANCHARLA SANTHOSH KUMAR",
        "175/AIM/2025": "KOPPARTHI SNEHA SRI",
        "179/AIM/2025": "LINGAMPALLI LAKSHMI SUBRAHMANYAM",
        "181/AIM/2025": "SHEK RIHANA",
        "184/AIM/2025": "PUTHI ROSHAN",
        "185/AIM/2025": "PALAGANI MADHU",
        "191/AIM/2025": "NAGANABOYINA JYOSHNAVI",
        "194/AIM/2025": "KORUKONDA VANAJA SRI SAI KALAZNA",
        "197/AIM/2025": "GEDDADA SHANMUKH",
        "200/AIM/2025": "KORASEEKA ARAVIND",
        "209/AIM/2025": "NALLURI BINDHU SAHITHI",
        "212/AIM/2025": "BEERA AKSHAY KUMAR",
        "219/AIM/2025": "TANUKU TANMAYEE",
        "222/AIM/2025": "GORLI CHAITANYA RAM",
        "223/AIM/2025": "TIRUMANI BALAJI",
        "224/AIM/2025": "INTI GEETIKASHREE",
        "228/AIM/2025": "PULIKONDA SHANMUKHA SAI KIRAN",
        "229/AIM/2025": "KAYALA KARTHIK DEEPAK",
        "009/AIM/2025": "GARLAPATI SRI RAMANAGA VENKATA SATYA SAI",
        "010/AIM/2025": "GATTIM RUCHITH KUMAR",
        "015/AIM/2025": "GORINTA RISHITHA",
        "020/AIM/2025": "BALLA ABHINAV",
        "027/AIM/2025": "PANJA NAVYA SRI",
        "047/AIM/2025": "MANTHENA ABHISHEK VARMA",
        "053/AIM/2025": "VIPPARTHI SANTHI KRUPA",
        "070/AIM/2025": "VEGIVADA ESWARI SAI KEERTHANA",
        "071/AIM/2025": "KADALI SYAM KIRAN BABU",
        "073/AIM/2025": "MANDA NAVYA SATYA SRI",
        "075/AIM/2025": "POLAVARAPU LEELA CHARAN TEJA",
        "076/AIM/2025": "ANUSURI NAGENDRA VENKAT",
        "077/AIM/2025": "KALLA DURGANJALI",
        "078/AIM/2025": "MOHAMAD MINAHAJ",
        "081/AIM/2025": "POLUMURU AKSHAY KUMAR",
        "082/AIM/2025": "BORRA MANIDEEPU",
        "087/AIM/2025": "SHAIK JULEKHA",
        "093/AIM/2025": "MALLIPUDI JNANA DEEPIKA",
        "100/AIM/2025": "SEERLA BHARGAV SATYA SAI",
        "102/AIM/2025": "MISALA SHIVA KUMAR",
        "103/AIM/2025": "PATNALA GOWTHAM",
        "107/AIM/2025": "GULLAPUDI DHARANI ANASUYA DEVI",
        "110/AIM/2025": "AKULA KAVYA SRI",
        "114/AIM/2025": "PULI HEMA CHANDRA",
        "116/AIM/2025": "DWARAMPUDI DEVIKA SUSHMA REDDY",
        "122/AIM/2025": "KOTTU GAYATHRI",
        "127/AIM/2025": "USURUMARTHI MANOHAR",
        "128/AIM/2025": "KONDETI LAKSHMI PRASANNA",
        "132/AIM/2025": "SINGIREDDI VARSHITHA",
        "133/AIM/2025": "MADU NANDINI DEVI",
        "136/AIM/2025": "TATA SURYA VENKATA SIVA DURGA PEDDIRAJU",
        "141/AIM/2025": "GANTA CHINMAYI",
        "142/AIM/2025": "AKULA HYMAVATHI",
        "143/AIM/2025": "RAMESWARAPU SAI PRASANNA ESWARI",
        "146/AIM/2025": "SHAIK VAHEEDA",
        "148/AIM/2025": "SEELAMANTULA PUJITHA",
        "150/AIM/2025": "MEERJA FAREEDHA",
        "153/AIM/2025": "BAISANI SWATHI SRI",
        "155/AIM/2025": "BOLISETTI JNANA SRI LAKSHMI",
        "165/AIM/2025": "BADDIREDDY SOWJANYA RANI",
        "174/AIM/2025": "PAMULA SAI YADAV",
        "180/AIM/2025": "KOLLEPARA LAKSHMI INDU BHARGAVI",
        "190/AIM/2025": "ORUGANTI KIRAN KUMAR RAJU",
        "192/AIM/2025": "NANDIKATTIGN VS S SUBRAHMANYAM",
        "193/AIM/2025": "RAJANA LASYA VENKATA DURGA",
        "195/AIM/2025": "SANDAKA JAHNAVI",
        "196/AIM/2025": "UNNAMATLA KEERTHIKA VAISHNI",
        "198/AIM/2025": "DIRISIPO MOUNIKA",
        "199/AIM/2025": "SHAIK JAREENA",
        "201/AIM/2025": "MATTA NAGA SRI AMBIKA",
        "202/AIM/2025": "PONNADA DIVYA SRI",
        "204/AIM/2025": "JNANADRUSHTI VARSHITH",
        "205/AIM/2025": "POLUPARTHI YAMINI",
        "207/AIM/2025": "UNNAMATI AAKASHBABU",
        "208/AIM/2025": "MADDIRALA LAVANYA",
        "210/AIM/2025": "TEERDHALA UMESH CHANDRA",
        "211/AIM/2025": "CHEEKATLA TEJAS VENKATA SIVA SURYA",
        "213/AIM/2025": "MULLAMPAKA NAGA PRASANNA",
        "215/AIM/2025": "ARETI PAVANI",
        "216/AIM/2025": "NANDAM PATTABHIRAM",
        "217/AIM/2025": "KUDUPUDI BHARGAVA SAI KUMAR",
        "218/AIM/2025": "MADDUKURI KISHORE RAJU",
        "220/AIM/2025": "PACHIPALA NIVEDITHA",
        "226/AIM/2025": "BURJI GIRIJA",
        "230/AIM/2025": "KONTHETI SAI VENKATA KRISHNA",
        "231/AIM/2025": "RAPAKA TEJA",
        "002/AIM/2025": "SHASANK MANI VARMA POTTURI",
        "003/AIM/2025": "MUPPALA JAGAN",
        "004/AIM/2025": "MANEPALLI GYANA KYATHI SAI VASAVI",
        "007/AIM/2025": "SINGAVARAPU GOKUL SRI RAM",
        "008/AIM/2025": "GURAJALA RAJESH",
        "011/AIM/2025": "PATI NIRISH",
        "012/AIM/2025": "PALURI PRADEEP",
        "013/AIM/2025": "PALURI PRAVEEN",
        "014/AIM/2025": "ADAPA JASWANTH",
        "016/AIM/2025": "PASUPULETI VENKATA SAI LAKSHMI HASITHA",
        "017/AIM/2025": "TADICHERLA SAI JISHNAVI",
        "018/AIM/2025": "PEDAPATI SIDDHARDHA",
        "019/AIM/2025": "MATHUKUMILLI AJAY KRISHNA",
        "021/AIM/2025": "ADAPA KAVYA VALLI",
        "022/AIM/2025": "GUNTURI SPURTHI NAGA SREE",
        "024/AIM/2025": "SHAIK AHMED ALISHA",
        "025/AIM/2025": "NIMMALA BHAVYA SRI",
        "028/AIM/2025": "TALLURI MOUNASRI",
        "029/AIM/2025": "VINNAKOTA ASRESHA SRI PRIYA BHARGAVI",
        "030/AIM/2025": "IRRINKI DURGA AKSHAYA ROSHITA",
        "032/AIM/2025": "SAMBERAPU CHARISHMA SRI",
        "033/AIM/2025": "BURI GEETHIKA",
        "034/AIM/2025": "YERRAMSETTI LATHA SATYA SRUTHI",
        "035/AIM/2025": "CHILAKA LAKSHMI VEERA VENKATA SANDEEP",
        "036/AIM/2025": "KONDETI JAGADISHWAR",
        "037/AIM/2025": "KOTA BHAVISHYA",
        "038/AIM/2025": "BONDA KRISHNA KATYANI",
        "039/AIM/2025": "DONEPALLI LAKSHMANA TEJA",
        "040/AIM/2025": "GADI DURGA ANU SWARUPA",
        "041/AIM/2025": "VENDRA SAI KISHORE",
        "042/AIM/2025": "YENNAMSETTI DEVIKA DURGA",
        "044/AIM/2025": "AKULA SARATH CHANDRA SRINIVAS",
        "045/AIM/2025": "NULAKANI JASVANTH SAI",
        "046/AIM/2025": "KODURI JOSHNA SURYA SRI PRIYA",
        "048/AIM/2025": "NIMMALA NAGA SAI KRISHNA",
        "050/AIM/2025": "NALAGONDA SUDHAKAR",
        "052/AIM/2025": "BODIGADLA NIKHITHA JYOTHI",
        "054/AIM/2025": "CHIRRA KASWIKA",
        "057/AIM/2025": "BONTHU VIJAY TEJA",
        "059/AIM/2025": "THOKALA RATNA PRASAD",
        "067/AIM/2025": "PANDRAKA DASU RAJU",
        "086/AIM/2025": "KATIKITHALA MOUNIKA",
        "091/AIM/2025": "CHEPPULA SMILE",
        "094/AIM/2025": "SHAIK AFREEN",
        "097/AIM/2025": "SALA YAMINI",
        "099/AIM/2025": "SHAIK SHABBIR SAYYAD BAJI",
        "106/AIM/2025": "KOPPARTHI KOWSI",
        "118/AIM/2025": "ULLANGI ARUN KUMAR",
        "124/AIM/2025": "PUCHAKAYALA JAYA SRI",
        "134/AIM/2025": "YEPURI GOWTHAM RAJU",
        "139/AIM/2025": "BARMAVATHU MANEESH KUMAR",
        "163/AIM/2025": "SHEIK YAJARUDDIN",
        "164/AIM/2025": "UNDRU SIDHARDA",
        "170/AIM/2025": "BOLLIPO AKHIL",
        "171/AIM/2025": "GURRAM KEERTHANA KUMARI",
        "183/AIM/2025": "DEVULURI GAGANA GEETHIKA",
        "186/AIM/2025": "KANDREGULA MANIKANTA SIMHADRI VISHNUVARDHAN",
        "189/AIM/2025": "NAGIREDDY RAMANI VENKATESWARI",
        "214/AIM/2025": "TALLURI LAKSHMI PRAVALLIKA",
        "227/AIM/2025": "KAREDLA DEEPIKA",
        "232/AIM/2025": "TIPPARTHI PRASANNA LAKSHMI",
        "233/AIM/2025": "UNDURTHI PRAVEEN KUMAR",
        "001/CSD/2025": "ANNAMREDDY HARSHITH",
        "002/CSD/2025": "MUNJULURI KLPT CHAMUNDESWARI",
        "003/CSD/2025": "KURUKURI MOHAN NAGA RAMA SAI",
        "004/CSD/2025": "KONDRAGUNTA ROHITH SAI CHOWDARY",
        "005/CSD/2025": "BOMMANA HARI CHANDANA",
        "006/CSD/2025": "KETINEEDI BHASKAR NAGA VIGNESH",
        "007/CSD/2025": "KAKARLA LAVANYA",
        "008/CSD/2025": "ADDADA YASASVI NAGA DEVI",
        "009/CSD/2025": "MADETI SUDHA SRI",
        "010/CSD/2025": "MATTA JYOTSNA SADHVIKA",
        "011/CSD/2025": "UNDRAJAVARAPU RAJU",
        "013/CSD/2025": "KOLLI THOSHITHA MAHALAKSHMI",
        "014/CSD/2025": "MARRI LEELA SIVASAI",
        "019/CSD/2025": "DUSANAPUDI PANDU JASWANTH",
        "020/CSD/2025": "MUTTINTI JAHNAVI",
        "022/CSD/2025": "SHEK SIYAJ BHEGAM",
        "023/CSD/2025": "PADMANABHUNI BHUVANA SRI BABY",
        "025/CSD/2025": "KUNDETI VEERA NAGA DEVI MANOHARI",
        "028/CSD/2025": "NARRA GAYATRI SATYA MANGA TAYARU",
        "030/CSD/2025": "YALAMARTHI NAGA SAI BALAJI JNANA DEEPAK",
        "031/CSD/2025": "KANAKAM ESWARAMMA",
        "033/CSD/2025": "AITHABATHULA VENKAT",
        "034/CSD/2025": "KUNDURU MADHAVI LATHA",
        "035/CSD/2025": "PALETI MANASWITHA",
        "036/CSD/2025": "PAPPOPPULA SRI NAGA SUHASINI",
        "037/CSD/2025": "GEDDAM YASWANTH VINNY",
        "038/CSD/2025": "KAGITA DEVI SRI",
        "039/CSD/2025": "KARRI NAGA ANUSHA",
        "040/CSD/2025": "PULAVARTHI PAVANI NAGA VEERA PURNA SAI",
        "041/CSD/2025": "VADUGU DIVYA SRI",
        "042/CSD/2025": "TETALI UMA VENKATA LAKSHMI SATYASREE",
        "043/CSD/2025": "KAADA SRI SAI RAMA GANI LAKSHMI",
        "045/CSD/2025": "KUNCHANAPALLI BHUVANESWARI",
        "046/CSD/2025": "DIDLA JAHNAVI",
        "047/CSD/2025": "ANDRALA YOGITHA",
        "048/CSD/2025": "MEDIMUDI RAMALAKSHMI DURGA BHAVANI",
        "050/CSD/2025": "UPPARAPALLI HEMANTH VENKATA NAGA SAI",
        "052/CSD/2025": "YADLAPALLI DURGA SANTHOSH",
        "056/CSD/2025": "NAKKA INESH",
        "057/CSD/2025": "ROWTHU RAGHU VASANTH",
        "058/CSD/2025": "SHAIK AMEER",
        "059/CSD/2025": "MUGGULLA SINDHU SRI",
        "060/CSD/2025": "SHAIK NAHAL",
        "061/CSD/2025": "JAMPANI JAHNAVI",
        "062/CSD/2025": "GUDAVALLI VANI PRASANNA",
        "063/CSD/2025": "MACHA JAHNAVI",
        "064/CSD/2025": "GATTUPALLI GEETHA SRI",
        "065/CSD/2025": "DEVAGALLA JAYADURGA NAGA KALYAN",
        "066/CSD/2025": "JEERI UPESH REDDY",
        "067/CSD/2025": "MEDIBOYINA NAGA SURENDRA",
        "068/CSD/2025": "MAHADEVA MANI PRAKASH",
        "070/CSD/2025": "KOLLA SAI VENKATA SUJITH",
        "071/CSD/2025": "PANDUPALLI VIJAYA KRISHNA REDDY",
        "072/CSD/2025": "ATLURI JAHNAVI",
        "073/CSD/2025": "BORRA KOWSHIK",
        "074/CSD/2025": "PODIYAM KARTHIK",
        "075/CSD/2025": "GOGULA RGN RAMA DHEEPESH",
        "076/CSD/2025": "MOGALIKUDURU LAKSHMI SRI DURGA TEJASWI",
        "077/CSD/2025": "MAKUPALLI APPANNA",
        "079/CSD/2025": "KASA ROHITH VISWA NAGENDRA",
        "081/CSD/2025": "DASARI VYSHNAVI",
        "082/CSD/2025": "ALLU SATYA TARUN",
        "24A81A4459": "TAMMIREDDI AKSHAJ"
      
    };
    return window.__studentsData;
}

// Celebration: lightweight confetti + sparkles overlay
function launchCelebration() {
    // Allow multiple overlays by using a unique ID each time

    const dpr = Math.max(window.devicePixelRatio || 1, 1);
    const canvas = document.createElement('canvas');
    canvas.id = 'confettiCanvasOverlay_' + Date.now();
    Object.assign(canvas.style, {
        position: 'fixed',
        inset: '0',
        width: '100vw',
        height: '100vh',
        zIndex: '2147483647', // ensure on top of everything
        pointerEvents: 'none',
        transition: 'opacity 600ms ease-out',
    });
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W = canvas.width = Math.floor(window.innerWidth * dpr);
    let H = canvas.height = Math.floor(window.innerHeight * dpr);

    function onResize() {
        W = canvas.width = Math.floor(window.innerWidth * dpr);
        H = canvas.height = Math.floor(window.innerHeight * dpr);
    }
    window.addEventListener('resize', onResize);

    // Particle setup
    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#C9B048', '#A78BFA', '#F59E0B'];
    const confettiCount = Math.min(240, Math.floor((W / dpr) * (H / dpr) / 6000)); // scale by viewport
    const sparklesCount = Math.min(180, Math.floor(confettiCount * 0.75));

    const confetti = Array.from({ length: confettiCount }, () => newPiece());
    const sparkles = Array.from({ length: sparklesCount }, () => newSpark());

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function newPiece() {
        const w = rand(6, 14) * dpr;
        const h = rand(8, 18) * dpr;
        return {
            x: rand(0, W),
            y: rand(-H * 0.2, -20 * dpr),
            w, h,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: rand(-0.5, 0.5) * dpr,
            vy: rand(1.2, 2.4) * dpr,
            ay: 0.015 * dpr,
            r: rand(0, Math.PI * 2),
            vr: rand(-0.1, 0.1),
            flip: rand(0.8, 1.4),
        };
    }

    function newSpark() {
        const s = rand(1.5, 3.2) * dpr;
        return {
            x: rand(0, W),
            y: rand(-H * 0.2, -20 * dpr),
            s,
            alpha: rand(0.6, 1),
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: rand(-0.3, 0.3) * dpr,
            vy: rand(1.4, 2.6) * dpr,
            ay: 0.02 * dpr,
        };
    }

    let start = performance.now();
    const DURATION = 6500; // ms
    let rafId;

    function tick(now) {
        const t = now - start;
        ctx.clearRect(0, 0, W, H);

        // Draw confetti rectangles with flip effect
        for (let p of confetti) {
            p.vy += p.ay;
            p.x += p.vx;
            p.y += p.vy;
            p.r += p.vr;
            const scaleY = Math.abs(Math.cos((now + p.flip * 1000) * 0.005)) * 0.6 + 0.4;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.r);
            ctx.scale(1, scaleY);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();

            if (p.y > H + 40 * dpr) Object.assign(p, newPiece());
        }

        // Draw sparkles (small glowing circles)
        for (let s of sparkles) {
            s.vy += s.ay;
            s.x += s.vx;
            s.y += s.vy;
            ctx.beginPath();
            const grd = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.s * 2);
            grd.addColorStop(0, s.color);
            grd.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grd;
            ctx.globalAlpha = s.alpha;
            ctx.arc(s.x, s.y, s.s * 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
            if (s.y > H + 20 * dpr) Object.assign(s, newSpark());
        }

        if (t < DURATION) {
            rafId = requestAnimationFrame(tick);
        } else {
            // Fade out and cleanup
            canvas.style.opacity = '0';
            setTimeout(() => {
                window.removeEventListener('resize', onResize);
                cancelAnimationFrame(rafId);
                canvas.remove();
            }, 650);
            return;
        }
    }

    rafId = requestAnimationFrame(tick);
}

// Celebration sound using Web Audio API (short, pleasant chime)
function playCelebrationSound() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return; // Web Audio not supported

    // Reuse a single audio context if we can
    const ctx = window.__celebrationAudioCtx || new AudioCtx();
    window.__celebrationAudioCtx = ctx;

    // Some browsers block autoplay; resume if needed
    if (ctx.state === 'suspended' && ctx.resume) {
        ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.3, now + 0.02);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    master.connect(ctx.destination);

    // Helper to create a tone
    function tone(freq, start, duration, type = 'sine', detune = 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        if (detune) osc.detune.setValueAtTime(detune, now + start);
        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.exponentialRampToValueAtTime(0.18, now + start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
        osc.connect(gain).connect(master);
        osc.start(now + start);
        osc.stop(now + start + duration + 0.05);
    }

    // Simple uplifting triad arpeggio (C major): C5, E5, G5 and a shimmer
    tone(523.25, 0.00, 0.35, 'triangle'); // C5
    tone(659.25, 0.18, 0.35, 'triangle'); // E5
    tone(783.99, 0.36, 0.45, 'triangle'); // G5

    // Add a quick shimmer with slight detune
    tone(1046.50, 0.60, 0.40, 'sine', +8);  // C6
    tone(1046.50, 0.60, 0.40, 'sine', -8);  // C6 detuned
}
// -------------------------------------------------------------
// ...existing code...
// -------------------------------------------------------------

    // Load the certificate template (only if canvas exists on this page)
    const certificateTemplate = canvas ? new Image() : null;
    if (certificateTemplate) {
        certificateTemplate.crossOrigin = 'anonymous'; // Handle CORS if needed
        certificateTemplate.onerror = () => {
            console.error('Error loading certificate template image');
            alert('Error: Could not load the certificate template. Please make sure the image file exists.');
        };
        certificateTemplate.src = 'Freshers_2k25.png'; // Make sure this matches your image filename
    }

    // Handle form submission (works on both index.html and certificate.html)
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const rollNo = rollNoInput.value.trim().toUpperCase();
            const name = getStudentsData()[rollNo];
            
            // Reset display states if these elements exist
            if (certificateResult) certificateResult.style.display = 'none';
            if (notRegisteredMessage) notRegisteredMessage.style.display = 'none';
            if (downloadLink) downloadLink.style.display = 'none';

            if (name) {
                // If canvas exists on this page, draw certificate here (certificate.html)
                if (canvas && ctx && certificateTemplate) {
                    // Clear canvas and draw the template
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    
                    // Make sure the image is loaded
                    if (certificateTemplate.complete && certificateTemplate.naturalWidth !== 0) {
                        drawCertificate(name);
                    } else {
                        certificateTemplate.onload = () => drawCertificate(name);
                    }
                } else {
                    // If no canvas (index.html), redirect to certificate page with rollNo in the same tab
                    window.open(`certificate.html?rollNo=${encodeURIComponent(rollNo)}`, '_self');
                }
            } else {
                // Show not registered message (if available) or fallback alert
                if (notRegisteredMessage) {
                    notRegisteredMessage.style.display = 'block';
                } else {
                    alert('You are not registered for the Freshers’ Party. Please check your details and try again.');
                }
            }
        });
    }
    
    // Function to split long names into multiple lines
    function splitNameIntoLines(name, maxLength) {
        const words = name.split(' ');
        const lines = [];
        let currentLine = words[0];

        for (let i = 1; i < words.length; i++) {
            const word = words[i];
            if ((currentLine + ' ' + word).length <= maxLength) {
                currentLine += ' ' + word;
            } else {
                lines.push(currentLine);
                currentLine = word;
            }
        }
        lines.push(currentLine);
        return lines;
    }

    // Function to draw the certificate with the student's name
    function drawCertificate(name) {
        if (!canvas || !ctx || !certificateTemplate) return;
        // Set canvas dimensions to match the image
        canvas.width = certificateTemplate.width;
        canvas.height = certificateTemplate.height;
        
        // Draw the certificate template
        ctx.drawImage(certificateTemplate, 0, 0, canvas.width, canvas.height);
        
        // Configure text styling
        ctx.font = 'bold 30px Baskerville, serif';
        ctx.fillStyle = '#dfc852';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Calculate position for the name
        const textX = canvas.width / 2;
        let textY = canvas.height * 0.32; // Initial Y position
        const lineHeight = 30; // Space between lines
        
        // Split long names into multiple lines if needed
        const maxNameLength = 20; // Maximum characters per line
        let nameLines = [name];
        
        if (name.length > maxNameLength) {
            nameLines = splitNameIntoLines(name, maxNameLength);
        }
        
        // Draw each line of the name
        nameLines.forEach((line, index) => {
            const y = textY + (index * lineHeight) - ((nameLines.length - 1) * lineHeight / 2);
            ctx.fillText(line, textX, y);
        });
        
        // Prepare download link
        const dataURL = canvas.toDataURL('image/png');
        if (downloadLink) {
            downloadLink.href = dataURL;
            downloadLink.download = `Freshers_2k25_${name.replace(/\s+/g, '_')}.png`;
        }
        
        // Show the result and download button
        if (certificateResult) certificateResult.style.display = 'block';
        if (downloadLink) downloadLink.style.display = 'inline-block';
    }

    // If we are on certificate.html and rollNo is provided in URL, auto-generate
    if (canvas) {
        const params = new URLSearchParams(window.location.search);
        const rollFromUrl = params.get('rollNo');
        if (rollFromUrl) {
            const rollTrimmed = rollFromUrl.trim().toUpperCase();
            const nameFromUrl = getStudentsData()[rollTrimmed];
            if (nameFromUrl) {
                if (certificateTemplate.complete && certificateTemplate.naturalWidth !== 0) {
                    drawCertificate(nameFromUrl);
                } else {
                    certificateTemplate.onload = () => drawCertificate(nameFromUrl);
                }
                // Pre-fill the input if present
                if (rollNoInput) rollNoInput.value = rollTrimmed;
            } else {
                if (notRegisteredMessage) notRegisteredMessage.style.display = 'block';
            }
        }
    }

    // Performance: pause non-critical animations when page is hidden or unfocused
    // This does not change visuals while the user is on the page, but reduces CPU usage in background
    const setPaused = (paused) => {
        if (paused) {
            document.body.classList.add('paused-anims');
        } else {
            document.body.classList.remove('paused-anims');
        }
    };
    document.addEventListener('visibilitychange', () => setPaused(document.hidden));
    window.addEventListener('blur', () => setPaused(true));
    window.addEventListener('focus', () => setPaused(false));

    // Expose celebration test hooks for debugging from console without UI changes
    if (!window.launchCelebration) window.launchCelebration = launchCelebration;
    if (!window.playCelebrationSound) window.playCelebrationSound = playCelebrationSound;
});

// Countdown Timer Function
function initCountdownTimer() {
    // Set the target date for the Freshers' Party
    // Saturday, 27 September 2025 at 9:30 AM (local time)
    // Note: Month is 0-indexed in JS Date, so 8 = September
    const targetDate = new Date(2025, 8, 27, 9, 30, 0, 0);
    
    // Get timer elements
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Return early if elements don't exist (not on the page with countdown)
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }
    
    // Cache previous values to avoid unnecessary DOM updates
    let prevDays = '', prevHours = '', prevMinutes = '', prevSeconds = '';
    let isFinished = false;
    
    function updateCountdown() {
        if (isFinished) return;
        
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;
        
        if (distance < 0) {
            // Countdown finished
            if (!isFinished) {
                isFinished = true;
                daysElement.textContent = '00';
                hoursElement.textContent = '00';
                minutesElement.textContent = '00';
                secondsElement.textContent = '00';
                
                // Update title to show the party has started
                const titleElement = document.querySelector('.countdown-title');
                if (titleElement) {
                    titleElement.textContent = 'The Freshers\' Party Has Started! 🎉';
                }
                
                // Clear the interval
                if (window.countdownInterval) {
                    clearInterval(window.countdownInterval);
                }

                // Launch celebration visuals (confetti + sparkles)
                try { launchCelebration(); } catch (e) { console.error('celebration error', e); }

                // Play celebration sound (lightweight chime)
                try { playCelebrationSound(); } catch (e) { console.error('sound error', e); }

                // Repeat blasters every 3 seconds for a short celebratory window
                // Adjust REPEAT_MS or STOP_AFTER_MS as needed
                const REPEAT_MS = 3000;
                const STOP_AFTER_MS = 15000; // total 15s window
                const startRepeat = Date.now();
                const blasterInterval = setInterval(() => {
                    if (Date.now() - startRepeat >= STOP_AFTER_MS) {
                        clearInterval(blasterInterval);
                        return;
                    }
                    try { launchCelebration(); } catch {}
                    try { playCelebrationSound(); } catch {}
                }, REPEAT_MS);
            }
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Format with leading zeros
        const daysStr = days.toString().padStart(2, '0');
        const hoursStr = hours.toString().padStart(2, '0');
        const minutesStr = minutes.toString().padStart(2, '0');
        const secondsStr = seconds.toString().padStart(2, '0');
        
        // Only update DOM if values have changed (performance optimization)
        if (daysStr !== prevDays) {
            daysElement.textContent = daysStr;
            prevDays = daysStr;
        }
        if (hoursStr !== prevHours) {
            hoursElement.textContent = hoursStr;
            prevHours = hoursStr;
        }
        if (minutesStr !== prevMinutes) {
            minutesElement.textContent = minutesStr;
            prevMinutes = minutesStr;
        }
        if (secondsStr !== prevSeconds) {
            secondsElement.textContent = secondsStr;
            prevSeconds = secondsStr;
        }
    }
    
    // Update countdown immediately
    updateCountdown();
    
    // Update countdown every second with better performance
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    // Store interval ID for potential cleanup
    window.countdownInterval = countdownInterval;
    
    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (window.countdownInterval) {
            clearInterval(window.countdownInterval);
        }
    });
}
