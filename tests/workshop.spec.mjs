import {test,expect} from '@playwright/test';

async function openWorkshop(page,track){
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(id=>{rpChoosePath('all');rpPracticeStart(id);},track);
  await page.getByRole('button',{name:/^Werkstatt/}).click();
  await page.waitForFunction(()=>!!window.RP_WORKSHOP&&rpPractice.mode==='werkstatt');
}
async function selectTask(page,index){
  await page.evaluate(i=>{rpPractice.index=i;rpPractice.feedback='';renderContent();},index);
}
async function selectTaskId(page,id){
  await page.evaluate(id=>{rpPractice.index=rpPracticeTasks(rpPracticeTrack()).findIndex(t=>t.id===id);rpPractice.feedback='';renderContent();},id);
}
const editor=page=>page.locator('#rpCodeEditor');
async function check(page){
  // Ein Aufstieg (XP) öffnet einen modalen Dialog über der Seite; er gehört nicht zum Test.
  await page.evaluate(()=>document.querySelectorAll('.levelup').forEach(el=>el.remove()));
  await page.getByRole('button',{name:/^Code (ausführen & prüfen|prüfen)$/}).click();
}

// Codemodule, die mindestens eine Werkstattaufgabe haben müssen (Module ohne Code, z. B. Netzwerk, UML, Kalkulation, Hardware, KI-Recht, sind ausgenommen).
const CODE_MODULES=[
  'm1','m3','m4','m5','m6','m7','m34',
  ...Array.from({length:24},(_,i)=>'m'+(42+i)),
  'abap-m1','abap-m3',...Array.from({length:15},(_,i)=>'abap-m'+(6+i)),
  'java-m1','java-m3','java-m6',...Array.from({length:20},(_,i)=>'java-m'+(7+i)),
  'js-m1','js-m2','js-m3','js-m4','pp-m1','css-m1','css-m2','html-m1','html-m2','ts-m1','ts-m2','mariadb-m1','mariadb-m2',
  'api-m1','api-m2','mcp-m1','agents-m1','node-m1','node-m2','lx-m1','lx-m2','py-m1','dk-m1','ci-m1','ws-m1','ws-m2'
];
async function loadAllTracks(page){
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(async()=>{rpChoosePath('all');rpPracticeStart('javascript');await rpPracticeSetMode('werkstatt');
    await Promise.all(rpPracticeTracks().map(t=>rpPracticeLoadWorkshop(t.id)));});
}

test('Werkstattdaten werden je Spur erst beim Umschalten geladen',async({page})=>{
  const requests=[];page.on('request',r=>{const m=/assets\/workshop\/([\w-]+)\.js/.exec(r.url());if(m)requests.push(m[1]);});
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(()=>{rpChoosePath('all');rpPracticeStart('php');});
  expect(requests).toHaveLength(0);
  await page.getByRole('button',{name:/^Werkstatt/}).click();
  await page.waitForFunction(()=>rpPractice.mode==='werkstatt'&&!!rpPracticeTask());
  await expect(page.getByRole('heading',{level:2,name:await page.evaluate(()=>rpPracticeTask().title)})).toBeVisible();
  expect(requests.sort()).toEqual(['core','php']);
});

test('Spuren ohne geführte Aufgaben öffnen direkt die Werkstatt',async({page})=>{
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(()=>{rpChoosePath('all');rpPracticeStart('docker');});
  await page.waitForFunction(()=>rpPractice.mode==='werkstatt'&&!!rpPracticeTask());
  await expect(page.getByRole('heading',{level:2,name:await page.evaluate(()=>RP_WORKSHOP.docker[0].title)})).toBeVisible();
  await expect(page.getByRole('heading',{level:1,name:'Geführte Codewerkstatt'})).toBeVisible();
  await expect(page.locator('.gp-module:not(.gp-lesson):not(.gp-video)')).toContainText('Docker');
});

// Alle Werkstattspuren; der erste Test hält die Liste mit den Daten synchron, je Spur läuft ein eigener Test (parallel, eigenes Zeitlimit).
const WORKSHOP_TRACKS=['javascript','apis','mcp','mariadb','php','html','typescript','css','laravel','vue','java','abap','sql','git','pseudocode','ap1','node','linux','python','docker','cicd','websec'];

