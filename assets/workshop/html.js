/* Werkstattaufgaben der Spur html (Original Root Road). Wird erst geladen, wenn die Spur in der Werkstatt geöffnet wird. */
(function(){
var W=window.RP_WS,L=W.L,need=W.need,bad=W.bad;
var tasks=[
  {id:'html-w1',modules:['html-m2'],level:'schwer',type:'write',language:'html',rows:18,
    title:'Zugängliches Anmeldeformular',
    text:'Schreibe ein Anmeldeformular mit E-Mail und Passwort, das mit Tastatur, Screenreader und Passwortmanager funktioniert.',
    details:['Ein <form> mit method="post" und action="/anmelden".','Für beide Felder ein sichtbares <label for=…>, passendes type, name, id und autocomplete (email, current-password) sowie required.','Das E-Mail-Feld verweist mit aria-describedby auf einen Hinweisabsatz mit passender id.','Ein <button type="submit"> mit klarer Beschriftung, kein div mit Klick-Handler.'],
    starter:L('<!-- Schreibe hier das Formular -->','',''),
    rules:[
      need('<form> mit method="post" und action="/anmelden"',/<form\b(?=[^>]*\bmethod=["']post["'])(?=[^>]*\baction=["']\/anmelden["'])[^>]*>/i),
      need('Label für das E-Mail-Feld (for=…)',/<label\b[^>]*\bfor=["']email["'][^>]*>/i),
      need('E-Mail-Feld: type="email", id, name, autocomplete="email", required',/<input\b(?=[^>]*\btype=["']email["'])(?=[^>]*\bid=["']email["'])(?=[^>]*\bname=["']email["'])(?=[^>]*\bautocomplete=["']email["'])(?=[^>]*\brequired\b)[^>]*>/i),
      need('Label für das Passwort-Feld',/<label\b[^>]*\bfor=["']password["'][^>]*>/i),
      need('Passwort-Feld: type="password", id, name, autocomplete="current-password", required',/<input\b(?=[^>]*\btype=["']password["'])(?=[^>]*\bid=["']password["'])(?=[^>]*\bname=["']password["'])(?=[^>]*\bautocomplete=["']current-password["'])(?=[^>]*\brequired\b)[^>]*>/i),
      need('aria-describedby verweist auf einen vorhandenen Hinweis',/\baria-describedby=["'](\w[\w-]*)["'][\s\S]*\bid=["']\1["']|\bid=["'](\w[\w-]*)["'][\s\S]*\baria-describedby=["']\2["']/i),
      need('<button type="submit"> mit Text',/<button\b[^>]*\btype=["']submit["'][^>]*>\s*[^<\s][^<]*<\/button>/i),
      bad(/<div\b[^>]*\bonclick\b|<span\b[^>]*\bonclick\b/i,'Nutze <button> für Aktionen, kein Element mit onclick: Es ist nicht per Tastatur erreichbar.'),
      bad(/<input\b[^>]*\btype=["']password["'][^>]*\bautocomplete=["']off["']/i,'Blockiere keine Passwortmanager: autocomplete="current-password" statt off.'),
      bad(/<(?:font|center|marquee|blink)\b/i,'Veraltetes Element – nutze HTML für Bedeutung, CSS für Aussehen.'),
      bad(/\bstyle=/i,'Keine Inline-Styles; Gestaltung gehört ins Stylesheet.')
    ],
    solution:L('<form method="post" action="/anmelden">','  <p>','    <label for="email">E-Mail-Adresse</label>','    <input type="email" id="email" name="email" autocomplete="email" aria-describedby="email-hint" required>','  </p>','  <p id="email-hint">Wir nutzen deine Adresse nur für die Anmeldung.</p>','  <p>','    <label for="password">Passwort</label>','    <input type="password" id="password" name="password" autocomplete="current-password" required>','  </p>','  <button type="submit">Anmelden</button>','</form>'),
    hint:'Jedes Feld braucht ein Label, dessen for-Wert zur id des Feldes passt. aria-describedby verweist per id auf den Hinweistext.',
    why:'Native Formularelemente liefern Tastaturbedienung, Fehlermeldungen und Autofill gratis. Ohne Label, passende autocomplete-Werte und echten Button geht das verloren (WCAG 2.2).'},
  {id:'html-w2',modules:['html-m1'],level:'schwer',type:'write',language:'html',rows:22,
    title:'Seitengerüst mit Landmarken',
    text:'Schreibe das vollständige Gerüst einer Seite „Lernplan“, das Screenreader über Landmarken navigieren können.',
    details:['<!doctype html>, <html lang="de">, im <head>: Zeichensatz, Viewport und ein <title>.','Im <body>: <header> mit einer Navigation (<nav aria-label="Hauptnavigation"> mit einer Liste von Links), genau ein <main> mit einer <h1> und mindestens einem <section> mit eigener <h2>, und ein <footer>.'],
    starter:L('<!-- Schreibe hier das ganze Dokument -->','',''),
    rules:[
      need('<!doctype html>',/<!doctype\s+html>/i),
      need('<html lang="de">',/<html\b[^>]*\blang=["']de["']/i),
      need('<meta charset="utf-8">',/<meta\b[^>]*\bcharset=["']?utf-8["']?/i),
      need('Viewport-Meta-Tag',/<meta\b[^>]*\bname=["']viewport["'][^>]*\bcontent=["'][^"']*width=device-width/i),
      need('<title> mit Text',/<title>\s*[^<\s][^<]*<\/title>/i),
      need('<header> mit <nav aria-label=…> und Linkliste',/<header\b[\s\S]*<nav\b[^>]*\baria-label=["'][^"']+["'][^>]*>[\s\S]*<ul\b[\s\S]*<a\b[^>]*\bhref=[\s\S]*<\/header>/i),
      need('<main> mit <h1>',/<main\b[\s\S]*<h1\b[\s\S]*<\/main>/i),
      need('<section> mit eigener <h2>',/<section\b[^>]*>\s*<h2\b/i),
      need('<footer>',/<footer\b/i),
      bad(/<div\b[^>]*\b(?:class|id)=["'][^"']*\b(?:header|footer|nav|navigation|main)\b/i,'Nutze die nativen Landmark-Elemente <header>, <nav>, <main>, <footer> statt div mit Klassennamen.'),
      bad(/<h1\b(?=[\s\S]*<h1\b)/i,'Eine Seite hat genau eine <h1>.'),
      bad(/<main\b(?=[\s\S]*<main\b)/i,'Es gibt genau ein <main> pro Seite.')
    ],
    solution:L('<!doctype html>','<html lang="de">','<head>','  <meta charset="utf-8">','  <meta name="viewport" content="width=device-width, initial-scale=1">','  <title>Lernplan</title>','</head>','<body>','  <header>','    <nav aria-label="Hauptnavigation">','      <ul>','        <li><a href="/">Start</a></li>','        <li><a href="/plan">Lernplan</a></li>','      </ul>','    </nav>','  </header>','  <main>','    <h1>Lernplan</h1>','    <section>','      <h2>Diese Woche</h2>','      <p>Drei Lektionen und eine Wiederholung.</p>','    </section>','  </main>','  <footer>','    <p>Root Road</p>','  </footer>','</body>','</html>'),
    hint:'Jedes Landmark-Element hat genau eine Aufgabe: header (Kopf), nav (Navigation), main (Hauptinhalt, einmal), footer (Fuß).',
    why:'Landmarken erlauben Screenreader-Nutzern, direkt zum Hauptinhalt zu springen. Ohne lang rät der Screenreader die Aussprache, ohne Viewport wird die Seite auf dem Handy winzig.'},
  {id:'html-w3',modules:['html-m1'],lesson:'html-m1-l2',level:'leicht',type:'write',language:'html',rows:8,
    title:'Lerntipp zum Aufklappen',
    text:'Baue aus der Vorlage einen Lerntipp, den man ohne JavaScript öffnen und schließen kann. Beim Laden soll er geschlossen sein.',
    details:['Umschließe die Vorlage mit <details> ohne open-Attribut.','Ersetze den ersten Absatz durch <summary>. Lass den Tipp als Absatz darunter stehen.'],
    starter:L('<p>Wie fange ich an?</p>','<p>Plane zuerst zehn Minuten zum Üben ein.</p>'),
    rules:[
      need('<details> mit <summary> und anschließendem Tipp',/<details\b[^>]*>\s*<summary\s*>\s*Wie fange ich an\?\s*<\/summary>\s*<p\s*>\s*Plane zuerst zehn Minuten zum Üben ein\.\s*<\/p>\s*<\/details>/i),
      bad(/<details\b[^>]*\sopen(?=\s|=|>)/i,'Entferne open. Auch open="false" öffnet den Hinweis.'),
      bad(/<script\b|\sonclick\s*=/i,'Verwende das eingebaute Verhalten von <details> und <summary>.')
    ],
    solution:L('<details>','  <summary>Wie fange ich an?</summary>','  <p>Plane zuerst zehn Minuten zum Üben ein.</p>','</details>'),
    hint:'<summary> ist der sichtbare Titel. Setze ihn direkt nach dem öffnenden <details>-Tag.',
    why:'Der Browser stellt das Aufklappen und die Tastaturbedienung bereit. open ist ein boolesches Attribut: Allein seine Anwesenheit zählt.'},
  {id:'html-w4',modules:['html-m1'],lesson:'html-m1-l5',level:'mittel',type:'write',language:'html',rows:14,
    title:'Lernzeiten als Datentabelle',
    text:'Repariere die Wochenübersicht so, dass Tag und Einheit zu jedem Wert erkennbar sind. Behalte die Beispieldaten bei.',
    details:['Setze <caption>Lernzeiten dieser Woche</caption> als erstes Element in die Tabelle.','Mache aus „Tag“ und „Minuten“ Spaltenüberschriften mit <th scope="col">.','Mache aus den Tagesnamen Zeilenüberschriften mit <th scope="row">. Die Zahlen bleiben <td>.'],
    starter:L('<table>','  <thead>','    <tr><td>Tag</td><td>Minuten</td></tr>','  </thead>','  <tbody>','    <tr><td>Montag</td><td>20</td></tr>','    <tr><td>Dienstag</td><td>30</td></tr>','  </tbody>','</table>'),
    rules:[
      need('Tabellenbeschriftung vor <thead>',/<table\b[^>]*>\s*<caption\s*>\s*Lernzeiten dieser Woche\s*<\/caption>\s*<thead\s*>/i),
      need('Beide Spaltenüberschriften im Tabellenkopf',/<thead\s*>\s*<tr\s*>\s*<th\s+scope\s*=\s*["']col["']\s*>\s*Tag\s*<\/th>\s*<th\s+scope\s*=\s*["']col["']\s*>\s*Minuten\s*<\/th>\s*<\/tr>\s*<\/thead>/i),
      need('Tagesnamen und ihre Datenzellen im Tabellenkörper',/<tbody\s*>\s*<tr\s*>\s*<th\s+scope\s*=\s*["']row["']\s*>\s*Montag\s*<\/th>\s*<td\s*>\s*20\s*<\/td>\s*<\/tr>\s*<tr\s*>\s*<th\s+scope\s*=\s*["']row["']\s*>\s*Dienstag\s*<\/th>\s*<td\s*>\s*30\s*<\/td>\s*<\/tr>\s*<\/tbody>/i),
      bad(/<table\b[^>]*\srole\s*=\s*["'](?:presentation|none)["']/i,'Die Datentabelle soll ihre native Tabellenrolle behalten.')
    ],
    solution:L('<table>','  <caption>Lernzeiten dieser Woche</caption>','  <thead>','    <tr><th scope="col">Tag</th><th scope="col">Minuten</th></tr>','  </thead>','  <tbody>','    <tr><th scope="row">Montag</th><td>20</td></tr>','    <tr><th scope="row">Dienstag</th><td>30</td></tr>','  </tbody>','</table>'),
    hint:'„Minuten“ gilt für eine Spalte, „Montag“ für eine Zeile. Wähle scope entsprechend.',
    why:'Die Beschriftung benennt die Tabelle. Zeilen- und Spaltenüberschriften helfen, einzelne Werte wie 20 dem richtigen Tag und der richtigen Einheit zuzuordnen.'},
  {id:'html-w5',modules:['html-m1'],lesson:'html-m1-l4',level:'schwer',type:'write',language:'html',rows:15,
    title:'Genau eine Lernzeit auswählen',
    text:'Repariere die Terminauswahl im Formular. Man soll genau einen Termin wählen müssen, ohne Vorauswahl.',
    details:['Behalte <fieldset> und die Reihenfolge der beiden Optionen bei. Ersetze den Gruppenabsatz durch <legend>.','Behalte die IDs morning und evening. Verbinde die sichtbaren Labels per for mit den IDs.','Beide Inputs haben type="radio" und name="session", aber verschiedene values: morning und evening.','Setze required auf mindestens einen Radio-Button. Lasse checked und disabled bei beiden weg.'],
    starter:L('<form>','  <fieldset>','    <p>Lernzeit wählen</p>','    <input type="checkbox" id="morning" name="morning">','    <label>Vormittag</label>','    <input type="checkbox" id="evening" name="evening">','    <label>Abend</label>','  </fieldset>','  <button type="submit">Termin wählen</button>','</form>'),
    rules:[
      need('Formular mit beschrifteter Gruppe und beiden Optionen',/<form\s*>\s*<fieldset\s*>\s*<legend\s*>\s*Lernzeit wählen\s*<\/legend>\s*(?:<input\b[^>]*>\s*<label\b[^>]*>[^<]+<\/label>\s*){2}<\/fieldset>\s*<button\s+type\s*=\s*["']submit["']\s*>\s*Termin wählen\s*<\/button>\s*<\/form>/i),
      need('Option morning mit gemeinsamem Namen und sichtbarem Label',/<input\b(?=[^>]*\stype\s*=\s*["']radio["'])(?=[^>]*\sid\s*=\s*["']morning["'])(?=[^>]*\sname\s*=\s*["']session["'])(?=[^>]*\svalue\s*=\s*["']morning["'])[^>]*>\s*<label\s+for\s*=\s*["']morning["']\s*>\s*Vormittag\s*<\/label>/i),
      need('Option evening mit gemeinsamem Namen und sichtbarem Label',/<input\b(?=[^>]*\stype\s*=\s*["']radio["'])(?=[^>]*\sid\s*=\s*["']evening["'])(?=[^>]*\sname\s*=\s*["']session["'])(?=[^>]*\svalue\s*=\s*["']evening["'])[^>]*>\s*<label\s+for\s*=\s*["']evening["']\s*>\s*Abend\s*<\/label>/i),
      need('required an mindestens einem der beiden Radio-Buttons',/<input\b(?=[^>]*\sid\s*=\s*["'](?:morning|evening)["'])(?=[^>]*\stype\s*=\s*["']radio["'])[^>]*\srequired(?=\s|=|>)/i),
      bad(/<input\b[^>]*\s(?:checked|disabled)(?=\s|=|>)/i,'Die Optionen sollen auswählbar und beim Laden leer sein.')
    ],
    solution:L('<form>','  <fieldset>','    <legend>Lernzeit wählen</legend>','    <input type="radio" id="morning" name="session" value="morning" required>','    <label for="morning">Vormittag</label>','    <input type="radio" id="evening" name="session" value="evening">','    <label for="evening">Abend</label>','  </fieldset>','  <button type="submit">Termin wählen</button>','</form>'),
    hint:'Radio-Buttons mit demselben Namen im selben Formular bilden eine Gruppe. value trennt die beiden Formularwerte.',
    why:'Die Gruppe begrenzt die Auswahl auf einen Termin. required auf einem Gruppenmitglied verhindert im Browser das Absenden ohne Auswahl. Eine echte Anmeldung oder Serverprüfung ist nicht Teil dieser Aufgabe.'}
];
W.add('html',tasks);
})();
