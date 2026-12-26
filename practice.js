// แบบฝึกและแบบทดสอบ ใช้คำจากบัญชีคำพื้นฐานรายชั้น ภาพเป็นอีโมจิ (ไม่ต้องดาวน์โหลด)
const PICS={
1:'กบ🐸 กระต่าย🐰 ไก่🐔 งู🐍 ดาว⭐ นก🐦 ปลา🐟 ปู🦀 ม้า🐴 แมว🐱 ลิง🐒 วัว🐮 หมู🐷 หมี🐻 เสือ🐯 แตงโม🍉 เรือ⛵ ไข่🥚 ส้ม🍊 มะม่วง🥭 หู👂 มือ✋ ดินสอ✏️ นาฬิกา⏰ กระเป๋า👜 เสื้อ👕 กางเกง👖 บ้าน🏠 ฝน🌧️ หอย🐚',
2:'กล้วย🍌 กุญแจ🔑 กวาง🦌 กลอง🥁 จระเข้🐊 ตุ๊กตา🧸 ผีเสื้อ🦋 มด🐜 ยีราฟ🦒 รองเท้า👟 สิงโต🦁 แอปเปิล🍎 องุ่น🍇 ไอศกรีม🍨 กรรไกร✂️ ถุงเท้า🧦 พริก🌶️ ผึ้ง🐝 แมงมุม🕷️ ธง🚩 ควาย🐃 หนังสือ📖 ภูเขา⛰️',
3:'ค้างคาว🦇 จักรยาน🚲 โทรศัพท์📱 เครื่องบิน✈️ ดวงจันทร์🌙 ดวงอาทิตย์☀️ ปลาหมึก🐙 ปลาวาฬ🐳 นกยูง🦚 ม้าลาย🦓 เห็ด🍄 หุ่นยนต์🤖 โรงพยาบาล🏥 ฟุตบอล⚽ บาสเกตบอล🏀 มะเขือเทศ🍅 รถไฟ🚆 แว่นตา👓 ของขวัญ🎁 ไส้กรอก🌭',
4:'คอมพิวเตอร์💻 โทรทัศน์📺 ยานอวกาศ🚀 มนุษย์ต่างดาว👽 แมงป่อง🦂 ยุง🦟 ตุ๊กแก🦎 หนังสือพิมพ์📰 ควาย🐃 งู🐍 ผึ้ง🐝 กระดิ่ง🔔 เทียน🕯️ พายุ🌪️ สึนามิ🌊 ธนบัตร💵 เหรียญ🪙 รุ้ง🌈 แบตเตอรี่🔋 นาฬิกา⏰',
5:'ฉลาม🦈 ตั๊กแตน🦗 ตุ๊กตา🧸 จักรยาน🚲 คอมพิวเตอร์💻 ดวงจันทร์🌙 มะพร้าว🥥 ปลาวาฬ🐳 เพชร💎 หงส์🦢 หุ่นยนต์🤖 เหยี่ยว🦅 พู่กัน🖌️ รถยนต์🚗 สุนัข🐕 แผนที่🗺️ สมอ⚓ รางวัล🏆 จระเข้🐊 กระทิง🐂',
6:'ไดโนเสาร์🦕 โทรทัศน์📺 โทรศัพท์📱 สตรอว์เบอร์รี🍓 องุ่น🍇 สุนัข🐕 แอปเปิ้ล🍎 กุหลาบ🌹 ยานอวกาศ🚀 จักรยานยนต์🏍️ รถยนต์🚗 สิงห์🦁 กระบือ🐃 หนังสือพิมพ์📰 เค้ก🍰 แครอท🥕 ทิวทัศน์🏞️ เอกสาร📄'};
const bank=g=>PICS[g].split(' ').map(x=>{const w=x.match(/^[ก-๛]+/)[0];return {w,p:x.slice(w.length)}});
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const say=t=>{if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang='th-TH';u.rate=.7;speechSynthesis.cancel();speechSynthesis.speak(u)};
const GAMES=[['match','🧩','จับคู่คำกับภาพ'],['listen','👂','ฟังแล้วเลือกคำ'],['spell','🔤','ต่อตัวอักษรเป็นคำ'],['write','✍️','เขียนตามคำบอก'],['order','🧱','เรียงคำเป็นประโยค'],['test','📝','แบบทดสอบคำกับภาพ']];
document.head.insertAdjacentHTML('beforeend',`<style>
#play{width:min(720px,100vw);max-height:96vh;border-radius:20px;background:#fffdf5;text-align:center}
.games{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin:8px 0}.games button{padding:14px;border:2px solid var(--gold);border-radius:16px;font-weight:700}.games b{display:block;font-size:2rem}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:12px 0}.tile{font-size:1.6rem;min-height:74px;border:3px solid var(--line);border-radius:16px;touch-action:manipulation}.tile.pic{font-size:3.2rem}
.tile.sel{border-color:var(--gold);background:#fff3cf}.tile.ok{border-color:var(--ok);background:#e2f5e9}.tile.no{border-color:var(--bad);background:#fde8e6}.big{font-size:5rem;line-height:1.2}#pad{width:100%;height:220px;border:3px dashed var(--line);border-radius:16px;touch-action:none;background:#fff}
</style>`);
document.body.insertAdjacentHTML('beforeend','<dialog id="play"></dialog>');
function frame(title,body,step){$('play').innerHTML=`<div class="bar" style="justify-content:space-between"><b>${title}</b><span>${step||''}</span><button id="px">✕ ปิด</button></div>${body}`;$('px').onclick=()=>$('play').close();if(!$('play').open)$('play').showModal()}
const tiles=(list,cls='')=>`<div class="tiles">${list.map((x,i)=>`<button class="tile ${cls}" data-i="${i}">${x}</button>`).join('')}</div>`;
const each=f=>$('play').querySelectorAll('.tile').forEach(f);
function done(title,score,total,again){frame(title,`<div class="big">${score>=total*.8?'🌟':score>=total*.5?'👍':'💪'}</div><h2>ได้ ${score} จาก ${total}</h2><p>${score>=total*.8?'เก่งมาก':'ฝึกอีกนิด เก่งขึ้นแน่นอน'}</p><button class="go" id="ag">เล่นอีกครั้ง</button>`);$('ag').onclick=again}
// จับคู่: แตะภาพแล้วแตะคำ รอบละ 4 คู่
function gameMatch(g,round=1,miss=0){
  const set=shuffle(bank(g)).slice(0,4),words=shuffle(set);let pick=null,left=4;
  frame('จับคู่คำกับภาพ','<p>แตะภาพ แล้วแตะคำที่ตรงกัน</p>'+tiles(set.map(x=>x.p),'pic')+tiles(words.map(x=>x.w)),`รอบ ${round}/3`);
  const [pics,texts]=$('play').querySelectorAll('.tiles');
  pics.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{pics.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');pick=b});
  texts.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{const w=words[b.dataset.i].w;say(w);if(!pick)return;
    if(set[pick.dataset.i].w===w){[pick,b].forEach(x=>{x.className='tile ok';x.disabled=true});pick=null;
      if(!--left)setTimeout(()=>round<3?gameMatch(g,round+1,miss):done('จับคู่คำกับภาพ',Math.max(0,12-miss),12,()=>gameMatch(g)),700)}
    else{miss++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),600)}});
}
// คำถามแบบเลือกตอบทีละข้อ ใช้ร่วมกันระหว่างเกมฟังและแบบทดสอบ
function quiz(title,items,feedback,finish,n=0,score=0,wrong=[]){
  if(n===items.length)return finish(score,wrong);const q=items[n];
  frame(title,q.head+tiles(q.choices,q.pic?'pic':''),`ข้อ ${n+1}/${items.length}`);
  if(q.speak){say(q.speak);$('hear').onclick=()=>say(q.speak)}
  each(b=>b.onclick=()=>{const ok=q.choices[b.dataset.i]===q.answer;each(x=>x.disabled=true);
    b.classList.add(feedback?(ok?'ok':'no'):'sel');if(feedback&&!ok)each(x=>{if(q.choices[x.dataset.i]===q.answer)x.classList.add('ok')});
    setTimeout(()=>quiz(title,items,feedback,finish,n+1,score+(ok?1:0),ok?wrong:[...wrong,q.word]),feedback?1100:350)});
}
function gameListen(g,level){
  const words=SETS[g][level-1][1].split('|');
  const items=shuffle(words).slice(0,8).map(w=>({word:w,answer:w,speak:w,choices:shuffle([w,...shuffle(words.filter(x=>x!==w)).slice(0,3)]),
    head:`<button class="big" id="hear" aria-label="ฟังอีกครั้ง">🔊</button><p>ฟังแล้วแตะคำที่ได้ยิน</p><details><summary>ไม่มีเสียง? ให้ครูอ่าน</summary>${w}</details>`}));
  quiz('ฟังแล้วเลือกคำ',items,true,s=>done('ฟังแล้วเลือกคำ',s,items.length,()=>gameListen(g,level)));
}
function gameTest(g,kid){
  const all=bank(g),items=shuffle(all).slice(0,10).map((x,i)=>{const set=shuffle([x,...shuffle(all.filter(y=>y.w!==x.w&&y.p!==x.p)).slice(0,3)]),pic=i%2===1;
    return {word:x.w,pic,answer:pic?x.p:x.w,choices:set.map(y=>pic?y.p:y.w),head:pic?`<h2 style="font-size:2.4rem">${x.w}</h2><p>แตะภาพที่ตรงกับคำ</p>`:`<div class="big">${x.p}</div><p>แตะคำที่ตรงกับภาพ</p>`}});
  quiz('แบบทดสอบคำกับภาพ',items,false,async function save(score,wrong){
    const r=await db.from('reading_tests').insert({student_id:kid,word_grade:g,correct:score,total:items.length,wrong});
    if(r.error){frame('บันทึกคะแนนไม่สำเร็จ',`<p>${esc(r.error.message)}</p><button class="go" id="re">ลองบันทึกอีกครั้ง</button>`);$('re').onclick=()=>save(score,wrong);return}
    done('แบบทดสอบคำกับภาพ',score,items.length,()=>gameTest(g,kid));
    if(wrong.length)$('play').insertAdjacentHTML('beforeend',`<p>คำที่ควรทบทวน: <b>${wrong.join(', ')}</b></p>`);testHistory(kid)});
}
function gameSpell(g,n=0,score=0,list=shuffle(bank(g).filter(x=>x.w.length<=7)).slice(0,6)){
  if(n===list.length)return done('ต่อตัวอักษรเป็นคำ',score,list.length,()=>gameSpell(g));
  const {w,p}=list[n],chars=[...w];let order=shuffle(chars),typed='',tried=false;if(order.join('')===w)order.reverse();
  frame('ต่อตัวอักษรเป็นคำ',`<div class="big">${p}</div><h2 id="out">&nbsp;</h2>`+tiles(order.map(c=>/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)?'◌'+c:c))+'<button id="clr">ลบ เริ่มใหม่</button> <button id="hear">🔊 ฟังคำ</button>',`คำที่ ${n+1}/${list.length}`);
  const reset=()=>{typed='';$('out').innerHTML='&nbsp;';each(b=>b.disabled=false)};$('clr').onclick=reset;$('hear').onclick=()=>say(w);
  each(b=>b.onclick=()=>{b.disabled=true;typed+=order[b.dataset.i];$('out').textContent=typed;if([...typed].length<chars.length)return;
    if(typed===w){$('out').textContent=w+' ✅';say(w);setTimeout(()=>gameSpell(g,n+1,score+(tried?0:1),list),1000)}else{tried=true;$('out').textContent=typed+' ❌';setTimeout(reset,1000)}});
}
function gameWrite(g,level,n=0,score=0,list=shuffle(SETS[g][level-1][1].split('|')).slice(0,5)){
  if(n===list.length)return done('เขียนตามคำบอก',score,list.length,()=>gameWrite(g,level));
  const w=list[n];
  frame('เขียนตามคำบอก','<p><button id="hear">🔊 ฟังคำ</button> แล้วเขียนด้วยนิ้วหรือเมาส์</p><canvas id="pad" width="640" height="220"></canvas><p><button id="clr">ลบ</button> <button class="go" id="show">ดูเฉลย</button></p><div id="ans"></div>',`คำที่ ${n+1}/${list.length}`);
  const c=$('pad'),x=c.getContext('2d');let drawing=false;x.lineWidth=5;x.lineCap='round';x.strokeStyle='#13343b';
  const at=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.onpointerdown=e=>{drawing=true;c.setPointerCapture(e.pointerId);x.beginPath();x.moveTo(...at(e))};c.onpointermove=e=>{if(drawing){x.lineTo(...at(e));x.stroke()}};c.onpointerup=c.onpointercancel=()=>drawing=false;
  say(w);$('hear').onclick=()=>say(w);$('clr').onclick=()=>x.clearRect(0,0,c.width,c.height);
  $('show').onclick=()=>{$('ans').innerHTML=`<h2 style="font-size:2.4rem">${w}</h2><p>ครูตรวจ</p><button id="y">✅ เขียนถูก</button> <button id="no">❌ ยังไม่ถูก</button>`;
    $('y').onclick=()=>gameWrite(g,level,n+1,score+1,list);$('no').onclick=()=>gameWrite(g,level,n+1,score,list)};
}
const splitWords=t=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('th',{granularity:'word'}).segment(t)].map(x=>x.segment).filter(x=>x.trim()):t.split(' ');
function gameOrder(g,n=0,score=0,list=shuffle(SETS[g][5][1].split('|')).filter(t=>splitWords(t).length>1).slice(0,4)){
  if(n===list.length)return done('เรียงคำเป็นประโยค',score,list.length,()=>gameOrder(g));
  const parts=splitWords(list[n]),goal=parts.join('');let order=shuffle(parts),used=[],tried=false;if(order.join('')===goal)order.reverse();
  frame('เรียงคำเป็นประโยค','<p>แตะคำตามลำดับให้เป็นประโยคหรือสำนวน</p><h2 id="out">&nbsp;</h2>'+tiles(order)+'<button id="clr">เริ่มใหม่</button> <button id="hear">🔊 ฟังประโยค</button>',`ข้อ ${n+1}/${list.length}`);
  const reset=()=>{used=[];$('out').innerHTML='&nbsp;';each(b=>b.disabled=false)};$('clr').onclick=reset;$('hear').onclick=()=>say(list[n]);
  each(b=>b.onclick=()=>{b.disabled=true;used.push(order[b.dataset.i]);$('out').textContent=used.join('');if(used.length<parts.length)return;
    if(used.join('')===goal){$('out').textContent=list[n]+' ✅';say(list[n]);setTimeout(()=>gameOrder(g,n+1,score+(tried?0:1),list),1300)}else{tried=true;$('out').textContent+=' ❌';setTimeout(reset,1200)}});
}
async function testHistory(kid){
  const boxes=()=>document.querySelectorAll(`[data-tests="${kid}"]`);if(!boxes().length)return;
  const r=await db.from('reading_tests').select('*').eq('student_id',kid).order('created_at',{ascending:false}).limit(8);
  boxes().forEach(box=>box.innerHTML=r.error?'<p>โหลดคะแนนทดสอบไม่ได้</p>':r.data.map(t=>`<p>${new Date(t.created_at).toLocaleDateString('th-TH')} ชุด ป.${t.word_grade} <b>${t.correct}/${t.total}</b><small>${t.wrong?.length?'ควรทบทวน: '+esc(t.wrong.join(', ')):'ถูกทุกข้อ'}</small></p>`).join('')||'<p>ยังไม่เคยทดสอบ</p>');
}
function playMenu(kid,el=$('playmenu'),g=+$('wg').value,level=+$('lv').value){
  el.innerHTML=`<h3>🎮 แบบฝึกและแบบทดสอบ (บัญชีคำ ป.${g})</h3><div class="games">${GAMES.map(x=>`<button type="button" data-game="${x[0]}"><b>${x[1]}</b>${x[2]}</button>`).join('')}</div>`;
  const run={match:()=>gameMatch(g),listen:()=>gameListen(g,Math.min(level,5)),spell:()=>gameSpell(g),write:()=>gameWrite(g,Math.min(level,5)),order:()=>gameOrder(g),
    test:()=>kid?gameTest(g,kid):alert('เลือกชื่อนักเรียนก่อน เพื่อบันทึกคะแนนทดสอบ')};
  el.querySelectorAll('[data-game]').forEach(b=>b.onclick=run[b.dataset.game]);
}
// หน้าเมนูเกมฝึกอ่าน
const gp={kid:0,g:1,level:1};
async function gamesPage(){
  const rs=await fetchAll('reading_students','student_id'),byId=Object.fromEntries(students.map(s=>[s.id,s]));
  const list=rs.filter(k=>k.active&&byId[k.student_id]).map(k=>byId[k.student_id]).sort((a,b)=>byClass(room(a),room(b))||bare(a).localeCompare(bare(b),'th'));
  if(!list.some(s=>s.id===gp.kid))gp.kid=0;
  const nums=(n,sel,text)=>[...Array(n).keys()].map(i=>`<option value="${i+1}" ${i+1===sel?'selected':''}>${text(i+1)}</option>`).join('');
  const draw=()=>{$('gl').innerHTML=nums(6,gp.level,i=>'ขั้น '+i+' '+SETS[gp.g][i-1][0]);playMenu(gp.kid,$('gmenu'),gp.g,gp.level);
    $('ghist').innerHTML=gp.kid?`<h3>คะแนนแบบทดสอบล่าสุด</h3><div data-tests="${gp.kid}"></div>`:'';if(gp.kid)testHistory(gp.kid)};
  $('games').innerHTML=`<h2>เกมฝึกอ่านฝึกเขียน</h2><section class="box" style="max-height:none"><div class="bar"><label>นักเรียน <select id="gk"><option value="0">ฝึกอย่างเดียว ไม่บันทึกคะแนน</option>${list.map(s=>`<option value="${s.id}" ${s.id===gp.kid?'selected':''}>${esc(room(s))} ${esc(s.name)}</option>`).join('')}</select></label><label>ชุดคำ <select id="gg">${nums(6,gp.g,i=>'บัญชีคำ ป.'+i)}</select></label><label>ขั้น <select id="gl"></select></label></div><div id="gmenu"></div><div id="ghist"></div></section>`;
  $('gk').onchange=e=>{gp.kid=+e.target.value;const s=byId[gp.kid];if(s){gp.g=+s.grade.split('.')[1]||1;gp.level=1;$('gg').value=gp.g}draw()};
  $('gg').onchange=e=>{gp.g=+e.target.value;gp.level=1;draw()};$('gl').onchange=e=>{gp.level=+e.target.value;draw()};
  draw();
}
