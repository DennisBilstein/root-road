/* Werkstattaufgaben der Spur docker. Wird erst geladen, wenn die Spur in der Werkstatt geöffnet wird. */
(function(){
var W=window.RP_WS,L=W.L,need=W.need,bad=W.bad;
W.add('docker',[
{id:'docker-w1',modules:['dk-m1'],lesson:'dk-m1-l2',level:'schwer',type:'write',language:'dockerfile',rows:30,
  title:'Gehärtetes Multi-Stage-Dockerfile',
  text:'Schreibe ein Dockerfile für eine Node.js-Anwendung: Gebaut wird in einer ersten Stufe, ausgeführt in einer schlanken zweiten Stufe ohne Root-Rechte.',
  details:['Stufe "build": FROM node:22-alpine AS build, WORKDIR /app, COPY package.json package-lock.json ./, RUN npm ci, COPY . ., RUN npm run build. (Die Abhängigkeiten stehen vor dem Quelltext, damit der Cache hält.)','Stufe 2: FROM node:22-alpine, ENV NODE_ENV=production, WORKDIR /app.','Aus der Build-Stufe kopierst du nur das Nötige mit Besitzer: COPY --from=build --chown=node:node /app/dist ./dist sowie package.json und package-lock.json.','Installiere nur Produktionsabhängigkeiten: RUN npm ci --omit=dev && npm cache clean --force.','Laufe als Benutzer node (USER node), EXPOSE 3000, HEALTHCHECK mit wget auf http://127.0.0.1:3000/health und CMD in Exec-Form ["node", "dist/server.js"].','Kein :latest, kein ADD, kein curl | sh, kein USER root, keine Geheimnisse in ENV oder ARG.'],
  starter:L('# Schreibe hier dein Dockerfile','',''),
  rules:[
    need('Stufe build',/^FROM\s+node:22-alpine\s+AS\s+build\s*$/m),
    need('Paketdateien vor dem Quelltext kopieren',/^COPY\s+package\.json\s+package-lock\.json\s+\.\/\s*\nRUN\s+npm\s+ci\s*\nCOPY\s+\.\s+\.\s*\nRUN\s+npm\s+run\s+build\s*$/m),
    need('zweite Stufe mit schlankem Image',/^FROM\s+node:22-alpine\s*$/m),
    need('ENV NODE_ENV=production',/^ENV\s+NODE_ENV=production\s*$/m),
    need('WORKDIR /app (zweimal)',/^WORKDIR\s+\/app\s*$/m,undefined,2),
    need('dist aus der Build-Stufe mit Besitzer',/^COPY\s+--from=build\s+--chown=node:node\s+\/app\/dist\s+\.\/dist\s*$/m),
    need('Paketdateien aus der Build-Stufe',/^COPY\s+--from=build\s+--chown=node:node\s+\/app\/package\.json\s+\/app\/package-lock\.json\s+\.\/\s*$/m),
    need('nur Produktionsabhängigkeiten',/^RUN\s+npm\s+ci\s+--omit=dev\s+&&\s+npm\s+cache\s+clean\s+--force\s*$/m),
    need('USER node',/^USER\s+node\s*$/m),
    need('EXPOSE 3000',/^EXPOSE\s+3000\s*$/m),
    need('HEALTHCHECK mit wget',/^HEALTHCHECK\s+(?:--\w+=\S+\s+)*CMD\s+wget\s+-qO-\s+http:\/\/127\.0\.0\.1:3000\/health\s*(?:\|\|\s*exit\s+1)?\s*$/m),
    need('CMD in Exec-Form',/^CMD\s+\[\s*"node"\s*,\s*"dist\/server\.js"\s*\]\s*$/m),
    need('USER steht vor CMD',/^USER\s+node\s*$[\s\S]*^CMD\b/m),
    bad(/^FROM\s+\S+:latest\b|^FROM\s+[^\s:@]+(?:\s|$)/m,'Ohne feste Version ändert sich das Image unter dir. Pinne ein Tag (node:22-alpine).'),
    bad(/^ADD\b/m,'ADD entpackt und lädt aus dem Netz. COPY ist vorhersagbar.'),
    bad(/\|\s*(?:sh|bash)\b|curl[^\n]*\|\s*\w+/,'Skripte aus dem Netz ungeprüft auszuführen ist ein Lieferkettenrisiko.'),
    bad(/^USER\s+(?:root|0)\b/m,'Der Prozess soll ohne Root-Rechte laufen.'),
    bad(/^(?:ENV|ARG)\s+\w*(?:PASSWORD|SECRET|TOKEN|KEY)\w*\s*=?\s*\S+/mi,'Geheimnisse in ENV oder ARG landen in den Image-Schichten und im Verlauf. Reiche sie zur Laufzeit herein.'),
    bad(/^CMD\s+(?!\[)\S+/m,'CMD in Shell-Form startet über /bin/sh: Signale (SIGTERM) erreichen die App nicht. Nutze die Exec-Form.'),
    bad(/^RUN\s+npm\s+install\b/m,'npm ci installiert exakt nach Lockfile und ist reproduzierbar.')
  ],
  solution:L('FROM node:22-alpine AS build','WORKDIR /app','COPY package.json package-lock.json ./','RUN npm ci','COPY . .','RUN npm run build','','FROM node:22-alpine','ENV NODE_ENV=production','WORKDIR /app','COPY --from=build --chown=node:node /app/dist ./dist','COPY --from=build --chown=node:node /app/package.json /app/package-lock.json ./','RUN npm ci --omit=dev && npm cache clean --force','USER node','EXPOSE 3000','HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health || exit 1','CMD ["node", "dist/server.js"]'),
  hint:'Jede Anweisung ist eine Schicht. Was sich selten ändert (Abhängigkeiten), kommt nach oben, damit der Build-Cache greift; was sich oft ändert (Quelltext), kommt weiter unten.',
  why:'Multi-Stage-Builds lassen Compiler und Entwicklerwerkzeuge aus dem Endimage. Nicht-Root-Betrieb und Exec-Form begrenzen den Schaden bei einem Einbruch und ermöglichen sauberes Beenden.'}
]);
var tasks_docker=[
  {id:'docker-x1',modules:['dk-m1'],lesson:'dk-m1-l1',level:'leicht',type:'write',language:'dockerfile',rows:8,
    title:'Build-Cache für die Abhängigkeiten retten',
    text:'Im Team dauert jeder Build der Lern-API drei Minuten, auch wenn nur ein Tippfehler in server.js korrigiert wurde. Ordne das Dockerfile so, dass npm ci nur noch läuft, wenn sich die Paketdateien ändern.',
    details:['Kopiere zuerst nur package.json und package-lock.json nach ./ und führe dann RUN npm ci aus.','Erst danach kopierst du mit COPY . . den restlichen Quelltext.','Bleib bei npm ci. Es installiert exakt nach dem Lockfile.'],
    starter:L('FROM node:22-alpine','WORKDIR /app','COPY . .','RUN npm install','CMD ["node", "server.js"]'),
    rules:[
      need('Paketdateien einzeln nach ./ kopieren',/^COPY\s+(?:package\.json\s+package-lock\.json|package-lock\.json\s+package\.json|package\*\.json)\s+\.\/\s*$/m,/^COPY\b/m),
      need('Reihenfolge: Paketdateien, npm ci, dann COPY . .',/^COPY\s+package[^\n]*$[\s\S]*^RUN\s+npm\s+ci\b[^\n]*$[\s\S]*^COPY\s+\.\s+\.\s*$/m,/^COPY\b/m),
      need('CMD in Exec-Form',/^CMD\s+\[\s*"node"\s*,\s*"server\.js"\s*\]\s*$/m),
      bad(/^COPY\s+\.\s+\.\s*$[\s\S]*^RUN\s+npm\s+(?:ci|install)\b/m,'Steht COPY . . vor der Installation, macht jede geänderte Quelldatei den Cache für npm ci ungültig.'),
      bad(/^RUN\s+npm\s+install\b/m,'npm install darf das Lockfile ändern. npm ci installiert reproduzierbar genau die gesperrten Versionen.')
    ],
    solution:L('FROM node:22-alpine','WORKDIR /app','COPY package.json package-lock.json ./','RUN npm ci','COPY . .','CMD ["node", "server.js"]'),
    hint:'Docker nutzt eine Schicht aus dem Cache, solange sich die Anweisung und die kopierten Dateien nicht geändert haben. Ab der ersten Änderung wird alles darunter neu gebaut.',
    why:'Jede Anweisung erzeugt eine Schicht. Ändert sich nur server.js, bleiben die Schichten mit den Paketdateien und npm ci gültig, und nur das letzte COPY läuft neu. Prüfe manuell: Baue zweimal mit docker build, ändere dazwischen nur server.js. Beim zweiten Build steht bei RUN npm ci „CACHED“.'},
  {id:'docker-x2',modules:['dk-m1'],lesson:'dk-m1-l2',level:'leicht',type:'write',language:'dockerfile',label:'Dein Code · .dockerignore',rows:8,
    title:'.dockerignore für einen schlanken Build-Kontext',
    text:'Beim docker build überträgt die CLI 480 MB Kontext, und im fertigen Image liegt die .env mit dem Datenbankpasswort. Schreibe die .dockerignore so, dass nur gebraucht wird, was das Image braucht.',
    details:['Schließe node_modules, .git, .env und coverage aus, jeweils in einer eigenen Zeile.','Das Lockfile package-lock.json muss im Kontext bleiben, sonst scheitert npm ci.'],
    starter:L('node_modules','package-lock.json'),
    rules:[
      need('node_modules ausschließen',/^(?:\/|\*\*\/)?node_modules\/?\s*$/m),
      need('.git ausschließen',/^(?:\/|\*\*\/)?\.git\/?\s*$/m),
      need('.env ausschließen',/^(?:\/|\*\*\/)?\.env\*?\s*$/m),
      need('coverage ausschließen',/^(?:\/|\*\*\/)?coverage\/?\s*$/m),
      bad(/^(?:\/|\*\*\/)?(?:package-lock\.json|package\*\.json|\*\.json)\s*$/m,'npm ci braucht package-lock.json im Build-Kontext. Schließe das Lockfile nicht aus.'),
      bad(/^!\s*\.env\b/m,'Mit ! holst du die .env wieder in den Kontext. Geheimnisse gehören nicht ins Image.')
    ],
    solution:L('node_modules','.git','.env','coverage'),
    hint:'Alles, was im Kontext liegt, kann mit COPY . . ins Image gelangen. Ausschließen solltest du lokal erzeugte Ordner und Geheimnisse.',
    why:'Die .dockerignore wirkt, bevor der Kontext zum Builder geht: Der Upload wird kleiner, der Cache stabiler und Geheimnisse landen nicht in einer Schicht. Ein lokales node_modules würde außerdem die Pakete aus npm ci überschreiben, die für Linux gebaut wurden. Prüfe manuell: Nach docker build zeigt die Zeile „transferring context“ nur noch wenige KB, und docker run --rm <image> ls -a /app listet keine .env.'},
  {id:'docker-x3',modules:['dk-m1'],lesson:'dk-m1-l3',level:'leicht',type:'write',language:'dockerfile',rows:10,
    title:'Upload-Dienst ohne Root-Rechte',
    text:'Der Upload-Dienst läuft im Container als root. Über eine Lücke in der Bildverarbeitung könnte ein Angreifer so den Code der App überschreiben. Lass den Prozess als Benutzer node laufen, der nur in /app/uploads schreiben darf.',
    details:['Lege vor dem Benutzerwechsel mit RUN mkdir -p /app/uploads && chown node:node /app/uploads das Upload-Verzeichnis an und übergib es an node.','Wechsle danach mit USER node (oder der UID 1000) den Benutzer. Der Quelltext bleibt root gehörend und ist für node nur lesbar.','Kein chmod 777.'],
    starter:L('FROM node:22-alpine','WORKDIR /app','COPY package.json package-lock.json ./','RUN npm ci --omit=dev','COPY . .','EXPOSE 3000','CMD ["node", "server.js"]'),
    rules:[
      need('Upload-Verzeichnis anlegen und an node übergeben',/^RUN\s+mkdir\s+(?:-p\s+)?\/app\/uploads\s*(?:&&|\n\s*RUN)\s*chown\s+(?:-R\s+)?node(?::node)?\s+\/app\/uploads\s*$/m,/^COPY\s+\.\s+\./m),
      need('Benutzerwechsel mit USER node',/^USER\s+(?:node|1000)(?::(?:node|1000))?\s*$/m,/^CMD\b/m),
      need('chown vor USER',/^RUN\s+[^\n]*\bchown\b[^\n]*$[\s\S]*^USER\s+(?:node|1000)\b/m),
      bad(/^USER\s+(?:root|0)\b/m,'Der Prozess soll ohne Root-Rechte laufen.'),
      bad(/\bchmod\s+(?:-R\s+)?0?777\b/,'777 erlaubt allen Benutzern alles. Gib nur dem Benutzer node das Upload-Verzeichnis.'),
      bad(/^COPY\s+--chown=\S+\s+\.\s+\./m,'Der Code muss der App nicht gehören. Bleibt er root gehörend, kann ein Angreifer ihn als node nicht überschreiben.')
    ],
    solution:L('FROM node:22-alpine','WORKDIR /app','COPY package.json package-lock.json ./','RUN npm ci --omit=dev','COPY . .','RUN mkdir -p /app/uploads && chown node:node /app/uploads','USER node','EXPOSE 3000','CMD ["node", "server.js"]'),
    hint:'Das offizielle Node-Image bringt den Benutzer node mit. Alles, was vor USER steht, läuft noch als root, also auch das chown.',
    why:'Ohne USER läuft der Containerprozess als root. Ein Ausbruch aus der App hat dann alle Rechte im Container und mehr Angriffsfläche Richtung Host. Mit USER node darf der Prozess nur dort schreiben, wo es nötig ist. Prüfe manuell: docker run --rm <image> id zeigt uid=1000(node), und docker exec <container> touch /app/server.js scheitert mit „Permission denied“.'},
  {id:'docker-x4',modules:['dk-m1'],lesson:'dk-m1-l5',level:'mittel',type:'write',language:'yaml',label:'Dein Code · compose.yaml',rows:22,
    title:'API startet erst, wenn die Datenbank bereit ist',
    text:'Beim docker compose up bricht die API manchmal mit „ECONNREFUSED“ ab, weil Postgres noch initialisiert. Ein Kollege hat sleep 10 eingebaut. Ersetze das durch einen Healthcheck und eine echte Startbedingung.',
    details:['Gib db einen healthcheck mit test: ["CMD-SHELL", "pg_isready -U app -d app"], interval: 5s, timeout: 3s und retries: 5.','Bei api schreibst du depends_on in der langen Form: db: mit condition: service_healthy.','Entferne die command-Zeile mit sleep. Das Image startet die App selbst.'],
    starter:L('services:','  db:','    image: postgres:17','    environment:','      POSTGRES_USER: app','      POSTGRES_DB: app','      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?}','  api:','    build: .','    command: sh -c "sleep 10 && node server.js"','    depends_on:','      - db'),
    rules:[
      need('healthcheck mit pg_isready',/^\s+healthcheck:\s*\n\s+test:\s*(?:\[\s*["']CMD(?:-SHELL)?["']\s*,[^\]\n]*pg_isready[^\]\n]*\]|["']?pg_isready\b[^\n]*)$/m,/^\s+db:/m),
      need('interval in Sekunden',/^\s+interval:\s*["']?\d+s["']?\s*$/m),
      need('timeout in Sekunden',/^\s+timeout:\s*["']?\d+s["']?\s*$/m),
      need('retries',/^\s+retries:\s*\d+\s*$/m),
      need('depends_on mit condition: service_healthy',/^\s+depends_on:\s*\n\s+db:\s*\n\s+condition:\s*service_healthy\s*$/m,/^\s+depends_on:/m),
      bad(/^\s+depends_on:\s*(?:\n\s+-\s*db\b|\[)/m,'Die Kurzform wartet nur, bis der Container gestartet ist, nicht bis die Datenbank Verbindungen annimmt.'),
      bad(/\bsleep\s+\d+/,'Feste Wartezeiten sind auf schnellen Rechnern zu lang und auf langsamen zu kurz. Warte auf den Healthcheck.'),
      bad(/^version:/m,'Das Feld version ist veraltet und wird von Docker Compose ignoriert.')
    ],
    solution:L('services:','  db:','    image: postgres:17','    environment:','      POSTGRES_USER: app','      POSTGRES_DB: app','      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?}','    healthcheck:','      test: ["CMD-SHELL", "pg_isready -U app -d app"]','      interval: 5s','      timeout: 3s','      retries: 5','  api:','    build: .','    depends_on:','      db:','        condition: service_healthy'),
    hint:'„Container läuft“ und „Dienst ist bereit“ sind zwei Zustände. Compose kennt den zweiten nur, wenn der Dienst einen Healthcheck hat.',
    why:'Mit condition: service_healthy startet Compose die API erst, wenn pg_isready erfolgreich war. Das passt sich der tatsächlichen Startzeit an, statt eine Zahl zu raten. Prüfe manuell: docker compose up -d und dann docker compose ps. db zeigt „(healthy)“, bevor api startet, und docker compose logs api enthält kein ECONNREFUSED.'},
  {id:'docker-x5',modules:['dk-m1'],lesson:'dk-m1-l4',level:'mittel',type:'write',language:'yaml',label:'Dein Code · compose.yaml',rows:22,
    title:'Daten behalten, Datenbank nicht veröffentlichen',
    text:'Nach jedem docker compose down sind alle Lernstände weg. Außerdem ist Postgres auf Port 5432 von außen erreichbar, und die API findet die Datenbank unter localhost nicht. Behebe alle drei Probleme.',
    details:['db bekommt das benannte Volume dbdata, eingehängt unter /var/lib/postgresql/data. Deklariere es oben auf Wurzelebene unter volumes:.','Entferne die ports-Angabe bei db. Die API erreicht die Datenbank im Compose-Netz.','In DATABASE_URL steht statt localhost der Dienstname db: postgres://app@db:5432/app.'],
    starter:L('services:','  db:','    image: postgres:17','    ports:','      - "5432:5432"','    environment:','      POSTGRES_USER: app','      POSTGRES_DB: app','      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?}','  api:','    build: .','    ports:','      - "8080:3000"','    environment:','      DATABASE_URL: postgres://app@localhost:5432/app','      PGPASSWORD: ${POSTGRES_PASSWORD:?}'),
    rules:[
      need('Volume dbdata unter /var/lib/postgresql/data',/^\s+volumes:\s*\n\s+-\s*["']?dbdata:\/var\/lib\/postgresql\/data["']?\s*$/m,/^\s+db:/m),
      need('dbdata auf Wurzelebene deklariert',/^volumes:\s*\n\s+dbdata:\s*(?:\{\s*\})?\s*$/m),
      need('DATABASE_URL mit Dienstname db',/DATABASE_URL:\s*["']?postgres(?:ql)?:\/\/[^\s"'@\/]*@db:5432\/app["']?\s*$/m,/DATABASE_URL/),
      need('API bleibt auf 8080 erreichbar',/^\s+-\s*["'](?:127\.0\.0\.1:)?8080:3000["']\s*$/m),
      bad(/["']?(?:[\d.]+:)?5432:5432\b/,'Die Datenbank braucht keinen veröffentlichten Port. Die API erreicht sie im Compose-Netz über den Dienstnamen.'),
      bad(/DATABASE_URL:[^\n]*(?:localhost|127\.0\.0\.1)/,'localhost ist im API-Container der API-Container selbst. Nutze den Dienstnamen db.'),
      bad(/^\s+-\s*["']?\.\/?[\w.-]*:\/var\/lib\/postgresql\/data/m,'Ein Bind-Mount ins Projektverzeichnis bringt Rechteprobleme mit sich. Nutze das benannte Volume dbdata.')
    ],
    solution:L('services:','  db:','    image: postgres:17','    environment:','      POSTGRES_USER: app','      POSTGRES_DB: app','      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?}','    volumes:','      - dbdata:/var/lib/postgresql/data','  api:','    build: .','    ports:','      - "8080:3000"','    environment:','      DATABASE_URL: postgres://app@db:5432/app','      PGPASSWORD: ${POSTGRES_PASSWORD:?}','','volumes:','  dbdata:'),
    hint:'Container sind wegwerfbar, Volumes nicht. Im Compose-Netz ist jeder Dienstname ein Hostname, und ports öffnet nur den Weg von außen.',
    why:'Ein benanntes Volume überlebt docker compose down, nur docker compose down -v löscht es. Compose legt ein gemeinsames Netz an, in dem db per DNS auflösbar ist. ports braucht nur, wer von außerhalb zugreifen soll. Prüfe manuell: Lege einen Datensatz an, führe docker compose down und up aus, er ist noch da. docker compose ps zeigt bei db keinen veröffentlichten Port.'}
];
W.add('docker',tasks_docker);
W.order('docker');
})();
