const META={"/": ["Gen-Z Astrologer: हिंदी कुंडली, राशिफल, पंचांग", "हिंदी में free कुंडली, आज का राशिफल, पंचांग, मुहूर्त और कुंडली मिलान।"], "/kundli": ["Free कुंडली हिंदी में | Gen-Z Astrologer", "जन्म तारीख, समय और जगह से free हिंदी कुंडली, दशा, वर्ग कुंडली और KP देखें।"], "/kundli-milan": ["कुंडली मिलान (36 गुण) Free | Gen-Z Astrologer", "दो लोगों की जन्म तारीख और समय से अष्टकूट गुण मिलान हिंदी में देखें।"], "/sade-sati-mangal-dosh": ["साढ़ेसाती और मांगलिक दोष जाँच | Gen-Z Astrologer", "Free में जाँचें कि आप मांगलिक हैं या नहीं और साढ़ेसाती चल रही है या नहीं।"], "/rashifal": ["आज का राशिफल और 2027 राशिफल | Gen-Z Astrologer", "चंद्र राशि से दैनिक, साप्ताहिक, मासिक और वार्षिक राशिफल हिंदी में।"], "/panchang": ["आज का पंचांग और मुहूर्त | Gen-Z Astrologer", "अपने शहर की तिथि, नक्षत्र, राहुकाल, सूर्योदय और शुभ मुहूर्त देखें।"], "/ank-jyotish": ["अंक ज्योतिष: मूलांक और भाग्यांक | Gen-Z Astrologer", "जन्म तारीख से अपना मूलांक और भाग्यांक हिंदी में जानें।"], "/upay": ["नवग्रह उपाय | Gen-Z Astrologer", "नौ ग्रहों के सरल पारंपरिक उपाय हिंदी में।"], "/rashifal/mesh": ["मेष राशिफल 2027 | Aries Rashifal in Hindi", "मेष राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/vrishabh": ["वृषभ राशिफल 2027 | Taurus Rashifal in Hindi", "वृषभ राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/mithun": ["मिथुन राशिफल 2027 | Gemini Rashifal in Hindi", "मिथुन राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/kark": ["कर्क राशिफल 2027 | Cancer Rashifal in Hindi", "कर्क राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/singh": ["सिंह राशिफल 2027 | Leo Rashifal in Hindi", "सिंह राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/kanya": ["कन्या राशिफल 2027 | Virgo Rashifal in Hindi", "कन्या राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/tula": ["तुला राशिफल 2027 | Libra Rashifal in Hindi", "तुला राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/vrishchik": ["वृश्चिक राशिफल 2027 | Scorpio Rashifal in Hindi", "वृश्चिक राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/dhanu": ["धनु राशिफल 2027 | Sagittarius Rashifal in Hindi", "धनु राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/makar": ["मकर राशिफल 2027 | Capricorn Rashifal in Hindi", "मकर राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/kumbh": ["कुंभ राशिफल 2027 | Aquarius Rashifal in Hindi", "कुंभ राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"], "/rashifal/meen": ["मीन राशिफल 2027 | Pisces Rashifal in Hindi", "मीन राशि का आज, इस सप्ताह, महीने और 2027 का राशिफल, उपाय के साथ।"]},SLUG=["mesh", "vrishabh", "mithun", "kark", "singh", "kanya", "tula", "vrishchik", "dhanu", "makar", "kumbh", "meen"],RINTRO=["मेष (Aries) राशि का स्वामी मंगल है। इस राशि के लोग परंपरा में साहसी और तेज़ माने जाते हैं।", "वृषभ (Taurus) राशि का स्वामी शुक्र है। इस राशि के लोग परंपरा में धैर्यवान और स्थिर माने जाते हैं।", "मिथुन (Gemini) राशि का स्वामी बुध है। इस राशि के लोग परंपरा में जिज्ञासु और बातूनी माने जाते हैं।", "कर्क (Cancer) राशि का स्वामी चंद्र है। इस राशि के लोग परंपरा में भावुक और ख़याल रखने वाले माने जाते हैं।", "सिंह (Leo) राशि का स्वामी सूर्य है। इस राशि के लोग परंपरा में आत्मविश्वासी नेता माने जाते हैं।", "कन्या (Virgo) राशि का स्वामी बुध है। इस राशि के लोग परंपरा में बारीकी पसंद और व्यावहारिक माने जाते हैं।", "तुला (Libra) राशि का स्वामी शुक्र है। इस राशि के लोग परंपरा में संतुलित और मिलनसार माने जाते हैं।", "वृश्चिक (Scorpio) राशि का स्वामी मंगल है। इस राशि के लोग परंपरा में गहरे और एकाग्र माने जाते हैं।", "धनु (Sagittarius) राशि का स्वामी गुरु है। इस राशि के लोग परंपरा में आज़ाद और आशावादी माने जाते हैं।", "मकर (Capricorn) राशि का स्वामी शनि है। इस राशि के लोग परंपरा में मेहनती और अनुशासित माने जाते हैं।", "कुंभ (Aquarius) राशि का स्वामी शनि है। इस राशि के लोग परंपरा में नई सोच वाले माने जाते हैं।", "मीन (Pisces) राशि का स्वामी गुरु है। इस राशि के लोग परंपरा में कल्पनाशील और दयालु माने जाते हैं।"];
/* ===== नए features ===== */
const BASE_URL='https://gen-z-astrologer.vercel.app';
/* routing: हर section का अपना URL */
const PATHS={'':'home',panchang:'panchang',kundli:'kundli',rashifal:'fal','ank-jyotish':'ank',upay:'upay','kundli-milan':'milan','sade-sati-mangal-dosh':'dosh'};
const HASH={home:'/',panchang:'/panchang',kundli:'/kundli',fal:'/rashifal',ank:'/ank-jyotish',upay:'/upay'};
function route(){if(HASH[location.hash.slice(1)])history.replaceState(null,'',HASH[location.hash.slice(1)]);
const[a='',slug]=location.pathname.replace(/\.html$/,'').split('/').filter(Boolean),h=PATHS[a=='index'?'':a]||'home';
document.querySelectorAll('.pg').forEach(p=>p.classList.toggle('on',p.id=='p-'+h));
document.querySelectorAll('nav a').forEach(x=>x.className=x.getAttribute('href')==HASH[h]?'on':'');
document.querySelector('main').scrollTop=0;
const key=location.pathname.replace(/\.html$/,'').replace(/\/(index)?$/,'')||'/',m=META[key];if(m)document.title=m[0];
const si=SLUG.indexOf(slug);$('ri').textContent=h=='fal'&&si>=0?RINTRO[si]:'';
if(h=='fal'){if(si>=0){$('fr').value=si;per=3}try{fal()}catch(e){$('fo').textContent='राशिफल लोड नहीं हुआ।'}}
if(h=='panchang')mrun();if(h=='home'){festivals();lucky()}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();history.pushState(null,'',a.getAttribute('href'));route()});
addEventListener('popstate',route);addEventListener('hashchange',route);

async function shareText(text,path,out){const url=BASE_URL+path;
if(navigator.share){try{await navigator.share({text,url});return}catch(e){if(e.name=='AbortError')return}}
try{await navigator.clipboard.writeText(text+'\n'+url);out.textContent='✅ Copy हो गया, WhatsApp पर paste करें।'}catch(e){out.textContent=text+' '+url}}

/* profile: सिर्फ़ इसी phone पर */
const getMe=()=>{try{return JSON.parse(localStorage.getItem('gz-me'))}catch(e){return null}};
function fill(){const me=getMe();$('forget').hidden=!me;if(!me)return;$('n').value=me.n;$('d').value=me.d;$('t').value=me.t;if(CITY[me.c])$('c').value=me.c;
for(const[i,v]of[['ad',me.d],['m1n',me.n],['m1d',me.d],['m1t',me.t],['sd',me.d],['st',me.t]])if(!$(i).value)$(i).value=v;if(CITY[me.c])$('sc').value=me.c;$('ad').onchange()}
$('f').addEventListener('submit',()=>{try{localStorage.setItem('gz-me',JSON.stringify({n:$('n').value.trim(),d:$('d').value,t:$('t').value,c:$('c').value}))}catch(e){}$('forget').hidden=false;$('pdf').hidden=false;lucky()});
$('forget').onclick=()=>{try{localStorage.removeItem('gz-me')}catch(e){}location.reload()};
const born=(d,t)=>new Date(d+'T'+t+':00+05:30');

/* आज का lucky रंग और अंक */
function lucky(){const ds=today(),me=getMe(),wd=new Date(ds+'T12:00:00Z').getUTCDay();let r=null;
if(me)try{r=Math.floor(lon('Moon',born(me.d,me.t))/30)}catch(e){}
const sum=[...ds.replaceAll('-','')].reduce((a,c)=>a+ +c,0)+(r==null?0:r+1),num=(sum-1)%9+1,col=w('केसरिया / लाल,सफ़ेद,लाल,हरा,पीला,गुलाबी,नीला')[wd];
$('lk').innerHTML=`<p><b>रंग:</b> ${col} &nbsp; <b>अंक:</b> ${num}</p><small>${r==null?'कुंडली बनाएँ तो अंक आपकी राशि से जुड़ेगा।':'आपकी चंद्र राशि: '+RA[r]}</small>`;
$('lks').onclick=()=>shareText(`आज मेरा lucky रंग ${col} और अंक ${num} ✨ आपका क्या है?`,'/',$('lkm'))}

/* राशिफल share */
$('fs').onclick=()=>{const r=+$('fr').value;shareText(`${RA[r]} ${PER[per]} का राशिफल देखें 🌠`,'/rashifal/'+SLUG[r],$('fsm'))};

/* PDF */
$('pdf').onclick=()=>{document.querySelectorAll('#pg details').forEach(x=>x.open=true);window.print()};

/* कुंडली मिलान: अष्टकूट. r=राशि(0-11), n=नक्षत्र(0-26), b=वर, g=वधू */
const YONI=[0,1,2,3,3,4,5,2,5,6,6,7,8,9,8,9,10,10,4,11,12,11,13,0,13,7,1];
const YM=['42232221013321','24332222312320','23421213312031','33242111122202','22124212210211','22212402213321','22111042222212','12312224303221','03312223412221','11121120141121','32220323214221','33022322212432','22301212222342','10121121111224'];
const GANA=[0,1,2,1,0,1,0,0,2,2,1,1,0,2,0,2,0,2,2,1,1,0,2,2,1,1,0];
const GM=[[6,5,1],[6,6,0],[1,0,6]]; /* [वधू][वर] */
const FR=[[1,4,2],[0,3],[0,1,4],[0,5],[0,1,2],[3,6],[3,5]],EN=[[5,6],[],[3],[1],[3,5],[0,1],[0,1,2]];
const VASH=[[2,1,1,0,1],[1,2,.5,0,1],[1,.5,2,1,1],[0,0,1,2,0],[1,1,1,0,2]];
const vg=l=>{const s=Math.floor(l/30),h=l%30<15;return s==8?(h?1:0):s==9?(h?0:2):[0,0,1,2,3,1,1,4,0,0,1,2][s]};
function milan(lb,lg_){const P=[lb,lg_].map(l=>({l,r:Math.floor(l/30),n:Math.floor(l*.075)})),[b,g]=P,vr=r=>[3,2,1,4][r%4];
const tara=(x,y)=>[3,5,7].includes(((y-x+27)%27+1)%9)?0:1.5;
const rel=(x,y)=>FR[x].includes(y)?2:EN[x].includes(y)?0:1,lb_=LORD[b.r],lg2=LORD[g.r];
let maitri=5;if(lb_!=lg2){const k=[rel(lb_,lg2),rel(lg2,lb_)].sort().join('');maitri={'22':5,'12':4,'11':3,'02':1,'01':.5,'00':0}[k]}
const nadi=n=>[0,1,2,2,1,0][n%6],diff=(g.r-b.r+12)%12;
return[['वर्ण',vr(b.r)>=vr(g.r)?1:0,1],['वश्य',VASH[vg(g.l)][vg(b.l)],2],['तारा',tara(g.n,b.n)+tara(b.n,g.n),3],['योनि',+YM[YONI[g.n]][YONI[b.n]],4],['ग्रह मैत्री',maitri,5],['गण',GM[GANA[g.n]][GANA[b.n]],6],['भकूट',[1,11,4,8,5,7].includes(diff)?0:7,7],['नाड़ी',nadi(b.n)==nadi(g.n)?0:8,8]]}
$('mf').onsubmit=e=>{e.preventDefault();try{const L=[1,2].map(i=>lon('Moon',born($('m'+i+'d').value,$('m'+i+'t').value))),k=milan(...L),total=k.reduce((a,x)=>a+x[1],0);
const who=[1,2].map(i=>$('m'+i+'n').value.trim());
$('mr').innerHTML=box(`${total} / 36 गुण`,`<div class="bar"><i style="width:${total/36*100}%"></i></div><p>${total>=25?'बहुत अच्छा मेल माना जाता है।':total>=18?'ठीक-ठाक मेल माना जाता है (18 से ऊपर)।':'18 से कम गुण। पूरी कुंडली किसी जानकार से मिलवाएँ।'}</p><p id="mw"></p>`+table(['कूट','मिले','कुल'],k)+'<small>परंपराओं में नियम और दोष के अपवाद अलग-अलग होते हैं। विवाह का फ़ैसला सिर्फ़ इस score से न करें।</small>')+'<button type="button" class="go" id="ms">📤 Score share करें</button><p id="msm"></p>';
$('mw').textContent=who.join(' + ');$('ms').onclick=()=>shareText(`${who.join(' + ')}: ${total}/36 गुण मिले 💫 अपना score देखो`,'/kundli-milan',$('msm'))}catch(x){$('mr').textContent='मिलान नहीं हो पाया। इंटरनेट देखकर दोबारा कोशिश करें।'}};

/* साढ़ेसाती और मांगलिक जाँच */
$('sf').onsubmit=e=>{e.preventDefault();try{const d=born($('sd').value,$('st').value),[la,lo]=CITY[$('sc').value],mars=Math.floor(lon('Mars',d)/30),mo=Math.floor(lon('Moon',d)/30);
const lg=Math.floor(mod(cusps(mod(Astronomy.SiderealTime(d)*15+lo),23.4393-.013*T(d),la)[0]-ay(d))/30);
const mg=s=>[0,3,6,7,11].includes((mars-s+12)%12),sd=(pos(new Date())[6]-mo+12)%12,i=[11,0,1].indexOf(sd);
$('sr').innerHTML=box('मांगलिक जाँच',`<p><b>लग्न से:</b> ${mg(lg)?'मांगलिक':'मांगलिक नहीं'}<br><b>चंद्र से:</b> ${mg(mo)?'मांगलिक':'मांगलिक नहीं'}</p><small>1, 4, 7, 8, 12वें भाव के मंगल से गणना। कई अपवाद होते हैं।</small>`)+box('साढ़ेसाती (आज)',`<p>चंद्र राशि ${RA[mo]}: ${i>=0?'साढ़ेसाती चल रही है, '+['पहला','दूसरा','तीसरा'][i]+' चरण।':sd==3||sd==7?'साढ़ेसाती नहीं, पर शनि की ढैय्या चल रही है।':'अभी साढ़ेसाती नहीं है।'}</p>`)}catch(x){$('sr').textContent='जाँच नहीं हो पाई। इंटरनेट देखकर दोबारा कोशिश करें।'}};

fill();route();
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});

/* पंचांग card: download / share */
{const bar=document.createElement('div');bar.innerHTML='<button type="button" class="go" id="pks">📤 पंचांग card share करें</button><button type="button" id="pkd">⬇️ पंचांग card download करें</button><p id="pkm" aria-live="polite"></p>';$('pan').after(bar);
let logo=null;const sv=document.querySelector('.logo svg').cloneNode(true);sv.setAttribute('width',400);sv.setAttribute('height',400);const im=new Image();im.onload=()=>logo=im;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(sv));
if(document.fonts)['600 40px Mukta','800 60px Mukta','400 60px "Tiro Devanagari Hindi"'].forEach(f=>document.fonts.load(f,'कखग Gen').catch(()=>{}));
function card(){const rows=[...document.querySelectorAll('#pan tr')].slice(1).map(r=>[...r.cells].map(c=>c.textContent));if(!rows.length)return null;
const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const x=cv.getContext('2d'),SER='"Tiro Devanagari Hindi",Mukta,serif',GOLD='#f3d29a',CREAM='#fff6ea';
const g=x.createLinearGradient(0,0,0,1920);[[0,'#120a2e'],[.45,'#2c1654'],[.75,'#5a2a6e'],[1,'#b65f7a']].forEach(([p,c])=>g.addColorStop(p,c));x.fillStyle=g;x.fillRect(0,0,1080,1920);
x.strokeStyle='rgba(243,210,154,.7)';x.lineWidth=3;x.strokeRect(36,36,1008,1848);
const tx=(s,X,y,f,c,al='center',max=900)=>{x.font=f;x.fillStyle=c;x.textAlign=al;x.fillText(s,X,y,max)};
if(logo)x.drawImage(logo,440,80,200,200);
tx('Gen-Z Astrologer',540,360,'800 64px Mukta,sans-serif',GOLD);
tx($('pd').value==today()?'आज का पंचांग':'पंचांग',540,470,'400 84px '+SER,CREAM);
tx(new Date($('pd').value+'T12:00:00+05:30').toLocaleDateString('hi-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'})+' • '+$('pc').value,540,550,'600 40px Mukta,sans-serif','#e9dcf7');
x.fillStyle='rgba(255,255,255,.09)';x.fillRect(80,610,920,rows.length*112+40);
rows.forEach(([a,b],i)=>{const y=705+i*112;tx(a,130,y,'600 40px Mukta,sans-serif',GOLD,'left',260);tx(b,950,y,'400 46px '+SER,CREAM,'right',560);if(i<rows.length-1){x.fillStyle='rgba(243,210,154,.25)';x.fillRect(120,y+36,840,2)}});
tx('अपने शहर का पंचांग देखें',540,1710,'400 48px '+SER,CREAM);
tx(BASE_URL.split('//')[1]+'/panchang',540,1780,'600 36px Mukta,sans-serif',CREAM);
tx('© '+today().slice(0,4)+' Lakshya Acharya',540,1840,'600 28px Mukta,sans-serif','#e9dcf7');
return cv.toDataURL('image/png')}
const save=png=>{const a=document.createElement('a');a.href=png;a.download='genz-panchang-'+$('pd').value+'.png';document.body.append(a);a.click();a.remove()};
$('pkd').onclick=()=>{const p=card();if(p){save(p);$('pkm').textContent='✅ Card download हो रहा है।'}else $('pkm').textContent='पहले पंचांग लोड होने दें।'};
$('pks').onclick=async()=>{const p=card();if(!p){$('pkm').textContent='पहले पंचांग लोड होने दें।';return}
const u=Uint8Array.from(atob(p.split(',')[1]),c=>c.charCodeAt(0)),f=new File([u],'genz-panchang.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:'पंचांग ✨ '+BASE_URL+'/panchang'});return}catch(e){if(e.name=='AbortError')return}}
save(p);$('pkm').textContent='सीधे share नहीं हुआ, card download कर दिया है।'}}
