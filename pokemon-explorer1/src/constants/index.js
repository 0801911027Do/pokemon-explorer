export const REGIONS = [
  { name: "ทั้งหมด", limit: 1025, offset: 0 },
  { name: "คันโต", limit: 151, offset: 0 },
  { name: "โจโต", limit: 100, offset: 151 },
  { name: "โฮเอ็น", limit: 135, offset: 251 },
  { name: "ชินโอ", limit: 107, offset: 386 },
  { name: "อิชชู", limit: 156, offset: 493 },
  { name: "คาลอส", limit: 72, offset: 649 },
  { name: "อโลลา", limit: 88, offset: 721 },
  { name: "กาลาร์", limit: 96, offset: 809 },
  { name: "พัลเดีย", limit: 120, offset: 905 }
];

export const TYPE_COLORS = {
  grass: '#7AC74C', fire: '#EE8130', water: '#6390F0',
  electric: '#F7D02C', normal: '#A8A77A', poison: '#A33EA1',
  psychic: '#F95587', ghost: '#735797', flying: '#A98FF3',
  bug: '#A6B91A', ground: '#E2BF65', fairy: '#D685AD',
  dragon: '#6F35FC', ice: '#96D9D6', fighting: '#C22E28',
  rock: '#B6A136', steel: '#B7B7CE', dark: '#705746'
};

export const TYPE_NAMES_TH = {
  grass: 'หญ้า', fire: 'ไฟ', water: 'น้ำ', electric: 'ไฟฟ้า',
  normal: 'ปกติ', poison: 'พิษ', psychic: 'พลังจิต', ghost: 'ผี',
  flying: 'บิน', bug: 'แมลง', ground: 'ดิน', fairy: 'แฟรี่',
  dragon: 'มังกร', ice: 'น้ำแข็ง', fighting: 'ต่อสู้', rock: 'หิน',
  steel: 'เหล็ก', dark: 'ความมืด'
};

export const STAT_NAMES_TH = {
  'hp': 'พลังชีวิต (HP)', 'attack': 'พลังโจมตี', 'defense': 'พลังป้องกัน',
  'special-attack': 'โจมตีพิเศษ', 'special-defense': 'ป้องกันพิเศษ', 'speed': 'ความเร็ว'
};

export const HABITAT_TH = {
  'cave': 'ถ้ำ (Cave)', 'forest': 'ป่าไม้ (Forest)', 'grassland': 'ทุ่งหญ้า (Grassland)',
  'mountain': 'ภูเขา (Mountain)', 'rare': 'พื้นที่ลึกลับหายาก (Rare)', 'rough-terrain': 'พื้นที่ขรุขระ (Rough Terrain)',
  'sea': 'ทะเลและมหาสมุทร (Sea)', 'urban': 'เขตเมือง (Urban)', 'waters-edge': 'ริมน้ำ (Water\'s Edge)'
};

