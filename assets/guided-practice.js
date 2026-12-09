var rpPractice={track:null,index:0,mode:'guided',feedback:'',drafts:{},answers:{},hints:{},solutions:{},busy:false,loading:false,result:{},gapBad:{},won:{},lastXp:0};
var rpPracticeWorkerSource=null;
var rpPracticeStop=null;

/* ---------- Aufgabenverwaltung ---------- */
function rpPracticeAllowed(track){return rpMatches(track.path);}
/* Geführte Spuren (guided-practice-data.js) plus Spuren, die nur aus Werkstattaufgaben bestehen (RP_WORKSHOP_TRACKS). */
function rpPracticeTracks(){return RP_PRACTICE_TRACKS.concat(window.RP_WORKSHOP_TRACKS||[]);}
function rpPracticeTrack(){return rpPracticeTracks().find(function(t){return t.id===rpPractice.track;});}
/* Werkstattaufgaben liegen je Spur in assets/workshop/<spur>.js (plus gemeinsame Hilfen in core.js) und laden erst bei Bedarf. */
function rpPracticeLoadWorkshop(id){return rpLoadScriptOnce('assets/workshop/core.js').then(function(){return rpLoadScriptOnce('assets/workshop/'+id+'.js');});}
function rpPracticeTasks(track){
  if(!track)return [];
  return rpPractice.mode==='werkstatt'?((window.RP_WORKSHOP&&window.RP_WORKSHOP[track.id])||[]):track.tasks;
}
function rpPracticeTask(){return rpPracticeTasks(rpPracticeTrack())[rpPractice.index];}
function rpPracticeKey(){
  var task=rpPracticeTask();
  return rpPractice.mode==='werkstatt'&&task?'workshop:'+rpPractice.track+':'+task.id:'guided:'+rpPractice.track+':'+rpPractice.index;
}
function rpPracticeStart(id){
  var track=rpPracticeTracks().find(function(t){return t.id===id;});if(!track||!rpPracticeAllowed(track))return;
  rpPracticeStop?.();rpPractice.track=id;rpPractice.index=0;rpPractice.feedback='';state.currentId='guided';
  /* Wer in der Werkstatt ist, bleibt beim Spurwechsel dort; Spuren ohne geführte Aufgaben öffnen immer die Werkstatt. */
  if(rpPractice.mode==='werkstatt'||!track.tasks.length){rpPracticeSetMode('werkstatt',true);return;}
  rpPractice.mode='guided';renderContent();
}
async function rpPracticeSetMode(mode,force){
  if((mode===rpPractice.mode&&!force)||rpPractice.loading)return;
  rpPracticeStoreDraft();rpPracticeStop?.();
  var track=rpPracticeTrack();
  if(mode==='werkstatt'&&track&&!(window.RP_WORKSHOP&&window.RP_WORKSHOP[track.id])){
    rpPractice.loading=true;rpPractice.feedback='Werkstattaufgaben werden geladen …';renderContent();
    try{await rpPracticeLoadWorkshop(track.id);}
    catch(error){rpPractice.loading=false;rpPractice.feedback='Die Werkstattaufgaben konnten nicht geladen werden. Prüfe die Verbindung und versuche es erneut.';if(state.currentId==='guided')renderContent();return;}
    rpPractice.loading=false;
  }
  rpPractice.mode=mode;rpPractice.index=0;rpPractice.feedback='';
  if(state.currentId==='guided')renderContent();
}
/* Direktsprung aus Lektion oder Video: Spur öffnen, Werkstatt laden, genau diese Aufgabe zeigen. */
async function rpPracticeOpenTask(trackId,taskId){
  var track=rpPracticeTracks().find(function(t){return t.id===trackId;});if(!track||!rpPracticeAllowed(track))return;
  rpPracticeStoreDraft();rpPracticeStop?.();
  rpPractice.track=trackId;rpPractice.feedback='';
  await rpPracticeSetMode('werkstatt',true);
  var index=rpPracticeTasks(track).findIndex(function(t){return t.id===taskId;});
  rpPractice.index=Math.max(0,index);
  selectLesson('guided');
}
function rpPracticeOpenGuided(trackId,index){
  var track=rpPracticeTracks().find(function(t){return t.id===trackId;});if(!track||!rpPracticeAllowed(track))return;
  rpPracticeStoreDraft();rpPracticeStop?.();
  rpPractice.track=trackId;rpPractice.mode='guided';rpPractice.index=Math.max(0,Math.min(track.tasks.length-1,index));rpPractice.feedback='';
  selectLesson('guided');
}
/* Aufgaben einer Lektion bzw. eines Videos aus dem kleinen Index (assets/practice-index-data.js, erzeugt von scripts/build-practice-index.mjs). */
function rpLessonPracticeEntries(lessonId){
  var index=window.RP_PRACTICE_INDEX;if(!index)return null;
  var tracks=rpPracticeTracks();
  return (index.lessons[lessonId]||[]).filter(function(e){var t=tracks.find(function(x){return x.id===e.t;});return t&&rpPracticeAllowed(t);});
}
function rpPracticeEntryAction(e){return e.id?' data-onclick="rpPracticeOpenTask(\''+e.t+'\',\''+e.id+'\')"':' data-onclick="rpPracticeOpenGuided(\''+e.t+'\','+e.g+')"';}
function rpPracticeEntryKey(e){return e.id?'workshop:'+e.t+':'+e.id:'guided:'+e.t+':'+e.g;}
function rpPracticeEntryItem(e){
  var done=!!state.solved[rpPracticeEntryKey(e)];
  return '<li><button type="button" class="gp-go"'+rpPracticeEntryAction(e)+'>'+esc(e.n)+(e.l?' · '+esc(e.l):e.id?'':' · kurz')+(done?'<span aria-hidden="true"> ✓</span><span class="gp-sr"> – gelöst</span>':'')+'</button></li>';
}
function rpLessonPracticeHtml(lessonId){
  var entries=rpLessonPracticeEntries(lessonId);
  if(entries===null||!entries.length){
    return '<section id="gp-entry" class="callout"><h2>Jetzt selbst ausprobieren</h2><p>Zu dieser Lektion gibt es noch keine eigene Aufgabe. In der Codewerkstatt findest du Aufgaben zu deinem Lernpfad.</p><button class="start-btn" data-onclick="selectLesson(\'guided\')">Codewerkstatt öffnen</button></section>';
  }
  /* Videoaufgaben stehen unter dem jeweiligen Video (rpVideoPracticeInsert), hier nur die übrigen. */
  var shown=((window.RP_LESSON_VIDEOS||{})[lessonId]||[]).map(function(v){return v.id;});
  var plain=entries.filter(function(e){return !e.v||shown.indexOf(e.v)<0;});
  var first=plain[0]||entries[0];
  var solved=entries.filter(function(e){return state.solved[rpPracticeEntryKey(e)];}).length;
  return '<section id="gp-entry" class="callout"><h2>'+entries.length+(entries.length===1?' Aufgabe':' Aufgaben')+' zu dieser Lektion</h2>'+
    '<p>Selbst lösen mit direkter Rückmeldung'+(solved?' · '+solved+' davon gelöst':'')+'.</p>'+
    (plain.length?'<ol class="gp-lesson-tasks">'+plain.map(rpPracticeEntryItem).join('')+'</ol>':'')+
    '<button class="start-btn"'+rpPracticeEntryAction(first)+'>Erste Aufgabe öffnen</button></section>';
}
/* Begleitaufgaben direkt unter dem jeweiligen Video. */
function rpVideoPracticeInsert(host){
  var videos=window.RP_PRACTICE_INDEX&&window.RP_PRACTICE_INDEX.videos;if(!videos)return;
  var tracks=rpPracticeTracks();
  host.querySelectorAll('.rp-video[data-video-id]').forEach(function(card){
    card.querySelector('.gp-video-tasks')?.remove();
    var list=(videos[card.getAttribute('data-video-id')]||[]).filter(function(e){var t=tracks.find(function(x){return x.id===e.t;});return t&&rpPracticeAllowed(t);});
    if(!list.length)return;
    card.insertAdjacentHTML('beforeend','<div class="gp-video-tasks"><h4>Begleitaufgaben zum Video</h4><ol class="gp-lesson-tasks">'+list.map(rpPracticeEntryItem).join('')+'</ol></div>');
  });
}
/* „Weiter mit“ für Wiederkehrende: zuletzt geöffnete Lektion (je Konto eigener Schlüssel neben dem Lernstand, nicht im Sync-Format).
   Ist sie abgeschlossen, wird die nächste offene Lektion des Lernpfads vorgeschlagen. */
