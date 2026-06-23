/* T Rock Roofing — shared site JS. All components guard for missing elements so each page wires only what it has. */
window.DATA={phone:"4699319867",phoneFmt:"(469) 931-9867",gmaps:"https://www.google.com/maps/search/?api=1&query=T+Rock+Roofing+%26+Contracting+9330+Lyndon+B+Johnson+Fwy+Dallas+TX"};
(function(){var D=window.DATA;
function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return [].slice.call((r||document).querySelectorAll(s))}

/* sticky header shadow */
var hdr=$('.hdr');if(hdr)addEventListener('scroll',function(){hdr.classList.toggle('sc',scrollY>8)},{passive:true});

/* mobile nav */
var b=$('#burger'),m=$('#mnav');if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open')});$all('a',m).forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open')})})}

/* active nav state from filename */
(function(){var f=(location.pathname.split('/').pop()||'index.html').toLowerCase()||'index.html';$all('.nav a,.mnav a').forEach(function(a){var href=(a.getAttribute('href')||'').toLowerCase();if(href===f||(f==='index.html'&&(href==='index.html'||href==='./'))){a.classList.add('active')}})})();

/* reveal on scroll + underline */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});$all('.reveal').forEach(function(el){io.observe(el)});$all('.uline').forEach(function(el){io.observe(el)})}else{$all('.reveal,.uline').forEach(function(el){el.classList.add('in')})}

/* material swatch selector (3D roof) */
$all('.sw').forEach(function(s){s.addEventListener('click',function(){$all('.sw').forEach(function(x){x.setAttribute('aria-pressed','false')});s.setAttribute('aria-pressed','true');var c=$('#swcap');if(c)c.textContent=s.getAttribute('data-c')})});

/* hotspot tips */
$all('.hot').forEach(function(h){h.addEventListener('click',function(e){e.stopPropagation();var t=$('#hottip');if(!t)return;t.textContent=h.getAttribute('data-tip');var st=$('.roofstage').getBoundingClientRect(),hb=h.getBoundingClientRect();t.style.display='block';t.style.left=Math.min(hb.left-st.left+30,st.width-220)+'px';t.style.top=(hb.top-st.top)+'px'})});
document.addEventListener('click',function(){var t=$('#hottip');if(t)t.style.display='none'});

/* instant estimate */
var eb=$('#estBtn');if(eb)eb.addEventListener('click',function(){var s=+($('#estSize').value||0),mt=+($('#estMat').value||0);if(!s||!mt){$('#estOut').innerHTML='<span class="muted">Pick a roof size and material to see your range.</span>';return}var lo=Math.round(s*mt/100)*100,hi=Math.round(lo*1.32/100)*100;$('#estOut').innerHTML='<b>$'+lo.toLocaleString()+' - $'+hi.toLocaleString()+'</b><span class="muted">Ballpark range. Your complimentary on-site inspection confirms the exact, no-obligation quote.</span><button class="btn btn-cta btn-block" style="margin-top:12px" data-open>Book my complimentary inspection</button>';wire()});

/* before/after slider */
var ba=$('#ba'),baR=$('#baR');if(ba&&baR){function upBA(){ba.style.setProperty('--split',baR.value+'%')}baR.addEventListener('input',upBA);upBA()}

/* year */
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();

/* Google reviews carousel */
(function(){var tr=$('#grTrack');if(!tr)return;var dots=$('#grDots'),vp=tr.parentNode,n=$all('.gcard',tr).length,idx=0;
function perView(){var w=window.innerWidth;return w>=980?3:(w>=680?2:1)}
function pages(){return Math.max(1,Math.ceil(n/perView()))}
function buildDots(){if(!dots)return;dots.innerHTML='';for(var i=0;i<pages();i++){var d=document.createElement('button');d.className='grw-dot'+(i===idx?' on':'');d.setAttribute('aria-label','Reviews page '+(i+1));(function(j){d.addEventListener('click',function(){idx=j;render()})})(i);dots.appendChild(d)}}
function render(){var pg=pages();if(idx>=pg)idx=pg-1;if(idx<0)idx=0;var card=$('.gcard',tr);var step=card?(card.getBoundingClientRect().width+18):vp.getBoundingClientRect().width;var shift=Math.min(idx*perView()*step,Math.max(0,(n*step-18)-vp.getBoundingClientRect().width));tr.style.transform='translateX('+(-shift)+'px)';if(dots)$all('.grw-dot',dots).forEach(function(d,i){d.classList.toggle('on',i===idx)})}
var pv=$('#grPrev'),nx=$('#grNext');if(pv)pv.addEventListener('click',function(){idx--;if(idx<0)idx=pages()-1;render()});if(nx)nx.addEventListener('click',function(){idx++;if(idx>=pages())idx=0;render()});
var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){buildDots();render()},150)});
buildDots();render();})();