export const THAI_NAMES_BASE = {
  "bulbasaur": "ฟุชิกิดาเนะ", "ivysaur": "ฟุชิกิโซ", "venusaur": "ฟุชิกิบานะ",
  "charmander": "ฮิโตคาเงะ", "charmeleon": "ลิซาร์โดะ", "charizard": "ลิซาร์ดอน",
  "squirtle": "เซนิกาเมะ", "wartortle": "คาเมล", "blastoise": "คาเม็กซ์",
  "caterpie": "คาเตอร์ปี", "metapod": "ทรานเซล", "butterfree": "บัตเตอร์ฟรี",
  "weedle": "บีเดิล", "kakuna": "โคคูน", "beedrill": "สเปียร์",
  "pidgey": "ป๊ปโปะ", "pidgeotto": "พีเจียน", "pidgeot": "พีจ็อต",
  "rattata": "โครัตตา", "raticate": "รัตตา", "spearow": "โอนิซึซึเมะ", "fearow": "โอนิดริล",
  "ekans": "อาร์โบ", "arbok": "อาร์บ็อก", "pikachu": "พิคาชู", "raichu": "ไรชู",
  "sandshrew": "แซนด์", "sandslash": "แซนด์แพน", "nidoran-f": "นิโดรัน♀", "nidorina": "นิโดรินา", "nidoqueen": "นิโดควีน",
  "nidoran-m": "นิโดรัน♂", "nidorino": "นิโดริโน", "nidoking": "นิโดคิง",
  "clefairy": "ปิปปี", "clefable": "พิคซี", "vulpix": "โรคอน", "ninetales": "คิวคอน",
  "jigglypuff": "พูริน", "wigglytuff": "พุคุริน", "zubat": "ซูแบท", "golbat": "โกลแบท",
  "oddish": "นาโซโนะคุสะ", "gloom": "คุไซฮานะ", "vileplume": "รัฟเฟลเซีย",
  "paras": "พารัส", "parasect": "พาราเซ็กต์", "venonat": "คงปัง", "venomoth": "โมรุฟอน",
  "diglett": "ดิกด้า", "dugtrio": "ดักทริโอ", "meowth": "เนียซ", "persian": "เปอร์เซียน",
  "psyduck": "โคดัก", "golduck": "โกลดัก", "mankey": "แมนคีย์", "primeape": "โอโคริซารุ",
  "growlithe": "การ์ดี", "arcanine": "วินดี", "poliwag": "เนียวโรโมะ", "poliwhirl": "เนียวโรโซ", "poliwrath": "เนียวโรบอน",
  "abra": "เคซี", "kadabra": "ยุนเกอร์เรอร์", "alakazam": "ฟูดิน",
  "machop": "วันริกี", "machoke": "โกริกี", "machamp": "ไคริกี",
  "bellsprout": "มาดาสึโบมิ", "weepinbell": "อุซึดง", "victreebel": "อุซึบอท",
  "tentacool": "เมโนคุราเกะ", "tentacruel": "โดคุคุราเกะ", "geodude": "อิชิซึบุเตะ", "graveler": "โกโลน", "golem": "โกโลเนีย",
  "ponyta": "โพนีตา", "rapidash": "แกงลอป", "slowpoke": "ยาดง", "slowbro": "ยาโดรัน",
  "magnemite": "คอยล์", "magneton": "เรคอยล์", "farfetchd": "คาโมเนกิ",
  "doduo": "โดโด", "dodrio": "โดโดริโอ", "seel": "พาวาว", "dewgong": "จูกอน",
  "grimer": "เบโตเบตา", "muk": "เบโตเบตอน", "shellder": "เชลเดอร์", "cloyster": "พาร์เชน",
  "gastly": "โกส", "haunter": "โกสต์", "gengar": "เกงกา",
  "onix": "อิวาร์ค", "drowzee": "สลีป", "hypno": "สลีปเปอร์",
  "krabby": "แคร็บ", "kingler": "คิงเกลอร์", "voltorb": "บิริริดามา", "electrode": "มารุมายน์",
  "exeggcute": "ทามาทามะ", "exeggutor": "นัซซี", "cubone": "คาระคาระ", "marowak": "กะระการะ",
  "hitmonlee": "ซาวามูลาร์", "hitmonchan": "เอบิวาลาร์", "lickitung": "เบโรริงกา",
  "koffing": "โดกัส", "weezing": "มาตาโดกัส", "rhyhorn": "ไซฮอร์น", "rhydon": "ไซดอน",
  "chansey": "ลัคกี้", "tangela": "มอนจารา", "kangaskhan": "การูรา",
  "horsea": "ทัททู", "seadra": "ซีดรา", "goldeen": "โทซาคินโตะ", "seaking": "อซึมาโอ",
  "staryu": "ฮิโตเดมัน", "starmie": "สตาร์มี", "mr-mime": "บาร์เรียด", "scyther": "สไตรค์",
  "jynx": "รูจูลา", "electabuzz": "เอเลบู", "magmar": "บูเบอร์", "pinsir": "ไคลอส",
  "tauros": "เคนทารอส", "magikarp": "คอยคิง", "gyarados": "เกียราดอส",
  "lapras": "ลาพลาส", "ditto": "เมตามอน", "eevee": "อีวุย",
  "vaporeon": "ชาวเวอร์ส", "jolteon": "ธันเดอร์ส", "flareon": "บูสเตอร์",
  "porygon": "โพรีกอน", "omanyte": "ออมไนต์", "omastar": "ออมสตาร์",
  "kabuto": "คาบูโตะ", "kabutops": "คาบูทอปส์", "aerodactyl": "พเทอรา",
  "snorlax": "คาบิกอน", "articuno": "ฟรีเซอร์", "zapdos": "ธันเดอร์", "moltres": "ไฟเยอร์",
  "dratini": "มินิริว", "dragonair": "ฮาคุริว", "dragonite": "ไคริว",
  "mewtwo": "มิวทู", "mew": "มิว",
  
  "chikorita": "ชิโกริตา", "bayleef": "เบย์ลีฟ", "meganium": "เมกาเนียม",
  "cyndaquil": "ฮิโนอาราชิ", "quilava": "แม็กมาราชิ", "typhlosion": "บาคุฟูน",
  "totodile": "วานิโนโกะ", "croconaw": "อลิเกตส์", "feraligatr": "โอไดรุ",
  "sentret": "โอทาจิ", "furret": "โอโอทาจิ", "hoothoot": "โฮโฮ", "noctowl": "โยรุโนะซึคุ",
  "ledyba": "เรดิบา", "ledian": "เรดิอัน", "spinarak": "อิโตมารุ", "ariados": "อาริอาโดส",
  "crobat": "โครแบท", "chinchou": "ชอนชี", "lanturn": "แลนเทิร์น", "pichu": "ปิจู",
  "cleffa": "ปีィ", "igglybuff": "พูพูริน", "togepi": "โทเงปี", "togetic": "โทเงชิก",
  "natu": "เนติ", "xatu": "เนติโอ", "mareep": "เมรีป", "flaaffy": "โมโคโค", "ampharos": "เด็นริว",
  "bellossom": "คิเรฮานะ", "marill": "มาริล", "azumarill": "มาริลริ",
  "sudowoodo": "อุโซกกี", "politoed": "เนียวโรโทโนะ", "hoppip": "ฮาเน็กโกะ", "skiploom": "โปป็อกโกะ", "jumpluff": "วาทักโกะ",
  "aipom": "เอปาม", "sunkern": "ฮิมานัทสึ", "sunflora": "คิมาวาริ", "yanma": "ยันยันมา",
  "wooper": "นูโอ", "quagsire": "นูโอ", "espeon": "เอฟี", "umbreon": "แบล็กกี",
  "murkrow": "ยามิการาสึ", "slowking": "ยาโดคิง", "misdreavus": "มูมา",
  "unown": "อันโนน", "wobbuffet": "โซนานส์", "girafarig": "คิรินริคิ",
  "pineco": "คุนุกิดามะ", "forretress": "ฟอเรทอส", "dunsparce": "โนก็อตชิ",
  "gligar": "ไกลก้า", "steelix": "ฮากาเนล", "snubbull": "บลู", "granbull": "แกรนบลู",
  "qwilfish": "ฮาริเซน", "scizor": "ฮัสซัม", "shuckle": "สึโบะซึโบะ", "heracross": "เฮราครอส",
  "sneasel": "นิวลา", "teddiursa": "ฮิเมกุมะ", "ursaring": "ริงกุมะ",
  "slugma": "แม็กมักก์", "magcargo": "แม็กคาร์โก", "swinub": "อูริมู", "piloswine": "อิโนมู",
  "corsola": "ซันนีโก", "remoraid": "เทปโปโอ", "octillery": "ออกทิลเลอรี", "delibird": "เดลิเบิร์ด",
  "mantine": "แมนไทน์", "skarmory": "แอร์มุโด", "houndour": "เดลวิล", "houndoom": "เฮลการ์",
  "kingdra": "คิงดรา", "phanpy": "โกมาโซ", "donphan": "ดอนฟาน", "porygon2": "โพรีกอน2",
  "stantler": "โอโดชิชิ", "smeargle": "โดเบิล", "tyrogue": "บารูคี", "hitmontop": "คาโปเอเรอร์",
  "smoochum": "มุจูล", "elekid": "เอเลคิด", "magby": "บูบี", "miltank": "มิลแทงก์",
  "blissey": "แฮปปีนา", "raikou": "ไรโค", "entei": "เอ็นเต", "suicune": "ซุยคุน",
  "larvitar": "โยกิราส", "pupitar": "ซานากิราส", "tyranitar": "บันกิราส",
  "lugia": "ลูเกีย", "ho-oh": "โฮโอ", "celebi": "เซเลบี",

  "treecko": "คิโมริ", "grovyle": "จุปทอล", "sceptile": "จูไคน์",
  "torchic": "อาชาโม", "combusken": "วาคาชาโม", "blaziken": "บาชาโม",
  "mudkip": "มิซึโกโร", "marshtomp": "นูมาโคร", "swampert": "ลากลาจ",
  "ralts": "ราลท์ซ", "kirlia": "เคอร์เรีย", "gardevoir": "เซอไนท์", "gallade": "เอลูเรด",
  "mawile": "คูชีท", "aggron": "บอสโกโดรา", "medicham": "เชอร์เรม",
  "manectric": "ไลโวลต์", "sharpedo": "ไลโบค", "camerupt": "ไรโวลต์",
  "altaria": "ทิลทาลิส", "salamence": "โบมันเดอร์", "metagross": "เมทากรอส",
  "latias": "ลาทิอาส", "latios": "ลาทิโอส", "kyogre": "ไคโอกา", "groudon": "กราดอน",
  "rayquaza": "เรควอซา", "jirachi": "จิราชิ", "deoxys": "เดโอคิซิส",
  "regirock": "เรจิร็อก", "regice": "เรจิไอซ์", "registeel": "เรจิสตีล",
  
  "turtwig": "นาเอเติล", "grotle": "ฮายาชิกาเมะ", "torterra": "โดดายโทส",
  "chimchar": "ฮิโกซารุ", "monferno": "โมคาซารุ", "infernape": "โกคาซารุ",
  "piplup": "พอจจามะ", "prinplup": "พ็อตไทชิ", "empoleon": "เอ็มเพลท์",
  "gible": "ฟุคามารุ", "gabite": "กาไบต์", "garchomp": "กาเบรียส",
  "riolu": "ริโอลุ", "lucario": "ลูคาริโอ",
  "dialga": "ดีอัลกา", "palkia": "พัลเกีย", "giratina": "กิราตินา", "arceus": "อาร์เซอุส",
  "uxie": "ยุคซี", "mesprit": "เอ็มริต", "azelf": "อักนอม", "heatran": "ฮีดราน", "regigigas": "เรจิกิกัส", "cresselia": "เครเซเรีย", "phione": "ฟิโอเน", "manaphy": "มานาฟี", "darkrai": "ดาร์กไร", "shaymin": "เชมิน",
  
  "victini": "วิคทินี", "cobalion": "โคบาลูออน", "terrakion": "เทราคิออน", "virizion": "บิริจิออน", "tornadus": "ทอร์เนลอส", "thundurus": "โวลโทลอส", "reshiram": "เรชิรัม", "zekrom": "เซครอม", "landorus": "แลนโดรอส", "kyurem": "คิวเรม", "keldeo": "เคลดิโอ", "meloetta": "เมโลเอตตา", "genesect": "เกโนเซ็กท์",
  
  "froakie": "เคโรมัตสึ", "frogadier": "เกโคกาชิระ", "greninja": "เก็คโคกะ",
  "xerneas": "เซลเนียส", "yveltal": "อีเวลทอล", "zygarde": "ซีการ์ด",
  "diancie": "ดีแอนซี", "hoopa": "ฮูปา", "volcanion": "โวลเคเนียน",

  "rowlet": "โมคุโร", "dartrix": "ฟุคุสึโร", "decidueye": "จูไนเปอร์",
  "litten": "เนียบี", "torracat": "เนียฮีท", "incineroar": "กาโอกาเอ็น",
  "popplio": "อชิมาริ", "brionne": "โอชาชิมาริ", "primarina": "อชิเรน",
  "mimikyu": "มิมิคคิว", "tapu-koko": "คาปู-โคเคโค", "solgaleo": "โซลกาเลโอ", "lunala": "ลูนาลา",
  "tapu-lele": "คาปู-เตเตฟู", "tapu-bulu": "คาปู-บูลูลู", "tapu-fini": "คาปู-เรฮิเร", "cosmog": "คอสม็อก", "cosmoem": "คอสโมม", "necrozma": "เนครอซมา", "magearna": "มาเกียนา", "marshadow": "มาร์ชาโดว์", "zeraora": "เซราโอรา", "meltan": "เมลตัน", "melmetal": "เมลเมทัล",
  "nihilego": "อุตซึรอยด์", "buzzwole": "มัสชิบูน", "pheromosa": "ฟีโรเช่", "xurkitree": "เด็นจูโมกุ", "celesteela": "เทคคากุยะ", "kartana": "คามิทสึรุงิ", "guzzlord": "อคุจิคิง", "poipole": "เบเวนอม", "naganadel": "อาร์โกยอน", "stakataka": "สึนเดสึนเด", "blacephalon": "ซึกะโดน",

  "grookey": "ซารุโนริ", "thwackey": "บาคีคีย์", "rillaboom": "กอริลลันเดอร์",
  "scorbunny": "ฮิบานี", "raboot": "แรบบิท", "cinderace": "เอสเบิร์น",
  "sobble": "เมซซอน", "drizzile": "จิเมเลียน", "inteleon": "อินเทเลียน",
  "zacian": "ซาเชียน", "zamazenta": "ซามาเซนตา", "eternatus": "มุเก็นไดนา",
  "regieleki": "เรจิเอเลคิ", "regidrago": "เรจิดราโก", "glastrier": "บลิซซาพอส", "spectrier": "เรสพอส", "calyrex": "บัดเดร็กซ์", "zarude": "ซารูด", "enamorus": "เลิฟทรอส",

  "sprigatito": "เนียวฮะ", "floragato": "เนียโรเต", "meowscarada": "มาสเคอเนีย",
  "fuecoco": "โฮเกเตอร์", "crocalor": "อจิเกเตอร์", "skeledirge": "ลาวด์โบน",
  "quaxly": "แคว็กซ์", "quaxwell": "แคว็กซ์เวล", "quaquaval": "เวนิแคว็กซ์",
  "koraidon": "โคไรดอน", "miraidon": "มิไรดอน", "ogerpon": "โอกะปอน", "terapagos": "เทราปากอส",
  "ting-lu": "ติ่งลู่", "chien-pao": "เจี้ยนเปา", "wo-chien": "โฉงเจี้ยน", "chi-yu": "อวี้รุ่ย", "okidogi": "อี้อินุ", "munkidori": "มาชิมาชิระ", "fezandipiti": "คิจิคิสึ", "pecharunt": "โมโมวาโร่"
};