function rpResumeKey(){return (typeof STORAGE_KEY==='string'?STORAGE_KEY:'ap1-expertenpfad-progress-v1')+'-zuletzt';}
function rpRememberLesson(id){try{localStorage.setItem(rpResumeKey(),id);}catch(e){}}
function rpResumeTarget(){
  var id;try{id=localStorage.getItem(rpResumeKey());}catch(e){return null;}
  var allowed=function(l){return l&&(!rpLessonPaths[l.id]||rpMatches(rpLessonPaths[l.id]));};
  var lesson=id&&lessonById(id);if(!allowed(lesson))return null;
  if(!state.completed.has(lesson.id))return {lesson:lesson,again:true};
  var i=FLAT.findIndex(function(l){return l.id===lesson.id;});
  for(var k=i+1;k<FLAT.length;k++)if(allowed(FLAT[k])&&!state.completed.has(FLAT[k].id))return {lesson:FLAT[k],again:false};
  return null;
}
function rpResumeInsert(host){
  host.querySelector('#rpResume')?.remove();
  var target=rpResumeTarget();if(!target)return;
  var mod=moduleOfLesson(target.lesson.id);
  host.insertAdjacentHTML('afterbegin','<section id="rpResume" class="callout rp-resume"><p class="rp-resume-lbl">'+(target.again?'Zuletzt geöffnet':'Als Nächstes')+'</p>'+
    '<button class="start-btn" data-onclick="selectLesson(\''+target.lesson.id+'\')">Weiter mit: '+esc(target.lesson.title)+'</button>'+
    (mod?'<p class="rp-resume-mod">'+esc(mod.title)+'</p>':'')+'</section>');
}
/* Gliederung oben in der Lektion: Sprungziele aus den vorhandenen Abschnitten. Knöpfe statt #-Links, weil der Hash Lektionen adressiert. */
function rpLessonOutline(host){
  host.querySelector('#rpOutline')?.remove();
  var head=host.querySelector('.lesson-head');if(!head)return;
  var headings=Array.from(host.querySelectorAll('.lesson-body h2'));
  var find=function(re){return headings.find(function(h){return re.test(h.textContent);});};
  var targets=[
    ['Lernziele',find(/^Lernziele/i)],
    ['Code',host.querySelector('.code-block')],
    ['Übungen',find(/Übungen?\b/i)||host.querySelector('.rp-puzzles')],
    ['Aufgaben',host.querySelector('#gp-entry')],
    ['Video',host.querySelector('.rp-videos')],
    ['Quiz',host.querySelector('.quiz')]
  ].filter(function(t){return t[1];});
  if(targets.length<3)return;
  var items=targets.map(function(t,i){t[1].id=t[1].id||'rpSec'+i;t[1].classList.add('rp-anchor');return '<li><button type="button" class="rp-outline-btn" data-onclick="rpJumpTo(\''+t[1].id+'\')">'+t[0]+'</button></li>';});
  head.insertAdjacentHTML('afterend','<nav id="rpOutline" class="rp-outline" aria-label="Gliederung der Lektion"><ol>'+items.join('')+'</ol></nav>');
}
function rpJumpTo(id){
  var el=document.getElementById(id);if(!el)return;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');
  el.focus({preventScroll:true});
}
function rpPracticeGo(index){
  rpPracticeStoreDraft();rpPracticeStop?.();
  var tasks=rpPracticeTasks(rpPracticeTrack());
  rpPractice.index=Math.max(0,Math.min(tasks.length-1,index));rpPractice.feedback='';renderContent();
}
function rpPracticeStoreDraft(){
  var key=rpPracticeKey(),editor=document.getElementById('rpCodeEditor');
  if(editor){rpPractice.drafts[key]=editor.value;rpEditorSync();rpLiveSchedule();}
  var inputs=document.querySelectorAll('[data-rp-gap]');if(inputs.length){rpPractice.answers[key]=Array.from(inputs).map(function(x){return x.value;});delete rpPractice.gapBad[key];inputs.forEach(function(x){x.removeAttribute('aria-invalid');x.classList.remove('gp-bad');});}
  /* Jede Änderung nach dem Erfolg nimmt das Erfolgsfeld wieder weg: Es gilt nur für genau diesen Stand. */
  var won=rpPractice.won[key];
  if(won&&won.snapshot!==rpPracticeSnapshot(rpPracticeTask(),key)){delete rpPractice.won[key];var panel=document.getElementById('gpWin');if(panel)panel.remove();var solved=document.querySelector('.gp-solved');if(solved)solved.classList.remove('gp-solved');}
}
function rpPracticeMove(delta){
  rpPracticeStoreDraft();rpPracticeStop?.();
  var tasks=rpPracticeTasks(rpPracticeTrack());
  rpPractice.index=Math.max(0,Math.min(tasks.length-1,rpPractice.index+delta));rpPractice.feedback='';renderContent();
}
function rpPracticeHint(solution){
  rpPracticeStoreDraft();var key=rpPracticeKey();rpPractice.hints[key]=true;
  if(solution)rpPractice.solutions[key]=true;
  rpPractice.feedback=solution?'Lösung angesehen. Das zählt nicht als selbstständiger Nachweis.':'Hinweis genutzt – übe danach eine andere Aufgabe ohne Hilfe.';
  renderContent();
}
function rpPracticeComplete(){
  var key=rpPracticeKey(),task=rpPracticeTask();
  // Uses existing synced progress fields, not another untracked local database.
  if(!state.solved[key])state.solved[key]=Date.now();
  var xpKey='practice:'+key;
  rpPractice.lastXp=0;
  if(!rpPractice.solutions[key]&&!state.xpLog[xpKey]){state.xpLog[xpKey]=1;rpPractice.lastXp=awardXp(task&&task.level==='schwer'?25:10,rpPractice.mode==='werkstatt'?'Werkstattaufgabe':'Geführte Codeübung');}
  saveProgress();
}

/* ---------- Erfolgsrückmeldung ----------
   Nach einem selbstständig gelösten Auftrag erscheint ein Erfolgsfeld mit Zusammenfassung; der Ausbruch läuft einmal (celebrate.js).
   Wer die Lösung angesehen hat, bekommt keinen Erfolgsmoment. Jede Änderung am Code nimmt das Erfolgsfeld wieder weg. */
