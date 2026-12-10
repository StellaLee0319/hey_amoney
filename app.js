// 공통 기능: 헤더/푸터, 저장(API 또는 데모), 이메일 게이트
const C = window.SITE_CONFIG;
const won = n => (Math.round(n/10000)*10000).toLocaleString('ko-KR') + '원';
const num = n => Number(n||0).toLocaleString('ko-KR');
function shell(active){
  document.title = (document.title ? document.title + ' · ' : '') + C.brand;
  const h = document.createElement('header'); h.className='top';
  h.innerHTML = '<div class="wrap"><a class="logo" href="index.html"><i>₩</i>'+C.brand+'</a><nav>'+
   [['index.html','머니 레시피'],['challenge.html','30일 루틴'],['media-kit.html','광고·제휴']].map(([u,t])=>'<a href="'+u+'" class="'+(active===u?'on':'')+'">'+t+'</a>').join('')+
   '</nav><a class="cta-s" href="challenge.html">루틴 사전 등록</a></div>';
  document.body.prepend(h);
  const f = document.createElement('footer');
  f.innerHTML = '<div class="wrap"><div class="fb">'+C.brand+'</div>'+C.tagline+'<br><br>'+(C.email?'문의 <a href="mailto:'+C.email+'">'+C.email+'</a> · ':'광고 문의는 <a href="media-kit.html#inquiry">미디어킷 문의 폼</a> · ')+'<a href="'+C.instagram+'">인스타그램 '+C.handle+'</a> · <a href="privacy.html">개인정보 처리방침</a> · <a href="admin.html">관리</a></div>';
  document.body.append(f);
}
// ---- 저장소: apiUrl 있으면 구글 시트, 없으면 이 브라우저(데모) ----
const Store = {
  demo: !C.apiUrl,
  async send(type, data){
    const rec = Object.assign({type, createdAt:new Date().toISOString(), page:location.pathname.split('/').pop(), ref:new URLSearchParams(location.search).get('utm_source')||document.referrer||''}, data);
    if (this.demo){ const all=JSON.parse(localStorage.getItem('demo_'+type)||'[]'); all.push(rec); localStorage.setItem('demo_'+type, JSON.stringify(all)); return {ok:true, demo:true}; }
    // Apps Script는 CORS 때문에 text/plain으로 보냄
    try { await fetch(C.apiUrl, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain'}, body:JSON.stringify(rec)}); } catch(e) { /* 구글 응답 리다이렉트 오류는 무시 (저장은 됨) */ }
    return {ok:true};
  },
  async list(type, key){
    if (this.demo) return JSON.parse(localStorage.getItem('demo_'+type)||'[]');
    const r = await fetch(C.apiUrl+'?action=list&type='+encodeURIComponent(type)+'&key='+encodeURIComponent(key));
    const j = await r.json(); if(!j.ok) throw new Error(j.error||'불러오기 실패'); return j.rows;
  },
  async update(type, id, patch, key){
    if (this.demo){ const all=JSON.parse(localStorage.getItem('demo_'+type)||'[]'); const i=all.findIndex(x=>x.createdAt===id); if(i>=0) Object.assign(all[i],patch); localStorage.setItem('demo_'+type, JSON.stringify(all)); return; }
    await fetch(C.apiUrl, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain'}, body:JSON.stringify({type:'__update', target:type, id, patch, key})});
  }
};
const unlocked = () => !!localStorage.getItem('subscriber_email');
function gateForm(source){
  return '<form onsubmit="return subscribe(event,\''+source+'\')"><h3>머니 노트 무료로 받기</h3><p class="small">이메일을 남기면 모든 레시피의 프롬프트·설치 박스가 열리고, 새 레시피가 나오면 알려 드려요.</p>'+
   '<input name="email" type="email" required placeholder="이메일 주소"><input name="name" placeholder="이름 또는 닉네임 (선택)">'+
   '<label class="ck"><input type="checkbox" required>(필수) 개인정보 수집·이용 동의: 이메일을 자료 발송·소식 안내에 쓰고 구독 해지 시 삭제합니다. <a href="privacy.html">자세히</a></label>'+
   '<label class="ck"><input type="checkbox" name="marketing">(선택) 챌린지·강의·할인 등 광고성 정보 수신 동의</label>'+
   '<button class="btn dark">무료로 열기</button></form>';
}
async function subscribe(e, source){
  e.preventDefault(); const f=e.target; const email=f.email.value.trim();
  localStorage.setItem('subscriber_email', email);
  await Store.send('subscribers', {email, name:f.name.value.trim(), marketing:f.marketing.checked?'Y':'N', source});
  location.reload(); return false;
}
function copyText(id, btn){ navigator.clipboard.writeText(document.getElementById(id).innerText); btn.textContent='복사됨!'; setTimeout(()=>btn.textContent='복사',1500); }
const esc = s => String(s??'').replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---- 릴스 성과 → 미디어킷 숫자 자동 반영 ----
const median = a => { const s=a.filter(x=>x>0).sort((x,y)=>x-y); if(!s.length) return 0; const m=Math.floor(s.length/2); return s.length%2? s[m] : Math.round((s[m-1]+s[m])/2); };
function reelStats(reels){
  const r=[...reels].sort((a,b)=>String(b.date||b.createdAt).localeCompare(String(a.date||a.createdAt))).slice(0,10);
  const f=[...reels].sort((a,b)=>String(b.date||b.createdAt).localeCompare(String(a.date||a.createdAt))).find(x=>Number(x.followers)>0);
  return { count:reels.length, avgReelViews:median(r.map(x=>+x.views)), avgReelEngagement:median(r.map(x=>(+x.likes||0)+(+x.comments||0))), commentRate: (()=>{const v=r.reduce((t,x)=>t+(+x.views||0),0);return v? Math.round(r.reduce((t,x)=>t+(+x.comments||0),0)/v*1000)/10:0})(), igFollowers: f? +f.followers : 0, monthlyViews: reels.filter(x=>new Date(x.date||x.createdAt)>Date.now()-30*864e5).reduce((t,x)=>t+(+x.views||0),0) };
}
async function liveStats(){
  try{
    if (Store.demo){ const reels=JSON.parse(localStorage.getItem('demo_reels')||'[]'); const subs=new Set(JSON.parse(localStorage.getItem('demo_subscribers')||'[]').map(x=>String(x.email).toLowerCase())).size; return Object.assign(reelStats(reels),{subscribers:subs}); }
    const r=await fetch(C.apiUrl+'?action=stats'); const j=await r.json(); return j.ok? j.stats : null;
  }catch(e){ return null; }
}