export const POKEDEX_ENTRIES_TH = {
  1: "ตั้งแต่เกิดมาจะมีเมล็ดพืชแปลกๆ ปลูกอยู่ที่หลัง เมล็ดจะโตขึ้นพร้อมกับตัวมันคอยดูดซับสารอาหาร",
  4: "ไฟที่หางคือสัญลักษณ์แห่งชีวิตและอารมณ์ หากไฟดับลง ชีวิตของมันก็จะจบสิ้นลงด้วย",
  5: "เมื่อมันแกว่งหางที่ลุกเป็นไฟ อุณหภูมิรอบข้างจะพุ่งสูงขึ้นจนร้อนระอุแทบทนไม่ได้",
  6: "พ่นไฟที่ร้อนแรงจนสามารถละลายหินผาได้ ว่ากันว่ามันมักจะเป็นต้นเหตุของไฟป่าใหญ่",
  7: "กระดองของมันไม่เพียงแค่ใช้ป้องกันตัว แต่รูปทรงที่โค้งมนยังช่วยลดแรงต้านน้ำ ทำให้ว่ายน้ำได้เร็วมาก",
  25: "มักจะสะสมไฟฟ้าไว้ที่ถุงลมบริเวณแก้มทั้งสองข้าง เมื่อรู้สึกถึงอันตรายจะปล่อยกระแสไฟฟ้าแรงสูงออกมา",
  133: "มีพันธุกรรมที่ไม่เสถียรอย่างมาก ทำให้สามารถวิวัฒนาการเปลี่ยนรูปแบบไปตามสภาพแวดล้อมที่อยู่อาศัยได้",
  143: "มันจะไม่พอใจถ้าไม่ได้กินอาหารวันละ 400 กิโลกรัม เมื่อกินอิ่มแล้วมันก็จะนอนหลับไปทันที",
  149: "เป็นโปเกมอนที่จิตใจดีและรักสงบ ว่ากันว่ามันจะบินไปช่วยเหลือผู้คนที่กำลังจะจมน้ำกลางทะเล",
  150: "โปเกมอนที่ถูกสร้างขึ้นจากการตัดต่อพันธุกรรม มีพลังจิตที่แข็งแกร่งที่สุดและมีจิตใจที่เยือกเย็น",
  151: "โปเกมอนมายาที่ว่ากันว่ามีรหัสพันธุกรรมของโปเกมอนทุกตัวบนโลกซ่อนอยู่ในร่างกายของมัน",
  249: "เทพเจ้าแห่งท้องทะเล มีพลังปีกมหาศาลที่สามารถสร้างพายุใหญ่พัดกระหน่ำได้ยาวนานถึง 40 วัน",
  250: "ขนของมันส่องประกายเจ็ดสี ว่ากันว่าผู้ใดที่ได้เห็นโฮโอจะได้รับความสุขและโชคดีไปตลอดกาล",
  384: "อาศัยอยู่ในชั้นบรรยากาศโอโซน คอยกลืนกินอุกกาบาตเพื่อใช้เป็นพลังงาน ว่ากันว่ามันจะลงมาเมื่อกราดอนและไคโอกาสู้กัน",
  448: "สามารถอ่านคลื่นพลังงาน (Aura) ของสิ่งมีชีวิตได้ แม้จะหลับตาอยู่ก็รับรู้ความรู้สึกของศัตรูได้จากระยะไกล",
  658: "บีบอัดน้ำจนเป็นดาวกระจายที่คมกริบ การเคลื่อนไหวของมันรวดเร็วและว่องไวราวกับนินจา"
};

export const ITEMS_PER_PAGE = 50;