test('Werkstatt hat genau die erwarteten Spuren und mindestens 380 Aufgaben',async({page})=>{
  await loadAllTracks(page);
  const counts=await page.evaluate(()=>Object.fromEntries(Object.entries(window.RP_WORKSHOP).map(([id,tasks])=>[id,tasks.length])));
  expect(Object.keys(counts).sort()).toEqual([...WORKSHOP_TRACKS].sort());
  for(const id of WORKSHOP_TRACKS)expect(counts[id],id).toBeGreaterThanOrEqual(1);
  expect(Object.values(counts).reduce((a,b)=>a+b,0)).toBeGreaterThanOrEqual(380);
});

for(const id of WORKSHOP_TRACKS)test('Jede Musterlösung der Spur '+id+' besteht und zeigt keine rote Markierung',async({page})=>{
  test.setTimeout(240000);
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(async id=>{rpChoosePath('all');rpPracticeStart('javascript');await rpPracticeSetMode('werkstatt');await rpPracticeLoadWorkshop(id);
    rpPractice.track=id;rpPractice.index=0;rpPractice.feedback='';rpPractice.mode='werkstatt';renderContent();},id);
  const types=await page.evaluate(id=>window.RP_WORKSHOP[id].map(t=>t.type),id);
  for(let i=0;i<types.length;i++){
    await selectTask(page,i);
    if(types[i]==='gap'){
      // Rechen- und Zuordnungsaufgaben: jede Lücke mit der Musterantwort füllen.
      const answers=await page.evaluate(()=>rpPracticeTask().answers.map(a=>a[0]));
      for(let k=0;k<answers.length;k++){
        const field=page.locator('[data-rp-gap="'+k+'"]');
        if(await field.evaluate(el=>el.tagName==='SELECT'))await field.selectOption(answers[k]);else await field.fill(answers[k]);
      }
      await page.evaluate(()=>document.querySelectorAll('.levelup').forEach(el=>el.remove()));
      await page.getByRole('button',{name:'Antworten prüfen'}).click();
      await expect(page.locator('.gp-feedback'),id+'#'+i).toContainText('Richtig.');
      await expect(page.locator('[data-rp-gap][aria-invalid="true"]'),id+'#'+i).toHaveCount(0);
      await expect(page.locator('#gpWin'),id+'#'+i).toContainText('Aufgabe gelöst');
      continue;
    }
    const solution=await page.evaluate(()=>rpPracticeTask().solution);
    await editor(page).fill(solution);
    await check(page);
    const expected=types[i]==='run'?'Die sichtbaren Tests':'Alle Anforderungen sind erfüllt';
    await expect(page.locator('.gp-feedback'),id+'#'+i).toContainText(expected,{timeout:8000});
    await expect(page.locator('mark.gp-err'),id+'#'+i).toHaveCount(0);
    await expect(page.locator('.gp-req-bad'),id+'#'+i).toHaveCount(0);
    await expect(page.locator('#gpWin'),id+'#'+i).toContainText('Aufgabe gelöst');
  }
});

test('Falscher Starttext besteht nie, Pflichtfelder und Lektionsbezug stimmen, jedes Codemodul hat eine Aufgabe',async({page})=>{
  await loadAllTracks(page);
  const result=await page.evaluate(()=>{
    const bad=[],modules=new Set(),ids=new Set();
    for(const [id,tasks] of Object.entries(window.RP_WORKSHOP))for(const t of tasks){
      if(ids.has(t.id))bad.push('doppelte ID '+t.id);ids.add(t.id);
      if(t.type==='write'&&rpEvaluate(t,t.starter).ok)bad.push('Starter besteht: '+t.id);
      const gap=t.type==='gap';
      for(const f of ['title','text','hint','why','solution','details','modules','lesson',gap?'answers':'language'])if(!t[f]||(Array.isArray(t[f])&&!t[f].length))bad.push('Feld '+f+' fehlt: '+t.id);
      if(gap){
        // Leere Antworten bestehen nie, die Musterantworten immer, und jede Lücke [[i]] hat genau eine Antwortliste.
        if(rpGapResults(t,t.answers.map(()=>'')).some(Boolean))bad.push('leere Antwort besteht: '+t.id);
        if(!rpGapResults(t,t.answers.map(a=>a[0])).every(Boolean))bad.push('Musterantwort fällt durch: '+t.id);
        if((t.code.match(/\[\[\d+\]\]/g)||[]).length!==t.answers.length)bad.push('Lücken passen nicht zu answers: '+t.id);
        (t.choices||[]).forEach((c,i)=>{if(c&&!t.answers[i].every(a=>c.includes(a)))bad.push('Antwort nicht in Auswahl: '+t.id+'#'+i);});
      }else if(!(t.rules||[]).some(r=>r.kind==='forbidden'))bad.push('keine Verbotsregel: '+t.id);
      if(t.lesson&&!lessonById(t.lesson))bad.push('Lektion '+t.lesson+' für '+t.id);
      (t.modules||[]).forEach(m=>{modules.add(m);if(!rpCatalog.modules.some(x=>x.id===m))bad.push('Modul '+m+' unbekannt: '+t.id);});
    }
    return {bad,modules:[...modules]};
  });
  expect(result.bad).toEqual([]);
  expect(CODE_MODULES.filter(m=>!result.modules.includes(m))).toEqual([]);
});

