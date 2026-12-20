(function(){
'use strict';
var UI={
 tr:{nav_manifesto:'Manifesto',nav_pack:'Yavrular',nav_works:'Eserler',nav_life:'Yol',nav_gallery:'Galeri',nav_contact:'İletişim',
  cta_story:'Hikâyeyi oku',cta_works:'Eserleri gör',tag_pack:'Sekiz Yavru',h_pack:'Bir adamın bütün dünyası',
  tag_works:'Eserler',h_works:'Fırtınanın altında dimdik',tag_life:'Yol',h_life:'Adıyaman\'dan bugüne',
  tag_projects:'Üretim',h_projects:'Sanatçı, eğitmen, yazar',tag_gallery:'Galeri',h_gallery:'Anlar',
  tag_contact:'İletişim',h_contact:'Bir eser, bir kavuşma',footer:'Tüm eserler ve fotoğraflar sanatçıya aittir.',
  st_satilik:'Satılık',st_satildi:'Satıldı',st_sergide:'Sergide',ask:'Instagram\'dan sor',price_ask:'Fiyat için iletişime geçin',
  dog_default:'Misha\'nın yavrusu · Chowsky',f_all:'Tümü',f_hayat:'Hayat',f_yavrular:'Yavrular',f_sergi:'Sergi',f_atolye:'Atölye',
  wa_msg:'Merhaba Cemil Bey, sitenizdeki "{t}" eseri hakkında bilgi almak istiyorum.',wa:'WhatsApp',mail:'E-posta',ig:'Instagram',ig_dm:'Instagram\'dan mesaj at',soon:'İletişim bilgileri yakında'},
 en:{nav_manifesto:'Manifesto',nav_pack:'The Pack',nav_works:'Works',nav_life:'Journey',nav_gallery:'Gallery',nav_contact:'Contact',
  cta_story:'Read the story',cta_works:'See the works',tag_pack:'Eight Dogs',h_pack:'One man\'s entire world',
  tag_works:'Works',h_works:'Standing tall beneath the storm',tag_life:'Journey',h_life:'From Adıyaman to today',
  tag_projects:'Practice',h_projects:'Artist, educator, author',tag_gallery:'Gallery',h_gallery:'Moments',
  tag_contact:'Contact',h_contact:'One work, one reunion',footer:'All works and photographs belong to the artist.',
  st_satilik:'Available',st_satildi:'Sold',st_sergide:'On exhibit',ask:'Ask on Instagram',price_ask:'Price on request',
  dog_default:'Misha\'s puppy · Chowsky',f_all:'All',f_hayat:'Life',f_yavrular:'The pack',f_sergi:'Exhibitions',f_atolye:'Studio',
  wa_msg:'Hello Mr. Özçelik, I would like to ask about the work "{t}" on your website.',wa:'WhatsApp',mail:'Email',ig:'Instagram',ig_dm:'Message on Instagram',soon:'Contact details coming soon'}
};
var D={},lang=((navigator.language||'tr').slice(0,2)==='tr'?'tr':'en'),lbList=[],lbIdx=0,filter='all';
try{lang=localStorage.getItem('lang')||lang}catch(e){}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function imgSrc(p){return String(p||'').replace(/^\/+/,'')}
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')}
function paras(s){return String(s||'').split(/\n\s*\n/).filter(Boolean).map(function(p){return '<p>'+md(p.trim()).replace(/\n/g,'<br>')+'</p>'}).join('')}
function L(o,k){if(!o)return'';var v=o[k+'_'+lang];return v||o[k+'_tr']||o[k]||''}
function get(path){var parts=path.split('.'),o=D.site;for(var i=0;i<parts.length-1;i++)o=o&&o[parts[i]];return{o:o,k:parts[parts.length-1]}}
function igName(v){v=String(v||'').trim();if(!v)return'';var m=v.match(/instagram\.com\/([^/?#]+)/i);return (m?m[1]:v).replace(/^@/,'')}
function fmtPhone(n){return n.indexOf('90')===0&&n.length===12?'0'+n.slice(2,5)+' '+n.slice(5,8)+' '+n.slice(8,10)+' '+n.slice(10):n}
function t(k){return UI[lang][k]||k}
function load(f){return fetch('content/'+f+'?v='+Date.now(),{cache:'no-cache'}).then(function(r){return r.json()})}

function render(){
 document.documentElement.lang=lang;
 $$('.lang button').forEach(function(b){b.classList.toggle('active',b.dataset.lang===lang)});
 $$('[data-i18n]').forEach(function(el){el.textContent=t(el.dataset.i18n)});
 $$('[data-f]').forEach(function(el){var g=get(el.dataset.f);el.innerHTML=el.hasAttribute('data-plain')?esc(g.o&&g.o[g.k]):md(L(g.o,g.k))});
 var s=D.site;
 $('#heroImg').src=imgSrc(s.hero.image);
 $('#story').innerHTML=paras(L(s.manifesto,'story'));
 var m=s.manifesto;$('#soon').innerHTML=L(m,'soon_title')?'<span class="soon-tag">'+esc(L(m,'soon_tag'))+'</span><h3>'+esc(L(m,'soon_title'))+'</h3><p>'+md(L(m,'soon_text'))+'</p>':'';
 $('#principles').innerHTML=(s.manifesto.principles||[]).map(function(p){return '<li class="reveal"><h3>'+esc(L(p,'title'))+'</h3><p>'+md(L(p,'text'))+'</p></li>'}).join('');
 // pack
 $('#packCover').src=imgSrc(s.pack.cover);
 $('#dogs').innerHTML=(D.dogs.items||[]).map(function(d){
  var img=d.image?'<img src="'+esc(imgSrc(d.image))+'" alt="'+esc(d.name)+'" loading="lazy">':'<span>'+esc((d.name||'?').charAt(0))+'</span>';
  return '<li class="dog reveal"><div class="dog-img">'+img+'</div><div class="dog-body"><h3>'+esc(d.name)+'</h3><p>'+md(L(d,'text')||t('dog_default'))+'</p></div></li>'}).join('');
 var strip=[s.pack.names_image].concat(s.pack.strip||[]).filter(Boolean).slice(0,4);
 $('#strip').innerHTML=strip.map(function(src,i){return '<img src="'+esc(imgSrc(src))+'" alt="" loading="lazy" data-strip="'+i+'">'}).join('');
 $$('#strip img').forEach(function(im,i){im.onclick=function(){openLB(strip.map(function(x){return{src:imgSrc(x),cap:''}}),i)}});
 // works
 var works=D.works.items||[],wa=(s.contact.whatsapp||'').replace(/\D/g,''),mail=s.contact.email,igUser=igName(s.contact.instagram);
 $('#works').innerHTML=works.map(function(w,i){
  var title=L(w,'title'),st=w.status||'satilik',link='';
  if(st!=='satildi'){
   var msg=t('wa_msg').replace('{t}',title);
   if(igUser)link='<a class="ask" target="_blank" rel="noopener" href="https://ig.me/m/'+encodeURIComponent(igUser)+'">'+t('ask')+'</a>';
   else if(wa)link='<a class="ask" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent(msg)+'">'+t('ask')+'</a>';
   else if(mail)link='<a class="ask" href="mailto:'+esc(mail)+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(msg)+'">'+t('ask')+'</a>';
   else link='<a class="ask" href="#iletisim">'+t('ask')+'</a>';
  }
  var meta=[L(w,'technique'),w.size,w.year].filter(Boolean).map(esc).join(' · ');
  return '<article class="work reveal"><div class="work-img" data-i="'+i+'"><img src="'+esc(imgSrc(w.image))+'" alt="'+esc(title)+'" loading="lazy"></div>'+
   '<div class="work-meta"><h3>'+esc(title)+'</h3><span class="tech">'+meta+'</span>'+(L(w,'note')?'<p class="tech">'+md(L(w,'note'))+'</p>':'')+
   '<div class="work-foot"><span class="pill '+st+'">'+t('st_'+st)+'</span>'+link+'</div></div></article>'}).join('');
 $$('#works .work-img').forEach(function(el){el.onclick=function(){openLB(works.map(function(w){return{src:imgSrc(w.image),cap:[L(w,'title'),L(w,'technique'),w.size].filter(Boolean).join(' · ')}}),+el.dataset.i)}});
 // timeline & projects
 $('#timeline').innerHTML=(s.timeline||[]).map(function(x){return '<li class="reveal"><h3>'+esc(L(x,'title'))+'</h3><p>'+md(L(x,'text'))+'</p></li>'}).join('');
 $('#projects').innerHTML=(s.projects||[]).map(function(x){return '<div class="project reveal"><h3>'+esc(L(x,'title'))+'</h3><p>'+md(L(x,'text'))+'</p></div>'}).join('');
 renderGallery();
 // contact
 var c=s.contact,links=[];
 var igU=igName(c.instagram);
 if(igU)links.push('<a class="primary" target="_blank" rel="noopener" href="https://ig.me/m/'+encodeURIComponent(igU)+'">'+t('ig_dm')+' · @'+esc(igU)+'</a>');
 if(wa)links.push('<a target="_blank" rel="noopener" href="https://wa.me/'+wa+'">'+t('wa')+' · '+esc(fmtPhone(wa))+'</a>');
 if(c.email)links.push('<a href="mailto:'+esc(c.email)+'">'+esc(c.email)+'</a>');
 $('#contactLinks').innerHTML=links.length?links.join(''):'<span class="soon">'+t('soon')+'</span>';
 observe();
}
function renderGallery(){
 var items=D.gallery.items||[],cats=['all'];
 items.forEach(function(g){if(g.category&&cats.indexOf(g.category)<0)cats.push(g.category)});
 $('#filters').innerHTML=cats.map(function(c){return '<button data-c="'+c+'" class="'+(c===filter?'active':'')+'">'+t('f_'+c)+'</button>'}).join('');
 $$('#filters button').forEach(function(b){b.onclick=function(){filter=b.dataset.c;renderGallery()}});
 var shown=items.filter(function(g){return filter==='all'||g.category===filter});
 $('#gallery').innerHTML=shown.map(function(g,i){var cap=L(g,'caption');return '<figure data-i="'+i+'"><img src="'+esc(imgSrc(g.image))+'" alt="'+esc(cap)+'" loading="lazy">'+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+'</figure>'}).join('');
 $$('#gallery figure').forEach(function(f){f.onclick=function(){openLB(shown.map(function(g){return{src:imgSrc(g.image),cap:L(g,'caption')}}),+f.dataset.i)}});
}
// lightbox
function openLB(list,i){lbList=list;lbIdx=i;showLB();$('#lightbox').hidden=false;document.body.style.overflow='hidden'}
function showLB(){var it=lbList[lbIdx];$('#lbImg').src=it.src;$('#lbCap').textContent=it.cap||''}
function closeLB(){$('#lightbox').hidden=true;document.body.style.overflow=''}
function step(d){lbIdx=(lbIdx+d+lbList.length)%lbList.length;showLB()}
$('.lb-close').onclick=closeLB;$('.lb-prev').onclick=function(){step(-1)};$('.lb-next').onclick=function(){step(1)};
$('#lightbox').onclick=function(e){if(e.target.id==='lightbox')closeLB()};
document.addEventListener('keydown',function(e){if($('#lightbox').hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
// reveal
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -60px 0px'}):null;
function observe(){$$('.reveal:not(.in)').forEach(function(el){io?io.observe(el):el.classList.add('in')})}
// chrome
$$('.lang button').forEach(function(b){b.onclick=function(){lang=b.dataset.lang;try{localStorage.setItem('lang',lang)}catch(e){}render()}});
$('#burger').onclick=function(){$('#nav').classList.toggle('open')};
$$('#nav a').forEach(function(a){a.onclick=function(){$('#nav').classList.remove('open')}});
window.addEventListener('scroll',function(){$('.topbar').classList.toggle('scrolled',scrollY>40)},{passive:true});
$('#year').textContent=new Date().getFullYear();
function fallback(){if(window.SITE_DATA){D=window.SITE_DATA;render()}else{document.body.insertAdjacentHTML('afterbegin','<p style="padding:100px 20px;text-align:center">İçerik yüklenemedi.</p>')}}
if(location.protocol==='file:'){fallback()}else{
Promise.all([load('site.json'),load('works.json'),load('dogs.json'),load('gallery.json')]).then(function(r){
 D={site:r[0],works:r[1],dogs:r[2],gallery:r[3]};render();
}).catch(function(e){console.error(e);fallback()})}
})();