function rpPracticeSnapshot(task,key){
  return task&&(task.type==='run'||task.type==='write')?(rpPractice.drafts[key]??task.starter):JSON.stringify(rpPractice.answers[key]||[]);
}
function rpPracticeWin(summary){
  var key=rpPracticeKey(),task=rpPracticeTask();
  if(rpPractice.solutions[key]){delete rpPractice.won[key];return;}
  rpPractice.won[key]={summary:summary,xp:rpPractice.lastXp,fresh:true,snapshot:rpPracticeSnapshot(task,key)};
}
function rpWinHtml(key,isLast){
  var won=rpPractice.won[key];
  if(!won)return '';
  return '<div class="gp-win'+(won.fresh?' is-new':'')+'" id="gpWin"><svg class="gp-win-ring" viewBox="0 0 52 52" aria-hidden="true" focusable="false"><circle cx="26" cy="26" r="23"/><path d="M15 27l8 8 14-16"/></svg>'+
    '<div class="gp-win-text"><p class="gp-win-title">Aufgabe gelöst</p><p class="gp-win-sub">'+esc(won.summary)+'</p></div>'+
    (won.xp?'<span class="gp-win-xp">+'+won.xp+' XP</span>':'')+
    (isLast?'':'<button class="check-btn gp-win-next" type="button" data-onclick="rpPracticeMove(1)">Nächste Aufgabe</button>')+'</div>';
}
/* Nach dem Rendern aufrufen: startet den Ausbruch genau einmal pro Erfolg. */
function rpPracticeCelebrate(){
  var won=rpPractice.won[rpPracticeKey()];
  if(!won||!won.fresh)return;
  won.fresh=false;
  var panel=document.getElementById('gpWin');
  if(panel&&panel.scrollIntoView)panel.scrollIntoView({block:'nearest'});
  if(window.rpCelebrateAfterRender)window.rpCelebrateAfterRender('#gpWin .gp-win-ring','confetti');
}