test('Syntaxfehler in JavaScript wird in der richtigen Zeile rot markiert',async({page})=>{
  await openWorkshop(page,'javascript');
  await editor(page).fill('function summarize(entries) {\n  const = 5;\n  return [];\n}');
  await check(page);
  await expect(page.locator('.gp-feedback')).toContainText('Syntaxfehler in Zeile 2');
  await expect(page.locator('#gpDiag')).toContainText('Zeile 2');
  const marked=await page.locator('.gp-ln-err').allTextContents();
  expect(marked.join('|')).toContain('const = 5;');
});

test('Fehler werden schon beim Tippen rot markiert, ohne auf Prüfen zu klicken',async({page})=>{
  await openWorkshop(page,'javascript');
  await selectTaskId(page,'js-w1');
  // Syntaxfehler: kommt aus der Sandbox, nur geparst, nicht ausgeführt
  await editor(page).fill('function summarize(entries) {\n  const = 5;\n  return [];\n}');
  await expect(page.locator('#gpDiag')).toContainText('Syntaxfehler: Unexpected token',{timeout:5000});
  expect(await page.locator('.gp-ln-err').allTextContents()).toEqual([expect.stringContaining('const = 5;')]);
  // Korrigiert: Markierung verschwindet; fehlende Pflichtteile meldet erst „Prüfen“
  await editor(page).fill('function summarize(entries) {\n  return [];\n}');
  await expect(page.locator('mark.gp-err')).toHaveCount(0,{timeout:5000});
  // Strukturfehler in einer Regel-Aufgabe
  await openWorkshop(page,'html');
  await editor(page).fill('<p>Hallo\n<div>x</p>');
  await expect(page.locator('mark.gp-err').first()).toHaveText('</p>',{timeout:5000});
});

test('Laufzeitfehler zeigt die Zeile im Lernercode, nicht im Wrapper',async({page})=>{
  await openWorkshop(page,'javascript');
  await selectTaskId(page,'js-w1');
  await editor(page).fill('function summarize(entries) {\n  const a = 1;\n  return nichtDa(entries, a);\n}');
  await check(page);
  await expect(page.locator('.gp-feedback')).toContainText('nichtDa is not defined');
  await expect(page.locator('.gp-feedback')).toContainText('Zeile 3');
  expect(await page.locator('.gp-ln-err').allTextContents()).toEqual([expect.stringContaining('nichtDa')]);
});

test('Typische Fehler werden an der Fundstelle markiert und verschwinden beim Korrigieren',async({page})=>{
  await openWorkshop(page,'php');
  await selectTaskId(page,'php-w2');
  const bad='<?php\ndeclare(strict_types=1);\n\nfunction findTasksByOwner(PDO $pdo, int $ownerId): array\n{\n    $rows = $pdo->query("SELECT * FROM learning_tasks WHERE owner_id = $ownerId");\n    return $rows->fetchAll(PDO::FETCH_ASSOC);\n}';
  await editor(page).fill(bad);
  await check(page);
  await expect(page.locator('mark.gp-err').first()).toBeVisible();
  await expect(page.locator('#gpDiag')).toContainText('Zeile 6');
  await expect(page.locator('#gpDiag')).toContainText('SQL-Injection');
  await expect(page.locator('.gp-req-bad').first()).toBeVisible();
  // Live-Markierung: nach der Korrektur verschwindet die Markierung ohne neue Prüfung
  const solution=await page.evaluate(()=>rpPracticeTask().solution);
  await editor(page).fill(solution);
  await expect(page.locator('mark.gp-err')).toHaveCount(0);
  await expect(page.locator('.gp-req-bad')).toHaveCount(0);
});

