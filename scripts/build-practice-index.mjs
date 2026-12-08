// Erzeugt assets/practice-index-data.js: welche Aufgaben (Werkstatt und geführt) zu welcher Lektion und welchem Video gehören.
// Die Lektionsansicht lädt nur diesen kleinen Index und zeigt damit „N Aufgaben zu dieser Lektion“; die Aufgaben selbst
// (assets/workshop/<spur>.js) laden erst beim Öffnen einer Aufgabe.
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/guided-practice-data.js', 'utf8') + '\nwindow.__G=RP_PRACTICE_TRACKS;window.__W=RP_WORKSHOP_TRACKS;', ctx);
vm.runInContext(fs.readFileSync('assets/workshop/core.js', 'utf8'), ctx);

const byLesson = {};
const byVideo = {};
const push = (map, key, entry) => { (map[key] ||= []).push(entry); };
let count = 0;

for (const track of ctx.window.__G) {
  track.tasks.forEach((task, index) => {
    if (!task.lesson) return;
    push(byLesson, task.lesson, { t: track.id, g: index, n: task.title });
    count++;
  });
}
for (const track of [...ctx.window.__G, ...ctx.window.__W]) {
  const file = `assets/workshop/${track.id}.js`;
  if (!fs.existsSync(file)) continue;
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx);
  for (const task of ctx.window.RP_WORKSHOP[track.id] || []) {
    const entry = { t: track.id, id: task.id, n: task.title, l: task.level };
    if (task.video) entry.v = task.video;
    if (task.lesson) push(byLesson, task.lesson, entry);
    if (task.video) push(byVideo, task.video, entry);
    count++;
  }
}

fs.writeFileSync('assets/practice-index-data.js',
  `/* Erzeugt von scripts/build-practice-index.mjs. Nicht von Hand ändern. */\nvar RP_PRACTICE_INDEX=${JSON.stringify({ lessons: byLesson, videos: byVideo })};\n`);
console.log(`assets/practice-index-data.js: ${count} Aufgaben, ${Object.keys(byLesson).length} Lektionen, ${Object.keys(byVideo).length} Videos.`);
