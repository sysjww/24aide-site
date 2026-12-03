(()=>{
'use strict';
const ADDRESS='hello@24aide.com',NUMBER='+12137688979';
const korean=()=>false;
const tr=(en,ko)=>korean()?ko:en;
const rawRoute=window.__24Location?.path||window.location.pathname||'';
const route=rawRoute.endsWith('.html')?rawRoute:rawRoute.replace(/\/$/,'')+'.html';
const prefix=/(?:^|\/)(industries|blog)\//.test(route)?'../':'';
const asset=path=>window.__24Asset?window.__24Asset('/'+path):prefix+path;
let dialog,opener;
function node(tag,text,attrs={}){const e=document.createElement(tag);if(text)e.textContent=text;for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);return e;}
function openContact(phone=false,origin){
 const NUMBER=origin?.getAttribute('href')?.replace(/^tel:/i,'')||'+12137688979';
 const displayNumber=NUMBER==='+12133156726'?'(213) 315-6726':'(213) 768-8979';
 if(dialog)dialog.remove();opener=origin||document.activeElement;
 dialog=node('dialog','',{'class':'aide-contact-dialog','aria-labelledby':'aide-contact-heading'});
 const close=node('button',tr('Close','닫기'),{'type':'button','class':'aide-contact-close'});close.onclick=()=>dialog.close();dialog.append(close);
 dialog.append(node('h2',phone?(NUMBER==='+12133156726'?'Call the AI demo':'Consultation & 8-day trial'):tr('Email 24aide','24aide에 이메일 보내기'),{id:'aide-contact-heading'}));
 dialog.append(node('span',phone?displayNumber:ADDRESS,{'class':'aide-contact-address'}));
 dialog.append(node('p',phone?tr('Open your calling app to dial this number. To hear an example here, choose the recorded demo.','통화 앱에서 이 번호로 전화할 수 있습니다. 웹페이지에서 먼저 들어보려면 녹음 데모를 선택하세요.'):tr('Choose Gmail, Outlook or your email app. Each opens a new message addressed to hello@24aide.com.','Gmail·Outlook·메일 앱 중 하나를 선택하면 hello@24aide.com을 받는 사람으로 넣은 새 메일이 열립니다.')));
 const actions=node('div','',{'class':'aide-contact-actions'});dialog.append(actions);
 function link(label,href,primary=false){const a=node('a',label,{href,'class':primary?'aide-contact-primary':''});a.dataset.nativeContact='true';if(/^https:/.test(href)){a.target='_blank';a.rel='noopener noreferrer';}actions.append(a);return a;}
 const subject=encodeURIComponent('24aide inquiry');
 if(phone){link(tr('Open calling app','통화 앱 열기'),'tel:'+NUMBER,true);link(tr('Listen to a demo','녹음 데모 듣기'),prefix+'how-it-works.html#call-demo');}
 else{link('Gmail','https://mail.google.com/mail/?view=cm&fs=1&to='+ADDRESS+'&su='+subject,true);link('Outlook','https://outlook.live.com/mail/0/deeplink/compose?to='+ADDRESS+'&subject='+subject);link(tr('Open email app','메일 앱 열기'),'mailto:'+ADDRESS+'?subject='+subject);link(tr('Questions & Apply','문의·신청'),prefix+'questions-apply.html#application');}
 const status=node('p','',{'class':'aide-contact-status','role':'status','aria-live':'polite'});const copy=node('button',phone?tr('Copy phone number','전화번호 복사'):tr('Copy email address','이메일 주소 복사'),{type:'button'});
 copy.onclick=async()=>{const text=phone?NUMBER:ADDRESS;try{await navigator.clipboard.writeText(text);status.textContent=tr('Copied.','복사했습니다.');}catch{const area=node('textarea');area.value=text;dialog.append(area);area.select();const ok=document.execCommand('copy');area.remove();status.textContent=ok?tr('Copied.','복사했습니다.'):tr('Select and copy the address shown above.','위에 표시된 주소를 선택해 복사해 주세요.');}};
 dialog.append(copy,status);dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>opener&&opener.focus());document.body.append(dialog);dialog.showModal();
}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.dataset.nativeContact)return;const href=a.getAttribute('href');if(/^mailto:/i.test(href)){e.preventDefault();e.stopImmediatePropagation();openContact(false,a);}else if(/^tel:/i.test(href)&&!matchMedia('(pointer:coarse)').matches){e.preventDefault();e.stopImmediatePropagation();openContact(true,a);}},true);
// Only the selected recording plays. Language/scenario changes stop previous audio.
document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement)document.querySelectorAll('audio,video').forEach(a=>{if(a!==e.target)a.pause();});},true);
let manifest;
async function loadManifest(){if(manifest)return manifest;const r=await fetch(asset('assets/audio/audio-provenance.json'));if(!r.ok)throw Error('Manifest unavailable');manifest=(await r.json()).clips;return manifest;}
function addPlayer(container,getName,title,follow){
 if(!container)return;const card=node('section','',{'class':'aide-audio-card','aria-label':'Recorded call example'}),heading=node('strong'),note=node('p'),audio=node('audio','',{controls:'',preload:'none'}),status=node('p','',{'class':'aide-audio-status',role:'status'}),details=node('details'),summary=node('summary'),list=node('ol');
 const playButton=node('button',tr('Play recording','녹음 재생'),{type:'button','class':'aide-audio-play'});playButton.disabled=true;playButton.onclick=()=>{if(audio.paused)audio.play().catch(()=>{status.textContent=tr('Unable to play. Try the audio controls below.','재생하지 못했습니다. 아래 오디오 재생 버튼으로 다시 시도해 주세요.');});else audio.pause();};details.append(summary,list);card.append(heading,note,playButton,audio,status,details);container.append(card);let current='',token=0;
 async function refresh(){const name=getName()+'-'+(korean()?'ko':'en');heading.textContent=tr(title[0],title[1]);note.textContent=tr('Recorded AI assistant and caller example. This player does not place a live call or make a booking.','AI 비서와 고객의 녹음 대화 예시입니다. 이 재생기로 실제 전화나 예약이 이루어지지는 않습니다.');summary.textContent=tr('Read the dialogue','대화문 보기');playButton.textContent=audio.paused?tr('Play recording','녹음 재생'):tr('Pause recording','녹음 일시정지');if(name===current)return;current=name;playButton.disabled=true;const t=++token;audio.pause();audio.removeAttribute('src');audio.load();status.textContent=tr('Loading recording…','녹음 파일 준비 중…');try{const clips=await loadManifest();if(t!==token)return;const clip=clips[name];if(!clip)throw Error('Missing recording');audio.src=asset(clip.file);playButton.disabled=false;audio.dataset.firstLineSeconds=String(clip.segments?.[0]?.duration||clip.duration*.4);audio.load();list.replaceChildren(...clip.script.map(s=>node('li',(s.speaker==='caller'?tr('Caller: ','고객: '):tr('AI assistant: ','AI 비서: '))+s.text)));status.textContent=tr('Ready · English recording','준비됨 · 한국어 녹음');status.classList.remove('aide-audio-error');}catch{if(t!==token)return;status.textContent=tr('The recording could not load. Read the dialogue or contact hello@24aide.com.','녹음 파일을 불러오지 못했습니다. 대화문을 읽거나 hello@24aide.com으로 문의해 주세요.');status.classList.add('aide-audio-error');}}
 audio.addEventListener('error',()=>{if(audio.getAttribute('src')){status.textContent=tr('Playback failed. Try again or read the dialogue.','재생에 실패했습니다. 다시 시도하거나 대화문을 읽어주세요.');status.classList.add('aide-audio-error');}});
 audio.addEventListener('play',()=>{playButton.textContent=tr('Pause recording','녹음 일시정지');status.textContent=tr('Playing recorded example','녹음 예시 재생 중');if(follow)follow(audio,'play');});audio.addEventListener('pause',()=>{playButton.textContent=tr('Play recording','녹음 재생');if(audio.currentTime>0&&!audio.ended){status.textContent=tr('Paused','일시정지됨');if(follow)follow(audio,'pause');}});audio.addEventListener('timeupdate',()=>{if(follow)follow(audio,'time');});audio.addEventListener('ended',()=>{playButton.textContent=tr('Play recording','녹음 재생');status.textContent=tr('Recording finished','녹음 재생 완료');if(follow)follow(audio,'end');});
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});document.addEventListener('click',e=>{if(e.target.closest('[data-scenario]'))queueMicrotask(refresh);});document.getElementById('demo-trade')?.addEventListener('change',()=>queueMicrotask(refresh));refresh();return audio;
}
if(document.getElementById('trade-data')){
 const D=JSON.parse(document.getElementById('trade-data').textContent);
 addPlayer(document.getElementById('call-motion'),()=>D.id+'-scenario-'+(document.querySelector('[data-scenario][aria-pressed="true"]')?.dataset.scenario||'0'),['Listen to this conversation','이 대화 들어보기'],(audio,event)=>{
  const fraction=audio.currentTime/(audio.duration||1);const stage=event==='end'?2:audio.currentTime<Number(audio.dataset.firstLineSeconds||audio.duration*.4)?0:1;const b=document.querySelector('[data-stage="'+stage+'"]');if(b&&b.getAttribute('aria-pressed')!=='true')b.click();
 });
}else if(/how-it-works\.html$/.test(route)){
 addPlayer(document.getElementById('call-demo'),()=> 'consultation',['Listen: the first consultation call','들어보기: 첫 상담 전화']);
}else if(/about\.html$/.test(route)){
 addPlayer(document.getElementById('demo-2'),()=> 'plumbing',['Hear the AI answer a request','AI의 문의 응대 들어보기']);
}else if(/pricing\.html$/.test(route)){
 addPlayer(document.getElementById('coverage-film'),()=> 'plumbing',['Listen to answering and intake','전화 응대·접수 예시 듣기']);
}else if(/questions-apply\.html$/.test(route)){
 addPlayer(document.getElementById('request-film'),()=> 'consultation',['Listen to a consultation example','상담 전화 예시 듣기']);
}else if(/industries\.html$/.test(route)){
 const demoAudio=addPlayer(document.querySelector('#demo .shell'),()=> (document.getElementById('demo-trade')?.value||'plumbing')+'-scenario-0',['Hear an example for this trade','선택한 업종의 통화 예시'],(audio,event)=>{const phase=event==='end'?3:audio.currentTime<Number(audio.dataset.firstLineSeconds||audio.duration*.4)?1:2;document.dispatchEvent(new CustomEvent('24aide-demo-audio',{detail:{phase,paused:event==='end'||audio.paused}}));});
 document.getElementById('call-start')?.addEventListener('click',()=>{if(demoAudio?.src){demoAudio.currentTime=0;demoAudio.play().catch(()=>{});}});
 document.getElementById('call-replay')?.addEventListener('click',()=>{if(demoAudio?.src){demoAudio.currentTime=0;demoAudio.play().catch(()=>{});}});
 document.getElementById('call-pause')?.addEventListener('click',()=>{if(!demoAudio)return;if(demoAudio.paused)demoAudio.play().catch(()=>{});else demoAudio.pause();});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('audio').forEach(a=>a.pause());});
})();