test('Strukturfehler (Klammern, Anführungszeichen, Tags) werden markiert',async({page})=>{
  await openWorkshop(page,'html');
  await editor(page).fill('<form method="post" action="/anmelden">\n  <label for="email">E-Mail\n  <input type="email" id="email>\n</form>');
  await check(page);
  expect(await page.locator('mark.gp-err').count()).toBeGreaterThan(0);
  await openWorkshop(page,'java');
  await editor(page).fill('public record LearningTask(String title, int minutes) {\n  public LearningTask {\n    if (title.isBlank() { }\n  }\n}');
  await check(page);
  expect(await page.locator('mark.gp-err').count()).toBeGreaterThan(0);
  await expect(page.locator('#gpDiag')).toContainText('Zeile');
});

test('Rote Markierung liegt exakt auf der Textzeile des Editors',async({page})=>{
  await openWorkshop(page,'git');
  await selectTaskId(page,'git-w1');
  await editor(page).fill('git switch -c feature/lernplan\ngit status\ngit add .\ngit commit -m "x"');
  await check(page);
  const geometry=await page.evaluate(()=>{
    const area=document.getElementById('rpCodeEditor'),mark=document.querySelector('mark.gp-err');
    const style=getComputedStyle(area),lineHeight=parseFloat(style.lineHeight),a=area.getBoundingClientRect(),m=mark.getBoundingClientRect();
    const expectedTop=a.top+parseFloat(style.borderTopWidth)+parseFloat(style.paddingTop)+2*lineHeight-area.scrollTop;
    const expectedLeft=a.left+parseFloat(style.borderLeftWidth)+parseFloat(style.paddingLeft);
    return {dy:Math.abs(m.top-expectedTop),dx:Math.abs(m.left-expectedLeft-0),lineHeight,text:mark.textContent};
  });
  expect(geometry.text).toContain('git add .');
  expect(geometry.dy).toBeLessThan(geometry.lineHeight/2);
});

for(const width of [320,390]){
  test('Werkstatt läuft bei '+width+' px ohne seitliches Scrollen und mit lesbarer Schrift',async({page})=>{
    await page.setViewportSize({width,height:800});
    await openWorkshop(page,'css');
    await editor(page).fill('.card { width: 300px; outline: none; }\n.x { color: red !important; }');
    await check(page);
    await expect(page.locator('mark.gp-err').first()).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const small=await page.evaluate(()=>Array.from(document.querySelectorAll('.gp-workbench *,.gp-modes *')).filter(el=>el.childNodes.length&&Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(el).fontSize)<11.95).map(el=>el.className||el.tagName));
    expect(small).toEqual([]);
  });
}

test('HTML und CSS: Videoaufgaben stehen vorn, jede Aufgabe gehört zu einer Lektion, die Liste ist nach Lektionen gruppiert',async({page})=>{
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  const result=await page.evaluate(async()=>{
    rpChoosePath('all');const out={};
    for(const id of ['html','css']){
      await rpPracticeLoadWorkshop(id);
      const tasks=window.RP_WORKSHOP[id],guided=RP_PRACTICE_TRACKS.find(t=>t.id===id).tasks;
      const firstOther=tasks.findIndex(t=>!t.video),lastVideo=tasks.map(t=>!!t.video).lastIndexOf(true);
      out[id]={videos:tasks.filter(t=>t.video).length,videosFirst:lastVideo<firstOther,
        missing:tasks.concat(guided).filter(t=>!t.lesson||!lessonById(t.lesson)).map(t=>t.id||t.title),
        guidedDetails:guided.every(t=>t.details&&t.details.length)};
    }
    return out;
  });
  expect(result).toEqual({html:{videos:5,videosFirst:true,missing:[],guidedDetails:true},css:{videos:10,videosFirst:true,missing:[],guidedDetails:true}});
  await openWorkshop(page,'css');
  await expect(page.locator('.gp-video')).toContainText('CSS Full Course');
  await expect(page.locator('.gp-lesson')).toContainText('Selektoren');
  const groups=await page.locator('.gp-taskgroup-title').allTextContents();
  expect(groups[0]).toContain('Begleitaufgaben');
  expect(groups.some(g=>g.startsWith('Lektion: Flexbox'))).toBe(true);
  await page.getByRole('button',{name:/^Geführt ·/}).click();
  await expect(page.locator('.gp-lesson')).toContainText('Boxmodell');
});
