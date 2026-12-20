import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';
process.chdir(new URL('./dist/',import.meta.url).pathname);
const read=f=>fs.readFileSync(f,'utf8');
// Budget comparisons are kept independent of the display locale.
const env={assert,console,document:{querySelector(){return {addEventListener(){}}},addEventListener(){}},window:{innerWidth:1440,addEventListener(){},matchMedia(){return {addEventListener(){}}}},exists:fs.existsSync};
const tests=()=>{
 assert.equal(jobs.length,13);
 assert.equal(new Set(jobs.map(j=>j.st)).size,6);
 assert.equal(new Set(jobs.map(j=>sources[j.id].host)).size,13);
 assert.equal(sources.ac.host,sources.acs.host);
 const expected={acq:[560,510],asda:[640,590],awwa:[640,590],aqq:[720,645],Host:[700,520],ac:[600,491.5],abc:[560,385],abcedeq:[595,420],acaq:[544,418],qa:[620,495],qq:[576,476],aqqas:[595,435],aqqq:[680,530]};
 for(const j of jobs){
   const [br,remainder]=expected[j.id];
   assert.equal(gross(j),br);assert.equal(left(j),remainder);
   setHotel(j.id);assert.equal(calc(scenario).total,12*remainder);
   assert.ok(exists('profiles/'+j.id+'.pdf'));assert.ok(exists('assets/'+j.id+(j.tile==null?'.jpg':'.png')));
   assert.ok(j.ask&&j.sched&&j.risk&&j.extra&&j.room&&j.bath&&sources[j.id].map);
   assert.ok(j.start[0]<j.start[1] && j.end[0]<j.end[1] && j.end[0]>j.start[1]);
   assert.ok(matches(j,"",emptyFilters()));
   for(const key of Object.keys(cols)){section=key;assert.ok(!table([j]).includes('undefined'));assert.ok(!card(j).includes('undefined'))}
 }
 assert.equal(ordered(jobs,'left')[0].id,'aqq');
 assert.equal(ordered(jobs,'pay')[0].id,'Host');
 assert.equal(ordered(jobs,'!left')[0].id,'abc');
 assert.equal(visible({...emptyFilters(),room:'2',rent:'50'}).length,2);
 assert.equal(visible({...emptyFilters(),second:'3'})[0].id,'acq');
 assert.equal(visible({...emptyFilters(),travel:'0'}).length,10);
 assert.equal(visible({...emptyFilters(),zone:'0'}).length,5);
 assert.equal(matches(job('asda'),'',{...emptyFilters(),finish:'2027-09-29'}),false);
 assert.equal(matches(job('asda'),'',{...emptyFilters(),finish:'2027-09-30'}),true);
 setHotel("awwa");assert.equal(calc({...scenario,hours:45}).per,710);
 assert.equal(calc({...scenario,hours:60}).total,12840);
 setHotel("acq");assert.equal(calc({...scenario,refund:true}).total,6720);
 assert.equal(calc({...scenario,extraH:5,extraW:17}).per,595);
 setHotel("Host");assert.equal(calc({...scenario,refund:true}).total,6540);
 console.log('13 profiles, 5 views, housing, dates, ranking, expenses and overtime passed.');
};
vm.runInNewContext(['sources.js','jobs.js','app.js'].map(read).join('\n').replace(/\nreadPage\(\);\s*$/,'\n')+'\n('+tests.toString()+')()',env);
const html=read('Yaz-Rotasi-2027.html');
assert.equal((html.match(/"data:application\/pdf;base64,/g)||[]).length,13);
new vm.Script(html.split('<script>')[1].split('</script>')[0]);
console.log("Portable bundle verified.");

