/* Werkstattaufgaben der Spur cicd. Wird erst geladen, wenn die Spur in der Werkstatt geöffnet wird. */
(function(){
var W=window.RP_WS,L=W.L,need=W.need,bad=W.bad;
W.add('cicd',[
{id:'cicd-w1',modules:['ci-m1'],lesson:'ci-m1-l4',level:'schwer',type:'write',language:'yaml',rows:36,
  title:'Sicherer CI-Workflow',
  text:'Schreibe .github/workflows/ci.yml: Tests bei Pull Requests und Pushes auf main, mit minimalen Rechten, gepinnten Actions und sicherer Behandlung von Eingaben.',
  details:['name: ci. Auslöser: on: pull_request und push auf Branch main.','Rechte auf Workflow-Ebene: permissions: contents: read (nichts darüber hinaus).','concurrency mit group: ci-${{ github.ref }} und cancel-in-progress: true.','Job test auf ubuntu-latest mit timeout-minutes: 15.','Actions werden auf einen vollen 40-stelligen Commit-SHA gepinnt, der Versionsname steht als Kommentar. Für die Aufgabe nimmst du den Platzhalter 0123456789abcdef0123456789abcdef01234567 (im echten Projekt trägst du den SHA der geprüften Version ein): actions/checkout (# v4) mit persist-credentials: false, dann actions/setup-node (# v4) mit node-version-file: .nvmrc und cache: npm.','Danach run: npm ci und run: npm test.','Ein weiterer Schritt "Titel prüfen" übergibt den PR-Titel über env (PR_TITLE: ${{ github.event.pull_request.title }}) und prüft ihn in run mit echo "$PR_TITLE" | grep -E \'^(feat|fix|chore)\'. Der Titel darf nie direkt im run-Text stehen.'],
  starter:L('# Schreibe hier deinen Workflow','',''),
  rules:[
    need('name: ci',/^name:\s*ci\s*$/m),
    need('on: pull_request und push auf main',/^on:\s*\n\s+pull_request:\s*\n\s+push:\s*\n\s+branches:\s*\[\s*main\s*\]\s*$/m),
    need('permissions: contents: read',/^permissions:\s*\n\s+contents:\s*read\s*$/m),
    need('concurrency mit Abbruch',/^concurrency:\s*\n\s+group:\s*ci-\$\{\{\s*github\.ref\s*\}\}\s*\n\s+cancel-in-progress:\s*true\s*$/m),
    need('Job test auf ubuntu-latest',/^jobs:\s*\n\s+test:\s*\n\s+runs-on:\s*ubuntu-latest\s*$/m),
    need('timeout-minutes: 15',/^\s+timeout-minutes:\s*15\s*$/m),
    need('checkout auf SHA gepinnt',/uses:\s*actions\/checkout@[0-9a-f]{40}\b/),
    need('persist-credentials: false',/persist-credentials:\s*false\b/),
    need('setup-node auf SHA gepinnt',/uses:\s*actions\/setup-node@[0-9a-f]{40}\b/),
    need('node-version-file und cache',/node-version-file:\s*\.nvmrc\s*\n\s+cache:\s*npm\b/),
    need('npm ci und npm test',/run:\s*npm\s+ci\s*\n[\s\S]*run:\s*npm\s+test\b/),
    need('PR-Titel über env',/env:\s*\n\s+PR_TITLE:\s*\$\{\{\s*github\.event\.pull_request\.title\s*\}\}/),
    need('Prüfung mit "$PR_TITLE"',/run:\s*echo\s+"\$PR_TITLE"\s*\|\s*grep\s+-E\s+'\^\(feat\|fix\|chore\)'/),
    bad(/uses:\s*[\w.-]+\/[\w.-]+@(?![0-9a-f]{40}\b)\S+/,'Tags und Branches kann der Autor der Action nachträglich verschieben. Pinne auf den vollen Commit-SHA.'),
    bad(/^permissions:\s*write-all|:\s*write\b/m,'Vergib keine Schreibrechte, die der Job nicht braucht.'),
    bad(/^(?!\s*\w+:\s*\$\{\{).*\$\{\{\s*github\.(?:event\.(?:pull_request\.(?:title|body|head\.ref)|issue\.(?:title|body)|comment\.body)|head_ref)/m,'Daten aus Pull Requests nie direkt im Skript verwenden (Script-Injection): Übergib sie über env und nutze die Variable in Anführungszeichen.'),
    bad(/pull_request_target\b/,'pull_request_target läuft mit Schreibrechten und Geheimnissen auf Fremdcode. Hier genügt pull_request.'),
    bad(/\bcurl\b[^\n]*\|\s*(?:sh|bash)\b/,'Keine ungeprüften Skripte aus dem Netz ausführen.')
  ],
  solution:L('name: ci','on:','  pull_request:','  push:','    branches: [main]','','permissions:','  contents: read','','concurrency:','  group: ci-${{ github.ref }}','  cancel-in-progress: true','','jobs:','  test:','    runs-on: ubuntu-latest','    timeout-minutes: 15','    steps:','      - uses: actions/checkout@0123456789abcdef0123456789abcdef01234567 # v4','        with:','          persist-credentials: false','      - uses: actions/setup-node@0123456789abcdef0123456789abcdef01234567 # v4','        with:','          node-version-file: .nvmrc','          cache: npm','      - run: npm ci','      - run: npm test','      - name: Titel prüfen','        env:','          PR_TITLE: ${{ github.event.pull_request.title }}','        run: echo "$PR_TITLE" | grep -E \'^(feat|fix|chore)\''),
  hint:'Alles, was ein Fremder beeinflussen kann (PR-Titel, Branch-Name), ist Eingabe: Über env wird sie zu einer Variable statt zu Skripttext.',
  why:'CI-Workflows laufen mit Zugriff auf Code und oft auf Geheimnisse. Minimale Rechte, gepinnte Actions und geschützte Eingaben verhindern, dass ein manipulierter PR oder eine verschobene Action die Pipeline übernimmt.'}
]);
var SHA='0123456789abcdef0123456789abcdef01234567';
var PIN=bad(/uses:\s*[\w.-]+\/[\w.-]+@(?![0-9a-f]{40}\b)\S+/,'Tags und Branches kann der Autor der Action nachträglich verschieben. Lass die Actions auf dem vollen Commit-SHA.');
var tasks_cicd=[
  {id:'cicd-x1',modules:['ci-m1'],lesson:'ci-m1-l1',level:'leicht',type:'write',language:'yaml',label:'Dein Code · .github/workflows/tests.yml',rows:16,
    title:'Tests für Pull Requests und main',
    text:'Der Workflow der Lernplattform läuft bei jedem Push auf jeden Branch, aber nie bei Pull Requests. Außerdem meldet GitHub, dass dem Job ein Runner fehlt. Repariere Auslöser und Job.',
    details:['Auslöser: pull_request und push nur auf den Branch main.','Der Job test läuft auf ubuntu-latest (runs-on).','Die Schritte bleiben, wie sie sind. Die Actions sind schon auf einen Commit-SHA gepinnt (hier ein Platzhalter).'],
    starter:L('name: tests','on: push','','jobs:','  test:','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci','      - run: npm test'),
    rules:[
      need('Auslöser pull_request',/^on:\s*\n(?:\s+[^\n]*\n)*?\s+pull_request:/m,/^on:/m),
      need('push nur auf main',/^\s+push:\s*\n\s+branches:\s*(?:\[\s*["']?main["']?\s*\]|\n\s+-\s*["']?main["']?)\s*$/m,/^on:/m),
      need('runs-on: ubuntu-latest im Job test',/^\s+test:\s*\n\s+runs-on:\s*ubuntu-latest\s*$/m,/^\s+test:/m),
      need('Schritte npm ci und npm test',/run:\s*npm\s+ci\s*\n[\s\S]*run:\s*npm\s+test\b/),
      bad(/^on:\s*(?:push|\[\s*push\s*\])\s*$/m,'Nur push lässt Pull Requests ungeprüft und baut jeden Branch.'),
      bad(/branches:\s*(?:\[\s*["']?\*\*?["']?\s*\]|\n\s+-\s*["']?\*)/,'Ein Platzhalter für alle Branches baut wieder jeden Push. Beschränke push auf main.'),
      PIN
    ],
    solution:L('name: tests','on:','  pull_request:','  push:','    branches: [main]','','jobs:','  test:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci','      - run: npm test'),
    hint:'on: nimmt mehrere Ereignisse als Schlüssel auf. Unter einem Ereignis kannst du mit branches filtern. Jeder Job braucht runs-on.',
    why:'Pull Requests prüfen den Code, bevor er gemergt wird; push auf main prüft das Ergebnis danach. Ohne runs-on weiß GitHub nicht, auf welchem Runner der Job laufen soll, und lehnt den Workflow ab. Prüfe manuell: Öffne einen Pull Request. Im Reiter „Checks“ erscheint tests / test, ein Push auf einen Feature-Branch ohne PR startet keinen Lauf.'},
  {id:'cicd-x2',modules:['ci-m1'],lesson:'ci-m1-l2',level:'leicht',type:'write',language:'yaml',label:'Dein Code · .github/workflows/tests.yml',rows:18,
    title:'npm-Cache und Zeitlimit',
    text:'Jeder Lauf lädt 300 MB Pakete neu herunter, und ein hängender Test hat neulich sechs Stunden Runner-Zeit verbraucht. Schalte den eingebauten npm-Cache von setup-node ein und begrenze die Laufzeit des Jobs.',
    details:['Ergänze bei actions/setup-node unter with: cache: npm. Die Node-Version kommt weiter aus node-version-file: .nvmrc.','Setze im Job test timeout-minutes: 10.','Installiere mit npm ci statt npm install, damit der Cache zum Lockfile passt.'],
    starter:L('name: tests','on:','  pull_request:','','jobs:','  test:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - uses: actions/setup-node@'+SHA+' # v5','        with:','          node-version-file: .nvmrc','      - run: npm install','      - run: npm test'),
    rules:[
      need('cache: npm bei setup-node',/uses:\s*actions\/setup-node@\S+[^\n]*\n\s+with:\s*\n(?:\s+[\w-]+:[^\n]*\n)*?\s+cache:\s*["']?npm["']?\s*$/m,/actions\/setup-node/),
      need('node-version-file bleibt',/node-version-file:\s*["']?\.nvmrc["']?\s*$/m),
      need('timeout-minutes: 10 im Job',/^\s{4}timeout-minutes:\s*10\s*$/m,/^\s+runs-on:/m),
      need('npm ci',/run:\s*npm\s+ci\b/),
      bad(/run:\s*npm\s+install\b/,'npm install kann das Lockfile ändern. npm ci installiert reproduzierbar.'),
      bad(/actions\/cache@/,'setup-node bringt den npm-Cache mit. Eine eigene actions/cache-Konfiguration ist hier überflüssig.'),
      bad(/timeout-minutes:\s*(?:[6-9]\d|\d{3,})\b/,'Ein so großzügiges Limit fängt hängende Tests zu spät ab. Bleib bei 10 Minuten.'),
      PIN
    ],
    solution:L('name: tests','on:','  pull_request:','','jobs:','  test:','    runs-on: ubuntu-latest','    timeout-minutes: 10','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - uses: actions/setup-node@'+SHA+' # v5','        with:','          node-version-file: .nvmrc','          cache: npm','      - run: npm ci','      - run: npm test'),
    hint:'setup-node speichert mit cache: npm den globalen npm-Cache. Der Schlüssel entsteht aus dem Hash von package-lock.json. timeout-minutes gehört auf die Ebene des Jobs, neben runs-on.',
    why:'Ohne Zeitlimit bricht GitHub einen Job erst nach 360 Minuten ab. Der Cache spart den Download, solange sich das Lockfile nicht ändert. Prüfe manuell: Starte den Workflow zweimal. Im zweiten Lauf meldet der Schritt setup-node „Cache restored“, und npm ci ist deutlich schneller.'},
  {id:'cicd-x3',modules:['ci-m1'],lesson:'ci-m1-l3',level:'leicht',type:'write',language:'yaml',label:'Dein Code · .github/workflows/pr.yml',rows:20,
    title:'Mindestrechte für Lint und Kommentar',
    text:'Der PR-Workflow hat permissions: write-all. Der Job lint liest nur Code, der Job comment schreibt einen Kommentar in den Pull Request. Gib jedem Job nur die Rechte, die er braucht.',
    details:['Auf Workflow-Ebene: permissions mit contents: read.','Nur der Job comment bekommt eigene permissions mit pull-requests: write. Job-Rechte ersetzen die Workflow-Rechte, deshalb steht dort auch contents: read.','Kein write-all, keine Schreibrechte auf Workflow-Ebene.'],
    starter:L('name: pr','on:','  pull_request:','','permissions: write-all','','jobs:','  lint:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci && npm run lint','  comment:','    runs-on: ubuntu-latest','    steps:','      - run: gh pr comment "$PR_URL" --body "Danke, Lint läuft."','        env:','          PR_URL: ${{ github.event.pull_request.html_url }}','          GH_TOKEN: ${{ github.token }}'),
    rules:[
      need('Workflow-Rechte contents: read',/^permissions:\s*\n\s{2}contents:\s*read\s*$/m,/^permissions:/m),
      need('Job comment mit pull-requests: write',/^\s{2}comment:\s*\n(?:\s{4}[^\n]*\n)*?\s{4}permissions:\s*\n(?:\s{6}[\w-]+:[^\n]*\n)*?\s{6}pull-requests:\s*write\s*$/m,/^\s+comment:/m),
      need('Job comment behält contents: read',/^\s{4}permissions:\s*\n(?:\s{6}[\w-]+:[^\n]*\n)*?\s{6}contents:\s*read\s*$/m,/^\s+comment:/m),
      bad(/\bwrite-all\b/,'write-all gibt dem Token Schreibrechte auf alles. Vergib Rechte einzeln.'),
      bad(/^permissions:\s*\n(?:\s{2}[\w-]+:[^\n]*\n)*\s{2}[\w-]+:\s*write\b/m,'Schreibrechte auf Workflow-Ebene gelten für jeden Job. Gib sie nur dem Job, der sie braucht.'),
      bad(/^\s{2}lint:\s*\n(?:\s{4,}[^\n]*\n)*?\s+[\w-]+:\s*write\b/m,'Der Lint-Job schreibt nichts. Er braucht nur Lesezugriff.'),
      PIN
    ],
    solution:L('name: pr','on:','  pull_request:','','permissions:','  contents: read','','jobs:','  lint:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci && npm run lint','  comment:','    runs-on: ubuntu-latest','    permissions:','      contents: read','      pull-requests: write','    steps:','      - run: gh pr comment "$PR_URL" --body "Danke, Lint läuft."','        env:','          PR_URL: ${{ github.event.pull_request.html_url }}','          GH_TOKEN: ${{ github.token }}'),
    hint:'Sobald du permissions angibst, sind alle nicht genannten Rechte none. Rechte am Job ersetzen die des Workflows vollständig, sie werden nicht addiert.',
    why:'Das GITHUB_TOKEN eines Jobs kann nur, was permissions erlaubt. Wird ein Schritt im Lint-Job kompromittiert, etwa über ein manipuliertes npm-Paket, kann er dann nichts im Repository ändern. Prüfe manuell: Öffne im Lauf den Schritt „Set up job“. Unter „GITHUB_TOKEN Permissions“ steht für lint nur Contents: read, für comment zusätzlich PullRequests: write.'},
  {id:'cicd-x4',modules:['ci-m1'],lesson:'ci-m1-l2',level:'mittel',type:'write',language:'yaml',label:'Dein Code · .github/workflows/tests.yml',rows:24,
    title:'Matrix über Betriebssystem und Node-Version',
    text:'Ein Nutzer meldet, dass das CLI-Werkzeug der Plattform unter Windows abstürzt. Getestet wird bisher nur auf Linux mit Node 22. Teste künftig jede Kombination aus Linux, Windows, Node 22 und Node 24, und lass alle Kombinationen durchlaufen, auch wenn eine scheitert.',
    details:['strategy mit fail-fast: false und matrix mit os: [ubuntu-latest, windows-latest] und node: [22, 24].','runs-on nutzt ${{ matrix.os }}, setup-node nutzt node-version: ${{ matrix.node }}.','Der Job heißt weiter test, timeout-minutes: 15 bleibt.'],
    starter:L('name: tests','on:','  pull_request:','','jobs:','  test:','    runs-on: ubuntu-latest','    timeout-minutes: 15','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - uses: actions/setup-node@'+SHA+' # v5','        with:','          node-version: 22','          cache: npm','      - run: npm ci','      - run: npm test'),
    rules:[
      need('strategy mit fail-fast: false',/^\s{4}strategy:\s*\n(?:\s{6}[^\n]*\n)*?\s{6}fail-fast:\s*false\s*$/m,/^\s+test:/m),
      need('Matrix os mit Linux und Windows',/^\s+os:\s*(?:\[\s*["']?ubuntu-latest["']?\s*,\s*["']?windows-latest["']?\s*\]|\[\s*["']?windows-latest["']?\s*,\s*["']?ubuntu-latest["']?\s*\]|\n\s+-\s*["']?(?:ubuntu|windows)-latest["']?\s*\n\s+-\s*["']?(?:ubuntu|windows)-latest["']?)\s*$/m,/^\s+test:/m),
      need('Matrix node mit 22 und 24',/^\s+node:\s*(?:\[\s*["']?22["']?\s*,\s*["']?24["']?\s*\]|\n\s+-\s*["']?22["']?\s*\n\s+-\s*["']?24["']?)\s*$/m,/^\s+test:/m),
      need('runs-on: ${{ matrix.os }}',/runs-on:\s*\$\{\{\s*matrix\.os\s*\}\}/,/runs-on:/),
      need('node-version: ${{ matrix.node }}',/node-version:\s*\$\{\{\s*matrix\.node\s*\}\}/,/node-version:/),
      need('timeout-minutes: 15 bleibt',/^\s{4}timeout-minutes:\s*15\s*$/m),
      bad(/runs-on:\s*ubuntu-latest\b/,'Mit festem Runner läuft die Matrix nie unter Windows. Nutze ${{ matrix.os }}.'),
      bad(/node-version:\s*["']?\d+/,'Eine feste Node-Version ignoriert die Matrix. Nutze ${{ matrix.node }}.'),
      bad(/fail-fast:\s*true\b/,'Mit fail-fast: true bricht GitHub die übrigen Kombinationen ab, sobald eine scheitert. Dann fehlt das Gesamtbild.'),
      PIN
    ],
    solution:L('name: tests','on:','  pull_request:','','jobs:','  test:','    runs-on: ${{ matrix.os }}','    timeout-minutes: 15','    strategy:','      fail-fast: false','      matrix:','        os: [ubuntu-latest, windows-latest]','        node: [22, 24]','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - uses: actions/setup-node@'+SHA+' # v5','        with:','          node-version: ${{ matrix.node }}','          cache: npm','      - run: npm ci','      - run: npm test'),
    hint:'Jede Liste in matrix ist eine Achse. GitHub bildet alle Kombinationen, hier 2 × 2 = 4 Jobs. Über matrix.<name> greifst du in runs-on und in den Schritten darauf zu.',
    why:'Fehler, die nur auf einem Betriebssystem oder einer Laufzeitversion auftreten (Pfadtrenner, Zeilenenden, entfernte APIs), findet nur eine Matrix. fail-fast: false zeigt alle betroffenen Kombinationen auf einmal. Prüfe manuell: Im Lauf erscheinen vier Jobs wie „test (windows-latest, 24)“. Scheitert einer, laufen die anderen bis zum Ende.'},
  {id:'cicd-x5',modules:['ci-m1'],lesson:'ci-m1-l6',level:'mittel',type:'write',language:'yaml',label:'Dein Code · .github/workflows/release.yml',rows:30,
    title:'Freigabe erst nach grünen Tests',
    text:'Im Release-Workflow steht das Deploy-Token im Klartext, und deploy läuft parallel zu den Tests los, auch wenn diese scheitern. Mach deploy von test abhängig, binde es an die Umgebung production und hol das Token aus den Secrets dieser Umgebung.',
    details:['deploy bekommt needs: test und environment: production.','deploy läuft nur auf main: if: github.ref == \'refs/heads/main\'.','DEPLOY_TOKEN kommt über env aus ${{ secrets.DEPLOY_TOKEN }}. Im run-Befehl nutzt du "$DEPLOY_TOKEN", nie den Ausdruck ${{ secrets… }} selbst.'],
    starter:L('name: release','on:','  push:','    branches: [main]','','permissions:','  contents: read','','jobs:','  test:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci && npm test','  deploy:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: ./deploy.sh --token "$DEPLOY_TOKEN"','        env:','          DEPLOY_TOKEN: dpl_8f2c41aa907e'),
    rules:[
      need('needs: test bei deploy',/^\s{2}deploy:\s*\n(?:\s{4}[^\n]*\n)*?\s{4}needs:\s*(?:\[\s*)?test\b/m,/^\s+deploy:/m),
      need('environment: production',/^\s{4}environment:\s*(?:["']?production["']?|\n\s+name:\s*["']?production["']?)\s*$/m,/^\s+deploy:/m),
      need('nur auf main',/^\s{4}if:\s*(?:\$\{\{\s*)?github\.ref\s*==\s*'refs\/heads\/main'(?:\s*\}\})?\s*$/m,/^\s+deploy:/m),
      need('Token aus secrets über env',/^\s+DEPLOY_TOKEN:\s*\$\{\{\s*secrets\.DEPLOY_TOKEN\s*\}\}\s*$/m,/DEPLOY_TOKEN/),
      need('run nutzt "$DEPLOY_TOKEN"',/run:[^\n]*"\$DEPLOY_TOKEN"/),
      bad(/^\s+\w*(?:TOKEN|SECRET|PASSWORD|KEY)\w*:\s*(?!\$\{\{)["']?\w/m,'Geheimnisse im Klartext stehen für immer in der Git-Historie. Lege sie als Secret an.'),
      bad(/run:[^\n]*\$\{\{\s*secrets\./,'Setz Secrets nicht direkt in den Skripttext. Übergib sie über env und nutze die Variable in Anführungszeichen.'),
      bad(/:\s*write-all\b/,'Der Workflow braucht keine Schreibrechte auf alles.'),
      PIN
    ],
    solution:L('name: release','on:','  push:','    branches: [main]','','permissions:','  contents: read','','jobs:','  test:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: npm ci && npm test','  deploy:','    needs: test','    if: github.ref == \'refs/heads/main\'','    environment: production','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@'+SHA+' # v5','      - run: ./deploy.sh --token "$DEPLOY_TOKEN"','        env:','          DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}'),
    hint:'needs legt die Reihenfolge fest: deploy startet erst, wenn test erfolgreich war. Secrets einer Umgebung gibt GitHub nur an Jobs heraus, die diese Umgebung nennen.',
    why:'Eine Umgebung bündelt Schutzregeln (z. B. erforderliche Freigabe, nur bestimmte Branches) mit ihren Secrets. GitHub maskiert Secrets im Protokoll, Klartext im Repository dagegen sieht jeder mit Lesezugriff. Wo der Zielanbieter es unterstützt, ist OIDC mit kurzlebigen Token noch besser als ein gespeichertes Token. Prüfe manuell: Lege unter Settings → Environments die Umgebung production mit dem Secret DEPLOY_TOKEN an. Bei roten Tests wird deploy als „skipped“ angezeigt, im Protokoll erscheint das Token als ***.'}
];
W.add('cicd',tasks_cicd);
W.order('cicd');
})();