/* ===== Complimentary inspection modal ===== */
var scrim=$('#scrim');
if(scrim){var body=$('#panelB'),fill=$('#pfill'),state={},step=0;
var STEPS=[{k:'issue',q:"What's going on with your roof?",opts:['Storm / hail damage','Active leak','Missing or damaged shingles','Old roof, need replacement','Luxury / specialty material','Just want an inspection']},{k:'address',q:'What address should we inspect?',input:1,ph:'Street address, City, TX'},{k:'urgency',q:'How urgent is it?',opts:['Emergency, active leak now','This week','Next few weeks','Just planning ahead']},{k:'insurance',q:'Is this an insurance / storm claim?',opts:['Yes, filing or considering a claim','No, paying out of pocket','Not sure, need guidance']},{k:'photo',q:'Add a roof photo? (optional)',photo:1},{k:'contact',q:'Where should we send your inspection details?',contact:1}];
function openM(seed){scrim.classList.add('open');document.body.style.overflow='hidden';state=seed?Object.assign({},seed):{};step=0;rndr()}
function close(){scrim.classList.remove('open');document.body.style.overflow=''}
function rndr(){var s=STEPS[step];fill.style.transform='scaleX('+(step/STEPS.length+0.08).toFixed(3)+')';var h='<div style="font-family:var(--fd);font-weight:600;font-size:1.3rem;margin-bottom:4px">'+s.q+'</div><div class="muted" style="font-size:.84rem;margin-bottom:15px">Step '+(step+1)+' of '+STEPS.length+'</div>';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-val="'+o+'">'+o+'</button>'});else if(s.input)h+='<div class="field"><input id="fin" placeholder="'+s.ph+'" value="'+(state[s.k]||'')+'"></div><button class="btn btn-cta btn-block" id="fnext">Continue</button>';else if(s.photo)h+='<div class="field"><input id="fphoto" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="fskip">Skip</button><button class="btn btn-cta" style="flex:1" id="fnext">Continue</button></div>';else if(s.contact)h+='<div class="field"><label>Name</label><input id="c_name" placeholder="Your name"></div><div class="field"><label>Phone</label><input id="c_phone" type="tel" placeholder="(___) ___-____"></div><div class="field"><label>Preferred contact</label><select id="c_pref"><option>Text me (fastest)</option><option>Call me</option><option>Email me</option></select></div><button class="btn btn-cta btn-block" id="fdone">Book my complimentary inspection</button><p class="muted" style="font-size:.78rem;margin-top:10px">Miss our call? We text you right back.</p>';body.innerHTML=h;$all('.opt',body).forEach(function(x){x.addEventListener('click',function(){state[s.k]=x.getAttribute('data-val');nx()})});var fn=$('#fnext',body);if(fn)fn.addEventListener('click',function(){var i=$('#fin',body);if(i){if(!i.value.trim()){i.focus();return}state[s.k]=i.value}var p=$('#fphoto',body);if(p&&p.files[0])state.photo=p.files[0].name;nx()});var sk=$('#fskip',body);if(sk)sk.addEventListener('click',nx);var fd=$('#fdone',body);if(fd)fd.addEventListener('click',function(){var nn=$('#c_name',body),p=$('#c_phone',body);if(!nn.value.trim()||!p.value.trim()){(nn.value?p:nn).focus();return}state.name=nn.value;state.phone=p.value;state.pref=$('#c_pref',body).value;fin()})}
function nx(){step++;if(step<STEPS.length)rndr();else fin()}
function fin(){fill.style.transform='scaleX(1)';body.innerHTML='<div class="success"><div class="ck"><svg class="ico" style="width:30px;height:30px" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></div><div style="font-family:var(--fd);font-weight:700;font-size:1.45rem;margin-bottom:6px">You\'re booked in, '+(state.name?state.name.split(' ')[0]:'thanks')+'!</div><p class="muted">A T Rock Roofing specialist will confirm your complimentary inspection'+(state.address?' at '+state.address:'')+'. '+(state.urgency&&state.urgency.indexOf('Emergency')>-1?'We\'ve flagged this as urgent.':'')+'</p><a class="btn btn-primary btn-block" style="margin-top:13px" href="tel:'+D.phone+'">Or call now: '+D.phoneFmt+'</a><p class="muted" style="font-size:.74rem;margin-top:9px">Demo flow, submissions are simulated.</p></div>'}
$('#panelX').addEventListener('click',close);scrim.addEventListener('click',function(e){if(e.target===scrim)close()});
window.__openM=openM;}

/* wire [data-open] triggers */
function wire(){$all('[data-open]').forEach(function(x){if(x._w)return;x._w=1;x.addEventListener('click',function(){if(!window.__openM)return;var seed={};if(x.getAttribute('data-issue'))seed.issue=x.getAttribute('data-issue');window.__openM(seed)})})}
wire();

/* ===== AI assistant ===== */
var ap=$('#aiScrim');
if(ap){var alog=$('#aiLog'),abody=$('#aiBody'),as={},ai=0;
var AI=[{ai:"Welcome to T Rock Roofing, the Rolex of Roofing. If you have storm damage I can triage it and book a complimentary inspection fast. Is there any active leaking inside right now?",opts:['Yes, actively leaking','No active leak'],k:'leak'},{ai:"Got it. Any visible hail or wind damage outside (dented gutters, material in the yard)?",opts:['Yes','No','Not sure'],k:'damage'},{ai:"Any interior damage, like ceiling stains?",opts:['Yes','No'],k:'interior'},{ai:"Do you need an emergency tarp or temporary repair?",opts:['Yes, urgent','No, just an inspection'],k:'tarp'},{ai:"What's the property address?",input:1,ph:'Street, City, TX',k:'address'},{ai:"Add a quick photo of the damage? (optional)",photo:1,k:'photo'},{ai:"Last step: your name and phone to confirm your complimentary inspection.",contact:1}];
function aOpen(){ap.classList.add('open');document.body.style.overflow='hidden';as={};ai=0;alog.innerHTML='';abody.innerHTML='';aStep()}
function aClose(){ap.classList.remove('open');document.body.style.overflow=''}
function bub(t,w){var d=document.createElement('div');d.className='bub '+w;d.textContent=t;alog.appendChild(d);alog.scrollTop=alog.scrollHeight}
function aStep(){var s=AI[ai];bub(s.ai,'ai');var h='';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-v="'+o+'">'+o+'</button>'});else if(s.input)h='<div class="field"><input id="ain" placeholder="'+s.ph+'"></div><button class="btn btn-cta btn-block" id="anext">Send</button>';else if(s.photo)h='<div class="field"><input id="aph" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="askip">Skip</button><button class="btn btn-cta" style="flex:1" id="anext">Send</button></div>';else if(s.contact)h='<div class="field"><input id="an" placeholder="Your name"></div><div class="field"><input id="ap2" type="tel" placeholder="Phone"></div><button class="btn btn-cta btn-block" id="adone">Book complimentary inspection</button>';abody.innerHTML=h;$all('.opt',abody).forEach(function(x){x.addEventListener('click',function(){bub(x.getAttribute('data-v'),'me');if(s.k)as[s.k]=x.getAttribute('data-v');aNx()})});var an=$('#anext',abody);if(an)an.addEventListener('click',function(){var i=$('#ain',abody);if(i){if(!i.value.trim())return;bub(i.value,'me');as[s.k]=i.value}var p=$('#aph',abody);if(p&&p.files[0]){as.photo=p.files[0].name;bub('Photo added','me')}aNx()});var sk=$('#askip',abody);if(sk)sk.addEventListener('click',function(){bub('Skip','me');aNx()});var ad=$('#adone',abody);if(ad)ad.addEventListener('click',function(){var nn=$('#an',abody),p=$('#ap2',abody);if(!nn.value.trim()||!p.value.trim())return;as.name=nn.value;bub(nn.value+' · '+p.value,'me');aFin()})}
function aNx(){ai++;if(ai<AI.length)setTimeout(aStep,260);else aFin()}
function aFin(){abody.innerHTML='';var urgent=(as.leak&&as.leak.indexOf('Yes')>-1)||(as.tarp&&as.tarp.indexOf('Yes')>-1);bub("You're all set"+(as.name?', '+as.name.split(' ')[0]:'')+"! I've booked your complimentary inspection"+(urgent?" and flagged it URGENT for our on-call crew, expect a fast call about emergency tarping":"")+". We'll text you to confirm, and if we miss you, we text right back.",'ai');var d=document.createElement('div');d.style.marginTop='6px';d.innerHTML='<a class="btn btn-primary btn-block" href="tel:'+D.phone+'">Call T Rock Roofing now</a><p class="muted" style="font-size:.74rem;margin-top:8px">Demo assistant, responses are scripted.</p>';abody.appendChild(d)}
var fab=$('#aiFab');if(fab)fab.addEventListener('click',aOpen);$('#aiX').addEventListener('click',aClose);ap.addEventListener('click',function(e){if(e.target===ap)aClose()});
$all('.ai-open').forEach(function(x){x.addEventListener('click',aOpen)});}
})();
