// ระบบส่งเสริมการอ่านการเขียน
const LEVELS=['รู้จักพยัญชนะและสระ','ประสมคำ แม่ ก กา','คำมีตัวสะกด','ผันวรรณยุกต์ คำควบ อักษรนำ','อ่านประโยคและเรื่องสั้น','อ่านคล่อง เขียนสื่อความได้'];
const TIPS=['บัตรภาพคู่พยัญชนะ ปั้นหรือเขียนอักษรบนทราย ร้องเพลง ก-ฮ','แจกลูกสะกดคำ เลื่อนบัตรประสมคำ เขียนตามคำบอกวันละ 5 คำ','จัดกลุ่มคำตามมาตราตัวสะกด อ่านคำคล้องจอง แต่งวลีสั้น','เกมบันไดเสียงวรรณยุกต์ เติมคำในประโยค เขียนตามคำบอก','อ่านสลับกับครูหรือเพื่อนคู่หู เล่าเรื่องจากที่อ่าน เรียงประโยค','รักการอ่าน: เลือกหนังสือเอง เขียนบันทึกสั้น เป็นพี่ช่วยน้องอ่าน'];
const WORDS=['ก ข ค ง จ ด ต น บ ป ม ย ร ล ว ส ห อ','กา ตา ปู งู มือ เสือ เรือ โต๊ะ หมี ใบ','กบ นก มด จาน ดิน ลม ยาย แมว ดาว ปลาย','ป่า ม้า เสื้อ กล้วย ปลา ความ หมู ตลาด ขนม สนุก','แม่ไปตลาด|น้องเลี้ยงแมวสีขาว|ครูเล่านิทานให้นักเรียนฟัง','โรงเรียนของเรามีต้นไม้ร่มรื่น|ในวันหยุดฉันช่วยพ่อแม่ทำงานบ้าน'];
const today=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Bangkok'});
const thDate=d=>new Date(d+'T12:00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'});
let kids=[],logs=[],rq={cls:'',pending:false};
async function fetchAll(table,order){let out=[];for(let f=0;;f+=1000){const r=await db.from(table).select('*').order(order).range(f,f+999);fail(r.error);out=out.concat(r.data);if(r.data.length<1000)return out}}
async function readingPage(){
  kids=await fetchAll('reading_students','student_id');logs=await fetchAll('reading_logs','id');
  logs.sort((a,b)=>a.log_date.localeCompare(b.log_date)||a.id-b.id);renderReading();
}
const logsOf=id=>logs.filter(l=>l.student_id===id);
function renderReading(){
  const byId=Object.fromEntries(students.map(s=>[s.id,s]));
  const all=kids.filter(k=>k.active&&byId[k.student_id]).map(k=>({...k,s:byId[k.student_id],h:logsOf(k.student_id)}));
  const classes=[...new Set(all.map(k=>room(k.s)))].sort(byClass),done=k=>k.h.some(l=>l.log_date===today());
  const list=all.filter(k=>(!rq.cls||room(k.s)===rq.cls)&&(!rq.pending||!done(k))).sort((a,b)=>byClass(room(a.s),room(b.s))||bare(a.s).localeCompare(bare(b.s),'th'));
  $('read').innerHTML=`<h2>ส่งเสริมการอ่านการเขียน</h2><div class="stats"><div class="stat"><b>${all.length}</b>นักเรียนในโครงการ</div><div class="stat"><b>${all.filter(done).length}</b>ฝึกแล้ววันนี้</div>${LEVELS.map((n,i)=>`<div class="stat"><b>${all.filter(k=>k.h.at(-1)?.level===i+1).length}</b><small>ขั้น ${i+1} ${n}</small></div>`).join('')}<div class="stat"><b>${all.filter(k=>!k.h.length).length}</b><small>ยังไม่ประเมิน</small></div></div>
  <div class="bar"><select id="rc"><option value="">ทุกห้อง</option>${classes.map(c=>`<option ${c===rq.cls?'selected':''}>${esc(c)}</option>`).join('')}</select><label><input type="checkbox" id="rp" ${rq.pending?'checked':''}> ยังไม่ได้ฝึกวันนี้</label><select id="add"><option value="">+ เพิ่มนักเรียนเข้าโครงการ</option>${students.filter(s=>!all.some(k=>k.student_id===s.id)).sort((a,b)=>byClass(room(a),room(b))).map(s=>`<option value="${s.id}">${esc(room(s))} ${esc(s.name)}</option>`).join('')}</select></div>
  ${list.map(k=>{const l=k.h.at(-1);return `<button class="row" data-kid="${k.student_id}"><span>${esc(k.s.name)}<small>ชั้น ${esc(room(k.s))} ${l?'ขั้น '+l.level+' '+LEVELS[l.level-1]:'ยังไม่ประเมิน'}</small></span><span style="text-align:right">${done(k)?'ฝึกแล้ว':'รอฝึก'}<small>${l?`อ่าน ${l.read_score} เขียน ${l.write_score}`:''}</small></span></button>`}).join('')||'<p>ไม่มีรายชื่อตามเงื่อนไขนี้</p>'}`;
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
  const k=kids.find(x=>x.student_id===id),s=students.find(x=>x.id===id),h=logsOf(id),last=h.at(-1),lv=last?.level||1;
  const paths=h.map(l=>l.photo_path).filter(Boolean),url={};
  if(paths.length){const r=await db.storage.from('reading').createSignedUrls(paths,3600);fail(r.error);r.data.forEach(x=>url[x.path]=x.signedUrl)}
  const nums=v=>[...Array(11).keys()].map(n=>`<option ${n===v?'selected':''}>${n}</option>`).join('');
  $('dlg').innerHTML=`<h2>${esc(s.name)}</h2><p>ชั้น ${esc(room(s))} ${k.special?'<br>หมายเหตุการเรียนรู้: '+esc(k.special):''}</p>${chart(h)}
  <div class="noprint"><h3>บันทึกการฝึก</h3><label>วันที่<input type="date" id="ld" value="${today()}" max="${today()}"></label><label>ขั้นความสามารถ<select id="lv">${LEVELS.map((n,i)=>`<option value="${i+1}" ${i+1===lv?'selected':''}>ขั้น ${i+1} ${n}</option>`).join('')}</select></label><p id="tip"></p><div id="words"></div>
  <label>คะแนนอ่าน (0-10)<select id="rs">${nums(last?.read_score??0)}</select></label><label>คะแนนเขียน (0-10)<select id="ws">${nums(last?.write_score??0)}</select></label><textarea id="ln" placeholder="วันนี้ฝึกอะไร คำที่ยังอ่านหรือเขียนผิด"></textarea><label>ภาพถ่ายการฝึกอ่าน/เขียน<input type="file" id="ph" accept="image/*"></label><button class="go" id="ls">บันทึกการฝึก</button></div>
  <h3>ประวัติการฝึก ${h.length} ครั้ง</h3>${[...h].reverse().map(l=>`<p>${thDate(l.log_date)} ขั้น ${l.level} อ่าน <b>${l.read_score}</b> เขียน <b>${l.write_score}</b><small>${esc(l.note)}</small>${url[l.photo_path]?`<a href="${esc(url[l.photo_path])}" target="_blank" rel="noopener"><img src="${esc(url[l.photo_path])}" alt="ภาพการฝึก" loading="lazy" style="max-width:160px;border-radius:6px"></a>`:''}${me.role==='admin'||l.recorded_by===me.id?`<br><button class="noprint" data-dl="${l.id}">ลบ</button>`:''}</p>`).join('')}
  <div class="noprint bar"><button onclick="print()">พิมพ์รายงานผู้ปกครอง</button><button id="leave">นำออกจากโครงการ</button><button onclick="dlg.close()">ปิด</button></div>`;
  if(!$('dlg').open)$('dlg').showModal();
  const guide=()=>{const i=+$('lv').value-1;$('tip').innerHTML='<b>กิจกรรมแนะนำ:</b> '+TIPS[i];
    $('words').innerHTML='<p>แตะคำเพื่อฟังเสียง</p><div class="bar">'+WORDS[i].split(i>=4?'|':' ').map(w=>`<button type="button" style="font-size:1.4rem">${w}</button>`).join('')+'</div>';
    $('words').querySelectorAll('button').forEach(b=>b.onclick=()=>{const u=new SpeechSynthesisUtterance(b.textContent);u.lang='th-TH';u.rate=.7;speechSynthesis.cancel();speechSynthesis.speak(u)})};
  $('lv').onchange=guide;guide();
  $('ls').onclick=async e=>{const btn=e.target;btn.disabled=true;
    try{let path=null;const f=$('ph').files[0];
      if(f){path=`${id}/${crypto.randomUUID()}.jpg`;const up=await db.storage.from('reading').upload(path,await shrink(f),{contentType:'image/jpeg'});if(up.error)throw up.error}
      const r=await db.from('reading_logs').insert({student_id:id,log_date:$('ld').value,level:+$('lv').value,read_score:+$('rs').value,write_score:+$('ws').value,note:$('ln').value,photo_path:path});
      if(r.error){if(path)await db.storage.from('reading').remove([path]);throw r.error}
      await readingPage();await openKid(id);
    }catch(err){btn.disabled=false;alert('บันทึกไม่สำเร็จ: '+err.message)}};
  $('dlg').querySelectorAll('[data-dl]').forEach(b=>b.onclick=async()=>{if(!confirm('ลบบันทึกนี้?'))return;const l=logs.find(x=>x.id===+b.dataset.dl);
    if(l.photo_path)await db.storage.from('reading').remove([l.photo_path]);fail((await db.from('reading_logs').delete().eq('id',l.id)).error);await readingPage();await openKid(id)});
  $('leave').onclick=async()=>{if(!confirm('นำออกจากโครงการ? ประวัติยังเก็บไว้'))return;fail((await db.from('reading_students').update({active:false}).eq('student_id',id)).error);$('dlg').close();await readingPage()};
}
