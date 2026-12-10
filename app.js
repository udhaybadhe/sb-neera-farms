'use strict';
const c=window.SB_CONFIG;
const translations={
  "t0": {
    "en": "Menu",
    "te": "మెనూ"
  },
  "t1": {
    "en": "Our farm",
    "te": "మా వ్యవసాయ క్షేత్రం"
  },
  "t2": {
    "en": "Eetha Neera",
    "te": "ఈత నీరా"
  },
  "t3": {
    "en": "Gallery",
    "te": "చిత్రమాలిక"
  },
  "t4": {
    "en": "Contact",
    "te": "సంప్రదించండి"
  },
  "t5": {
    "en": "WhatsApp",
    "te": "వాట్సాప్"
  },
  "t6": {
    "en": "NACHARAM • TELANGANA",
    "te": "నాచారం • తెలంగాణ"
  },
  "t7": {
    "en": "Enquire on WhatsApp ↗",
    "te": "వాట్సాప్‌లో అడగండి ↗"
  },
  "t8": {
    "en": "OUR ROOTS",
    "te": "మా నేపథ్యం"
  },
  "t9": {
    "en": "From our farm",
    "te": "మా వ్యవసాయ క్షేత్రం నుండి"
  },
  "t10": {
    "en": "OUR PRODUCT",
    "te": "మా ఉత్పత్తి"
  },
  "t11": {
    "en": "Wild date palm nectar.",
    "te": "ఈత చెట్టు నుండి సేకరించే నీరా."
  },
  "t12": {
    "en": "Product enquiry ↗",
    "te": "ఉత్పత్తి వివరాలు ↗"
  },
  "t13": {
    "en": "A CLOSER LOOK",
    "te": "మరింత తెలుసుకోండి"
  },
  "t14": {
    "en": "Life at SB Neera Farms",
    "te": "ఎస్‌బీ నీరా ఫార్మ్స్‌లో విశేషాలు"
  },
  "t15": {
    "en": "LET'S CONNECT",
    "te": "మమ్మల్ని సంప్రదించండి"
  },
  "t16": {
    "en": "Grow with us.",
    "te": "మాతో కలిసి ఎదగండి."
  },
  "t17": {
    "en": "View location ↗",
    "te": "స్థానం చూడండి ↗"
  },
  "t18": {
    "en": "Send an enquiry",
    "te": "మీ విచారణ పంపండి"
  },
  "t19": {
    "en": "Product availability",
    "te": "ఉత్పత్తి లభ్యత"
  },
  "t20": {
    "en": "Wholesale / distribution",
    "te": "టోకు విక్రయాలు / పంపిణీ"
  },
  "t21": {
    "en": "General enquiry",
    "te": "సాధారణ విచారణ"
  },
  "t22": {
    "en": "Continue to WhatsApp ↗",
    "te": "వాట్సాప్‌కు వెళ్లండి ↗"
  },
  "t23": {
    "en": "WhatsApp ↗",
    "te": "వాట్సాప్ ↗"
  },
  "label0": {
    "en": "Your name",
    "te": "మీ పేరు"
  },
  "label1": {
    "en": "Enquiry type",
    "te": "విచారణ రకం"
  },
  "label2": {
    "en": "Message",
    "te": "సందేశం"
  },
  "photo0": {
    "en": "Main banner photograph",
    "te": "ప్రధాన చిత్రం"
  },
  "photo1": {
    "en": "Your farm photograph",
    "te": "మీ వ్యవసాయ క్షేత్రం చిత్రం"
  },
  "photo2": {
    "en": "Your product photograph",
    "te": "మీ ఉత్పత్తి చిత్రం"
  },
  "photo3": {
    "en": "Collection process",
    "te": "నీరా సేకరణ విధానం"
  },
  "photo4": {
    "en": "Eetha palm trees",
    "te": "ఈత చెట్లు"
  },
  "photo5": {
    "en": "Farm gallery",
    "te": "క్షేత్ర చిత్రాలు"
  }
};
Object.assign(translations, {skip:{en:'Skip to content',te:'ప్రధాన విషయానికి వెళ్లండి'},r1:{en:'Wild date palm nectar',te:'ఈత చెట్టు నీరా'},r2:{en:'Nacharam, Telangana',te:'నాచారం, తెలంగాణ'},r3:{en:'Wholesale enquiries',te:'టోకు విక్రయాల వివరాలు'},wholesaleButton:{en:'Wholesale enquiry',te:'టోకు విక్రయాల వివరాలు'},quantity:{en:'Quantity / requirements',te:'పరిమాణం / అవసరాలు'},close:{en:'Close',te:'మూసివేయండి'},prev:{en:'Previous',te:'మునుపటి చిత్రం'},next:{en:'Next',te:'తదుపరి చిత్రం'}});
let lang='en';
try { if(localStorage.getItem('sb-language')==='te') lang='te'; } catch(e) {}
const status=document.getElementById('status');
const copy={en:{general:'Hi SB Neera Farms, I would like to know more about Eetha Neera.',product:'Hi SB Neera Farms, please share Eetha Neera price and availability.',missing:'WhatsApp contact is not configured yet.',name:'Name',type:'Enquiry',message:'Message',chat:'Chat on WhatsApp'},te:{general:'నమస్కారం ఎస్‌బీ నీరా ఫార్మ్స్, ఈత నీరా గురించి మరిన్ని వివరాలు తెలుసుకోవాలనుకుంటున్నాను.',product:'నమస్కారం, ఈత నీరా ధర మరియు లభ్యత వివరాలు తెలియజేయండి.',missing:'వాట్సాప్ నంబర్ ఇంకా అందుబాటులో లేదు.',name:'పేరు',type:'విచారణ',message:'సందేశం',chat:'వాట్సాప్‌లో మాట్లాడండి'}};
copy.en.wholesale='Hi SB Neera Farms, I am interested in wholesale Eetha Neera. Please share details.'; copy.te.wholesale='నమస్కారం, ఈత నీరా టోకు విక్రయాల వివరాలు తెలియజేయండి.';
function setLanguage(next){
 lang=next==='te'?'te':'en'; document.documentElement.lang=lang;
 document.title=lang==='te'?'ఎస్‌బీ నీరా ఫార్మ్స్ | ఈత నీరా':'SB Neera Farms | Eetha Neera';
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=translations[el.dataset.i18n][lang];});
 document.querySelectorAll('[data-content]').forEach(el=>{const k=el.dataset.content;el.textContent=(lang==='te'?c.te[k]:c[k])||'';});
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 document.querySelectorAll('[data-photo] img').forEach(img=>{img.alt=translations['photo'+img.parentElement.dataset.photo][lang];img.parentElement.setAttribute('aria-label',img.alt);});
 document.querySelector('.floating').setAttribute('aria-label',copy[lang].chat);
 if(status.textContent) status.textContent=copy[lang].missing;
 try{localStorage.setItem('sb-language',lang);}catch(e){}
}
function whatsapp(message){const number=String(c.whatsapp||'').replace(/\D/g,'');if(!/^[1-9]\d{7,14}$/.test(number)){status.textContent=copy[lang].missing;document.getElementById('contact').scrollIntoView();return;}window.open('https://wa.me/'+number+'?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>setLanguage(el.dataset.lang)));
document.querySelectorAll('[data-photo]').forEach(el=>{const i=Number(el.dataset.photo),img=new Image();img.onload=()=>{img.alt=translations['photo'+i][lang];el.replaceChildren(img);el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',img.alt);el.addEventListener('click',()=>showPhoto(i));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPhoto(i);}});};img.src='images/'+c.images[i];});
document.querySelectorAll('.wa').forEach(el=>el.addEventListener('click',()=>whatsapp(copy[lang][el.dataset.message])));
document.getElementById('enquiry').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget),t=copy[lang];whatsapp(`${t.general}\n${t.name}: ${f.get('name')}\n${t.type}: ${translations[f.get('type')][lang]}\n${translations.quantity[lang]}: ${f.get('quantity')}\n${t.message}: ${f.get('message')}`);});
document.getElementById('map').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(c.location);
if(c.email){const a=document.createElement('a');a.href='mailto:'+c.email;a.textContent=c.email;document.getElementById('email').append(a);}
const menu=document.getElementById('menu'),links=document.getElementById('links');menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');}});document.getElementById('year').textContent=new Date().getFullYear();setLanguage(lang);

const viewer=document.getElementById('viewer');let currentPhoto=0;
function availablePhotos(){return [...document.querySelectorAll('[data-photo] img')].map(img=>Number(img.parentElement.dataset.photo));}
function showPhoto(i){currentPhoto=i;const source=document.querySelector(`[data-photo="${i}"] img`);if(!source)return;const image=document.getElementById('viewerImage');image.src=source.src;image.alt=source.alt;document.getElementById('viewerCaption').textContent=source.alt;if(!viewer.open)viewer.showModal();}
function movePhoto(step){const items=availablePhotos();if(items.length)showPhoto(items[(items.indexOf(currentPhoto)+step+items.length)%items.length]);}
document.getElementById('closeViewer').onclick=()=>viewer.close();document.getElementById('prevPhoto').onclick=()=>movePhoto(-1);document.getElementById('nextPhoto').onclick=()=>movePhoto(1);viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')movePhoto(-1);if(e.key==='ArrowRight')movePhoto(1);});viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
