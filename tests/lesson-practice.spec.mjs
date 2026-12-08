import {test,expect} from '@playwright/test';

async function open(page,id){
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await page.evaluate(id=>{rpChoosePath('all');selectLesson(id);},id);
  await page.locator('#gp-entry').waitFor();
}

test('Lektion zeigt ihre Aufgaben und springt direkt zur ersten',async({page})=>{
  await open(page,'css-m1-l4');
  const box=page.locator('#gp-entry');
  await expect(box.getByRole('heading',{level:2})).toHaveText(/^\d+ Aufgaben zu dieser Lektion$/);
  // Videoaufgaben stehen unter dem Video, nicht doppelt in der Lektionsliste.
  await expect(box.getByRole('button',{name:/Zwei Badges in einer Textzeile/})).toHaveCount(0);
  const video=page.locator('.rp-video[data-video-id="nbsz6muQRT4"] .gp-video-tasks');
  await expect(video.getByRole('heading',{name:'Begleitaufgaben zum Video'})).toBeVisible();
  await expect(video.getByRole('button',{name:/Zwei Badges in einer Textzeile/})).toBeVisible();
  // Kasten steht vor dem Kurz-Check.
  expect(await page.evaluate(()=>{const b=document.getElementById('gp-entry'),q=document.querySelector('.quiz');return !q||!!(b.compareDocumentPosition(q)&Node.DOCUMENT_POSITION_FOLLOWING);})).toBe(true);
  await box.getByRole('button',{name:'Erste Aufgabe öffnen'}).click();
  await expect(page.getByRole('heading',{level:1,name:'Geführte Codewerkstatt'})).toBeVisible();
  await expect(page.getByRole('heading',{level:2,name:'Flexible Reihe'})).toBeVisible();
});

test('Begleitaufgabe unter dem Video öffnet genau diese Werkstattaufgabe',async({page})=>{
  await open(page,'css-m1-l4');
  await page.locator('.gp-video-tasks').getByRole('button',{name:/Dialoginhalt genau in der Mitte/}).click();
  await expect(page.getByRole('heading',{level:2,name:'Dialoginhalt genau in der Mitte'})).toBeVisible();
  expect(await page.evaluate(()=>({mode:rpPractice.mode,id:rpPracticeTask().id}))).toEqual({mode:'werkstatt',id:'css-v7'});
});

test('Gelöste Aufgabe ist in der Lektion markiert',async({page})=>{
  await open(page,'css-m1-l4');
  await page.evaluate(()=>{state.solved['workshop:css:css-v7']=Date.now();renderContent();});
  await expect(page.locator('.gp-video-tasks').getByRole('button',{name:/Dialoginhalt genau in der Mitte.*gelöst/})).toBeVisible();
});

test('Lektion ohne eigene Aufgabe verweist auf die Werkstatt',async({page})=>{
  const id=await (async()=>{await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
    return page.evaluate(async()=>{await rpLoadScriptOnce('assets/practice-index-data.js');return FLAT.find(l=>!RP_PRACTICE_INDEX.lessons[l.id]).id;});})();
  await open(page,id);
  await expect(page.locator('#gp-entry').getByRole('button',{name:'Codewerkstatt öffnen'})).toBeVisible();
});

test('Gliederung springt zu den Abschnitten der Lektion',async({page})=>{
  await open(page,'css-m1-l4');
  const nav=page.getByRole('navigation',{name:'Gliederung der Lektion'});
  await expect(nav.getByRole('button')).toContainText(['Lernziele','Code','Übungen','Aufgaben','Video','Quiz']);
  await nav.getByRole('button',{name:'Quiz'}).click();
  await expect(page.locator('.quiz')).toBeFocused();
  await expect(page.locator('.quiz')).toBeInViewport();
});

test('Startseite bietet Wiederkehrenden „Weiter mit“ an',async({page})=>{
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  await expect(page.locator('#rpResume')).toHaveCount(0);
  await page.evaluate(()=>{rpChoosePath('all');selectLesson('m12-l2');});
  await page.locator('#gp-entry').waitFor();
  await page.goto('/');await page.waitForFunction(()=>window.RP_APP_READY);
  const title=await page.evaluate(()=>lessonById('m12-l2').title);
  await page.locator('#rpResume').getByRole('button',{name:'Weiter mit: '+title}).click();
  await expect(page.getByRole('heading',{level:1,name:title})).toBeVisible();
  // Abgeschlossene Lektion: die nächste offene wird vorgeschlagen.
  await page.evaluate(()=>{state.completed.add('m12-l2');saveProgress();selectLesson('heute');});
  const next=await page.evaluate(()=>lessonById('m12-l3').title);
  await expect(page.locator('#rpResume')).toContainText('Als Nächstes');
  await expect(page.locator('#rpResume')).toContainText(next);
});