/* ---------- Prüfung: Struktur (Klammern, Anführungszeichen, Tags) und Regeln ---------- */
var RP_SCAN={
  javascript:{line:['//'],block:[['/*','*/']],quotes:['"',"'",'`'],esc:'\\',regex:true},
  java:{line:['//'],block:[['/*','*/']],quotes:['"',"'"],esc:'\\'},
  php:{line:['//','#'],block:[['/*','*/']],quotes:['"',"'"],esc:'\\'},
  sql:{line:['--','#'],block:[['/*','*/']],quotes:['"',"'",'`'],dbl:true},
  css:{block:[['/*','*/']],quotes:['"',"'"],esc:'\\'},
  abap:{line:['"'],lineStart:['*'],quotes:["'",'`','|'],dbl:true},
  shell:{line:['#'],lineWord:true,shebang:true,quotes:['"',"'"],esc:'\\'},
  pseudocode:{line:['//'],quotes:['"',"'"]},
  json:{quotes:['"'],esc:'\\'},
  http:{quotes:['"'],esc:'\\'},
  yaml:{line:['#'],lineWord:true,quotes:['"',"'"]},
  dockerfile:{line:['#'],quotes:['"',"'"],esc:'\\'},
  python:{line:['#'],block:[['"""','"""'],["'''","'''"]],quotes:['"',"'"],esc:'\\'},
  html:{tags:true},
  xml:{tags:true},
  vue:{vue:true}
};
RP_SCAN.typescript=RP_SCAN.javascript;
var RP_VOID_TAGS=['area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr'];
function rpLineOf(code,offset){return code.slice(0,offset).split('\n').length;}
function rpRegexAllowed(code,i){
  var j=i-1;while(j>=0&&(code[j]===' '||code[j]==='\t'))j--;
  if(j<0||code[j]==='\n')return true;
  if('(,=:[!&|?{};+-*%<>~^'.indexOf(code[j])>=0)return true;
  return /(?:^|[^\w$])(?:return|typeof|case|in|of)$/.test(code.slice(Math.max(0,j-8),j+1));
}
/* Liefert zu maskierende Bereiche (Kommentare) und Fehler; Zeichen bleiben an ihren Positionen. */
function rpScanCode(cfg,code,from,to){
  var n=to,i=from,diags=[],ranges=[],stack=[],pairs={'(':')','[':']','{':'}'};
  while(i<n){
    var c=code[i],atLineStart=i===from||code[i-1]==='\n',end;
    if(cfg.lineStart&&atLineStart&&cfg.lineStart.some(function(p){return code.startsWith(p,i);})){end=code.indexOf('\n',i);if(end<0||end>n)end=n;ranges.push([i,end]);i=end;continue;}
    /* Shell/YAML: # beginnt nur am Wortanfang einen Kommentar ($#, ${#x}, a#b nicht); #! in der ersten Zeile ist Code (Shebang). */
    var wordStart=!cfg.lineWord||i===from||' \t\n;|&('.indexOf(code[i-1])>=0;
    if(cfg.shebang&&i===0&&code.startsWith('#!',i)){end=code.indexOf('\n',i);i=end<0||end>n?n:end;continue;}
    var lineComment=wordStart&&(cfg.line||[]).find(function(p){return code.startsWith(p,i);});
    if(lineComment){end=code.indexOf('\n',i);if(end<0||end>n)end=n;ranges.push([i,end]);i=end;continue;}
    var blockComment=(cfg.block||[]).find(function(p){return code.startsWith(p[0],i);});
    if(blockComment){
      var close=code.indexOf(blockComment[1],i+blockComment[0].length);
      if(close<0||close>=n){diags.push({start:i,end:i+blockComment[0].length,msg:'Der Kommentar wird nicht beendet ('+blockComment[1]+' fehlt).'});ranges.push([i,n]);i=n;}
      else{ranges.push([i,close+blockComment[1].length]);i=close+blockComment[1].length;}
      continue;
    }
    if(cfg.quotes&&cfg.quotes.indexOf(c)>=0){
      var j=i+1,closed=false,multi=c==='`';
      while(j<n){
        var d=code[j];
        if(cfg.esc&&d===cfg.esc){j+=2;continue;}
        if(d==='\n'&&!multi)break;
        if(d===c){if(cfg.dbl&&code[j+1]===c){j+=2;continue;}closed=true;break;}
        j++;
      }
      if(!closed)diags.push({start:i,end:Math.max(i+1,Math.min(n,j)),msg:'Der Text ab '+c+' wird nicht beendet – das schließende '+c+' fehlt.'});
      i=closed?j+1:Math.min(n,Math.max(j,i+1));continue;
    }
    if(cfg.regex&&c==='/'&&rpRegexAllowed(code,i)){
      var k=i+1,inClass=false,found=false;
      while(k<n&&code[k]!=='\n'){
        if(code[k]==='\\'){k+=2;continue;}
        if(code[k]==='[')inClass=true;else if(code[k]===']')inClass=false;
        else if(code[k]==='/'&&!inClass){found=true;break;}
        k++;
      }
      if(found){i=k+1;continue;}
    }
    if(pairs[c])stack.push({ch:c,pos:i});
    else if(c===')'||c===']'||c==='}'){
      var top=stack.pop();
      if(!top)diags.push({start:i,end:i+1,msg:'Die Klammer '+c+' hat keine passende öffnende Klammer.'});
      else if(pairs[top.ch]!==c){diags.push({start:i,end:i+1,msg:'Hier steht '+c+', erwartet wird '+pairs[top.ch]+' (zur Klammer '+top.ch+' in Zeile '+rpLineOf(code,top.pos)+').'});stack.push(top);}
    }
    i++;
  }
  stack.forEach(function(open){diags.push({start:open.pos,end:open.pos+1,msg:'Die Klammer '+open.ch+' wird nie geschlossen – erwartet wird '+pairs[open.ch]+'.'});});
  return {ranges:ranges,diags:diags};
}
function rpScanHtml(code,from,to){
  var diags=[],ranges=[],stack=[],text=code.slice(0,to),re=/<!--[\s\S]*?(?:-->|$)/g,m;
  while((m=re.exec(text))){if(m.index>=from)ranges.push([m.index,m.index+m[0].length]);}
  var work=text.split('');ranges.forEach(function(r){for(var k=r[0];k<r[1];k++)if(work[k]!=='\n')work[k]=' ';});
  work=work.join('');
  var tag=/<(\/?)([A-Za-z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;tag.lastIndex=from;
  while((m=tag.exec(work))){
    var name=m[2].toLowerCase(),closing=m[1]==='/',selfClosing=/\/\s*$/.test(m[3]);
    if(closing){
      var at=-1;for(var s=stack.length-1;s>=0;s--)if(stack[s].name===name){at=s;break;}
      if(at<0)diags.push({start:m.index,end:m.index+m[0].length,msg:'Das schließende Tag </'+name+'> hat kein passendes öffnendes Tag.'});
      else{
        if(at<stack.length-1)diags.push({start:m.index,end:m.index+m[0].length,msg:'</'+name+'> kommt zu früh: <'+stack[stack.length-1].name+'> aus Zeile '+rpLineOf(code,stack[stack.length-1].pos)+' ist noch offen.'});
        stack.splice(at);
      }
    }else if(RP_VOID_TAGS.indexOf(name)<0&&!selfClosing){
      stack.push({name:name,pos:m.index});
      if(name==='script'||name==='style'){var stop=work.toLowerCase().indexOf('</'+name,tag.lastIndex);if(stop>0)tag.lastIndex=stop;}
    }
  }
  stack.forEach(function(open){diags.push({start:open.pos,end:open.pos+open.name.length+1,msg:'Das Tag <'+open.name+'> wird nie geschlossen (</'+open.name+'> fehlt).'});});
  return {ranges:ranges,diags:diags};
}
function rpScanVue(code){
  /* Script-Block: Klammern und Texte; alles andere: Tags. Beide Prüfungen arbeiten auf denselben Zeichenpositionen. */
  var diags=[],ranges=[],scripts=[],re=/<script\b[^>]*>([\s\S]*?)<\/script>/gi,m;
  while((m=re.exec(code))){scripts.push([m.index+m[0].indexOf('>')+1,m.index+m[0].length-'</script>'.length]);}
  scripts.forEach(function(s){var r=rpScanCode(RP_SCAN.javascript,code,s[0],s[1]);diags=diags.concat(r.diags);ranges=ranges.concat(r.ranges);});
  var html=rpScanHtml(code,0,code.length);diags=diags.concat(html.diags);ranges=ranges.concat(html.ranges);
  return {ranges:ranges,diags:diags};
}
function rpScan(language,code){
  var cfg=RP_SCAN[language]||{},r;
  if(cfg.vue)r=rpScanVue(code);
  else if(cfg.tags)r=rpScanHtml(code,0,code.length);
  else r=rpScanCode(cfg,code,0,code.length);
  var masked=code.split('');
  r.ranges.forEach(function(range){for(var k=range[0];k<range[1]&&k<masked.length;k++)if(masked[k]!=='\n')masked[k]=' ';});
  return {masked:masked.join(''),diags:r.diags};
}
/* Wendet die Regeln der Aufgabe an. Muster sind RegExp-Literale (immer mehrzeilig). forbidden: jede Fundstelle wird rot markiert, außer unless passt.
   required: fehlt das Muster, wird optional die Ankerzeile (anchor) markiert. */
function rpRuleRegex(re){return new RegExp(re.source,re.flags.replace(/[gm]/g,'')+'gm');}
function rpEvaluate(task,code){
  var scan=rpScan(task.language||'javascript',code),diags=scan.diags.slice(),checks=[];
  (task.rules||[]).forEach(function(rule){
    var re=rpRuleRegex(rule.pattern),m,count=0;
    if(rule.kind==='forbidden'){
      if(!(rule.unless&&rpRuleRegex(rule.unless).test(scan.masked))){
        while((m=re.exec(scan.masked))){count++;diags.push({start:m.index,end:m.index+Math.max(1,m[0].length),msg:rule.message});if(m[0]==='')re.lastIndex++;}
      }
      checks.push({rule:rule,ok:count===0});return;
    }
    while((m=re.exec(scan.masked))){count++;if(m[0]==='')re.lastIndex++;}
    var ok=count>=(rule.min||1);
    if(!ok&&rule.anchor){
      var anchor=rpRuleRegex(rule.anchor).exec(scan.masked);
      if(anchor){
        var lineStart=scan.masked.lastIndexOf('\n',anchor.index)+1,lineEnd=scan.masked.indexOf('\n',anchor.index);
        diags.push({start:lineStart,end:lineEnd<0?scan.masked.length:lineEnd,msg:rule.message,required:true});
      }
    }
    checks.push({rule:rule,ok:ok});
  });
  diags.sort(function(a,b){return a.start-b.start;});
  return {diags:diags,checks:checks,ok:!diags.length&&checks.every(function(c){return c.ok;})};
}

/* ---------- Editor mit roter Markierung ---------- */
/* Farbige Abschnitte nach dem Tokyo-Night-Tokenizer der Lektionen (RB_TN, rbSprache): Liste von {s,e,cls} über den ganzen Code. */
function rpCodeTokens(code,language){
  if(typeof RB_TN==='undefined'||typeof rbSprache!=='function')return [];
  var def=RB_TN[rbSprache(language)]||RB_TN.text;if(!def)return [];
  if(!def.re)def.re=new RegExp(def.regeln.map(function(r){return '('+r[1].source+')';}).join('|'),def.flags);
  var re=def.re,out=[],m;re.lastIndex=0;
  while((m=re.exec(code))!==null){
    if(m[0]===''){re.lastIndex++;continue;}
    var k=1;while(k<m.length&&m[k]===undefined)k++;
    out.push({s:m.index,e:m.index+m[0].length,cls:'tn-'+def.regeln[k-1][0]});
  }
  return out;
}
function rpMirrorHtml(code,diags,language){
  var tokens=language?rpCodeTokens(code,language):[],ti=0,pos=0;
  /* Text von a bis b mit Farbspans ausgeben; Token, die über Zeilen- oder Markierungsgrenzen reichen, werden dort geteilt. */
  function colored(a,b){
    var html='',cursor=a;
    while(ti<tokens.length&&tokens[ti].e<=a)ti++;
    for(var j=ti;j<tokens.length&&tokens[j].s<b;j++){
      var ts=Math.max(tokens[j].s,cursor),te=Math.min(tokens[j].e,b);
      if(te<=ts)continue;
      html+=esc(code.slice(cursor,ts))+'<span class="'+tokens[j].cls+'">'+esc(code.slice(ts,te))+'</span>';cursor=te;
    }
    return html+esc(code.slice(cursor,b));
  }
  return code.split('\n').map(function(line){
    var s=pos,e=pos+line.length,html='',cursor=s,bad=false;
    pos=e+1;
    diags.forEach(function(d){
      var a=Math.max(d.start,s),b=Math.min(d.end,e);
      if(d.start<=e&&d.end>s)bad=true;
      if(b>a&&a>=cursor){html+=colored(cursor,a)+'<mark class="gp-err">'+colored(a,b)+'</mark>';cursor=b;}
    });
    html+=colored(cursor,e);
    return '<span class="gp-ln'+(bad?' gp-ln-err':'')+'">'+(html||'​')+'</span>';
  }).join('');
}
function rpPosition(code,offset){
  var before=code.slice(0,offset).split('\n');
  return {line:before.length,col:before[before.length-1].length+1};
}
function rpDiagHtml(code,result){
  if(!result)return '';
  if(!result.diags.length)return result.ok?'<p class="gp-diag-ok">✓ Keine Auffälligkeiten im Code gefunden.</p>':'';
  return '<h3>Fehler im Code</h3><ul class="gp-diag">'+result.diags.map(function(d){
    var p=rpPosition(code,d.start);
    return '<li><button type="button" class="gp-jump" data-onclick="rpEditorJump('+d.start+','+d.end+')">Zeile '+p.line+', Spalte '+p.col+'</button> <span><span aria-hidden="true">✗ </span>'+esc(d.msg)+'</span></li>';
  }).join('')+'</ul>';
}
function rpChecklistHtml(task,result){
  var rules=(task.rules||[]).filter(function(r){return r.kind!=='forbidden'&&r.label;});
  if(!rules.length)return '';
  return '<h3>Anforderungen</h3><ul class="gp-req">'+rules.map(function(rule,index){
    var check=result&&result.checks.find(function(c){return c.rule===rule;});
    var state=!check?'offen':check.ok?'erfüllt':'fehlt';
    return '<li class="gp-req-'+(check?(check.ok?'ok':'bad'):'open')+'" style="--i:'+index+'"><span aria-hidden="true">'+(check?(check.ok?'✓':'✗'):'○')+'</span> '+esc(rule.label)+'<span class="gp-sr"> – '+state+'</span></li>';
  }).join('')+'</ul>';
}
/* Syntaxfehler (Zeile/Spalte aus der Sandbox) als Markierung über den Rest der Zeile. */
function rpExtraDiag(code,extra){
  var offset=0,lines=code.split('\n');for(var i=0;i<extra.line-1&&i<lines.length;i++)offset+=lines[i].length+1;
  var lineText=lines[Math.max(0,Math.min(lines.length,extra.line)-1)]||'';
  var from=extra.col?Math.min(offset+extra.col-1,offset+lineText.length):offset+(lineText.length-lineText.trimStart().length);
  return {start:from,end:Math.max(from+1,offset+lineText.length),msg:extra.message};
}
function rpSyntaxMessage(message){return String(message).replace(/^.*?Failed to execute '[^']*' on '[^']*':\s*/,'').replace(/^SyntaxError:\s*/,'');}
/* Nur parsen, nie ausführen: eigener Sandbox-Frame je Prüfung, Antwort nur mit passendem Token. */
function rpSyntaxCheck(code){
  return new Promise(function(resolve){
    var token=crypto.randomUUID(),frame=document.createElement('iframe'),timer;
    var done=function(value){window.removeEventListener('message',onMessage);clearTimeout(timer);frame.remove();resolve(value);};
    var onMessage=function(event){if(event.source===frame.contentWindow&&event.data?.token===token&&event.data.type==='rp-practice-syntax')done(event.data.error||null);};
    frame.sandbox='allow-scripts';frame.hidden=true;frame.src='assets/guided-sandbox.html';frame.title='Isolierte Syntaxprüfung';
    window.addEventListener('message',onMessage);timer=setTimeout(function(){done(null);},3000);
    frame.onload=function(){frame.contentWindow.postMessage({type:'syntax',token:token,code:code},'*');};
    document.body.appendChild(frame);
  });
}
/* Live-Prüfung beim Tippen, kurz nach der letzten Eingabe: Strukturfehler, verbotene Muster und bei ausführbaren Aufgaben Syntaxfehler.
   Fehlende Pflichtteile meldet erst „Prüfen“, sonst wäre jeder halbfertige Stand rot. */
var rpLiveTimer=null;
function rpLiveSchedule(){
  clearTimeout(rpLiveTimer);
  var key=rpPracticeKey();
  rpLiveTimer=setTimeout(async function(){
    var editor=document.getElementById('rpCodeEditor'),task=rpPracticeTask();
    if(!editor||!task||rpPracticeKey()!==key)return;
    var code=editor.value,diags=rpEvaluate(task,code).diags.filter(function(d){return !d.required;});
    rpPractice.live={key:key,code:code,diags:diags,syntax:null};rpEditorSync();
    if(task.type!=='run'||diags.length)return;
    var error=await rpSyntaxCheck(code);
    if(!error||!rpPractice.live||rpPractice.live.code!==code||rpPracticeKey()!==key)return;
    rpPractice.live.syntax=rpExtraDiag(code,{line:error.line,col:error.col,message:'Syntaxfehler: '+rpSyntaxMessage(error.message)});
    rpEditorSync();
  },600);
}
function rpEditorSync(){
  var editor=document.getElementById('rpCodeEditor'),mirror=document.getElementById('rpMirror');
  if(!editor||!mirror)return;
  var task=rpPracticeTask(),key=rpPracticeKey(),result=rpPractice.result[key];
  var live=rpPractice.live&&rpPractice.live.key===key&&rpPractice.live.code===editor.value?rpPractice.live:null;
  var shown=result;
  if(result&&task){
    /* Nach der ersten Prüfung markiert der Editor Strukturfehler und Regelverstöße schon beim Tippen. */
    var now=rpEvaluate(task,editor.value),extra=result.extra&&result.extraCode===editor.value?result.extra:(live&&live.syntax);
    if(extra){now.diags.push(extra);now.diags.sort(function(a,b){return a.start-b.start;});}
    if(!(result.extra&&result.extraCode===editor.value))result.extra=null;
    result.diags=now.diags;result.checks=now.checks;result.ok=now.ok&&!extra&&result.testsOk!==false;
  }else if(live){
    var liveDiags=live.diags.concat(live.syntax?[live.syntax]:[]);
    shown=liveDiags.length?{diags:liveDiags,ok:false}:null;
  }
  mirror.innerHTML=rpMirrorHtml(editor.value,shown?shown.diags:[],task&&(task.language||(task.type==='run'?'javascript':'')));
  var diag=document.getElementById('gpDiag'),list=document.getElementById('gpChecklist');
  if(diag)diag.innerHTML=rpDiagHtml(editor.value,shown);
  if(list&&task)list.innerHTML=rpChecklistHtml(task,result);
  mirror.scrollTop=editor.scrollTop;mirror.scrollLeft=editor.scrollLeft;
  editor.setAttribute('aria-invalid',shown&&shown.diags.length?'true':'false');
}
function rpEditorJump(start,end){
  var editor=document.getElementById('rpCodeEditor');if(!editor)return;
  editor.focus();editor.setSelectionRange(start,end);
  var line=rpPosition(editor.value,start).line,height=parseFloat(getComputedStyle(editor).lineHeight)||24;
  editor.scrollTop=Math.max(0,(line-3)*height);
}
function rpEditorWire(){
  var editor=document.getElementById('rpCodeEditor'),mirror=document.getElementById('rpMirror');
  if(!editor||!mirror)return;
  editor.addEventListener('scroll',function(){mirror.scrollTop=editor.scrollTop;mirror.scrollLeft=editor.scrollLeft;});
  rpEditorSync();
}
function rpEditorHtml(task,key){
  var value=rpPractice.drafts[key]??task.starter,label=task.label||(task.type==='run'?'JavaScript-Code · Funktion bearbeiten':'Dein Code · '+(RP_LANG_LABEL[task.language]||task.language));
  return '<label for="rpCodeEditor">'+esc(label)+'</label><div class="gp-ed"><pre class="gp-ed-mirror" id="rpMirror" aria-hidden="true"></pre>'+
    '<textarea id="rpCodeEditor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" maxlength="12000" rows="'+(task.rows||14)+'" aria-describedby="gpDiag" data-oninput="rpPracticeStoreDraft()">'+esc(value)+'</textarea></div>';
}
var RP_LANG_LABEL={python:'Python',dockerfile:'Dockerfile',yaml:'YAML',javascript:'JavaScript',typescript:'TypeScript',vue:'Vue',java:'Java',php:'PHP',sql:'SQL',css:'CSS',html:'HTML',xml:'XML (pom.xml)',abap:'ABAP',shell:'Git-Befehle',pseudocode:'Pseudocode',json:'JSON',yaml:'YAML'};

/* ---------- Prüfen ---------- */
/* Lückenaufgaben: Leerraum zählt nicht. ignoreCase vergleicht ohne Groß/Klein. Zahlen gelten als gleich, wenn sie denselben Wert haben
   (Komma oder Punkt als Dezimalzeichen, Tausenderpunkte, Einheit wie €, %, h, MB dahinter). */
function rpGapNumber(s){
  var m=String(s).trim().replace(/\s+/g,'').match(/^(-?)(\d*(?:[.,]\d+)*)([A-Za-zÄÖÜäöü€%/]*)$/);
  if(!m||!/\d/.test(m[2]))return null;
  var n=m[2];
  /* Tausendertrennung nur in sauberer Form (1.250,50 oder 1,250.50); Folgen wie 10.0.0.0 (IP-Adressen) sind keine Zahl. */
  if(/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(n))n=n.replace(/\./g,'').replace(',','.');
  else if(/^\d{1,3}(?:,\d{3})+\.\d+$/.test(n))n=n.replace(/,/g,'');
  else if(/^\d*[.,]?\d+$/.test(n))n=n.replace(',','.');
  else return null;
  var v=Number(m[1]+n);
  return isFinite(v)?{value:v,unit:m[3].toLowerCase()}:null;
}
function rpGapResults(task,answers){
  var normalize=function(s){var t=String(s||'').trim().replace(/\s+/g,' ');return task.ignoreCase?t.toLowerCase():t;};
  return task.answers.map(function(options,i){
    var given=normalize(answers[i]);
    return given!==''&&options.some(function(a){
      if(normalize(a)===given)return true;
      if(!task.numeric)return false;
      var x=rpGapNumber(a),y=rpGapNumber(given);
      return !!(x&&y&&(!y.unit||!x.unit||y.unit===x.unit)&&Math.abs(x.value-y.value)<=(task.tolerance||1e-9));
    });
  });
}
/* Lücke als Eingabefeld (Breite nach der längsten Antwort) oder, wenn task.choices[i] gesetzt ist, als Auswahlliste. */
function rpGapFieldHtml(task,i,value,isBad){
  var label=task.labels&&task.labels[i]?task.labels[i]:(task.type==='gap'?'Antwort ':'Codeergänzung ')+(i+1);
  var common=' aria-label="'+esc(label)+'" data-rp-gap="'+i+'"'+(isBad?' class="gp-bad" aria-invalid="true"':'')+' data-oninput="rpPracticeStoreDraft()"';
  var choices=task.choices&&task.choices[i];
  if(choices)return '<select'+common+'><option value="">– wählen –</option>'+choices.map(function(c){return '<option'+(c===value?' selected':'')+'>'+esc(c)+'</option>';}).join('')+'</select>';
  var longest=Math.max.apply(null,(task.answers[i]||['']).map(function(a){return String(a).length;}));
  return '<input'+common+' value="'+esc(value)+'" spellcheck="false" autocomplete="off"'+(task.numeric&&(task.answers[i]||[]).every(function(a){return rpGapNumber(a);})?' inputmode="decimal"':'')+(longest>10?' style="width:'+Math.min(32,longest+3)+'ch"':'')+'>';
}
function rpPracticeCheck(){
  if(rpPractice.busy)return;
  rpPracticeStoreDraft();var task=rpPracticeTask(),key=rpPracticeKey();if(!task)return;
  if(task.type==='run'){rpPracticeRun(task);return;}
  if(task.type==='write'){rpPracticeWrite(task);return;}
  var right=rpGapResults(task,rpPractice.answers[key]||[]);
  var correct=right.filter(Boolean).length;
  if(correct===task.answers.length){
    delete rpPractice.gapBad[key];
    if(!rpPractice.solutions[key])rpPracticeComplete();
    rpPracticeWin('Alle '+task.answers.length+' Ergänzungen richtig');
    rpPractice.feedback=task.type==='gap'?'Richtig. '+task.why:'Richtig ergänzt. '+task.why+' Dies war eine Codeverständnisprüfung, keine Programmausführung.';
  }else{
    delete rpPractice.won[key];
    rpPractice.gapBad[key]=right.map(function(ok){return !ok;});
    var wrong=right.map(function(ok,i){return ok?null:i+1;}).filter(Boolean);
    rpPractice.feedback=task.type==='gap'
      ?correct+' / '+task.answers.length+' Antworten stimmen. Rot markiert: Antwort '+wrong.join(', ')+'. '+task.hint
      :correct+' / '+task.answers.length+' Ergänzungen stimmen. Rot markiert: Ergänzung '+wrong.join(', ')+'. '+task.hint+' Prüfe Schreibweise und den erklärten Vertrag.';
  }
  renderContent();
  rpPracticeCelebrate();
}
function rpPracticeWrite(task){
  var key=rpPracticeKey(),code=rpPractice.drafts[key]??task.starter,result=rpEvaluate(task,code);
  result.testsOk=true;rpPractice.result[key]=result;
  if(result.ok){
    if(!rpPractice.solutions[key])rpPracticeComplete();
    var required=result.checks.filter(function(c){return c.rule.kind!=='forbidden';}).length;
    rpPracticeWin(required+' von '+required+' Anforderungen erfüllt, keine Fehlerstellen');
    rpPractice.feedback='Alle Anforderungen sind erfüllt. '+task.why+' Das war eine Strukturprüfung mit Regeln, keine Programmausführung.';
  }else{
    delete rpPractice.won[key];
    var open=result.checks.filter(function(c){return !c.ok&&c.rule.kind!=='forbidden';}).length;
    rpPractice.feedback=result.diags.length+' Stelle(n) im Code rot markiert'+(open?', '+open+' Anforderung(en) noch offen':'')+'. '+task.hint;
  }
  renderContent();
  rpPracticeCelebrate();
}
async function rpPracticeRun(task){
  rpPractice.busy=true;rpPractice.feedback='Wird isoliert ausgeführt …';
  var key=rpPracticeKey(),code=rpPractice.drafts[key]||task.starter;
  renderContent();
  var frames=[],timer,listener,stopped=false;
  var clean=function(){clearTimeout(timer);if(listener)window.removeEventListener('message',listener);frames.forEach(function(f){f.remove();});frames=[];};
  rpPracticeStop=function(){stopped=true;clean();rpPractice.busy=false;rpPracticeStop=null;};
  /* Zwei getrennte Frames: Die Syntaxprüfung bettet fremden Code in ein Skript ein und darf das Token der Ausführung nie sehen. */
  var makeFrame=function(){
    // Eigene URL statt srcdoc: Ein srcdoc-Dokument erbt die CSP der Seite; die Sandbox braucht Inline-Skript und eval und bekommt sie deshalb über ihre eigene Antwort (server.mjs).
    var frame=document.createElement('iframe');frame.sandbox='allow-scripts';frame.hidden=true;frame.src='assets/guided-sandbox.html';frame.title='Isolierte JavaScript-Ausführung';
    frames.push(frame);document.body.appendChild(frame);return frame;
  };
  /* Ergebnis speichern: Fehlerstellen aus Syntaxprüfung oder Laufzeit kommen zu den Strukturfehlern und Regelverstößen hinzu. */
  var finish=function(extra,testsOk){
    var result=rpEvaluate(task,code);
    if(extra){
      result.extra=rpExtraDiag(code,extra);result.extraCode=code;
      result.diags.push(result.extra);
      result.diags.sort(function(a,b){return a.start-b.start;});
    }
    result.testsOk=testsOk;result.ok=result.ok&&testsOk&&!extra;rpPractice.result[key]=result;return result;
  };
  try{
    if(!rpPracticeWorkerSource){var response=await fetch('assets/guided-worker.js');if(!response.ok)throw Error('Ausführungsmodul nicht verfügbar.');rpPracticeWorkerSource=await response.text();}
    if(stopped)return;
    var syntaxToken=crypto.randomUUID(),runToken=crypto.randomUUID(),syntaxFrame=makeFrame(),runFrame=null;
    listener=function(event){
      var data=event.data;
      if(event.source===syntaxFrame.contentWindow&&data?.token===syntaxToken&&data.type==='rp-practice-syntax'){
        syntaxFrame.remove();
        if(!data.error){
          runFrame=makeFrame();
          runFrame.onload=function(){runFrame.contentWindow.postMessage({type:'start',token:runToken,workerSource:rpPracticeWorkerSource,input:{type:'run',code:code,functionName:task.functionName,functionNames:task.functionNames,cases:task.cases}},'*');};
          return;
        }
        /* Syntaxfehler: genaue Stelle im Editor markieren, nichts ausführen. */
        clean();rpPractice.busy=false;rpPracticeStop=null;
        finish({line:data.error.line,col:data.error.col,message:'Syntaxfehler: '+rpSyntaxMessage(data.error.message)},false);
        rpPractice.feedback='Der Code lässt sich nicht lesen (Syntaxfehler in Zeile '+data.error.line+', rot markiert). Tipp: '+task.hint;
        if(state.currentId==='guided')renderContent();
        return;
      }
      if(!runFrame||event.source!==runFrame.contentWindow||data?.token!==runToken||data.type!=='rp-practice-result')return;
      var result=data.result;clean();rpPractice.busy=false;rpPracticeStop=null;
      delete rpPractice.won[key];
      if(result.error){
        finish(result.line?{line:result.line,col:result.col,message:'Laufzeitfehler: '+result.error}:null,false);
        rpPractice.feedback='Fehler: '+result.error+(result.line?' (Zeile '+result.line+', rot markiert)':'')+' Tipp: '+task.hint;
      }else{
        var passed=result.results.filter(function(r){return r.ok;}).length,allOk=passed===task.cases.length;
        var checked=finish(null,allOk);
        rpPractice.feedback=result.results.map(function(r,i){
          var name=task.cases[i]&&task.cases[i].name?' ('+task.cases[i].name+')':'';
          if(r.ok)return 'Test '+(i+1)+': bestanden'+name;
          return 'Test '+(i+1)+': '+(r.mutated?'Eingabe wurde verändert (die Funktion soll rein sein)':'erwartet '+r.expected+', erhalten '+r.actual)+name;
        }).join('\n');
        if(allOk&&checked.ok){if(!rpPractice.solutions[key])rpPracticeComplete();rpPracticeWin(passed+' von '+task.cases.length+' Tests bestanden, keine Fehlerstellen');rpPractice.feedback+='\n'+task.why+' Die sichtbaren Tests sind ein Lernfeedback, kein manipulationssicherer Kompetenznachweis.';}
        else if(allOk)rpPractice.feedback+='\nAlle Tests laufen, aber der Code verletzt noch Vorgaben (rot markiert).';
      }
      if(state.currentId==='guided'){renderContent();rpPracticeCelebrate();}
    };
    window.addEventListener('message',listener);
    syntaxFrame.onload=function(){syntaxFrame.contentWindow.postMessage({type:'syntax',token:syntaxToken,code:code},'*');};
    timer=setTimeout(function(){clean();rpPractice.busy=false;rpPracticeStop=null;if(state.currentId==='guided'){rpPractice.feedback='Abgebrochen: Zeitlimit von '+((task.timeoutMs||2000)/1000)+' Sekunden erreicht. Prüfe Endbedingungen und Rekursion.';finish(null,false);renderContent();}},(task.timeoutMs||2000)+1000);
  }catch(error){clean();rpPractice.busy=false;rpPracticeStop=null;rpPractice.feedback=error.message;if(state.currentId==='guided')renderContent();}
}

/* ---------- Ansicht ---------- */
/* Modulbezug und Aufgabenliste der Werkstatt (je Modul mindestens eine Aufgabe). */
/* Lektionstitel aus dem Katalog; im eingeschränkten Lernpfad kann eine Lektion fehlen, dann bleibt nur die ID. */
function rpLessonTitle(id){var l=rpCatalog.lessons.find(function(x){return x.id===id;});return l?l.title:'';}
function rpVideoTitle(task){
  var list=task.video&&task.lesson?((window.RP_LESSON_VIDEOS||{})[task.lesson]||[]):[];
  var hit=list.find(function(v){return v.id===task.video;});
  if(hit)return hit.title;
  /* Videos können an einer anderen Lektion hängen als die Aufgabe; dann alle Lektionen durchsuchen. */
  var all=window.RP_LESSON_VIDEOS||{};
  for(var k in all){var v=all[k].find(function(x){return x.id===task.video;});if(v)return v.title;}
  return task.video?'Video zur Lektion':'';
}
function rpModuleLabel(task){
  var ids=task.modules||(task.module?[task.module]:[]);
  var titles=ids.map(function(id){var m=rpCatalog.modules.find(function(x){return x.id===id;});return m?m.title:'';}).filter(Boolean);
  var h=titles.length?'<p class="gp-module"><span class="gp-module-lbl">Modul</span> '+esc(titles.join(' · '))+'</p>':'';
  var lesson=task.lesson&&rpLessonTitle(task.lesson);
  if(lesson)h+='<p class="gp-module gp-lesson"><span class="gp-module-lbl">Lektion</span> '+esc(lesson)+'</p>';
  if(task.video)h+='<p class="gp-module gp-video"><span class="gp-module-lbl">Video</span> '+esc(rpVideoTitle(task))+'</p>';
  return h;
}
/* Aufgabenliste: Videoaufgaben zuerst als eigene Gruppe, danach nach Lektion gruppiert. */
function rpTaskGroup(task){
  if(task.video)return 'Begleitaufgaben: '+rpVideoTitle(task);
  var title=task.lesson&&rpLessonTitle(task.lesson);
  return title?'Lektion: '+title:'Weitere Aufgaben';
}
function rpTaskListHtml(track,tasks,keyOf){
  if(tasks.length<2)return '';
  var groups=[],byName={};
  tasks.forEach(function(t,i){var g=rpTaskGroup(t);if(!byName[g]){byName[g]=[];groups.push(g);}byName[g].push(i);});
  var item=function(i){
    var t=tasks[i],done=!!state.solved[keyOf(t,i)];
    return '<li><button type="button" class="gp-go" data-onclick="rpPracticeGo('+i+')"'+(i===rpPractice.index?' aria-current="step"':'')+'>'+esc(t.title)+(t.level?' · '+esc(t.level):'')+(done?'<span aria-hidden="true"> ✓</span><span class="gp-sr"> – gelöst</span>':'')+'</button></li>';
  };
  var body=groups.length>1?groups.map(function(g){return '<li class="gp-taskgroup"><p class="gp-taskgroup-title">'+esc(g)+'</p><ol>'+byName[g].map(item).join('')+'</ol></li>';}).join(''):tasks.map(function(t,i){return item(i);}).join('');
  return '<details class="gp-tasklist"><summary>Alle Aufgaben dieser Spur ('+tasks.length+')</summary><ol>'+body+'</ol></details>';
}

function rpRenderPractice(){
  var tracks=rpPracticeTracks().filter(rpPracticeAllowed),track=tracks.find(function(t){return t.id===rpPractice.track;});
  var h='<div class="breadcrumb">Aktiv programmieren · eigene Root-Road-Aufgaben</div><h1>Geführte Codewerkstatt</h1>';
  h+='<p>Erklären → selbst ergänzen → Feedback lesen → Variante lösen. Die JavaScript-Funktionsaufgaben führen Code aus. Alle anderen Sprachen prüfen Ergänzungen und Regeln, keine vollständige fachliche Korrektheit. Keine fremden Kurstexte oder Aufgaben kopiert.</p>';
  h+='<div class="gp-tracks">'+tracks.map(function(t){return '<button class="ex-btn" aria-pressed="'+(track?.id===t.id)+'" data-onclick="rpPracticeStart(\''+t.id+'\')">'+esc(t.title)+'</button>';}).join('')+'</div>';
  if(!track)return h+'<p>Wähle eine Sprache. Die Auswahl folgt deinem Lernpfad.</p>';
  var werkstatt=rpPractice.mode==='werkstatt',tasks=rpPracticeTasks(track),task=tasks[rpPractice.index],key=rpPracticeKey();
  var heavy=window.RP_WORKSHOP&&window.RP_WORKSHOP[track.id];
  var count=heavy?' ('+heavy.length+')':'';
  h+='<div class="gp-modes" role="group" aria-label="Aufgabenart">'+
     (track.tasks.length?'<button class="ex-btn" aria-pressed="'+!werkstatt+'" data-onclick="rpPracticeSetMode(\'guided\')">Geführt · kurze Ergänzungen ('+track.tasks.length+')</button>':'')+
     '<button class="ex-btn" aria-pressed="'+werkstatt+'" '+(rpPractice.loading?'disabled ':'')+'data-onclick="rpPracticeSetMode(\'werkstatt\')">Werkstatt · eigene Lösungen'+count+'</button></div>';
  if(!task)return h+'<pre class="gp-feedback" role="status" aria-live="polite">'+esc(rpPractice.feedback||'Für diese Sprache gibt es noch keine Aufgaben dieser Art.')+'</pre>';
  var result=rpPractice.result[key];
  h+='<div class="gp-workbench'+(rpPractice.won[key]?' gp-solved':'')+'"><section class="gp-instructions"><p class="badge topic">'+esc(track.title)+(werkstatt?' · Werkstatt':'')+' · Schritt '+(rpPractice.index+1)+' / '+tasks.length+(task.level?' · '+esc(task.level):'')+'</p><h2>'+esc(task.title)+'</h2>'+rpModuleLabel(task)+'<p>'+esc(track.intro)+'</p><p><strong>Dein Auftrag:</strong> '+esc(task.text)+'</p>'+
     (task.details?'<ul class="gp-details">'+task.details.map(function(d){return '<li>'+esc(d)+'</li>';}).join('')+'</ul>':'')+
     rpTaskListHtml(track,tasks,function(t,i){return werkstatt?'workshop:'+track.id+':'+t.id:'guided:'+track.id+':'+i;})+
     '<div id="gpChecklist">'+(werkstatt?rpChecklistHtml(task,result):'')+'</div>'+
     '<p><a href="'+esc(track.source)+'" target="_blank" rel="noopener noreferrer">Offizielle Vertiefung</a></p><p>'+(state.solved[key]?'Bereits bearbeitet – Wiederholung möglich.':'Noch offen.')+'</p></section><section class="gp-editor">';
  if(task.type==='run'||task.type==='write'){
    h+=rpEditorHtml(task,key);
    h+='<p class="gp-note">'+(task.type==='run'?'Isolierter Worker ohne Zugriff auf den Lernstand; '+((task.timeoutMs||2000)/1000)+' Sekunden Zeitlimit. Keine Secrets eingeben.':'Geprüft wird die Struktur deines Codes mit Regeln, nichts wird ausgeführt. Fehlerstellen werden rot markiert, auch schon beim Weitertippen.')+'</p>';
  }else{
    h+='<p><strong>'+(task.type==='gap'?(task.numeric?'Rechenaufgabe':'Zuordnungsaufgabe')+' · Antwort eintragen oder auswählen':'Ergänzungsaufgabe · keine Laufzeit')+'</strong></p><pre class="gp-code">';
    var bad=rpPractice.gapBad[key]||[];
    task.code.split(/(\[\[\d+\]\])/g).forEach(function(part){var m=part.match(/^\[\[(\d+)\]\]$/);h+=m?rpGapFieldHtml(task,+m[1],(rpPractice.answers[key]||[])[+m[1]]||'',bad[+m[1]]):esc(part);});
    h+='</pre>';
  }
  h+='<div class="gp-actions"><button class="check-btn" '+(rpPractice.busy?'disabled':'')+' data-onclick="rpPracticeCheck()">'+(task.type==='run'?'Code ausführen & prüfen':task.type==='write'?'Code prüfen':task.type==='gap'?'Antworten prüfen':'Ergänzung prüfen')+'</button><button class="ex-btn" data-onclick="rpPracticeHint(false)">Hinweis</button><button class="ex-btn" data-onclick="rpPracticeHint(true)">Lösung ansehen</button></div>';
  if(rpPractice.hints[key])h+='<p><strong>Hinweis:</strong> '+esc(task.hint)+'</p>';
  if(rpPractice.solutions[key])h+='<details open><summary>Lösung und Begründung</summary><pre>'+esc(task.solution||task.answers.map(function(a){return a[0];}).join('\n'))+'</pre><p>'+esc(task.why)+'</p></details>';
  h+=rpWinHtml(key,rpPractice.index===tasks.length-1);
  h+='<div id="gpDiag" role="status" aria-live="polite"></div><pre class="gp-feedback" role="status" aria-live="polite">'+esc(rpPractice.feedback)+'</pre></section></div><div class="gp-actions"><button class="ex-btn" '+(rpPractice.index===0?'disabled':'')+' data-onclick="rpPracticeMove(-1)">Zurück</button><button class="ex-btn" '+(rpPractice.index===tasks.length-1?'disabled':'')+' data-onclick="rpPracticeMove(1)">Nächste Aufgabe</button><button class="ex-btn" data-onclick="selectLesson(\''+(task.lesson||track.lesson)+'\')">Zur passenden Lektion</button></div>';
  return h;
}
(function(){
  var renderBase=renderContent;
  renderContent=function(){
    if(state.currentId==='guided'){document.getElementById('content').innerHTML=rpRenderPractice();rpEditorWire();return;}
    rpPracticeStop?.();renderBase.apply(this,arguments);
    var lesson=rpCatalog.lessons.find(function(l){return l.id===state.currentId;});
    var applicable=rpPracticeTracks().filter(function(t){return rpPracticeAllowed(t)&&(!lesson||rpLessonPaths[lesson.id]===t.path);});
    var host=document.getElementById('content');
    if(lesson)rpRememberLesson(lesson.id);
    if(['intro','heute'].includes(state.currentId))rpResumeInsert(host);
    if(lesson&&!lessonById(lesson.id)?.lazy){
      /* Der Aufgabenindex lädt beim ersten Lektionsaufruf nach; bis dahin bleibt der Platz leer statt eines allgemeinen Kastens. */
      var place=function(){
        if(state.currentId!==lesson.id)return;
        host.querySelector('#gp-entry')?.remove();
        /* Nach dem Lektionstext, vor Videos, Werkzeugen und Kurz-Check. */
        var html=rpLessonPracticeHtml(lesson.id),anchor=host.querySelector('.rp-videos, .lw, .quiz, .nav-buttons');
        if(anchor)anchor.insertAdjacentHTML('beforebegin',html);else host.insertAdjacentHTML('beforeend',html);
        rpVideoPracticeInsert(host);
        rpLessonOutline(host);
      };
      if(window.RP_PRACTICE_INDEX)place();
      else rpLoadScriptOnce('assets/practice-index-data.js').then(place,function(){});
    }else if(['intro','heute'].includes(state.currentId)&&applicable.length){
      host.querySelector('#gp-entry')?.remove();
      host.insertAdjacentHTML('beforeend','<section id="gp-entry" class="callout"><h2>Jetzt selbst ausprobieren</h2><p>Kurze geführte Codeaufgaben mit Hinweisen und direktem Feedback, dazu Werkstattaufgaben mit mehr eigenem Code – passend zu deinem Lernpfad.</p><button class="start-btn" data-onclick="selectLesson(\'guided\')">Codewerkstatt öffnen</button></section>');
    }
  };
  var sideBase=renderSidebar;
  renderSidebar=function(){sideBase.apply(this,arguments);var button=document.getElementById('gp-nav');if(!button){button=document.createElement('button');button.id='gp-nav';button.type='button';button.textContent='Geführte Codewerkstatt';button.className='nav-link';button.onclick=function(){selectLesson('guided');};document.getElementById('moduleNav').before(button);}};
  if(!window.RP_BOOTING) render();
})();
