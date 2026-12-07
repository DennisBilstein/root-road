/* Werkstattaufgaben der Spur javascript (Original Root Road). Wird erst geladen, wenn die Spur in der Werkstatt geöffnet wird. */
(function(){
var W=window.RP_WS,L=W.L,need=W.need,bad=W.bad;
var tasks=[
  {id:'js-w1',modules:['js-m1'],lesson:'js-m1-l3',level:'schwer',type:'run',language:'javascript',functionName:'summarize',
    title:'Lernzeit-Statistik auswerten',
    text:'Implementiere summarize(entries). Jeder Eintrag hat topic (Text) und minutes (Zahl). Gruppiere nach dem getrimmten Thema und gib je Thema ein Objekt { topic, total, count, average } zurück.',
    details:['Ungültige Einträge werden übersprungen: kein Objekt, topic kein Text oder nach trim leer, minutes keine endliche Zahl oder negativ.','average ist total / count, gerundet auf eine Nachkommastelle.','Sortiere nach total absteigend, bei Gleichstand nach topic alphabetisch aufsteigend.','Die übergebene Liste darf nicht verändert werden.'],
    starter:L('function summarize(entries) {','  // 1. Einträge prüfen und nach Thema sammeln','  // 2. Durchschnitt berechnen und runden','  // 3. sortieren','  return [];','}'),
    cases:[
      {name:'normaler Fall',args:[[{topic:'SQL',minutes:30},{topic:'Java',minutes:45},{topic:'SQL',minutes:20}]],expected:[{topic:'SQL',total:50,count:2,average:25},{topic:'Java',total:45,count:1,average:45}]},
      {name:'leere Liste',args:[[]],expected:[]},
      {name:'trimmen und ungültige Einträge',args:[[{topic:' Java ',minutes:10},{topic:'Java',minutes:20},{topic:'',minutes:5},{topic:'Git',minutes:-1},{topic:'Git',minutes:'20'},{minutes:5}]],expected:[{topic:'Java',total:30,count:2,average:15}]},
      {name:'Gleichstand alphabetisch',args:[[{topic:'B',minutes:10},{topic:'A',minutes:10}]],expected:[{topic:'A',total:10,count:1,average:10},{topic:'B',total:10,count:1,average:10}]},
      {name:'Rundung auf eine Stelle',args:[[{topic:'X',minutes:10},{topic:'X',minutes:11},{topic:'X',minutes:11}]],expected:[{topic:'X',total:32,count:3,average:10.7}]},
      {name:'null-Eintrag und 0 Minuten',args:[[null,{topic:'Y',minutes:0}]],expected:[{topic:'Y',total:0,count:1,average:0}]}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
      bad(/\bentries\s*\.\s*sort\s*\(/,'sort() verändert das Original. Sortiere eine neue Liste, die Eingabe bleibt unverändert.'),
      bad(/\.sort\s*\(\s*\)/,'sort() ohne Vergleichsfunktion sortiert Zahlen als Text.')
    ],
    solution:L('function summarize(entries) {','  const groups = new Map();','  for (const entry of entries) {','    if (!entry || typeof entry.topic !== "string" || typeof entry.minutes !== "number") continue;','    if (!Number.isFinite(entry.minutes) || entry.minutes < 0) continue;','    const topic = entry.topic.trim();','    if (topic === "") continue;','    const group = groups.get(topic) ?? { topic, total: 0, count: 0 };','    group.total += entry.minutes;','    group.count += 1;','    groups.set(topic, group);','  }','  return [...groups.values()]','    .map((g) => ({ topic: g.topic, total: g.total, count: g.count, average: Math.round((g.total / g.count) * 10) / 10 }))','    .sort((a, b) => b.total - a.total || (a.topic < b.topic ? -1 : a.topic > b.topic ? 1 : 0));','}'),
    hint:'Sammle zuerst in einer Map (Thema → Summe und Anzahl), prüfe jeden Eintrag vorher, und sortiere erst am Ende die fertige Ergebnisliste.',
    why:'Eingaben prüfen, gruppieren, runden und stabil sortieren ist der Kern vieler Auswertungen. Gerundet wird erst am Schluss, und die Eingabe bleibt unverändert.'},

  {id:'js-w2',modules:['js-m1'],lesson:'js-m1-l3',level:'schwer',type:'run',language:'javascript',functionName:'addItem',functionNames:['addItem','cartTotal','applyCoupon'],
    title:'Warenkorb mit Gutschein (Geld in Cent)',
    text:'Implementiere drei Funktionen. Ein Warenkorb ist eine Liste von Zeilen { sku, priceCents, qty }.',
    details:['addItem(cart, item) gibt einen NEUEN Warenkorb zurück. Gleiche sku erhöht qty, eine neue sku wird hinten angehängt. Ist qty keine ganze Zahl ≥ 1, wirf einen Error („Ungültige Menge“).','cartTotal(cart) liefert die Summe priceCents * qty als ganze Zahl.','applyCoupon(totalCents, code): „SAVE10“ zieht 10 % ab (Rabatt auf ganze Cent abgerundet), „FIX5“ zieht 500 Cent ab, aber nie unter 0. Jeder andere Code wirft einen Error („Unbekannter Code“).','Geld bleibt in ganzen Cent, kein toFixed und kein parseFloat.'],
    starter:L('function addItem(cart, item) {','  return cart;','}','','function cartTotal(cart) {','  return 0;','}','','function applyCoupon(totalCents, code) {','  return totalCents;','}'),
    cases:[
      {name:'neue Zeile',fn:'addItem',args:[[],{sku:'A',priceCents:1000,qty:2}],expected:[{sku:'A',priceCents:1000,qty:2}]},
      {name:'gleiche sku summiert',fn:'addItem',args:[[{sku:'A',priceCents:1000,qty:2}],{sku:'A',priceCents:1000,qty:1}],expected:[{sku:'A',priceCents:1000,qty:3}]},
      {name:'andere sku hinten',fn:'addItem',args:[[{sku:'A',priceCents:1000,qty:2}],{sku:'B',priceCents:250,qty:1}],expected:[{sku:'A',priceCents:1000,qty:2},{sku:'B',priceCents:250,qty:1}]},
      {name:'Menge 0 wirft',fn:'addItem',args:[[],{sku:'A',priceCents:1000,qty:0}],throws:true,throwsMatch:'Menge'},
      {name:'Menge 1,5 wirft',fn:'addItem',args:[[],{sku:'A',priceCents:1000,qty:1.5}],throws:true,throwsMatch:'Menge'},
      {name:'Summe',fn:'cartTotal',args:[[{sku:'A',priceCents:1000,qty:3},{sku:'B',priceCents:250,qty:2}]],expected:3500},
      {name:'leerer Warenkorb',fn:'cartTotal',args:[[]],expected:0},
      {name:'SAVE10 rundet ab',fn:'applyCoupon',args:[1999,'SAVE10'],expected:1800},
      {name:'FIX5 nie unter 0',fn:'applyCoupon',args:[300,'FIX5'],expected:0},
      {name:'FIX5 normal',fn:'applyCoupon',args:[1500,'FIX5'],expected:1000},
      {name:'unbekannter Code',fn:'applyCoupon',args:[1000,'GRATIS'],throws:true,throwsMatch:'Unbekannt'}
    ],
    rules:[
      bad(/\btoFixed\b|\bparseFloat\b/,'Geld bleibt in ganzen Cent. toFixed und parseFloat arbeiten mit Gleitkomma und Text.'),
      bad(/\bcart\s*\.\s*push\s*\(/,'cart.push verändert den übergebenen Warenkorb. Baue ein neues Array.'),
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.')
    ],
    solution:L('function addItem(cart, item) {','  if (!Number.isInteger(item.qty) || item.qty < 1) {','    throw new Error("Ungültige Menge");','  }','  const exists = cart.some((line) => line.sku === item.sku);','  if (!exists) {','    return [...cart, { ...item }];','  }','  return cart.map((line) => (line.sku === item.sku ? { ...line, qty: line.qty + item.qty } : line));','}','','function cartTotal(cart) {','  return cart.reduce((sum, line) => sum + line.priceCents * line.qty, 0);','}','','function applyCoupon(totalCents, code) {','  if (code === "SAVE10") return totalCents - Math.floor((totalCents * 10) / 100);','  if (code === "FIX5") return Math.max(0, totalCents - 500);','  throw new Error("Unbekannter Code");','}'),
    hint:'Baue in addItem mit map und dem Spread-Operator ein neues Array. Für Gutscheine rechnest du ausschließlich mit ganzen Zahlen und rundest mit Math.floor.',
    why:'Unveränderliche Daten, Fehler bei ungültigen Eingaben und Geld in Cent sind die drei Dinge, die in echten Warenkörben am häufigsten schiefgehen.'},

  {id:'js-w3',modules:['js-m1'],lesson:'js-m1-l5',level:'schwer',type:'run',language:'javascript',functionName:'parseQuery',functionNames:['parseQuery','buildQuery'],
    title:'Query-Strings lesen und bauen',
    text:'Implementiere parseQuery(query) und buildQuery(params) für URL-Parameter wie ?tag=a&tag=b&q=K%C3%B6ln.',
    details:['parseQuery: führendes ? ist optional, leere Teile (&&) werden ignoriert, ein Schlüssel ohne = bekommt den Wert „“. + steht für ein Leerzeichen. Schlüssel und Werte werden mit decodeURIComponent dekodiert. Kommt ein Schlüssel mehrfach vor, wird der Wert eine Liste in Reihenfolge des Auftretens.','Schlüssel wie constructor müssen ganz normale Schlüssel sein.','buildQuery: Schlüssel alphabetisch, Listen als wiederholte Schlüssel, null-Werte werden übersprungen, Schlüssel und Werte mit encodeURIComponent kodieren, Teile mit & verbinden.'],
    starter:L('function parseQuery(query) {','  return {};','}','','function buildQuery(params) {','  return "";','}'),
    cases:[
      {name:'einfach',fn:'parseQuery',args:['?a=1&b=2'],expected:{a:'1',b:'2'}},
      {name:'Plus und Umlaut',fn:'parseQuery',args:['name=Max+Muster&city=K%C3%B6ln'],expected:{name:'Max Muster',city:'Köln'}},
      {name:'wiederholter Schlüssel',fn:'parseQuery',args:['tag=a&tag=b&tag=c'],expected:{tag:['a','b','c']}},
      {name:'leere Teile und Schlüssel ohne Wert',fn:'parseQuery',args:['&&flag&x='],expected:{flag:'',x:''}},
      {name:'Schlüssel constructor',fn:'parseQuery',args:['constructor=1'],expected:{constructor:'1'}},
      {name:'leer',fn:'parseQuery',args:[''],expected:{}},
      {name:'sortiert',fn:'buildQuery',args:[{b:'2',a:'1'}],expected:'a=1&b=2'},
      {name:'kodiert und Liste',fn:'buildQuery',args:[{q:'a b&c',tag:['x','y']}],expected:'q=a%20b%26c&tag=x&tag=y'},
      {name:'null überspringen, 0 und leer behalten',fn:'buildQuery',args:[{a:null,c:0,d:''}],expected:'c=0&d='},
      {name:'Umlaute in Schlüssel und Wert',fn:'buildQuery',args:[{'ü':'ö'}],expected:'%C3%BC=%C3%B6'},
      {name:'leeres Objekt',fn:'buildQuery',args:[{}],expected:''}
    ],
    rules:[
      need('kodiert mit encodeURIComponent',/encodeURIComponent\s*\(/),
      need('dekodiert mit decodeURIComponent',/decodeURIComponent\s*\(/),
      bad(/\beval\b|\bnew\s+Function\b/,'Niemals Text aus einer URL ausführen.'),
      bad(/\bkey\s+in\s+\w+|\bin\s+result\b/,'in findet auch geerbte Schlüssel wie constructor. Nutze Object.hasOwn oder ein Objekt ohne Prototyp (Object.create(null)).',/Object\.create\s*\(\s*null\s*\)|new\s+Map\s*\(/),
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.')
    ],
    solution:L('function parseQuery(query) {','  const result = Object.create(null);','  const text = query.startsWith("?") ? query.slice(1) : query;','  for (const part of text.split("&")) {','    if (part === "") continue;','    const index = part.indexOf("=");','    const rawKey = index === -1 ? part : part.slice(0, index);','    const rawValue = index === -1 ? "" : part.slice(index + 1);','    const key = decodeURIComponent(rawKey.replace(/\\+/g, " "));','    const value = decodeURIComponent(rawValue.replace(/\\+/g, " "));','    if (!(key in result)) {','      result[key] = value;','    } else if (Array.isArray(result[key])) {','      result[key].push(value);','    } else {','      result[key] = [result[key], value];','    }','  }','  return result;','}','','function buildQuery(params) {','  const parts = [];','  for (const key of Object.keys(params).sort()) {','    const values = Array.isArray(params[key]) ? params[key] : [params[key]];','    for (const value of values) {','      if (value === null || value === undefined) continue;','      parts.push(encodeURIComponent(key) + "=" + encodeURIComponent(String(value)));','    }','  }','  return parts.join("&");','}'),
    hint:'Ein Objekt ohne Prototyp (Object.create(null)) kennt constructor nicht als geerbten Schlüssel. Ersetze + vor dem Dekodieren durch ein Leerzeichen.',
    why:'URL-Parameter sind Fremddaten. Dekodieren, Mehrfachwerte und Schlüssel wie constructor sind klassische Fehlerquellen, an denen auch Prototype-Pollution-Lücken entstehen.'},

  {id:'js-w4',modules:['js-m1'],lesson:'js-m1-l3',level:'schwer',type:'run',language:'javascript',functionName:'planTasks',
    title:'Aufgabenplan mit Fristen sortieren',
    text:'Implementiere planTasks(tasks, today). Eine Aufgabe ist { id, title, due, priority, done }. due ist ein Datum als Text YYYY-MM-DD oder null, priority 1 bis 3 (3 ist am wichtigsten).',
    details:['Nur offene Aufgaben (done === false) kommen ins Ergebnis, jeweils als { id, status }.','status: „überfällig“, wenn due vor today liegt, „heute“, wenn due gleich today ist, sonst „offen“. Datumstexte im ISO-Format lassen sich direkt vergleichen.','Reihenfolge: erst überfällig (älteste Frist zuerst), dann heute, dann offen. Innerhalb von heute und offen: priority absteigend, dann Frist aufsteigend (ohne Frist zuletzt), dann id aufsteigend. Bei überfälligen entscheidet nach der Frist priority, dann id.','Die Eingabeliste darf nicht verändert werden.'],
    starter:L('function planTasks(tasks, today) {','  // offene Aufgaben auswählen, Status bestimmen, sortieren','  return [];','}'),
    cases:[
      {name:'gemischter Plan',args:[[{id:1,title:'a',due:'2026-11-20',priority:1,done:false},{id:2,title:'b',due:'2026-11-23',priority:2,done:false},{id:3,title:'c',due:null,priority:3,done:false},{id:4,title:'d',due:'2026-11-25',priority:3,done:false},{id:5,title:'e',due:'2026-11-18',priority:3,done:false},{id:6,title:'f',due:'2026-11-01',priority:3,done:true},{id:7,title:'g',due:'2026-11-24',priority:1,done:false},{id:8,title:'h',due:null,priority:3,done:false}],'2026-11-23'],expected:[{id:5,status:'überfällig'},{id:1,status:'überfällig'},{id:2,status:'heute'},{id:4,status:'offen'},{id:3,status:'offen'},{id:8,status:'offen'},{id:7,status:'offen'}]},
      {name:'leere Liste',args:[[],'2026-11-23'],expected:[]},
      {name:'alles erledigt',args:[[{id:1,title:'a',due:null,priority:1,done:true}],'2026-11-23'],expected:[]},
      {name:'heute: Priorität vor id',args:[[{id:1,title:'a',due:'2026-11-23',priority:1,done:false},{id:2,title:'b',due:'2026-11-23',priority:3,done:false}],'2026-11-23'],expected:[{id:2,status:'heute'},{id:1,status:'heute'}]},
      {name:'überfällig: gleiche Frist, Priorität dann id',args:[[{id:4,title:'a',due:'2026-11-01',priority:1,done:false},{id:3,title:'b',due:'2026-11-01',priority:1,done:false},{id:9,title:'c',due:'2026-11-01',priority:2,done:false}],'2026-11-23'],expected:[{id:9,status:'überfällig'},{id:3,status:'überfällig'},{id:4,status:'überfällig'}]}
    ],
    rules:[
      bad(/\btasks\s*\.\s*sort\s*\(/,'sort() verändert das Original. Filtere zuerst (das ergibt eine neue Liste) und sortiere diese.'),
      bad(/\.sort\s*\(\s*\)/,'sort() ohne Vergleichsfunktion sortiert nach Text, nicht nach deinen Regeln.'),
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==.')
    ],
    solution:L('function planTasks(tasks, today) {','  const rank = { "überfällig": 0, "heute": 1, "offen": 2 };','  const open = tasks.filter((task) => !task.done).map((task) => {','    let status = "offen";','    if (task.due !== null && task.due < today) status = "überfällig";','    else if (task.due === today) status = "heute";','    return { task, status };','  });','  open.sort((a, b) => {','    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];','    if (a.status === "überfällig" && a.task.due !== b.task.due) return a.task.due < b.task.due ? -1 : 1;','    if (b.task.priority !== a.task.priority) return b.task.priority - a.task.priority;','    if (a.task.due !== b.task.due && a.status === "offen") {','      if (a.task.due === null) return 1;','      if (b.task.due === null) return -1;','      return a.task.due < b.task.due ? -1 : 1;','    }','    return a.task.id - b.task.id;','  });','  return open.map(({ task, status }) => ({ id: task.id, status }));','}'),
    hint:'Gib jeder Aufgabe zuerst ihren Status, mach daraus einen Rang und schreibe den Vergleich Schritt für Schritt: erst Rang, dann Frist, dann Priorität, zuletzt id.',
    why:'Mehrstufige Sortierregeln gehören in einen einzigen, lesbaren Vergleich. Wer erst filtert und dann auf der Kopie sortiert, verändert die Eingabe nicht.'}
];
W.add('javascript',tasks);
W.add('javascript',[
{id:'js-w5',modules:['pp-m1'],lesson:'pp-m1-l1',level:'schwer',type:'run',language:'javascript',functionName:'validate',
  title:'DRY: Eine Validierung statt vieler Kopien',
  text:'Drei Formulare prüfen ihre Felder mit fast gleichem Code. Schreibe validate(schema, data) einmal, sodass jedes Formular nur noch ein Schema liefert.',
  details:['schema ist ein Objekt: Feldname → Regeln { type, required, minLength, min, max }. data enthält die Werte.','Gib ein Array von Fehlertexten zurück, in der Reihenfolge der Felder im Schema. Format: "feld: Meldung". Gültige Daten liefern [].','Fehlt ein Wert (undefined, null oder ""), meldet ein Pflichtfeld "feld: fehlt". Ein fehlendes optionales Feld wird übersprungen (keine weiteren Prüfungen).','Ist der Typ falsch (typeof data[feld] !== type), meldet es "feld: muss vom Typ <type> sein" und prüft das Feld nicht weiter.','Zeichenlänge unter minLength: "feld: mindestens <n> Zeichen". Zahl unter min: "feld: mindestens <n>", über max: "feld: höchstens <n>".','Unbekannte Felder in data werden ignoriert. Die Eingaben bleiben unverändert.'],
  starter:L('function validate(schema, data) {','  // eine Schleife über die Felder des Schemas','  return [];','}'),
  cases:[
    {name:'gültige Daten',args:[{name:{type:'string',required:true,minLength:2},age:{type:'number',min:0,max:150}},{name:'Ada',age:36}],expected:[]},
    {name:'Pflichtfeld fehlt',args:[{name:{type:'string',required:true,minLength:2}},{}],expected:['name: fehlt']},
    {name:'leerer Text zählt als fehlend',args:[{name:{type:'string',required:true}},{name:''}],expected:['name: fehlt']},
    {name:'optionales Feld fehlt',args:[{nick:{type:'string',minLength:3}},{}],expected:[]},
    {name:'falscher Typ',args:[{age:{type:'number',min:0}},{age:'12'}],expected:['age: muss vom Typ number sein']},
    {name:'zu kurz',args:[{name:{type:'string',required:true,minLength:3}},{name:'Al'}],expected:['name: mindestens 3 Zeichen']},
    {name:'Zahl zu klein und zu groß',args:[{a:{type:'number',min:1},b:{type:'number',max:10}},{a:0,b:11}],expected:['a: mindestens 1','b: höchstens 10']},
    {name:'Reihenfolge des Schemas',args:[{z:{type:'string',required:true},a:{type:'string',required:true}},{}],expected:['z: fehlt','a: fehlt']},
    {name:'0 ist ein gültiger Wert',args:[{n:{type:'number',required:true,min:0}},{n:0}],expected:[]},
    {name:'unbekannte Felder werden ignoriert',args:[{a:{type:'string'}},{a:'x',extra:1}],expected:[]}
  ],
  rules:[
    bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
    bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
    bad(/\bif\s*\(\s*(?:field|key|name)\s*===?\s*["']/,'Keine Sonderfälle pro Feldname: Die Regeln stehen im Schema, der Code ist für alle Felder gleich.'),
    bad(/\bdata\s*\[[^\]]*\]\s*=[^=]|\bdelete\s+data\b|\bschema\s*\[[^\]]*\]\s*=[^=]/,'Verändere die Eingaben nicht.')
  ],
  solution:L('function validate(schema, data) {','  const errors = [];','  for (const [field, rules] of Object.entries(schema)) {','    const value = data[field];','    if (value === undefined || value === null || value === "") {','      if (rules.required) errors.push(`${field}: fehlt`);','      continue;','    }','    if (typeof value !== rules.type) {','      errors.push(`${field}: muss vom Typ ${rules.type} sein`);','      continue;','    }','    if (rules.minLength !== undefined && value.length < rules.minLength) {','      errors.push(`${field}: mindestens ${rules.minLength} Zeichen`);','    }','    if (rules.min !== undefined && value < rules.min) {','      errors.push(`${field}: mindestens ${rules.min}`);','    }','    if (rules.max !== undefined && value > rules.max) {','      errors.push(`${field}: höchstens ${rules.max}`);','    }','  }','  return errors;','}'),
  hint:'Drehe das Problem um: Der Code geht einmal durch das Schema, die Besonderheiten jedes Formulars stehen als Daten im Schema.',
  why:'DRY heißt: Wissen steht genau einmal. Wenn drei Formulare dieselbe Prüfung kopieren, muss ein Fehler dreimal behoben werden. Ein Schema macht aus Code Daten – kürzer und testbar.'}
]);
W.add('javascript',[
{id:'js-w6',modules:['js-m1'],lesson:'js-m1-l1',level:'schwer',type:'run',language:'javascript',functionName:'parseCsv',
  title:'CSV mit Anführungszeichen zuverlässig einlesen',
  text:'Implementiere parseCsv(text): Sie zerlegt CSV-Text (RFC 4180) in eine Liste von Zeilen, jede Zeile ist eine Liste von Texten. Ein einfaches split(",") reicht nicht.',
  details:['Felder werden durch Kommas getrennt, Zeilen durch \\n oder \\r\\n.','Ein Feld in doppelten Anführungszeichen darf Kommas, Zeilenumbrüche und verdoppelte Anführungszeichen ("") enthalten; "" steht für ein einzelnes ".','Ein abschließender Zeilenumbruch erzeugt keine leere letzte Zeile. Ein leerer Text ergibt [].','Leere Felder bleiben erhalten ("a,,b" ergibt ["a","","b"]). Leerzeichen werden nicht entfernt.','Ein nie geschlossenes Anführungszeichen wirft einen Error mit dem Text "Anführungszeichen".','Gehe das Zeichen für Zeichen durch (Zustandsautomat), nutze kein regulärer-Ausdruck-Wunder.'],
  starter:L('function parseCsv(text) {','  // Zustand: innerhalb von Anführungszeichen oder nicht','  return [];','}'),
  cases:[
    {name:'einfach',args:['a,b,c\n1,2,3'],expected:[['a','b','c'],['1','2','3']]},
    {name:'leerer Text',args:[''],expected:[]},
    {name:'abschließender Zeilenumbruch',args:['a,b\n'],expected:[['a','b']]},
    {name:'CRLF',args:['a,b\r\nc,d\r\n'],expected:[['a','b'],['c','d']]},
    {name:'leere Felder',args:['a,,b\n,,'],expected:[['a','','b'],['','','']]},
    {name:'Komma im Anführungszeichen',args:['"Hallo, Welt",x'],expected:[['Hallo, Welt','x']]},
    {name:'verdoppeltes Anführungszeichen',args:['"sie sagte ""ja""",x'],expected:[['sie sagte "ja"','x']]},
    {name:'Zeilenumbruch im Feld',args:['"a\nb",c\nd,e'],expected:[['a\nb','c'],['d','e']]},
    {name:'Leerzeichen bleiben',args:[' a , b '],expected:[[' a ',' b ']]},
    {name:'offenes Anführungszeichen',args:['"offen,x'],throws:true,throwsMatch:'Anführungszeichen'}
  ],
  rules:[
    bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
    bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
    bad(/\.split\s*\(\s*["'],["']\s*\)/,'split(",") zerreißt Felder mit Kommas in Anführungszeichen. Lies Zeichen für Zeichen.')
  ],
  solution:L('function parseCsv(text) {','  const rows = [];','  let row = [];','  let field = "";','  let quoted = false;','  let started = false;','  for (let i = 0; i < text.length; i++) {','    const char = text[i];','    if (quoted) {','      if (char === \'"\') {','        if (text[i + 1] === \'"\') {','          field += \'"\';','          i++;','        } else {','          quoted = false;','        }','      } else {','        field += char;','      }','      continue;','    }','    if (char === \'"\') {','      quoted = true;','      started = true;','    } else if (char === ",") {','      row.push(field);','      field = "";','      started = true;','    } else if (char === "\\n" || char === "\\r") {','      if (char === "\\r" && text[i + 1] === "\\n") i++;','      row.push(field);','      rows.push(row);','      row = [];','      field = "";','      started = false;','    } else {','      field += char;','      started = true;','    }','  }','  if (quoted) throw new Error("Anführungszeichen nicht geschlossen");','  if (started || field !== "" || row.length > 0) {','    row.push(field);','    rows.push(row);','  }','  return rows;','}'),
  hint:'Merke dir in einer Variablen, ob du gerade in Anführungszeichen bist. Nur außerhalb sind Komma und Zeilenumbruch Trennzeichen; innerhalb ist ein doppeltes " ein einzelnes ".',
  why:'Fast jede selbstgebaute CSV-Verarbeitung scheitert an Kommas und Zeilenumbrüchen innerhalb von Feldern. Ein kleiner Zustandsautomat ist kürzer und sicherer als Sonderfall-Patches.'},
{id:'js-w7',modules:['js-m1'],lesson:'js-m1-l2',level:'schwer',type:'run',language:'javascript',functionName:'planOrder',
  title:'Aufgabenreihenfolge mit Abhängigkeiten',
  text:'Implementiere planOrder(tasks): Jede Aufgabe hat eine id und eine Liste deps mit den ids, die vorher erledigt sein müssen. Gib die ids in einer gültigen Reihenfolge zurück.',
  details:['Eine Aufgabe erscheint erst, nachdem alle ihre Abhängigkeiten erschienen sind.','Bei freier Wahl gilt die Reihenfolge der Eingabe (stabil).','Eine Abhängigkeit auf eine unbekannte id wirft einen Error mit dem Text "unbekannt" und der id.','Ein Zyklus (a braucht b, b braucht a) wirft einen Error mit dem Text "Zyklus".','Doppelte ids in der Eingabe werfen einen Error mit dem Text "doppelt".','Die Eingabe bleibt unverändert.'],
  starter:L('function planOrder(tasks) {','  return tasks.map((task) => task.id);','}'),
  cases:[
    {name:'bereits geordnet',args:[[{id:'a',deps:[]},{id:'b',deps:['a']}]],expected:['a','b']},
    {name:'Abhängigkeit steht später',args:[[{id:'b',deps:['a']},{id:'a',deps:[]}]],expected:['a','b']},
    {name:'stabile Reihenfolge bei freier Wahl',args:[[{id:'x',deps:[]},{id:'y',deps:[]},{id:'z',deps:['y']}]],expected:['x','y','z']},
    {name:'Raute',args:[[{id:'d',deps:['b','c']},{id:'b',deps:['a']},{id:'c',deps:['a']},{id:'a',deps:[]}]],expected:['a','b','c','d']},
    {name:'leere Liste',args:[[]],expected:[]},
    {name:'Zyklus',args:[[{id:'a',deps:['b']},{id:'b',deps:['a']}]],throws:true,throwsMatch:'Zyklus'},
    {name:'Selbstabhängigkeit',args:[[{id:'a',deps:['a']}]],throws:true,throwsMatch:'Zyklus'},
    {name:'unbekannte Abhängigkeit',args:[[{id:'a',deps:['zzz']}]],throws:true,throwsMatch:'unbekannt'},
    {name:'doppelte id',args:[[{id:'a',deps:[]},{id:'a',deps:[]}]],throws:true,throwsMatch:'doppelt'}
  ],
  rules:[
    bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
    bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
    bad(/\btasks\s*\.\s*sort\s*\(|\btasks\s*\.\s*(?:push|pop|shift|splice)\s*\(/,'Verändere die Eingabe nicht.')
  ],
  solution:L('function planOrder(tasks) {','  const byId = new Map();','  for (const task of tasks) {','    if (byId.has(task.id)) throw new Error("id doppelt: " + task.id);','    byId.set(task.id, task);','  }','  for (const task of tasks) {','    for (const dep of task.deps) {','      if (!byId.has(dep)) throw new Error("Abhängigkeit unbekannt: " + dep);','    }','  }','  const order = [];','  const state = new Map();','  function visit(id) {','    if (state.get(id) === "done") return;','    if (state.get(id) === "active") throw new Error("Zyklus bei " + id);','    state.set(id, "active");','    for (const dep of byId.get(id).deps) visit(dep);','    state.set(id, "done");','    order.push(id);','  }','  for (const task of tasks) visit(task.id);','  return order;','}'),
  hint:'Tiefensuche: Besuche zuerst alle Abhängigkeiten, hänge dann die Aufgabe selbst an. Wer gerade „in Arbeit“ ist und nochmal erreicht wird, bildet einen Zyklus.',
  why:'Abhängigkeitsauflösung steckt in Build-Werkzeugen, Paketmanagern und Migrationen. Wichtig ist das Erkennen von Zyklen, damit nichts endlos läuft.'},
{id:'js-w8',modules:['js-m1'],lesson:'js-m1-l3',level:'schwer',type:'run',language:'javascript',functionName:'simulateLru',
  title:'LRU-Cache simulieren',
  text:'Implementiere simulateLru(capacity, ops): ein Cache mit fester Größe, der bei Überlauf den am längsten ungenutzten Eintrag entfernt.',
  details:['ops ist eine Liste von Befehlen: ["put", key, value] oder ["get", key].','put legt den Wert an oder überschreibt ihn; der Schlüssel gilt danach als zuletzt benutzt. Ist der Cache voll, fliegt zuvor der am längsten unbenutzte Schlüssel raus.','get liefert den Wert (oder null, wenn der Schlüssel fehlt) und markiert den Schlüssel als zuletzt benutzt.','Rückgabe: { results, keys }. results enthält je get-Befehl eine Antwort in der Reihenfolge der Befehle; keys sind die Schlüssel am Ende, vom ältesten zum neuesten.','Eine Kapazität unter 1 wirft einen Error mit dem Text "capacity". Nutze eine Map (sie merkt sich die Einfügereihenfolge).'],
  starter:L('function simulateLru(capacity, ops) {','  return { results: [], keys: [] };','}'),
  cases:[
    {name:'einfaches put und get',args:[2,[['put','a',1],['get','a'],['get','b']]],expected:{results:[1,null],keys:['a']}},
    {name:'ältester fliegt raus',args:[2,[['put','a',1],['put','b',2],['put','c',3],['get','a'],['get','c']]],expected:{results:[null,3],keys:['b','c']}},
    {name:'get frischt auf',args:[2,[['put','a',1],['put','b',2],['get','a'],['put','c',3],['get','b'],['get','a']]],expected:{results:[1,null,1],keys:['c','a']}},
    {name:'put überschreibt und frischt auf',args:[2,[['put','a',1],['put','b',2],['put','a',9],['put','c',3],['get','a'],['get','b']]],expected:{results:[9,null],keys:['c','a']}},
    {name:'Wert 0 und leerer Text sind gültig',args:[2,[['put','x',0],['put','y',''],['get','x'],['get','y']]],expected:{results:[0,''],keys:['x','y']}},
    {name:'Kapazität 1',args:[1,[['put','a',1],['put','b',2],['get','a'],['get','b']]],expected:{results:[null,2],keys:['b']}},
    {name:'ungültige Kapazität',args:[0,[]],throws:true,throwsMatch:'capacity'}
  ],
  rules:[
    bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
    bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
    bad(/\bif\s*\(\s*!\s*(?:cache|map)\s*\.\s*get\s*\(/,'Wert 0 oder "" ist gültig: Prüfe mit has(), nicht mit der Wahrheit des Werts.')
  ],
  solution:L('function simulateLru(capacity, ops) {','  if (!Number.isInteger(capacity) || capacity < 1) throw new Error("capacity muss mindestens 1 sein");','  const cache = new Map();','  const results = [];','  for (const [command, key, value] of ops) {','    if (command === "get") {','      if (!cache.has(key)) {','        results.push(null);','        continue;','      }','      const current = cache.get(key);','      cache.delete(key);','      cache.set(key, current);','      results.push(current);','    } else if (command === "put") {','      if (cache.has(key)) cache.delete(key);','      else if (cache.size >= capacity) cache.delete(cache.keys().next().value);','      cache.set(key, value);','    }','  }','  return { results, keys: [...cache.keys()] };','}'),
  hint:'Eine Map behält die Einfügereihenfolge. Löschst du einen Schlüssel und legst ihn neu an, wandert er ans Ende, der erste Schlüssel ist dann der älteste.',
  why:'Caches begrenzen Speicher und Kosten. Die Regel „am längsten ungenutzt zuerst raus“ hält die häufig genutzten Daten bereit und ist mit einer Map in wenigen Zeilen umsetzbar.'},
{id:'js-w9',modules:['js-m1','pp-m1'],lesson:'js-m1-l3',level:'schwer',type:'run',language:'javascript',functionName:'mergeConfigJson',
  title:'Konfigurationen zusammenführen ohne Prototype Pollution',
  text:'Implementiere mergeConfigJson(baseJson, overrideJson): Beide Argumente sind JSON-Texte. Gib { merged, polluted } zurück.',
  details:['merged ist das tief zusammengeführte Objekt: Objekte werden rekursiv gemischt, alle anderen Werte (auch Arrays und null) ersetzt der Überschreibwert.','Die Schlüssel "__proto__", "constructor" und "prototype" werden auf jeder Ebene ignoriert.','polluted ist true, wenn nach dem Zusammenführen ({}).polluted !== undefined gilt (sollte immer false sein).','Die geparsten Eingaben dürfen nicht verändert werden: Baue ein neues Objekt.','Ungültiges JSON wirft den Fehler von JSON.parse weiter (nicht verschlucken).'],
  starter:L('function mergeConfigJson(baseJson, overrideJson) {','  return { merged: {}, polluted: false };','}'),
  cases:[
    {name:'einfach',args:['{"a":1,"b":2}','{"b":3,"c":4}'],expected:{merged:{a:1,b:3,c:4},polluted:false}},
    {name:'tief gemischt',args:['{"db":{"host":"x","port":1}}','{"db":{"port":2}}'],expected:{merged:{db:{host:'x',port:2}},polluted:false}},
    {name:'Arrays werden ersetzt',args:['{"a":[1,2,3]}','{"a":[9]}'],expected:{merged:{a:[9]},polluted:false}},
    {name:'null überschreibt',args:['{"a":{"b":1}}','{"a":null}'],expected:{merged:{a:null},polluted:false}},
    {name:'__proto__ wird ignoriert',args:['{}','{"__proto__":{"polluted":true}}'],expected:{merged:{},polluted:false}},
    {name:'verschachtelt: constructor und prototype',args:['{"a":{}}','{"a":{"constructor":{"prototype":{"polluted":1}},"ok":1}}'],expected:{merged:{a:{ok:1}},polluted:false}},
    {name:'Objekt ersetzt Zahl',args:['{"a":1}','{"a":{"b":2}}'],expected:{merged:{a:{b:2}},polluted:false}},
    {name:'ungültiges JSON',args:['{','{}'],throws:true,throwsMatch:'JSON'}
  ],
  rules:[
    bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
    bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
    bad(/Object\s*\.\s*assign\s*\(\s*(?:base|a|target)\b|\bJSON\s*\.\s*parse\s*\([^)]*,\s*(?:function|\()/,'Weder Object.assign auf die Eingabe noch ein Reviver lösen das Problem: Filtere die gefährlichen Schlüssel beim Zusammenführen.')
  ],
  solution:L('const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);','','function isPlainObject(value) {','  return value !== null && typeof value === "object" && !Array.isArray(value);','}','','function merge(base, override) {','  const result = {};','  for (const [key, value] of Object.entries(base)) {','    if (!BLOCKED.has(key)) result[key] = value;','  }','  for (const [key, value] of Object.entries(override)) {','    if (BLOCKED.has(key)) continue;','    result[key] = isPlainObject(value) && isPlainObject(result[key]) ? merge(result[key], value) : isPlainObject(value) ? merge({}, value) : value;','  }','  return result;','}','','function mergeConfigJson(baseJson, overrideJson) {','  const merged = merge(JSON.parse(baseJson), JSON.parse(overrideJson));','  return { merged, polluted: ({}).polluted !== undefined };','}'),
  hint:'JSON.parse erzeugt „__proto__“ als ganz normalen eigenen Schlüssel. Wer ihn beim Zusammenführen blind kopiert, kann Object.prototype verändern.',
  why:'Prototype Pollution entsteht, wenn fremde Schlüssel unkontrolliert in Objekte gemischt werden. Eine Sperrliste und ein neues Zielobjekt schließen die Lücke.'}
]);
var VJ='Begleitaufgabe zum Video „Learn JavaScript - Full Course for Beginners“ (freeCodeCamp)';
var VA='Begleitaufgabe zum Video „The Async Await Episode I Promised“ (Fireship)';
var LESSON_API=L('const LESSONS = { 1: "Variablen", 2: "Schleifen", 3: "Objekte" };','','// Simuliert eine Anfrage an den Server. Bleibt unverändert.','async function fetchLesson(id) {','  if (!Object.hasOwn(LESSONS, id)) throw new Error("Lektion " + id + " unbekannt");','  return { id, title: LESSONS[id] };','}','');
var tasks_javascript=[
  {id:'js-v1',modules:['js-m1'],lesson:'js-m1-l1',level:'leicht',video:'PkZNo7MFNFg',type:'run',language:'javascript',functionName:'initials',
    title:'Initialen für den Profil-Avatar',
    text:'Im Lernjournal zeigt jedes Profil einen runden Avatar mit Initialen. Bei „  ada  lovelace “ erscheint aber nur ein Leerzeichen, weil der Code einfach das erste Zeichen nimmt. Implementiere initials(fullName). '+VJ+', Kapitel „Bracket Notation“ (ab 0:32:01) und „Find the Nth Character“ (ab 0:34:23).',
    details:['Nimm von jedem Wort den ersten Buchstaben und schreibe ihn groß. „Grace Brewster Hopper“ ergibt „GBH“.','Äußere und doppelte Leerzeichen erzeugen keine leeren Initialen. Ein leerer Name ergibt "".','Das Video nutzt oft var. Hier gilt const und let.'],
    starter:L('function initials(fullName) {','  return fullName[0];','}'),
    cases:[
      {name:'zwei Wörter',args:['Ada Lovelace'],expected:'AL'},
      {name:'drei Wörter',args:['Grace Brewster Hopper'],expected:'GBH'},
      {name:'Leerzeichen außen und doppelt',args:['  ada  lovelace '],expected:'AL'},
      {name:'Umlaut am Anfang',args:['émile zola'],expected:'ÉZ'},
      {name:'leerer Name',args:[''],expected:''},
      {name:'nur Leerzeichen',args:['   '],expected:''}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
      bad(/\breturn\s+fullName\s*\[\s*0\s*\]/,'Das erste Zeichen des ganzen Textes ist nur eine Initiale – oder ein Leerzeichen. Zerlege den Namen in Wörter.')
    ],
    solution:L('function initials(fullName) {','  const words = fullName.trim().split(" ");','  let result = "";','  for (const word of words) {','    if (word === "") continue;','    result += word[0].toUpperCase();','  }','  return result;','}'),
    hint:'trim() entfernt die äußeren Leerzeichen, split(" ") zerlegt in Wörter. Doppelte Leerzeichen erzeugen leere Wörter, die du überspringst.',
    why:'Strings sind unveränderlich. word[0] liest ein Zeichen, toUpperCase() liefert einen neuen String. Leere Teile nach split sind ein typischer Stolperstein bei Nutzereingaben, die man nicht kontrolliert. Prüfe manuell: In der Browserkonsole liefert initials("  ada  lovelace ") den Text "AL" und initials("") einen leeren String ohne Fehler.'},

  {id:'js-v2',modules:['js-m1'],lesson:'js-m1-l1',level:'leicht',video:'PkZNo7MFNFg',type:'run',language:'javascript',functionName:'gradeLabel',
    title:'Quiz-Bewertung in der richtigen Reihenfolge',
    text:'Nach dem Quiz zeigt die App eine Bewertung. Wer 95 Punkte hat, liest aber „bestanden“ statt „sehr gut“: Die erste passende Bedingung gewinnt, und die schwächste steht ganz oben. Implementiere gradeLabel(points). '+VJ+', Kapitel „Logical Order in If Else Statements“ (ab 1:23:30) und „Chaining If Else Statements“ (ab 1:24:45).',
    details:['Ab 90 Punkten: „sehr gut“, ab 75: „gut“, ab 50: „bestanden“, darunter: „nicht bestanden“.','Ist points keine ganze Zahl von 0 bis 100 (auch der Text "80"), liefert die Funktion „ungültig“.'],
    starter:L('function gradeLabel(points) {','  if (points >= 50) return "bestanden";','  else if (points >= 75) return "gut";','  else if (points >= 90) return "sehr gut";','  return "nicht bestanden";','}'),
    cases:[
      {name:'95 Punkte',args:[95],expected:'sehr gut'},
      {name:'Grenze 90',args:[90],expected:'sehr gut'},
      {name:'89 Punkte',args:[89],expected:'gut'},
      {name:'Grenze 75',args:[75],expected:'gut'},
      {name:'Grenze 50',args:[50],expected:'bestanden'},
      {name:'49 Punkte',args:[49],expected:'nicht bestanden'},
      {name:'0 Punkte',args:[0],expected:'nicht bestanden'},
      {name:'100 Punkte',args:[100],expected:'sehr gut'},
      {name:'über 100',args:[101],expected:'ungültig'},
      {name:'negativ',args:[-1],expected:'ungültig'},
      {name:'Kommazahl',args:[7.5],expected:'ungültig'},
      {name:'Text statt Zahl',args:['80'],expected:'ungültig'}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==. Sonst gilt auch der Text "80" als Zahl.'),
      bad(/>=\s*50\b[\s\S]*>=\s*(?:75|90)\b/,'Die erste wahre Bedingung gewinnt. Prüfe bei >= die höchste Grenze zuerst.')
    ],
    solution:L('function gradeLabel(points) {','  if (!Number.isInteger(points) || points < 0 || points > 100) return "ungültig";','  if (points >= 90) return "sehr gut";','  if (points >= 75) return "gut";','  if (points >= 50) return "bestanden";','  return "nicht bestanden";','}'),
    hint:'Prüfe zuerst, ob die Eingabe überhaupt gültig ist, und kehre dann von der höchsten Grenze abwärts. Nach einem return läuft nichts weiter.',
    why:'Eine if-Kette prüft von oben nach unten und stoppt beim ersten Treffer. Bei >= muss deshalb die strengste Grenze oben stehen, sonst sind die unteren Zweige unerreichbar. Number.isInteger lehnt Texte und Kommazahlen ab, ohne umzuwandeln. Prüfe manuell: Rufe die Funktion in der Konsole mit 90, 89, 50 und 49 auf. Genau an den Grenzen wechselt die Bewertung.'},

  {id:'js-v3',modules:['js-m1'],lesson:'js-m1-l1',level:'mittel',video:'PkZNo7MFNFg',type:'run',language:'javascript',functionName:'longestStreak',
    title:'Längste Lernserie zählen',
    text:'Das Lernjournal speichert pro Tag die gelernten Minuten. Für das Abzeichen „Serie“ zählt die längste Folge von Tagen hintereinander, an denen das Tagesziel erreicht wurde. Implementiere longestStreak(minutesPerDay, goal). '+VJ+', Kapitel „Iterate Through an Array with a For Loop“ (ab 2:17:08).',
    details:['Ein Tag zählt, wenn seine Minuten mindestens goal betragen. Ein Tag darunter beendet die laufende Serie.','Die Reihenfolge der Tage zählt, sortiere also nicht. Eine leere Liste ergibt 0.'],
    starter:L('function longestStreak(minutesPerDay, goal) {','  let count = 0;','  for (let i = 0; i < minutesPerDay.length; i++) {','    if (minutesPerDay[i] > goal) count += 1;','  }','  return count;','}'),
    cases:[
      {name:'Serie am Ende',args:[[30,40,10,50,60,70],30],expected:3},
      {name:'Serie am Anfang',args:[[45,45,0,45],30],expected:2},
      {name:'genau das Ziel zählt',args:[[10,10,10],10],expected:3},
      {name:'nie erreicht',args:[[5,5],10],expected:0},
      {name:'leere Liste',args:[[],20],expected:0},
      {name:'einzelne Tage',args:[[20,0,20,0,20],20],expected:1}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.'),
      bad(/\.sort\s*\(/,'Sortieren zerstört die Reihenfolge der Tage, und darum geht es bei einer Serie.'),
      need('eine Schleife über die Tage',/\bfor\s*\(|\bwhile\s*\(|\.forEach\s*\(/)
    ],
    solution:L('function longestStreak(minutesPerDay, goal) {','  let best = 0;','  let current = 0;','  for (let i = 0; i < minutesPerDay.length; i++) {','    if (minutesPerDay[i] >= goal) {','      current += 1;','      if (current > best) best = current;','    } else {','      current = 0;','    }','  }','  return best;','}'),
    hint:'Du brauchst zwei Zähler: die laufende Serie und die beste bisher. Ein verfehlter Tag setzt nur die laufende Serie zurück.',
    why:'Der Startcode zählt alle Tage über dem Ziel, egal ob sie zusammenhängen, und vergisst die Grenze genau am Ziel. Zwei Variablen mit klarer Aufgabe sind das Grundmuster für viele Auswertungen über Folgen. Prüfe manuell: Gehe [30, 40, 10, 50, 60, 70] mit Ziel 30 im Debugger Schritt für Schritt durch und beobachte current und best.'},

  {id:'js-v4',modules:['js-m1'],lesson:'js-m1-l2',level:'mittel',video:'PkZNo7MFNFg',type:'run',language:'javascript',functionName:'pageOf',
    title:'Seiten der Lektionsliste mit Standardwerten',
    text:'Die Lektionsliste wird seitenweise angezeigt. Ohne Angaben soll Seite 1 mit 3 Einträgen kommen. Bei einer Seite außerhalb des Bereichs liefert die Funktion null, damit die Oberfläche „Seite nicht gefunden“ zeigt. Implementiere pageOf(items, page, size). '+VJ+', Kapitel „Return Early Pattern for Functions“ (ab 1:42:20) und „Default Parameters“ (ab 2:53:04).',
    details:['Setze die Standardwerte page = 1 und size = 3 direkt in der Parameterliste.','Rückgabe: { items, page, pages }. pages ist die Anzahl der Seiten, mindestens 1, auch bei einer leeren Liste.','Ist page keine ganze Zahl, kleiner als 1 oder größer als pages, gib sofort null zurück. Die Eingabeliste bleibt unverändert.'],
    starter:L('function pageOf(items, page, size) {','  page = page || 1;','  size = size || 3;','  return { items: items.splice((page - 1) * size, size), page, pages: 1 };','}'),
    cases:[
      {name:'Standardwerte',args:[['a','b','c','d','e','f','g']],expected:{items:['a','b','c'],page:1,pages:3}},
      {name:'letzte Seite',args:[['a','b','c','d','e','f','g'],3],expected:{items:['g'],page:3,pages:3}},
      {name:'eigene Größe',args:[['a','b','c','d','e','f','g'],2,5],expected:{items:['f','g'],page:2,pages:2}},
      {name:'leere Liste',args:[[]],expected:{items:[],page:1,pages:1}},
      {name:'Seite zu groß',args:[['a','b','c','d'],3],expected:null},
      {name:'Seite 0',args:[['a','b'],0],expected:null},
      {name:'Kommazahl',args:[['a','b'],1.5],expected:null}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\bitems\s*\.\s*splice\s*\(/,'splice schneidet die Einträge aus der Originalliste heraus. slice liefert eine Kopie.'),
      bad(/\b(?:page|size)\s*=\s*(?:page|size)\s*\|\|/,'|| ersetzt auch 0 durch den Standardwert. Standardparameter greifen nur bei undefined.'),
      need('Standardwerte page = 1 und size = 3 in der Parameterliste',/\(\s*items\s*,\s*page\s*=\s*1\s*,\s*size\s*=\s*3\s*\)/,/pageOf/)
    ],
    solution:L('function pageOf(items, page = 1, size = 3) {','  const pages = Math.max(1, Math.ceil(items.length / size));','  if (!Number.isInteger(page) || page < 1 || page > pages) return null;','  const start = (page - 1) * size;','  return { items: items.slice(start, start + size), page, pages };','}'),
    hint:'Berechne zuerst pages, prüfe dann page und kehre bei einem ungültigen Wert früh mit null zurück. Der Rest der Funktion kennt danach nur noch gültige Seiten.',
    why:'Standardparameter gelten nur, wenn ein Argument fehlt oder undefined ist. page || 1 macht dagegen aus der ungültigen Seite 0 still die Seite 1. Ein früher Ausstieg hält den Normalfall flach, und slice lässt die Liste des Aufrufers unberührt. Prüfe manuell: pageOf(liste, 0) liefert null, und nach pageOf(liste) hat liste noch alle Einträge.'},

  {id:'js-v5',modules:['js-m1'],lesson:'js-m1-l3',level:'mittel',video:'PkZNo7MFNFg',type:'run',language:'javascript',functionName:'priceFor',
    title:'Preisliste als Nachschlage-Objekt',
    text:'Der Kiosk der Lerngruppe hat eine Preisliste als Objekt: Artikelcode → Preis in Cent. Wasser kostet 0 Cent und wird trotzdem als „unbekannt“ gemeldet, und der Code „toString“ liefert eine Funktion statt null. Implementiere priceFor(prices, code). '+VJ+', Kapitel „Objects for Lookups“ (ab 1:55:54) und „Testing Objects for Properties“ (ab 1:57:43).',
    details:['Gib den Preis zurück, wenn code eine eigene Eigenschaft von prices ist, sonst null.','0 ist ein gültiger Preis. Geerbte Namen wie toString oder constructor sind keine Artikel. Nutze Object.hasOwn (das Video zeigt noch hasOwnProperty).'],
    starter:L('function priceFor(prices, code) {','  return prices[code] || null;','}'),
    cases:[
      {name:'normaler Artikel',args:[{tea:250,water:0},'tea'],expected:250},
      {name:'Preis 0',args:[{tea:250,water:0},'water'],expected:0},
      {name:'unbekannt',args:[{tea:250,water:0},'coffee'],expected:null},
      {name:'geerbt: toString',args:[{tea:250},'toString'],expected:null},
      {name:'geerbt: constructor',args:[{tea:250},'constructor'],expected:null}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\|\|\s*null\b/,'|| null macht aus dem Preis 0 ein null. Prüfe, ob der Schlüssel existiert, nicht ob der Wert wahr ist.'),
      bad(/\bin\s+prices\b/,'in findet auch geerbte Namen wie toString. Nutze Object.hasOwn.'),
      need('Prüfung auf eine eigene Eigenschaft',/Object\s*\.\s*hasOwn\s*\(|hasOwnProperty/)
    ],
    solution:L('function priceFor(prices, code) {','  return Object.hasOwn(prices, code) ? prices[code] : null;','}'),
    hint:'Unterscheide zwei Fragen: Gibt es den Schlüssel? Und welchen Wert hat er? Für die erste Frage ist der Wert egal.',
    why:'Jedes normale Objekt erbt Methoden wie toString vom Prototyp. prices[code] findet sie, Object.hasOwn nicht. Und || behandelt 0 wie einen fehlenden Wert. Beides sind typische Fehler bei Objekten als Nachschlagetabelle; eine Map wäre die Alternative. Prüfe manuell: In der Konsole liefert priceFor({ water: 0 }, "water") die 0 und priceFor({}, "toString") null.'},

  {id:'js-v6',modules:['js-m1'],lesson:'js-m1-l4',level:'mittel',video:'vn3tm0quoqE',type:'run',language:'javascript',functionName:'loadTitles',
    title:'Lektionstitel parallel laden',
    text:'Die Übersicht lädt mehrere Lektionen über fetchLesson(id). loadTitles nutzt dafür forEach mit async und gibt die Liste zurück, bevor die Antworten da sind; eine unbekannte Lektion verschwindet als unbehandelter Fehler. Schreibe loadTitles(ids) neu. '+VA+'. Thema: async/await, try/catch und paralleles Warten mit Promise.all.',
    details:['loadTitles ist async und liefert die Titel in der Reihenfolge der ids. Starte alle Anfragen gleichzeitig und warte mit Promise.all auf alle.','Scheitert eine Anfrage, soll loadTitles mit genau diesem Fehler scheitern. fetchLesson bleibt unverändert.'],
    starter:L(LESSON_API,'function loadTitles(ids) {','  const titles = [];','  ids.forEach(async (id) => {','    const lesson = await fetchLesson(id);','    titles.push(lesson.title);','  });','  return titles;','}'),
    cases:[
      {name:'zwei Lektionen',args:[[1,3]],expected:['Variablen','Objekte']},
      {name:'Reihenfolge der ids',args:[[3,2,1]],expected:['Objekte','Schleifen','Variablen']},
      {name:'doppelte id',args:[[2,2]],expected:['Schleifen','Schleifen']},
      {name:'leere Liste',args:[[]],expected:[]},
      {name:'unbekannte Lektion',args:[[1,9]],throws:true,throwsMatch:'unbekannt'}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\.forEach\s*\(\s*async\b/,'forEach wartet nicht auf async-Callbacks. Die Funktion kehrt zurück, bevor die Antworten da sind.'),
      bad(/\bcatch\s*(?:\([^)]*\))?\s*\{\s*(?:return\s*(?:null|undefined|\[\s*\])?\s*;?\s*)?\}|\.catch\s*\(\s*\(\s*\w*\s*\)\s*=>\s*(?:null|undefined|\{\s*\})\s*\)/,'Hier wird ein Fehler verschluckt. loadTitles soll mit dem Fehler scheitern, damit der Aufrufer ihn anzeigen kann.'),
      need('Promise.all für alle Anfragen',/Promise\s*\.\s*all\s*\(/)
    ],
    solution:L(LESSON_API,'async function loadTitles(ids) {','  const lessons = await Promise.all(ids.map((id) => fetchLesson(id)));','  return lessons.map((lesson) => lesson.title);','}'),
    hint:'map macht aus jeder id ein Promise. Promise.all wartet auf alle und liefert die Ergebnisse in derselben Reihenfolge, egal welches zuerst fertig ist.',
    why:'Ein async-Callback in forEach gibt ein Promise zurück, das forEach wegwirft. Niemand wartet darauf, und Fehler laufen ins Leere. await in einer for-of-Schleife wäre korrekt, aber langsam, weil jede Anfrage auf die vorige wartet. Promise.all startet alle gleichzeitig und scheitert beim ersten Fehler. Prüfe manuell: Ersetze fetchLesson durch echtes fetch und vergleiche im Netzwerk-Tab, ob die Anfragen gleichzeitig starten.'},

  {id:'js-v7',modules:['js-m1'],lesson:'js-m1-l4',level:'mittel',video:'vn3tm0quoqE',type:'run',language:'javascript',functionName:'loadReport',
    title:'Teilweise Fehler melden statt alles verwerfen',
    text:'Der Wochenbericht lädt mehrere Lektionen. Ist eine davon gelöscht, zeigt er bisher gar nichts an, weil Promise.all beim ersten Fehler abbricht und der catch-Block leer ist. Implementiere loadReport(ids) so, dass er die geladenen Titel zeigt und die fehlgeschlagenen ids nennt. '+VA+'. Thema: Fehlerbehandlung bei async/await.',
    details:['Rückgabe: { titles, failed }. titles enthält die Titel der erfolgreichen Anfragen, failed die ids der gescheiterten, beide in der Reihenfolge der ids.','Nutze Promise.allSettled (MDN): Es wartet auf alle Promises und liefert je Promise { status: "fulfilled", value } oder { status: "rejected", reason }. Ein leerer catch-Block ist nicht erlaubt.'],
    starter:L(LESSON_API,'async function loadReport(ids) {','  try {','    const lessons = await Promise.all(ids.map((id) => fetchLesson(id)));','    return { titles: lessons.map((lesson) => lesson.title), failed: [] };','  } catch (error) {','  }','}'),
    cases:[
      {name:'eine fehlt',args:[[1,9,3]],expected:{titles:['Variablen','Objekte'],failed:[9]}},
      {name:'alle da',args:[[2,1]],expected:{titles:['Schleifen','Variablen'],failed:[]}},
      {name:'alle fehlen',args:[[7,8]],expected:{titles:[],failed:[7,8]}},
      {name:'leere Liste',args:[[]],expected:{titles:[],failed:[]}}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\bcatch\s*(?:\(\s*\w*\s*\))?\s*\{\s*\}/,'Ein leerer catch-Block verschluckt den Fehler. Niemand erfährt, was schiefging.'),
      bad(/\.forEach\s*\(\s*async\b/,'forEach wartet nicht auf async-Callbacks.'),
      need('jede Anfrage einzeln auswerten (Promise.allSettled oder catch je Anfrage)',/Promise\s*\.\s*allSettled\s*\(|\.catch\s*\(/)
    ],
    solution:L(LESSON_API,'async function loadReport(ids) {','  const results = await Promise.allSettled(ids.map((id) => fetchLesson(id)));','  const titles = [];','  const failed = [];','  results.forEach((result, index) => {','    if (result.status === "fulfilled") titles.push(result.value.title);','    else failed.push(ids[index]);','  });','  return { titles, failed };','}'),
    hint:'Die Ergebnisse von Promise.allSettled stehen in derselben Reihenfolge wie die ids. Über den Index findest du zu jedem Fehlschlag die passende id.',
    why:'Promise.all passt, wenn ein Teilfehler das Ganze ungültig macht. Für einen Bericht, der zeigen soll, was ging und was nicht, braucht es Promise.allSettled. Ein leerer catch-Block macht aus einem Fehler ein stilles undefined, das erst viel später auffällt. Prüfe manuell: Lass im Browser eine echte Anfrage mit 404 scheitern und kontrolliere, dass der Bericht die übrigen Titel trotzdem zeigt.'},

  {id:'js-x1',modules:['js-m1'],lesson:'js-m1-l2',level:'mittel',type:'run',language:'javascript',functionName:'runCounter',functionNames:['runCounter','createCounter'],
    title:'Unabhängige Zähler mit Closure',
    text:'Jede Lernkarte hat einen eigenen Zähler für richtige Antworten. Sobald eine zweite Karte einen Zähler anlegt, springt der Zähler der ersten zurück: Alle teilen sich eine Variable außerhalb der Funktion. Repariere createCounter(start). runCounter ist fertig und bleibt unverändert.',
    details:['createCounter(start) liefert ein Objekt mit increment(), reset() und value(). Jede Methode gibt den aktuellen Stand zurück.','reset() setzt auf start zurück, nicht auf 0. Jeder Zähler hat seinen eigenen Stand in einer Variablen innerhalb von createCounter.'],
    starter:L('let count = 0;','','function createCounter(start) {','  count = start;','  return {','    increment() {','      count += 1;','      return count;','    },','    reset() {','      count = 0;','      return count;','    },','    value() {','      return count;','    }','  };','}','','function runCounter(start, ops) {','  const counters = new Map();','  const values = [];','  for (const [name, action] of ops) {','    if (!counters.has(name)) counters.set(name, createCounter(start));','    values.push(counters.get(name)[action]());','  }','  return values;','}'),
    cases:[
      {name:'ein Zähler',args:[0,[['a','increment'],['a','increment'],['a','value']]],expected:[1,2,2]},
      {name:'zwei unabhängige Zähler',args:[0,[['a','increment'],['a','increment'],['b','increment'],['a','value']]],expected:[1,2,1,2]},
      {name:'reset auf Startwert',args:[5,[['a','increment'],['a','reset']]],expected:[6,5]},
      {name:'reset betrifft nur einen Zähler',args:[0,[['a','increment'],['b','increment'],['b','reset'],['a','value']]],expected:[1,1,0,1]}
    ],
    rules:[
      bad(/^(?:let|var)\s+\w+/m,'Eine Variable außerhalb von createCounter teilen sich alle Zähler. Lege den Stand in der Funktion an.'),
      need('Zählerstand als lokale Variable in createCounter',/(?:function\s+createCounter\s*\([^)]*\)|createCounter\s*=\s*\([^)]*\)\s*=>)\s*\{\s*let\s+\w+\s*=\s*start\b/,/createCounter/)
    ],
    solution:L('function createCounter(start) {','  let count = start;','  return {','    increment() {','      count += 1;','      return count;','    },','    reset() {','      count = start;','      return count;','    },','    value() {','      return count;','    }','  };','}','','function runCounter(start, ops) {','  const counters = new Map();','  const values = [];','  for (const [name, action] of ops) {','    if (!counters.has(name)) counters.set(name, createCounter(start));','    values.push(counters.get(name)[action]());','  }','  return values;','}'),
    hint:'Jeder Aufruf von createCounter bekommt eigene lokale Variablen. Die drei Methoden schließen genau diese Variablen ein, das ist die Closure.',
    why:'Eine Closure merkt sich die Variablen des Aufrufs, in dem sie entstanden ist. Mit let count innerhalb von createCounter hat jeder Zähler seinen eigenen Stand, und von außen kommt niemand direkt heran. Eine gemeinsame Variable außerhalb ist dagegen geteilter Zustand. Prüfe manuell: Lege in der Konsole zwei Zähler an, erhöhe den ersten zweimal und den zweiten einmal. Der erste meldet danach weiter 2.'},

  {id:'js-x2',modules:['js-m1'],lesson:'js-m1-l3',level:'leicht',type:'run',language:'javascript',functionName:'withTag',
    title:'Schlagwort ergänzen, ohne das Original zu ändern',
    text:'Beim Taggen einer Aufgabe tauchen die neuen Schlagwörter auch im Verlauf auf, der eigentlich den alten Stand zeigen soll. Der Grund: { ...task } kopiert nur die oberste Ebene, tags zeigt weiter auf dasselbe Array. Implementiere withTag(task, tag).',
    details:['Gib ein neues Aufgabenobjekt mit einem neuen tags-Array zurück. task und task.tags bleiben unverändert.','Das Schlagwort wird getrimmt und kleingeschrieben. Ist es schon vorhanden, kommt es nicht doppelt hinein.'],
    starter:L('function withTag(task, tag) {','  const copy = { ...task };','  copy.tags.push(tag);','  return copy;','}'),
    cases:[
      {name:'neues Schlagwort',args:[{id:1,title:'Arrays',tags:['js']},' Basics '],expected:{id:1,title:'Arrays',tags:['js','basics']}},
      {name:'schon vorhanden',args:[{id:1,title:'Arrays',tags:['js']},'JS'],expected:{id:1,title:'Arrays',tags:['js']}},
      {name:'leere Liste',args:[{id:2,title:'Objekte',tags:[]},'neu'],expected:{id:2,title:'Objekte',tags:['neu']}}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\.tags\s*\.\s*(?:push|unshift|splice)\s*\(/,'Die flache Kopie teilt sich das tags-Array mit dem Original. push ändert beide.'),
      bad(/\btask\s*\.\s*\w+\s*=[^=]/,'Weise nichts an task zu. Baue ein neues Objekt.')
    ],
    solution:L('function withTag(task, tag) {','  const clean = tag.trim().toLowerCase();','  if (task.tags.includes(clean)) return { ...task, tags: [...task.tags] };','  return { ...task, tags: [...task.tags, clean] };','}'),
    hint:'Kopiere jede Ebene, die du änderst: das Objekt mit { ...task } und das Array mit [...task.tags, neu].',
    why:'Objekte und Arrays werden per Referenz weitergegeben. Die Spread-Syntax kopiert nur eine Ebene; verschachtelte Arrays bleiben geteilt. Wer das Original verändert, zerstört Verläufe, Rückgängig-Funktionen und die Änderungserkennung in Frameworks. Prüfe manuell: Speichere in der Konsole task.tags vor dem Aufruf in einer Variablen und vergleiche danach mit === und der Länge.'},

  {id:'js-x3',modules:['js-m1'],lesson:'js-m1-l5',level:'mittel',type:'run',language:'javascript',functionName:'readSignup',
    title:'Anmeldeformular als Daten auswerten',
    text:'Das Anmeldeformular für die Lerngruppe liefert seine Felder über Object.fromEntries(new FormData(form)), also nur Texte. Das Alter „17abc“ kommt bisher als 17 durch, und die E-Mail-Adresse wird mit Leerzeichen gespeichert. Implementiere readSignup(fields) als reine Funktion ohne DOM.',
    details:['email: getrimmt und kleingeschrieben, genau ein @ mit Text davor und danach, keine Leerzeichen. Sonst Fehler „ungültig“.','age: leer oder fehlend ergibt „fehlt“. Sonst mit Number umwandeln; nur ganze Zahlen von 16 bis 120 sind gültig, alles andere ergibt „ungültig“.','newsletter: Eine angehakte Checkbox sendet "on", eine nicht angehakte fehlt ganz.','Rückgabe bei Fehlern: { ok: false, errors } mit Feldname → Meldung. Sonst { ok: true, value: { email, age, newsletter } }.'],
    starter:L('function readSignup(fields) {','  return {','    ok: true,','    value: { email: fields.email, age: parseInt(fields.age), newsletter: fields.newsletter }','  };','}'),
    cases:[
      {name:'alles gültig',args:[{email:' Ada@Example.org ',age:'36',newsletter:'on'}],expected:{ok:true,value:{email:'ada@example.org',age:36,newsletter:true}}},
      {name:'ohne Newsletter',args:[{email:'ada@example.org',age:'17'}],expected:{ok:true,value:{email:'ada@example.org',age:17,newsletter:false}}},
      {name:'beides falsch',args:[{email:'ada.example.org',age:''}],expected:{ok:false,errors:{email:'ungültig',age:'fehlt'}}},
      {name:'Alter mit Buchstaben',args:[{email:'a@b.de',age:'17abc'}],expected:{ok:false,errors:{age:'ungültig'}}},
      {name:'Alter zu jung',args:[{email:'a@b.de',age:'15'}],expected:{ok:false,errors:{age:'ungültig'}}},
      {name:'Kommazahl',args:[{email:'a@b.de',age:'16.5'}],expected:{ok:false,errors:{age:'ungültig'}}},
      {name:'Felder fehlen ganz',args:[{}],expected:{ok:false,errors:{email:'ungültig',age:'fehlt'}}},
      {name:'zwei @',args:[{email:'a@@b.de',age:'20'}],expected:{ok:false,errors:{email:'ungültig'}}}
    ],
    rules:[
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.'),
      bad(/\bparseInt\s*\(|\bparseFloat\s*\(/,'parseInt("17abc") ergibt 17 und verschweigt den Rest. Nutze Number und prüfe mit Number.isInteger.'),
      bad(/\bdocument\s*\.|\.innerHTML\b|\.value\s*=[^=]/,'Die Funktion arbeitet nur mit Daten. Das Formular liest und beschreibt eine andere Stelle.'),
      bad(/[^=!<>]==[^=]/,'Verwende === statt ==, damit keine stille Typumwandlung passiert.')
    ],
    solution:L('function readSignup(fields) {','  const errors = {};','  const email = (fields.email ?? "").trim().toLowerCase();','  if (!/^[^\\s@]+@[^\\s@]+$/.test(email)) errors.email = "ungültig";','  const ageText = (fields.age ?? "").trim();','  const age = Number(ageText);','  if (ageText === "") errors.age = "fehlt";','  else if (!Number.isInteger(age) || age < 16 || age > 120) errors.age = "ungültig";','  if (Object.keys(errors).length > 0) return { ok: false, errors };','  return { ok: true, value: { email, age, newsletter: fields.newsletter === "on" } };','}'),
    hint:'Prüfe den leeren Text vor der Umwandlung: Number("") ergibt 0, nicht NaN. Sammle alle Fehler in einem Objekt, statt beim ersten aufzuhören.',
    why:'Formulardaten sind immer Texte, und fehlende Checkboxen fehlen wirklich. Eine reine Funktion, die aus diesen Texten geprüfte Werte macht, lässt sich ohne Browser testen; der Event-Handler ruft sie nur noch auf. Das ersetzt keine Prüfung auf dem Server. Prüfe manuell: Sende das echte Formular mit „17abc“ und ohne Haken und kontrolliere die Fehlermeldung am Feld und den Wert von newsletter.'},

  {id:'js-x4',modules:['js-m1'],lesson:'js-m1-l5',level:'mittel',type:'write',language:'javascript',rows:10,
    title:'Suche per fetch mit Statusprüfung',
    text:'Die Lektionssuche liefert bei „C# & Java“ falsche Treffer und bei einem Serverfehler eine leere Liste ohne Meldung. Der Code verkettet den Suchbegriff ungekodiert in die URL und gibt zurück, bevor die Antwort da ist. Schreibe loadLessons(query) mit async/await neu.',
    details:['Hänge den Suchbegriff kodiert an /api/lessons?q= an, mit encodeURIComponent oder URLSearchParams.','fetch scheitert nur bei Netzwerkfehlern. Prüfe response.ok und wirf sonst einen Error, der response.status nennt.','Gib das Ergebnis von response.json() zurück. Verzichte auf then-Ketten.'],
    starter:L('function loadLessons(query) {','  let lessons;','  fetch("/api/lessons?q=" + query)','    .then((response) => response.json())','    .then((data) => {','      lessons = data;','    });','  return lessons;','}'),
    rules:[
      need('async-Funktion loadLessons',/async\s+function\s+loadLessons\s*\(|\bloadLessons\s*=\s*async\b/,/loadLessons/),
      need('await fetch(…)',/\bawait\s+fetch\s*\(/,/fetch/),
      need('Suchbegriff kodiert',/encodeURIComponent\s*\(\s*query\s*\)|new\s+URLSearchParams\s*\(/,/fetch/),
      need('Statusprüfung mit response.ok',/\bif\s*\(\s*!\s*response\s*\.\s*ok\s*\)/,/fetch/),
      need('Fehler, der den Statuscode nennt',/\bthrow\s+new\s+Error\s*\([^;]*\bresponse\s*\.\s*status\b/,/fetch/),
      need('JSON-Inhalt zurückgeben',/\breturn\s+(?:await\s+)?response\s*\.\s*json\s*\(\s*\)/,/fetch/),
      bad(/\.then\s*\(/,'Ein Wert, der erst in then gesetzt wird, ist beim return noch undefined. Nutze await.'),
      bad(/["'`]\s*\+\s*query\b|\$\{\s*query\s*\}/,'Ungekodiert zerbrechen & und # im Suchbegriff die URL.'),
      bad(/\bvar\b/,'var ist veraltet – nutze const oder let.')
    ],
    solution:L('async function loadLessons(query) {','  const response = await fetch(`/api/lessons?q=${encodeURIComponent(query)}`);','  if (!response.ok) {','    throw new Error(`Lektionen nicht geladen: HTTP ${response.status}`);','  }','  return response.json();','}'),
    hint:'Erst die Antwort abwarten, dann den Status prüfen, erst danach den Inhalt lesen. Der Aufrufer zeigt den geworfenen Fehler an.',
    why:'Ein Promise aus fetch wird auch bei 404 oder 500 erfüllt; nur response.ok verrät den Fehler. Ohne Kodierung wird aus „C# & Java“ der Parameter q=C; alles ab # ist Fragment und erreicht den Server gar nicht. Mit await steht der Ablauf in der Reihenfolge, in der er passiert. Prüfe manuell: Suche im Browser nach „C# & Java“. Im Netzwerk-Tab steht q=C%23%20%26%20Java. Lass den Server mit 500 antworten; dann erscheint eine Fehlermeldung statt einer leeren Liste.'},

  {id:'js-x5',modules:['js-m1'],lesson:'js-m1-l6',level:'leicht',type:'write',language:'json',rows:16,
    title:'package.json für ein Vite-Projekt aufräumen',
    text:'Im Lernjournal-Projekt startet npm run dev, aber npm run build gibt es nicht, und auf dem Rechner der Kollegin installiert npm eine neue Hauptversion von Vite, die anders baut. Räume die package.json auf.',
    details:['Setze "type": "module", damit Node die .js-Dateien des Projekts als ES-Module lädt.','Skripte: "dev": "vite", "build": "vite build", "preview": "vite preview".','Vite ist ein Entwicklungswerkzeug: Es gehört in devDependencies, mit einer Versionsangabe wie "^8.4.1" statt "latest". dependencies fällt weg.'],
    starter:L('{','  "name": "lernjournal",','  "private": true,','  "version": "0.1.0",','  "scripts": {','    "dev": "vite"','  },','  "dependencies": {','    "vite": "latest"','  }','}'),
    rules:[
      need('"type": "module"',/"type"\s*:\s*"module"/,/"version"/),
      need('Skript "dev": "vite"',/"dev"\s*:\s*"vite"/,/"scripts"/),
      need('Skript "build": "vite build"',/"build"\s*:\s*"vite build"/,/"scripts"/),
      need('Skript "preview": "vite preview"',/"preview"\s*:\s*"vite preview"/,/"scripts"/),
      need('vite in devDependencies mit Versionsangabe',/"devDependencies"\s*:\s*\{[^}]*"vite"\s*:\s*"[~^]?\d+\.\d+\.\d+"[^}]*\}/,/"vite"\s*:/),
      bad(/"dependencies"\s*:\s*\{[^}]*"vite"\s*:/,'Vite braucht man nur zum Entwickeln und Bauen. Es gehört in devDependencies.'),
      bad(/:\s*"(?:latest|\*|x)"/,'„latest“ oder „*“ holt bei jeder frischen Installation womöglich eine neue Hauptversion. Nenne eine Version.')
    ],
    solution:L('{','  "name": "lernjournal",','  "private": true,','  "version": "0.1.0",','  "type": "module",','  "scripts": {','    "dev": "vite",','    "build": "vite build",','    "preview": "vite preview"','  },','  "devDependencies": {','    "vite": "^8.4.1"','  }','}'),
    hint:'dependencies braucht die laufende Anwendung, devDependencies nur der Build. Der Zirkumflex ^ erlaubt Updates innerhalb derselben Hauptversion.',
    why:'"latest" macht jeden frischen Build zur Überraschung. Eine Versionsangabe mit ^ plus die package-lock.json sorgen dafür, dass alle mit denselben Werkzeugen bauen. "type": "module" lässt Node Dateien wie vite.config.js als ES-Module mit import laden. Prüfe manuell: npm install anlegen lassen, package-lock.json committen, dann npm run build ausführen. Danach liegt der Ordner dist vor, und npm run preview zeigt den Build.'}
];
W.add('javascript',tasks_javascript);
W.order('javascript');
})();
