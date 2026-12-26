// ระบบส่งเสริมการอ่านการเขียน
const LEVELS=['คำพื้นฐานง่าย','คำซับซ้อนขึ้น','คำสังเกตรูปคำ','คำยากประจำชั้น','คำยาว คำประสม','ประโยค สำนวน'];
const TIPS=['เริ่มด้วย จับคู่คำกับภาพ แล้วต่อด้วย ฟังแล้วเลือกคำ','ฟังแล้วเลือกคำ จากนั้นเขียนตามคำบอก','ต่อตัวอักษรเป็นคำ สังเกตสระและตัวสะกด','เขียนตามคำบอก แล้ววัดผลด้วยแบบทดสอบคำกับภาพ','จับคู่คำกับภาพ และต่อตัวอักษรคำที่ยาวขึ้น','เรียงคำเป็นประโยค แล้วอ่านออกเสียงให้ครูฟัง'];
// คำจากบัญชีคำพื้นฐานรายชั้น [ชื่อขั้น, คำคั่นด้วย |] ขั้น 6 ของ ป.1-ป.3 เป็นประโยคที่แต่งจากคำง่าย
const SETS={
1:[['ไม่มีตัวสะกด','กา|ตา|ปู|งู|ดู|มือ|หู|ดี|ปี|นา'],['สระหลากหลาย','เสือ|เรือ|วัว|โต๊ะ|ใบ|ไฟ|หมี|เสา|แพะ|เตะ'],['ตัวสะกด กง กน กม','กิน|จาน|นม|ฝน|ขน|ลง|คาง|ดิน|ลิง|ส้ม'],['ตัวสะกด กก กด กบ เกย เกอว','กบ|นก|เป็ด|เด็ก|จอบ|กัด|ตัด|ยาย|สวย|แมว'],['มีวรรณยุกต์','ไก่|แม่|พ่อ|พี่|น้อง|บ้าน|ม้า|เสื้อ|ข้าว|หม้อ'],['คำหลายพยางค์และประโยค','กระจก|กระเป๋า|กระต่าย|ดินสอ|บันได|ประตู|มะม่วง|สะพาน|แม่ดูนา|พ่อมีเรือ']],
2:[['คำพยางค์เดียว','กด|ชม|ซด|ตบ|บ่น|พัง|ยืม|สูง|หาด|เบา'],['คำควบกล้ำ','กล้วย|กลอง|คลอง|ควาย|ตลาด|ปลูก|เปลือก|พริก|กว้าง|ความ'],['ผันวรรณยุกต์','ก๋ง|เก่า|ค่า|ช้า|เน่า|ฝุ่น|ผึ้ง|ห้าม|อ้วน|แห้ง'],['ตัวสะกดและตัวการันต์','จันทร์|สัตว์|รูป|ศูนย์|ชาติ|ทุกข์|โบสถ์|เจดีย์|อาหาร|พยาบาล'],['คำประสม','กระดานดำ|ข้าวผัด|ตู้เย็น|นกแก้ว|แม่น้ำ|ผีเสื้อ|ยางลบ|รองเท้า|ห้องเรียน|พัดลม'],['ประโยค','พี่สาวรดน้ำต้นไม้|นักเรียนทำงานในห้องเรียน|นกแก้วอยู่ในสวนครัว']],
3:[['คำพยางค์เดียว','คม|ดอย|จอง|ตวง|ทุบ|เลว|สาน|หอบ|ลึก|พวง'],['คำควบกล้ำ','กรอง|กลอน|คราด|คลาย|ครอง|ปลิว|ปลอม|โปรด|พลิก|กล้อง'],['ตัวสะกดไม่ตรงมาตรา','กษัตริย์|เกียรติ|เพชร|ศีล|พิมพ์|มนต์|บุตร|เหตุ|สงกรานต์|อารมณ์'],['อักษรนำและคำหลายพยางค์','ตลิ่ง|สนุกสนาน|สนิท|สลับ|สภาพ|สวรรค์|ขยับ|ขยาย|ฉลาด|ตลาดนัด'],['คำประสมยาก','กล้วยไม้|คำตอบ|ครอบครัว|ธรรมชาติ|โรงพยาบาล|หนังสือพิมพ์|อุบัติเหตุ|วันอาทิตย์|จักรยาน|โทรศัพท์'],['ประโยค','ครอบครัวของเราตักบาตรในวันอาทิตย์|เด็กหญิงช่วยคุณแม่ทำขนมครก|เราช่วยกันรักษาความสะอาด']],
4:[['คำพยางค์เดียว','กรู|กลัด|จี่|ผิง|มุ่ย|ติง|ยอ|ยล|หวย|ออม'],['คำควบกล้ำและ รร','ตรอง|เตลิด|ครรภ์|กลางคัน|เพริด|คร่ำครวญ|เคร่งเครียด|ปรองดอง|ครรลอง|เคลิ้ม'],['อักษรนำและคำกิริยา','ตวัด|ตวาด|ชะโงก|ขยุ้ม|เอื้อม|แหงน|ผละ|ฉวย|สกัด|สลัก'],['ตัวสะกดและการันต์','กตัญญู|คุณธรรม|มรดก|ประเพณี|วัฒนธรรม|อนุรักษ์|สมุนไพร|อุณหภูมิ|สัญญาณ|สัมภาษณ์'],['คำยาว','ขนมเปียกปูน|ภูมิปัญญา|ข้อเท็จจริง|สิ่งแวดล้อม|ประวัติศาสตร์|คอมพิวเตอร์|โบราณสถาน|ไข้หวัดใหญ่|ห้างสรรพสินค้า|เทคโนโลยี'],['สำนวน','เก็บหอมรอมริบ|หวานเป็นลมขมเป็นยา|ลูกไม้หล่นไม่ไกลต้น|ว่านอนสอนง่าย|น้ำพึ่งเรือเสือพึ่งป่า|ร่วมมือร่วมใจ']],
5:[['คำพยางค์เดียว','กอบ|เกย|ขลุก|ซาก|แทรก|เนา|ยศ|พลี|พ้อ|สรง'],['คำควบกล้ำ','กริ้ว|ตรัส|ไตร่ตรอง|ครุฑ|คลาไคล|เปรย|ปรารภ|ผลัด|พฤกษา|เคลือบ'],['อักษรนำและคำพรรณนา','ฉงน|เขม้น|ชะล่าใจ|ถวิล|ทยอย|ตระหนัก|ขมีขมัน|ฉวัดเฉวียน|เฆี่ยน|ระยิบ'],['ตัวสะกดและการันต์','กฎหมาย|กรรมสิทธิ์|ประสบการณ์|วรรณคดี|ทัศนะ|บิณฑบาต|พจนานุกรม|มหัศจรรย์|สร้างสรรค์|อนุเคราะห์'],['คำยาว','ทรัพยากรธรรมชาติ|สิ่งแวดล้อม|ศิลปวัฒนธรรม|คณิตศาสตร์|อุตสาหกรรม|อาสาสมัคร|เปลี่ยนแปลง|วิพากษ์วิจารณ์|อุบัติเหตุ|เศรษฐกิจพอเพียง'],['สำนวน สุภาษิต','ช้า ๆ ได้พร้าเล่มงาม|ฝนทั่งให้เป็นเข็ม|น้ำพักน้ำแรง|คนละไม้คนละมือ|กบเลือกนาย|ใจปลาซิว']],
6:[['คำพยางค์เดียว','กร|กนก|ซอ|ตระ|นภา|ผอบ|ผกา|มิตร|เร้า|ติว'],['คำควบกล้ำ','ครรลอง|ตริตรอง|ปราชญ์|ปรัชญา|พรหม|เปรืองปราด|ครื้นเครง|กรีธาทัพ|ปราศรัย|ตรวจตรา'],['คำพรรณนา','ขวนขวาย|ฉกรรจ์|ทรหด|สดุดี|วิจิตร|มัคคุเทศก์|อลหม่าน|ระหกระเหิน|หงุดหงิด|พะอืดพะอม'],['ตัวสะกดและการันต์','กตัญญู|ประชาสัมพันธ์|ยุติธรรม|วัฒนธรรม|ภูมิปัญญา|ประยุกต์|บริสุทธิ์|สัญลักษณ์|ลิขสิทธิ์|อิทธิพล'],['คำยาว','อุตุนิยมวิทยา|อุทยานแห่งชาติ|อิเล็กทรอนิกส์|วิวัฒนาการ|ทรัพยากรธรรมชาติ|ประวัติศาสตร์|มนุษยธรรม|เทคโนโลยีชีวภาพ|พันธุกรรม|สารานุกรม'],['สำนวน สุภาษิต','จับปลาสองมือ|ความประมาทเป็นทางแห่งความตาย|ความไม่มีโรคเป็นลาภอันประเสริฐ|ธรรมย่อมรักษาผู้ประพฤติธรรม']]};
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Bangkok'});
const thDate=d=>new Date(d+'T12:00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'});
let kids=[],logs=[],rq={cls:'',pending:false};
async function fetchAll(table,order){let out=[];for(let f=0;;f+=1000){const r=await db.from(table).select('*').order(order).range(f,f+999);fail(r.error);out=out.concat(r.data);if(r.data.length<1000)return out}}
async function readingPage(){
  kids=await fetchAll('reading_students','student_id');logs=await fetchAll('reading_logs','id');
  logs.sort((a,b)=>a.log_date.localeCompare(b.log_date)||a.id-b.id);renderReading();
}
// เกณฑ์ดู 3 ครั้งล่าสุด ต้องเป็นชุดคำและขั้นเดียวกัน ระบบแจ้งเท่านั้น ครูเป็นคนเลือกขั้น
function advice(h,own){
  const t=h.slice(-3),l=t.at(-1);if(t.length<3||t.some(x=>x.level!==l.level||x.word_grade!==l.word_grade))return '';
  if(t.every(x=>x.read_score>=8&&x.write_score>=8)){const g=l.word_grade;
    if(l.level<6)return 'พร้อมเลื่อนขั้น: ไปขั้น '+(l.level+1);
    return g&&g<own?'พร้อมเลื่อนชุดคำ: ไปบัญชีคำ ป.'+(g+1)+' ขั้น 1':'ผ่านครบขั้น 6 ตามชั้นเรียน'}
  if(t.every(x=>x.read_score<5||x.write_score<5))return 'ควรช่วยเพิ่ม: '+(l.level>1?'ทบทวนขั้น '+(l.level-1):l.word_grade>1?'ทบทวนบัญชีคำ ป.'+(l.word_grade-1):'ฝึกเสริมรายบุคคล');
  return '';
}
const own=s=>+s.grade.split('.')[1];
const tag=a=>a?`<small style="font-weight:700;opacity:1;color:${a.startsWith('ควร')?'var(--bad)':'var(--ok)'}">${a}</small>`:'';
const logsOf=id=>logs.filter(l=>l.student_id===id);
function renderReading(){
  const byId=Object.fromEntries(students.map(s=>[s.id,s]));
  const all=kids.filter(k=>k.active&&byId[k.student_id]).map(k=>({...k,s:byId[k.student_id],h:logsOf(k.student_id)}));
  const classes=[...new Set(all.map(k=>room(k.s)))].sort(byClass),done=k=>k.h.some(l=>l.log_date===today());
  const list=all.filter(k=>(!rq.cls||room(k.s)===rq.cls)&&(!rq.pending||!done(k))).sort((a,b)=>byClass(room(a.s),room(b.s))||bare(a.s).localeCompare(bare(b.s),'th'));
  $('read').innerHTML=`<h2>ส่งเสริมการอ่านการเขียน</h2><div class="stats"><div class="stat"><b>${all.length}</b>นักเรียนในโครงการ</div><div class="stat"><b>${all.filter(done).length}</b>ฝึกแล้ววันนี้</div><div class="stat"><b>${all.filter(k=>/^(พร้อม|ผ่าน)/.test(advice(k.h,own(k.s)))).length}</b>ผ่านเกณฑ์</div><div class="stat"><b>${all.filter(k=>advice(k.h,own(k.s)).startsWith('ควร')).length}</b>ควรช่วยเพิ่ม</div>${LEVELS.map((n,i)=>`<div class="stat"><b>${all.filter(k=>k.h.at(-1)?.level===i+1).length}</b><small>ขั้น ${i+1} ${n}</small></div>`).join('')}<div class="stat"><b>${all.filter(k=>!k.h.length).length}</b><small>ยังไม่ประเมิน</small></div></div>
  <div class="bar"><select id="rc"><option value="">ทุกห้อง</option>${classes.map(c=>`<option ${c===rq.cls?'selected':''}>${esc(c)}</option>`).join('')}</select><label><input type="checkbox" id="rp" ${rq.pending?'checked':''}> ยังไม่ได้ฝึกวันนี้</label><select id="add"><option value="">+ เพิ่มนักเรียนเข้าโครงการ</option>${students.filter(s=>!all.some(k=>k.student_id===s.id)).sort((a,b)=>byClass(room(a),room(b))).map(s=>`<option value="${s.id}">${esc(room(s))} ${esc(s.name)}</option>`).join('')}</select></div>
  ${list.map(k=>{const l=k.h.at(-1);return `<button class="row" data-kid="${k.student_id}"><span>${esc(k.s.name)}<small>ชั้น ${esc(room(k.s))} ${l?(l.word_grade?'ชุด ป.'+l.word_grade+' ':'')+'ขั้น '+l.level+' '+LEVELS[l.level-1]:'ยังไม่ประเมิน'}</small>${tag(advice(k.h,own(k.s)))}</span><span style="text-align:right">${done(k)?'ฝึกแล้ว':'รอฝึก'}<small>${l?`อ่าน ${l.read_score} เขียน ${l.write_score}`:''}</small></span></button>`}).join('')||'<p>ไม่มีรายชื่อตามเงื่อนไขนี้</p>'}`;
  $('rc').onchange=e=>{rq.cls=e.target.value;renderReading()};$('rp').onchange=e=>{rq.pending=e.target.checked;renderReading()};
  $('add').onchange=async e=>{if(!e.target.value)return;fail((await db.from('reading_students').upsert({student_id:+e.target.value,active:true})).error);await readingPage()};
  $('read').querySelectorAll('[data-kid]').forEach(b=>b.onclick=()=>openKid(+b.dataset.kid));
}
function chart(h){
  if(h.length<2)return '<p>กราฟจะแสดงเมื่อมีบันทึกตั้งแต่ 2 ครั้ง</p>';
  const d=h.slice(-30),line=(k,c,dash)=>`<polyline fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="${dash}" points="${d.map((l,i)=>`${10+i*300/(d.length-1)},${110-l[k]*10}`).join(' ')}"/>`;
  return `<svg viewBox="0 0 320 120" width="100%" role="img" aria-label="กราฟคะแนนอ่านและเขียน"><path d="M10 10H310M10 60H310M10 110H310" stroke="#d5e0df"/>${line('read_score','#13343b','')}${line('write_score','#e8a317','6 3')}</svg><small>เส้นเข้ม = อ่าน, เส้นประ = เขียน (30 ครั้งล่าสุด)</small>`;
}
// ย่อรูปก่อนส่ง ประหยัดพื้นที่และตัดข้อมูลตำแหน่งในไฟล์ภาพออก
async function shrink(file){const img=await createImageBitmap(file),r=Math.min(1,1024/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*r;c.height=img.height*r;c.getContext('2d').drawImage(img,0,0,c.width,c.height);return new Promise(ok=>c.toBlob(ok,'image/jpeg',.7))}
async function openKid(id){
  const k=kids.find(x=>x.student_id===id),s=students.find(x=>x.id===id),h=logsOf(id),last=h.at(-1),lv=last?.level||1,wg=last?.word_grade||+s.grade.split('.')[1]||1;
  const paths=h.map(l=>l.photo_path).filter(Boolean),url={};
  if(paths.length){const r=await db.storage.from('reading').createSignedUrls(paths,3600);fail(r.error);r.data.forEach(x=>url[x.path]=x.signedUrl)}
  const nums=v=>[...Array(11).keys()].map(n=>`<option ${n===v?'selected':''}>${n}</option>`).join('');
  $('dlg').innerHTML=`<h2>${esc(s.name)}</h2><p>ชั้น ${esc(room(s))} ${k.special?'<br>หมายเหตุการเรียนรู้: '+esc(k.special):''}</p>${tag(advice(h,own(s)))}${chart(h)}
  <div class="noprint"><h3>บันทึกการฝึก</h3><label>วันที่<input type="date" id="ld" value="${today()}" max="${today()}"></label><label>ชุดคำ (เลือกชั้นต่ำกว่าได้ตามความสามารถ)<select id="wg">${[1,2,3,4,5,6].map(g=>`<option value="${g}" ${g===wg?'selected':''}>บัญชีคำ ป.${g}</option>`).join('')}</select></label><label>ขั้นความสามารถ<select id="lv"></select></label><p id="tip"></p><div id="words"></div><div id="playmenu"></div>
  <label>คะแนนอ่าน (0-10)<select id="rs">${nums(last?.read_score??0)}</select></label><label>คะแนนเขียน (0-10)<select id="ws">${nums(last?.write_score??0)}</select></label><textarea id="ln" placeholder="วันนี้ฝึกอะไร คำที่ยังอ่านหรือเขียนผิด"></textarea><label>ภาพถ่ายการฝึกอ่าน/เขียน<input type="file" id="ph" accept="image/*"></label><button class="go" id="ls">บันทึกการฝึก</button></div>
  <h3>คะแนนแบบทดสอบ</h3><div id="tests" data-kid="${id}"></div><h3>ประวัติการฝึก ${h.length} ครั้ง</h3>${[...h].reverse().map(l=>`<p>${thDate(l.log_date)} ${l.word_grade?'ชุด ป.'+l.word_grade:''} ขั้น ${l.level} อ่าน <b>${l.read_score}</b> เขียน <b>${l.write_score}</b><small>${esc(l.note)}</small>${url[l.photo_path]?`<a href="${esc(url[l.photo_path])}" target="_blank" rel="noopener"><img src="${esc(url[l.photo_path])}" alt="ภาพการฝึก" loading="lazy" style="max-width:160px;border-radius:6px"></a>`:''}${me.role==='admin'||l.recorded_by===me.id?`<br><button class="noprint" data-dl="${l.id}">ลบ</button>`:''}</p>`).join('')}
  <div class="noprint bar"><button onclick="print()">พิมพ์รายงานผู้ปกครอง</button><button id="leave">นำออกจากโครงการ</button><button onclick="dlg.close()">ปิด</button></div>`;
  if(!$('dlg').open)$('dlg').showModal();
  const guide=()=>{const i=+$('lv').value-1,set=SETS[$('wg').value];$('tip').innerHTML='<b>กิจกรรมแนะนำ:</b> '+TIPS[i];
    $('words').innerHTML='<p>แตะคำเพื่อฟังเสียง</p><div class="bar">'+set[i][1].split('|').map(w=>`<button type="button" style="font-size:1.4rem">${w}</button>`).join('')+'</div>';
    $('words').querySelectorAll('button').forEach(b=>b.onclick=()=>{const u=new SpeechSynthesisUtterance(b.textContent);u.lang='th-TH';u.rate=.7;speechSynthesis.cancel();speechSynthesis.speak(u)})};
  const steps=n=>{$('lv').innerHTML=SETS[$('wg').value].map((x,i)=>`<option value="${i+1}" ${i+1===n?'selected':''}>ขั้น ${i+1} ${x[0]}</option>`).join('');$('lv').value=n;guide()};
  $('wg').onchange=()=>{steps(1);playMenu(id)};$('lv').onchange=()=>{guide();playMenu(id)};steps(lv);playMenu(id);testHistory(id);
  $('ls').onclick=async e=>{const btn=e.target;btn.disabled=true;
    try{let path=null;const f=$('ph').files[0];
      if(f){path=`${id}/${crypto.randomUUID()}.jpg`;const up=await db.storage.from('reading').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error)throw up.error}
      const r=await db.from('reading_logs').insert({student_id:id,log_date:$('ld').value,level:+$('lv').value,word_grade:+$('wg').value,read_score:+$('rs').value,write_score:+$('ws').value,note:$('ln').value,photo_path:path});
      if(r.error){if(path)await db.storage.from('reading').remove([path]);throw r.error}
      await readingPage();await openKid(id);
    }catch(err){btn.disabled=false;alert('บันทึกไม่สำเร็จ: '+err.message)}};
  $('dlg').querySelectorAll('[data-dl]').forEach(b=>b.onclick=async()=>{if(!confirm('ลบบันทึกนี้?'))return;const l=logs.find(x=>x.id===+b.dataset.dl);
    if(l.photo_path)await db.storage.from('reading').remove([l.photo_path]);fail((await db.from('reading_logs').delete().eq('id',l.id)).error);await readingPage();await openKid(id)});
  $('leave').onclick=async()=>{if(!confirm('นำออกจากโครงการ? ประวัติยังเก็บไว้'))return;fail((await db.from('reading_students').update({active:false}).eq('student_id',id)).error);$('dlg').close();await readingPage()};
}
