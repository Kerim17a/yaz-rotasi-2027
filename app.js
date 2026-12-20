"use strict";
const assetPath=path=>window.localFiles?.[path]||path;
const $=s=>document.querySelector(s);
const svgs={
 hotel:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1m4 0h1m-6 4h1m4 0h1M10 21v-5h4v5M3 21h18"/>',
 compare:'<rect x="3" y="4" width="7" height="16" rx="1.7"/><rect x="14" y="4" width="7" height="16" rx="1.7"/>',
 calc:'<rect x="4.5" y="2" width="15" height="20" rx="2.5"/><path d="M8.5 6h7M9 11h.1m5.9 0h.1M9 15h.1m5.9 0h.1M9 18.5h.1m5.9 0h.1"/>',
 book:'<path d="M12 6C9 4 5 3.6 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 heart:'<path d="M20.7 5.6a5.5 5.5 0 0 0-7.8 0L12 6.5l-.9-.9a5.5 5.5 0 0 0-7.8 7.8l7.8 7.1a1.3 1.3 0 0 0 1.8 0l7.8-7.1a5.5 5.5 0 0 0 0-7.8Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
 pin:'<path d="M20 10c0 5.3-8 12-8 12S4 15.3 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 filter:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
 grid:'<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><rect x="14" y="14" width="6.5" height="6.5" rx="1"/>',
 list:'<path d="M8.5 5H21M8.5 12H21M8.5 19H21M3 5h.8M3 12h.8M3 19h.8"/>',
 down:'<path d="m6 9 6 6 6-6"/>',next:'<path d="m9 6 6 6-6 6"/>',sort:'<path d="m3.5 7.5 4-4 4 4M7.5 4v16m5-4 4 4 4-4m-4 4V4"/>',
 money:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.1"/><path d="M5.8 12h.1m12.2 0h.1"/>',
 wallet:'<path d="M20 8V6a1.5 1.5 0 0 0-1.7-1.5L6 6M3 8a2 2 0 0 1 2-2L16 3M3 8a2 2 0 0 0 2 1h15a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3z"/><path d="M21 13h-4.5a2 2 0 0 0 0 4H21"/>',
 house:'<path d="m2.5 11 8-7.5q1.5-1.3 3 0l8 7.5M5 9v10q0 2 2 2h10q2 0 2-2V9M10 21v-7h4v7"/>',
 clock:'<circle cx="12" cy="12" r="9.6"/><path d="M12 6v6l4 2"/>',
 bed:'<path d="M3 20V6m0 10h18v4m0-4v-4q0-2-2-2h-8v6M3 12h8"/><circle cx="7" cy="9.5" r="2.3"/>',
 bag:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4q2 0 2 2v2M2 12q10 4 20 0M12 12v4"/>',
 wave:'<path d="M2 6q2-2 5 0t5 0 5 0 5 0M2 12q2-2 5 0t5 0 5 0 5 0M2 18q2-2 5 0t5 0 5 0 5 0"/>',
 star:'<path d="m12 2 3 6.5 7 1-5.1 5 1.2 7-6.1-3.4-6.1 3.4 1.2-7-5.1-5 7-1z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m10 8h-2M12 22v-2M2 12h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"/>',
 meal:'<path d="M4 3v6q0 3 3 3t3-3V3M7 3v18m12 0V3c-5 2-5 8-5 11h5"/>',
 info:'<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5m0-9h.01"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
 file:'<path d="M5 4q0-2 2-2h7l5 5v13q0 2-2 2H7q-2 0-2-2zM14 2v6h5M9 12h6m-6 4h5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',plus:'<path d="M5 12h14M12 5v14"/>',
 people:'<circle cx="9" cy="7" r="3.7"/><path d="M2 21v-2q0-5 7-5t7 5v2M16 3.5a3.7 3.7 0 0 1 0 7.1M18 14q4 1 4 5v2"/>',
 warn:'<path d="M10.5 4q1.5-2.8 3 0l8 14q1.5 2.5-1.7 2.5H4.2Q1 20.5 2.5 18Z"/><path d="M12 9v4m0 4h.01"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h.1M12 14h.1M17 14h.1M7 17h.1M12 17h.1"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4q0-1-2-1H5Q3 3 3 5v8q0 2 2 2"/>',
 flag:'<path d="M5 22V3c5-4 9 4 15 0v11c-5 4-10-4-15 0"/>',
 plane:'<path d="M21 5q1-3-2-2l-6 5L4 6 2 8l7 4-4 5H2l-1 1 5 2 2 3 1-1v-4l5-4 3 7 2-2-1-9z"/>'
};
const I=(k,n=18)=>`<svg class="ico i-${k}" aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${svgs[k]}</svg>`;
const esc=s=>String(s??"").replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>(n<-.004?"−":"")+"$"+Math.abs(n).toLocaleString("tr-TR",{minimumFractionDigits:Math.abs(n-Math.round(n))>.0049?2:0,maximumFractionDigits:2});
const gross=j=>j.pay*j.hours, left=j=>gross(j)-j.rent-j.travel;
const job=id=>jobs.find(j=>j.id===id);
const namesLife=["","Sakin","Hareketli","Çok canlı"],namesSecond=["Zor","Belirsiz","Elverişli","Açık izin"],tips=["Belirtilmemiş","Bazen","Bahşişli"];
const month=["","Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
const day=v=>`${v%100} ${month[Math.floor(v/100)]}`;
const period=a=>a.map(day).join(" – ");
const dValue=s=>Number(s.slice(5).replace("-",""));
const asDay=v=>Date.UTC(2027,Math.floor(v/100)-1,v%100);
const otText=j=>j.ot?money(j.ot):j.id==="qq"?"$22,50 / $24,50":"Belirtilmemiş";
const deposit=j=>j.dep===null?"$0 / $160–320?":j.dep?money(j.dep):"Yok";
const tk=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036F]/g,"").replaceAll("ı","i").trim();
const links=(href,label,icon="file")=>`<a class="link" target="_blank" rel="noopener noreferrer" href="${esc(assetPath(href))}">${I(icon,16)}${label}</a>`;
const opt=(v,l,x)=>`<option value="${esc(v)}" ${String(v)===String(x)?"selected":""}>${esc(l)}</option>`;
const action=(act,content,cls="",attrs="")=>`<button type="button" class="${cls}" data-a="${act}" ${attrs}>${content}</button>`;
const aria=label=>`title="${esc(label)}" aria-label="${esc(label)}"`;
function readList(key){try{return JSON.parse(localStorage.getItem("yaz27."+key)||"[]").filter(job)}catch{return []}}
function save(key,val){try{localStorage.setItem("yaz27."+key,JSON.stringify(val))}catch{}}
const emptyFilters=()=>({st:"",pay:"",hours:"",rent:"",room:"",bath:"",second:"",life:"",zone:"",travel:"",gross:"",left:"",begin:"",finish:"",tip:false,meal:false,free:false,ot:false,secured:false});
const FAV=new Set(readList("favs")), selected=new Set(readList("compare").slice(0,4));
let f=emptyFilters(), query="", page="list",mode=window.innerWidth<750?"grid":"list",section="all",sort="default",draft={},detailId="",detailTab=0;
const sorting={default:"Önerilen sıra",left:"En yüksek kalan",gross:"En yüksek brüt",pay:"En yüksek saatlik",hours:"En çok saat",rent:"En düşük kira",room:"En az oda sakini",travel:"En düşük ulaşım",life:"En sosyal",second:"İkinci işe uygun",name:"Otel adı (A–Z)"};
const sections={all:"Genel bakış",pay:"Kazanç",stay:"Konaklama ve ulaşım",social:"Sosyal hayat ve ikinci iş",dates:"Tarihler"};
const values={left,gross,pay:j=>j.pay,hours:j=>j.hours,rent:j=>j.rent,room:j=>j.room,bath:j=>j.bath,travel:j=>j.travel,life:j=>j.life,second:j=>j.second,name:j=>j.name,start:j=>j.start[0],end:j=>j.end[0],dep:j=>j.dep??999,zone:j=>j.zone,ot:j=>j.ot||0,tip:j=>j.tip};
const asc=["name","room","bath","travel","rent","start","end","dep","zone"];
const ordered=(data,s=sort)=>{
 if(s==="default")return [...data];
 const k=s.replace("!",""),fn=values[k],dir=(s.startsWith("!")?-1:1)*(asc.includes(k)?1:-1);
 return [...data].sort((a,b)=>(k==="name"?a.name.localeCompare(b.name,"tr"):fn(a)-fn(b))*dir||left(b)-left(a));
};
const matches=(j,q,f)=> (!q||tk(`${j.name} ${j.city} ${j.st} ${states[j.st]}`).includes(tk(q)))&&
 (!f.st||f.st===j.st)&&(!f.rent||j.rent<=+f.rent)&&(!f.room||j.room<=+f.room)&&(!f.bath||j.bath<=+f.bath)&&(!f.travel||j.travel<=+f.travel)&&
 (!f.pay||j.pay>=+f.pay)&&(!f.hours||j.hours>=+f.hours)&&(!f.gross||gross(j)>=+f.gross)&&(!f.left||left(j)>=+f.left)&&
 (!f.life||j.life>=+f.life)&&(!f.second||j.second>=+f.second)&&(!f.zone||j.zone<=+f.zone)&&
 (!f.begin||(dValue(f.begin)>=j.start[0]&&dValue(f.begin)<=j.start[1]))&&(!f.finish||(dValue(f.finish)>=j.end[0]&&dValue(f.finish)<=j.end[1]))&&
 (!f.meal||j.meal)&&(!f.free||j.dep===0)&&(!f.tip||j.tip>0)&&(!f.ot||j.ot)&&(!f.secured||!j.limited);
function visible(filters=f){return ordered(jobs.filter(j=>(page!=="favs"||FAV.has(j.id))&&matches(j,query,filters)))}
const modal=$("#dialog");
const isList=()=>page==="list"||page==="favs";
const on=(b)=>b?" active":"";
const badge=n=>`<span class="badge">${n}</span>`;
const info=(txt="Hesaplama yöntemi")=>action("info",I("info",16)+txt,"subtle");
let toastTimer;
function toast(html){let el=$("#toast");el.textContent=html;el.classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("visible"),3200)}
function head(){
 const nav=[["list","hotel","İlanlar"],["compare","compare","Karşılaştır"],["budget","calc","Kazanç hesabı"],["guide","book","Danışman notları"]];
 $("#top").innerHTML=`<div class="wrap topbar">${action("page:list",'<img src="assets/logo.svg" alt="" width="40" height="40">Yaz Rotası',"brand")}
 <nav>${nav.map(([v,i,l])=>action("page:"+v,I(i)+(v==="guide"?'<span class="only-wide">Danışman notları</span><span class="only-small">Rehber</span>':v==="budget"?'<span class="only-wide">Kazanç hesabı</span><span class="only-small">Kazanç</span>':l)+(v==="compare"&&selected.size?badge(selected.size):""),"navlink"+on(page===v),page===v?'aria-current="page"':"")).join("")}</nav>
 ${action("page:favs",I("heart",19)+"Favorilerim"+badge(FAV.size),"btn fav-nav"+on(page==="favs"))}</div>`;
 $("#foot").innerHTML=`<div><b>Yaz Rotası</b><span>InterExchange · 20 Aralık 2026 tarihli 14 PDF · 13 farklı otel</span></div><div>${action("info",I("info",16)+"Veri ve yöntem","subtle")}${action("offline",I("download",16)+"Çevrimdışı kopya","subtle offline")}</div>`
}
function photo(j){return `<img class="photo" loading="lazy" src="${assetPath("assets/"+j.id+(j.tile==null?".jpg":".png"))}" alt="${esc(j.name)} ${j.tile==null?'ilan görseli':'konum haritası'}" style="object-position:50% ${j.focus||50}%">`}
const favBtn=j=>action("fav:"+j.id,I("heart",19),"ico-btn fav"+on(FAV.has(j.id)),aria(j.name+(FAV.has(j.id)?" favorilerden çıkar":" favorilere ekle"))+` aria-pressed="${FAV.has(j.id)}"`);
const choose=(j,long=false)=>action("pick:"+j.id,`<span class="check">${I("check",14)}</span>${long?(selected.has(j.id)?"Seçildi":"Karşılaştır"):""}`,"pick"+on(selected.has(j.id)),aria(j.name+" karşılaştırma seçimi")+` aria-pressed="${selected.has(j.id)}"`);
const life=j=>`<span class="life life${j.life}"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>${namesLife[j.life]}</span>`;
const second=j=>`<span class="pill s${j.second}">${namesSecond[j.second]}</span>`;
const countActive=(f)=>Object.entries(f).filter(([k,v])=>k!=="st"&&!!v).length;
const needsCheck=j=>["awwa","qa","aqq","aqqas","qq"].includes(j.id)?action("open:"+j.id,I("warn",14),"important",aria("Teyit et · "+j.risk)):"";
const loc=j=>`${j.city}, ${j.st}`;
const empty=(title,sub,op,txt)=>`<div class="empty">${I("search",28)}<h3>${title}</h3><p>${sub}</p>${action(op,txt,"btn blue")}</div>`;
const select=(id,opts,x,label,icon)=>`<div class="selector">${I(icon,17)}<select id="${id}" aria-label="${label}">${Object.entries(opts).map(([v,l])=>opt(v,l,x)).join("")}</select>${I("down",15)}</div>`;
function highlights(){
 const sums=[
 ["Host","money","En yüksek saatlik ücret","Hyannis Harbor Hotel","$20","saat","bl"],
 ["aqq","wallet","En yüksek haftalık kalan","Queen Anne Inn","$645","hafta","gr"],
 ["lowrent","house","En düşük kira","3 otel","$50","hafta","vi"]
 ];
 return `<section class="highlights" aria-label="13 ilanda öne çıkanlar">${sums.map(([id,ic,a,b,c,d,cl])=>action(id==="lowrent"?id:"open:"+id,`<span class="stat-icon">${I(ic,23)}</span><span class="hi-label"><b>${a}</b><small>${b} ${I("next",13)}</small></span><span class="stat-val">${c}<small>/${d}</small></span>`,"stat "+cl)).join("")}</section>`;
}
function listPage(){
 const fav=page==="favs";
 $("#main").innerHTML=`<div class="title-row"><div><div class="eyebrow">${I("plane",16)} WORK & TRAVEL USA <em></em> 2027 YAZI</div>
 <h1>${fav?"Favorilerim":"Housekeeping ilanları"}</h1></div>
 <div class="actions">${info("Kalan nasıl hesaplanır?")}${action("csv",I("download",17)+"CSV indir","btn")}</div></div>
 ${fav?"":highlights()}
 <div class="tools">
 <div class="search">${I("search",19)}<input id="q" type="search" placeholder="${window.innerWidth<641?"Otel veya şehir ara":"Otel, şehir veya eyalet ara"}" aria-label="Otel, şehir veya eyalet ara" value="${esc(query)}"></div>
 ${select("state",{"":window.innerWidth<750?"Eyalet":"Tüm eyaletler",...Object.fromEntries(Object.entries(states).sort((a,b)=>a[1].localeCompare(b[1])))},f.st,"Eyalet","pin")}
 ${action("filter",I("filter",18)+"Filtreler"+(countActive(f)?badge(countActive(f)):""),"btn filters"+on(countActive(f)))}
 <div class="gap"></div>
 ${select("sort",sorting,sort,"Sıralama","sort")}
 <div class="layout-toggle">${["list","grid"].map((v,i)=>action("mode:"+v,I(v,19),"ico-btn"+on(mode===v),aria(i?"Kart görünümü":"Tablo görünümü")+` aria-pressed="${mode===v}"`)).join("")}</div></div>
 <div id="results"></div>`;
 showResults();
}
const cols={
 all:["pay","hours","gross","rent","left","room","life","second"],
 pay:["pay","hours","gross","rent","travel","left","ot","tip"],
 stay:["rent","dep","room","bath","zone","ride","travel"],
 social:["life","second","scene","extra"],
 dates:["start","end","slots","sched"]
};
const labels={name:"Otel ve konum",pay:"Saatlik",hours:"Saat/hf.",gross:"Brüt/hf.",rent:"Kira/hf.",left:"Kalan/hf.",room:"Oda",life:"Sosyallik",second:"İkinci iş",dep:"Depozito",bath:"Banyo",zone:"İşe mesafe",travel:"Ulaşım/hf.",ride:"Ulaşım şekli",ot:"Mesai/sa.",tip:"Bahşiş",scene:"Çevre ve etkinlikler",extra:"İkinci iş değerlendirmesi",start:"Başlangıç aralığı",end:"Bitiş aralığı",slots:"Kontenjan",sched:"Vardiya düzeni"};
function field(j,k){
 switch(k){
 case "pay":return `<strong>${money(j.pay)}</strong>`;
 case "hours":return j.hours+" sa.";
 case "gross":return money(gross(j));
 case "rent":return money(j.rent);
 case "left":return `<div class="remain">${money(left(j))}<div><i style="width:${100*left(j)/645}%"></i></div></div>`;
 case "room":case "bath":return j[k]+" kişi";
 case "life":return life(j);
 case "second":return second(j);
 case "dep":return deposit(j);
 case "zone":return j.dist;
 case "travel":return money(j.travel);
 case "ot":return otText(j);
 case "tip":return tips[j.tip];
 case "start":case "end":return period(j[k]);
 default:return j[k];
 }
}
function th(k){
 const active=sort.replace("!","")===k;
 const txt=labels[k],sorted=active?(asc.includes(k)!==sort.startsWith("!")?"ascending":"descending"):"none";
 return `<th class="c-${k}${on(active)}" ${values[k]?'aria-sort="'+sorted+'"':''}>${values[k]?action("order:"+k,txt+(active?`<span class="sorted ${sorted}">${I("down",13)}</span>`:'<span class="dir"></span>'),"sortbtn",aria(txt+" sırala")):txt}</th>`;
}
function hotel(j){
 return `<div class="hotel">${choose(j)}${photo(j)}<div>${action("open:"+j.id,j.name,"hotel-name")}<div class="place">${I("pin",13)}${loc(j)}${needsCheck(j)}</div></div></div>`;
}
function table(rows){
 return `<div class="scrolltable"><table class="base t-${section}" aria-label="${sections[section]}"><thead><tr>${["name",...cols[section]].map(th).join("")}<th aria-label="Favori ve detay"></th></tr></thead><tbody>
 ${rows.map(j=>`<tr data-row="${j.id}" class="${selected.has(j.id)?"chosen":""}"><td class="c-name">${hotel(j)}</td>
 ${cols[section].map(k=>`<td class="c-${k}">${field(j,k)}</td>`).join("")}<td class="tr-acts"><div>${favBtn(j)}${action("open:"+j.id,I("next",17),"ico-btn more",aria(j.name+" detayları"))}</div></td></tr>`).join("")}
 </tbody></table></div>`;
}
function card(j){
 const fields={all:["pay","hours","gross","rent","room","left"],pay:["pay","hours","gross","rent","travel","left","ot","tip"],stay:["rent","dep","travel","room","bath","zone","ride"],social:["scene","extra"],dates:cols.dates}[section];
 return `<article data-row="${j.id}" class="card${on(selected.has(j.id))}">
 <div class="card-title">${photo(j)}<div>${action("open:"+j.id,j.name,"hotel-name")}<div class="place">${I("pin",14)}${loc(j)}${needsCheck(j)}</div></div>${favBtn(j)}</div>
 <div class="card-fields">${fields.map(k=>`<div class="c-${k}"><span>${labels[k]}</span>${field(j,k)}</div>`).join("")}</div>
 <div class="socialline">${life(j)}<span>İkinci iş ${second(j)}</span></div>
 <div class="card-bottom">${choose(j,true)}${action("open:"+j.id,"Detaylar "+I("next",15),"textbtn")}</div></article>`;
}
function showResults(){
 const el=$("#results"),rows=visible(),filtered=!!(countActive(f)||f.st||query);
 const tabs=Object.entries(sections).map(([key,label])=>action("section:"+key,window.innerWidth<750?({all:"Genel",pay:"Kazanç",stay:"Konaklama",social:"Sosyal",dates:"Tarih"})[key]:label,"tab"+on(section===key),`aria-pressed="${section===key}"`)).join("");
 const results=rows.length?(mode==="list"?table(rows):`<section class="cards">${rows.map(card).join("")}</section>`):
 (page==="favs"&&!FAV.size?empty("Henüz favorin yok","Otellerin yanındaki kalbe dokunarak kendi listeni oluştur.","page:list","İlanlara dön"):empty("Bu kriterlere uyan ilan yok","Filtreleri genişlet veya başka bir otel ara.","reset","Tümünü sıfırla"));
 el.innerHTML=`<div class="panel view-${mode}"><div class="tabsrow"><div class="tabs">${tabs}</div>
 <div class="count" aria-live="polite">${filtered?action("reset","Sıfırla "+I("close",14),"textbtn"):""} ${rows.length} otel <em></em> ${new Set(rows.map(j=>j.st)).size} eyalet</div></div>${results}</div>
 <p class="note">${I("info",16)}<span><span class="needs-check">${I("warn",14)} Teyit gereken ilanlar</span> sarı simgeyle işaretli. Haftalık kalan, brüt ücretten kira ve ulaşım çıkarılınca elde edilen tutar. Vergi, yemek, bahşiş, mesai ve koşullu iadeler hariç. Sosyallik ve ikinci iş değerlendirmeleri ilanlara dayanır. ${action("info","Yöntemi incele","textbtn")}</span></p>`;
 const active=$(".tab.active");if(active){const p=active.parentElement;p.scrollLeft=Math.max(0,active.offsetLeft-p.offsetLeft-(p.clientWidth-active.clientWidth)/2)}
 const s=$("#sort");if(s){while(s.options.length>Object.keys(sorting).length)s.remove(s.options.length-1);if(!sorting[sort])s.insertAdjacentHTML("beforeend",opt(sort,labels[sort.replace("!","")]+(asc.includes(sort.replace("!",""))!==sort.startsWith("!")?" (artan)":" (azalan)"),sort));s.value=sort}
}

function showModal(body,cls="side"){
 modal.className=cls;
 modal.innerHTML=body;
 if(!modal.open)modal.showModal();
 document.body.classList.add("blocked");modal.scrollTop=0;
}
const modalBar=t=>`<div class="modal-bar"><h2 id="modal-title">${t}</h2>${action("close",I("close",23),"ico-btn",aria("Kapat"))}</div>`;
const closeModal=()=>{modal.close();document.body.classList.remove("blocked")};
modal.addEventListener("close",()=>document.body.classList.remove("blocked"));
modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)closeModal()}});
function filters(){
 draft={...f};
 const sel=(key,label,vs,t=x=>x)=>`<label>${label}<select data-filter="${key}">${opt("","Fark etmez",draft[key])}${vs.map(v=>opt(v,t(v),draft[key])).join("")}</select></label>`;
 const yn=(k,t)=>`<label class="yn"><input type="checkbox" data-filter="${k}" ${draft[k]?"checked":""}>${t}</label>`;
 const askDate=(k,label)=>`<label>${label}<input type="date" min="2027-01-01" max="2027-12-31" value="${esc(draft[k])}" data-filter="${k}"></label>`;
 const people=x=>x+" kişi";
 showModal(`${modalBar("Filtreler")}<div class="modal-body">
 <h3>Ücret ve saatler</h3><div class="two">
 ${sel("pay","En az saatlik ücret",[15.5,16,17,17.5,18,20],money)}${sel("hours","En az haftalık saat",[35,36,40],v=>v+" saat")}
 ${sel("gross","En az haftalık brüt",[550,600,620,640,680,700,720],money)}${sel("left","Haftada en az kalan",[400,450,475,500,525,550,590,600],money)}
 </div>${yn("tip","Bahşiş ihtimali belirtilmiş")}${yn("ot","Tek bir fazla mesai ücreti belirtilmiş")}
 <hr><h3>Konaklama ve ulaşım</h3><div class="two">
 ${sel("rent","En çok haftalık kira",[50,75,100,110,125,150,160],money)}${sel("travel","En çok haftalık yol",[0,1,15],money)}
 ${sel("room","Odada en fazla",[2,4],people)}${sel("bath","Banyoda en fazla",[2,4,6,8],people)}
 ${sel("zone","İşe mesafe",[0,1,2],x=>["Tesiste","Tesiste veya kısa yürüyüş","Bisiklet mesafesi dahil"][x])}
 ${sel("st","Eyalet",Object.keys(states).sort(),x=>states[x])}</div>
 ${yn("meal","Yemek, indirim veya öğün seçeneği var")}${yn("free","Depozito istenmiyor")}${yn("secured","Sınırlı kontenjan belirtilen evleri çıkar")}
 <hr><h3>Sosyal hayat ve ikinci iş</h3><div class="two">
 ${sel("life","Sosyallik",[2,3],x=>x===2?"Hareketli veya üzeri":"Çok canlı")}
 ${sel("second","İkinci iş uyumu",[1,2,3],x=>["","Zor olanları çıkar","Elverişli veya açık izin","İşveren açıkça izin veriyor"][x])}</div>
 <hr><h3>2027 çalışma tarihlerin</h3><div class="two">${askDate("begin","İlk iş günü")}${askDate("finish","Son iş günü")}</div>
 <p class="muted">Seçtiğin günler işverenin tercih ettiği başlangıç ve bitiş aralıklarında olmalı. Alanlardan birini boş bırakabilirsin.</p>
 </div><div class="modal-actions">${action("draftreset","Sıfırla","subtle")}${action("applyfilters","","btn blue",'id="matchcount"')}</div>`,"side filter-drawer");
 filterCount();
}
function filterCount(){
 const btn=$("#matchcount"), dates=[...modal.querySelectorAll("input[type=date]")];
 const err=dates.some(d=>!d.validity.valid)||(draft.finish&&draft.begin&&draft.finish<=draft.begin);
 btn.disabled=!!err;btn.textContent=err?"Tarihleri kontrol et":visible(draft).length+" oteli göster";
}
const kv=rows=>`<dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const callout=(icon,title,txt,kind="")=>`<div class="callout ${kind}">${I(icon,20)}<div><b>${title}</b><p>${txt}</p></div></div>`;
const sourcesFor=j=>{
 const s=sources[j.id];
 return `<div class="source-box"><b>InterExchange · ${j.name}</b><p>${esc(s.file)}${j.id==="ac"?" ve acs.pdf":""} · s. ${j.pages} · 20 Aralık 2026</p>
 <div class="links">${links("profiles/"+j.id+".pdf","İlan PDF’i")}${links(s.host,"İlan profili","bag")}${links(s.web,"Otelin sitesi","hotel")}${links(s.map,"Haritada aç","pin")}</div></div>`
};
const nyLink=()=>`<div class="links">${links(official.wage,"New York 2027 ücretleri")}${links(official.tips,"Bahşiş kuralları")}</div>`;
const sponsor=()=>callout("info","İkinci işe başlamadan önce",`Ana iş öncelikli. İş bulduğunda teklifi InterExchange hesabına gir ve onay gelmeden başlama. ${links(official.second,"Sponsorun kuralı")}`);
function detail(id,tab=0){
 detailId=id;detailTab=tab;
 const j=job(id),a=sources[id];
 const mini=(k,v,cl="")=>`<div class="${cl}"><small>${k}</small><b>${v}</b></div>`;
 const shell=`${modalBar("İlan detayları")}<div class="details-top"><div class="detail-h">${photo(j)}<div><h2>${j.name}</h2>${links(a.map,j.city+", "+states[j.st],"pin")}</div>${favBtn(j)}</div>
 <div class="mini-metrics">${mini("Saatlik",money(j.pay))}${mini("Haftalık",j.hours+" sa.")}${mini("Kira / hf.",money(j.rent))}${mini("Kalan / hf.",money(left(j)),"teal")}</div></div>
 <div class="tabs dialogtabs">${["Özet","İş ve ücret","Konaklama","Sosyal hayat"].map((l,i)=>action("detail:"+i,l,"tab"+on(tab===i))).join("")}</div>`;
 let content="";
 if(!tab)content=`${callout("star","Danışman notu",j.verdict)}${callout("warn","Karar vermeden önce",j.risk,"amber")}${j.st==="NY"?nyLink():""}
 ${kv([["Tercih edilen başlangıç",period(j.start)+" 2027"],["Tercih edilen bitiş",period(j.end)+" 2027"],["Pozisyon","Housekeeping · "+j.slots+" kontenjan"],["Vardiya",j.sched],["Oda / banyo",j.room+" kişi / "+j.bath+" kişi"],["İşe mesafe",j.dist],["Sosyal ortam",life(j)],["İkinci iş uyumu",second(j)]])}
 <div class="interview"><div><b>Mülakatta sor</b>${action("copy",I("copy",15)+"Kopyala","textbtn")}</div><p id="question" lang="en">${j.ask}</p></div>`;
 else if(tab===1)content=`<h3>Haftalık hesap</h3>${kv([["Saatlik × saat",money(j.pay)+" × "+j.hours],["Brüt ücret",money(gross(j))],["Kira ve ulaşım","−"+money(j.rent)+" / −"+money(j.travel)],["Vergi öncesi kalan","<strong class='teal'>"+money(left(j))+"</strong>"],["Fazla mesai",otText(j)+(j.ot?(id==="awwa"?" / saat · ilanda var":" / saat · mümkün"):"")],["Bahşiş",tips[j.tip]],["Yemek",j.food],["Bonus ve kesinti",j.bonus]])}
 ${id==="awwa"?callout("clock","İlan fiyatlarıyla yoğun hafta","45 saatte $760 brüt ve $710 kalan. 60 saatte $1.120 brüt ve $1.070 kalan. İki örnekte de 40 saatin üstü $24 üzerinden hesaplandı. 40 saatin üzeri garanti edilmiyor."):""}
 ${callout("warn","Teyit et",j.risk,"amber")}${j.st==="NY"?nyLink():""}
 <h3>Çalışma düzeni</h3><p>${j.sched}</p><p>Oda ve banyo temizliği, yatak hazırlama, havlu ve çarşaf değişimi, süpürme ve çamaşır işleri var. İş fiziksel güç ve kimyasal temizlik ürünü kullanımı gerektirebilir.</p>
 ${j.duties?"<p>"+j.duties+"</p>":""}<h3>Kıyafet</h3><p>${j.uniform}</p>`;
 else if(tab===2)content=`<h3>Yaşam alanı</h3><p>${j.staying}</p>${kv([["Kira / hafta",money(j.rent)],["Depozito",deposit(j)],["Konutta toplam",j.house+" kişi"],["Odada toplam",j.room+" kişi"],["Banyoda toplam",j.bath+" kişi"],["Çamaşır",j.wash],["Faturalar",j.bills],["Kurallar",j.rules],["Ödeme ve iade",j.bonus]])}
 <h3>İşe gidiş · ${j.dist}</h3><p>${j.move}</p><p>İlandaki haftalık ulaşım tahmini <b>${money(j.travel)}</b>.</p>${links(a.map,j.addr,"pin")}
 ${callout("warn","Teyit et",j.risk,"amber")}`;
 else content=`<h3>Sosyal hayat ${life(j)}</h3><p>${j.scene}</p><h3>İkinci iş ${second(j)}</h3><p>${j.extra}</p><p>${j.sched}</p><p>${j.move}</p>${sponsor()}<p class="muted">İki değerlendirme de ilan metnine dayanıyor. Açık pozisyon veya işe giriş garantisi yok.</p>`;
 showModal(`${shell}<div class="modal-body">${content}${sourcesFor(j)}</div><div class="modal-actions">${choose(j,true)}${action("budget:"+id,I("calc",17)+"Kazancı hesapla","btn blue")}</div>`,"side");
 const t=$(".dialogtabs .active");t.parentElement.scrollLeft=Math.max(0,t.offsetLeft-t.parentElement.offsetLeft-60)
}
function method(){
 showModal(`${modalBar("Veri ve hesaplama yöntemi")}<div class="modal-body prose">
 <h3>Haftalık ne kadar kalır?</h3>
 <div class="formula">Saatlik ücret × ilan saati − kira − ulaşım</div>
 <p>Örneğin Country Inn için $16 × 40 = $640 brüt. Kira $50 ve yol $0 olunca haftada <b>$590</b> kalıyor. Vergi, yemek ve kişisel giderler henüz düşülmedi. Bahşiş, mesai, bonus, depozito ve koşullu iadeler eklenmedi. Tüm tutarlar ABD doları.</p>
 <p>Çubuklar 13 otelin en yüksek haftalık kalan tutarına ($645) göre ölçekli. İlan saatleri planlama içindir, ücret veya saat garantisi vermez. Otel genelindeki saat aralığından önce housekeeping satırını kullandık.</p>
 <h3>Önerilen sıra nasıl belirlendi?</h3>
 <p>İlk üç seçenek farklı hedeflere göre seçildi. Coral Seas ikinci iş esnekliğiyle, Country Inn konfor ve düşük sabit giderle, Topping Rose yoğun sezonda fazla mesai ihtimaliyle öne çıkıyor. Bu bir danışman sıralaması. Başlıklara dokunarak kendi önceliğine göre sırala.</p>
 <h3>Sosyal hayat ve ikinci iş</h3>
 <p>Çok canlı, düzenli etkinliklerle turistik merkezin bir arada olduğu yerleri gösteriyor. Hareketli, yerel seçeneklerin bulunduğu ama etkinlik veya serbest zamanın daha kısıtlı olduğu yerler için kullanıldı. Sakin, doğa ve küçük ekip odaklı ortamları anlatıyor.</p>
 ${kv([["Açık izin","İşveren ikinci işten doğrudan söz ediyor."],["Elverişli","Erken çıkış, kısa hafta veya öngörülebilir program var."],["Belirsiz","Saatler ya da ulaşım önceden netleşmeli."],["Zor","Çok uzun hafta, rotasyon veya değişken izinler var."]])}
 ${sponsor()}<h3>Kaynaklar ve sınırlar</h3>
 <p>20 Aralık 2026’da kaydedilen 14 InterExchange PDF’i 13 ayrı işveren profili içeriyor. ac.pdf ve acs.pdf aynı Portsmouth profilini veriyor. Skaket’te benzer iki görev kaydı tek otelde tutuldu. Kontenjanlar kayıt anına ait.</p>
 <p>Mesafeler işveren beyanı. Kısa yürüyüş grubuna 50 m, 0,15 mil, 4 blok ve sayı vermeden yürüme mesafesi yazılan yerler dahil. Birden çok tesise gidiş gerektiren Hyannis ayrı tutuldu. Kişi sayısı seni de içeriyor. İşverenin tercih ettiği tarihler program izni yerine geçmez.</p>
 <p>Her otelin ayrıntısında ilgili PDF ve sayfa numarası var. Otel görselleri ve haritalar bu PDF’lerden alındı. İki New York ilanı, genel ücret tarifesiyle fark nedeniyle işaretlendi. Ücret mahsubu veya özel bir uygulama olup olmadığını yazılı teyit et.</p>
 ${nyLink()}</div>`,"side filter-drawer")
}
function tray(){
 const ids=[...selected],el=$("#tray");
 el.hidden=!ids.length||!isList();
 el.innerHTML=el.hidden?"":`<div class="tray-inner"><span class="selected-count">${I("compare",18)} ${ids.length}/4 otel</span><span class="tray-names">${ids.map(id=>action("pick:"+id,job(id).name+I("close",13),"chip",aria(job(id).name+" seçimini kaldır"))).join("")}</span>${action("clear","Temizle","clear")}${action("page:compare","Karşılaştır","btn blue")}</div>`;
 document.body.classList.toggle("with-tray",!el.hidden)
}
function comparePage(){
 const pick=[...selected].map(job);
 const menu=`<div class="selector addselect">${I("plus")}<select id="add" aria-label="Karşılaştırmaya otel ekle" ${pick.length>=4?"disabled":""}>${opt("",pick.length>=4?"4 otel seçildi":"Otel ekle","")}${jobs.filter(j=>!selected.has(j.id)).map(j=>opt(j.id,j.name,"")).join("")}</select>${I("down",15)}</div>`;
 const group=(title,fields)=>`<tr class="cat"><th colspan="${1+pick.length}">${title}</th></tr>${fields.map(([k,fn])=>`<tr><th>${k}</th>${pick.map(j=>`<td>${fn(j)}</td>`).join("")}</tr>`).join("")}`;
 const best=(fn,low=false,fmt=money)=>j=>{
 const v=fn(j),vs=pick.map(fn);return `<b class="${pick.length>1&&Math.max(...vs)!==Math.min(...vs)&&v===(low?Math.min(...vs):Math.max(...vs))?"best":""}">${fmt(v)}</b>`};
 const top=`<div class="title-row"><div><div class="eyebrow">${I("compare",16)} YAN YANA</div><h1>İlanları karşılaştır</h1></div>
 <div class="actions">${pick.length?action("clear","Temizle","subtle"):action("trio","Öne çıkan üçlü","btn")}${menu}</div></div>`;
 $("#main").innerHTML=top+(!pick.length?`<div class="panel">${empty("Hangi otelleri düşünüyorsun?","Listeden en fazla dört otel seç. İstersen Coral Seas, Country Inn ve Topping Rose ile başla.","trio","Üçünü karşılaştır")}</div>`:
 `<p class="caption">${pick.length===1?"Karşılaştırmak için yukarıdan bir otel daha ekle.":"Yeşil tutarlar, seçtiklerin arasında en yüksek geliri veya en düşük gideri gösterir."} ${info()}</p>
 <div class="panel compare-scroll"><table class="compare-table" style="--n:${pick.length}"><thead><tr><th>${pick.length} / 4 otel</th>${pick.map(j=>`<th><div class="comp-name">${action("open:"+j.id,j.name,"hotel-name")}${action("pick:"+j.id,I("close",16),"ico-btn",aria(j.name+" çıkar"))}</div><div class="place">${loc(j)}</div></th>`).join("")}</tr></thead><tbody>
 ${group("Haftalık kazanç",[
 ["Saatlik ücret",best(j=>j.pay)],["Haftalık saat",j=>j.hours+" saat"],["Brüt",best(gross)],["Kira",best(j=>j.rent,true)],["Ulaşım",best(j=>j.travel,true)],["Kalan",best(left)],["12 hafta kalan",best(j=>left(j)*12)],["Mesai / saat",otText],["Bahşiş",j=>tips[j.tip]],["Yemek",j=>j.food],["İade ve prim",j=>j.bonus]
 ])}
 ${group("Konaklama ve ulaşım",[
 ["Depozito",deposit],["Oda / banyo",j=>j.room+" kişi / "+j.bath+" kişi"],["Toplam kişi",j=>j.house],["İşe mesafe",j=>j.dist],["Ulaşım",j=>j.move],["Konut",j=>j.staying],["Faturalar",j=>j.bills],["Çamaşır",j=>j.wash],["Kurallar",j=>j.rules]
 ])}
 ${group("Çalışma ve sosyal hayat",[
 ["Başlangıç",j=>period(j.start)],["Bitiş",j=>period(j.end)],["Kontenjan",j=>j.slots],["Vardiya",j=>j.sched],["Sosyallik",life],["Çevre",j=>j.scene],["İkinci iş",second],["Uyum",j=>j.extra],["Yorum",j=>j.verdict],["Teyit et",j=>j.risk],["Kaynak",j=>links("profiles/"+j.id+".pdf","PDF · s. "+j.pages)]
 ])}
 </tbody></table></div><p class="note">12 hafta, her ilanda aynı süre ve aynı saatlerle çalışma varsayımıdır. Vergi, yemek, iade, mesai ve bahşiş hariçtir. İkinci işe başlamadan önce InterExchange onayı gerekir.</p>`);
}

let scenario;
function setHotel(id){
 const j=job(id);
 scenario={id,weeks:scenario?.weeks||12,hours:j.hours,wage:j.pay,ot:j.ot||0,rent:j.rent,road:j.travel,
  food:scenario?.food??0,other:scenario?.other??0,cut:scenario?.cut??0,tips:0,extraH:0,extraW:0,one:scenario?.one??0,refund:false};
}
setHotel("asda");
function calc(s){
 const reg=Math.min(s.hours,40)*s.wage,over=Math.max(s.hours-40,0)*s.ot,add=s.extraH*s.extraW;
 const br=reg+over+s.tips+add, tax=br*s.cut/100,exp=s.rent+s.road+s.food+s.other;
 const per=br-tax-exp,rebate=s.refund?Math.min(s.rent,job(s.id).refund||0)*s.weeks:0;
 return {reg,over,br,add,tax,exp,per,rebate,total:per*s.weeks+rebate-s.one};
}
function budgetPage(){
 const s=scenario,j=job(s.id);
 const num=(k,title,hi=10000,step=.5)=>`<label>${title}<input type="number" inputmode="decimal" min="0" max="${hi}" step="${step}" data-num="${k}" value="${s[k]}"></label>`;
 const selectJob=`<label>İlan<select id="budgetJob">${jobs.map(j=>opt(j.id,j.name,s.id)).join("")}</select></label>`;
 $("#main").innerHTML=`<div class="title-row"><div><div class="eyebrow">${I("calc",17)} BÜTÇE PLANLAYICI</div><h1>Kazanç hesabı</h1></div>${action("resetbudget","İlan değerlerine dön","btn")}</div>
 <div class="budget-grid"><section class="panel budget-form">
 ${selectJob}<div class="weekline"><label for="week">Çalışma süresi</label><b id="weektxt">${s.weeks} hafta</b></div>
 <input type="range" id="week" aria-label="Çalışma süresi (hafta)" min="1" max="18" value="${s.weeks}">
 <h3>Ana iş</h3><div class="two">${num("hours","Toplam saat / hafta",84,1)}${num("wage","Saatlik ücret ($)",200,.25)}
 ${num("ot","Mesai ücreti / saat ($)",300,.25)}${num("tips","Haftalık bahşiş ($)")}</div>
 ${j.id==="awwa"?`<div class="presets">${[40,45,50,60].map(h=>action("preset:"+h,h+" saat","btn")).join("")}</div>`:""}
 <p class="muted">İlk 40 saat normal, üzeri girdiğin mesai ücretiyle hesaplanır. ${j.ot?"Mesai saati garanti edilmez.":"İlanda doğrulanmış tek bir mesai ücreti yok. 40 saati aşarsan tutarı sen gir."}</p>
 ${j.st==="NY"||j.id==="aqq"||j.id==="qq"?callout("warn","İlandaki belirsizlik",j.risk,"amber"):""}
 <h3>Giderler ve kesintiler</h3><div class="two">
 ${num("rent","Haftalık kira ($)")}${num("road","Haftalık ulaşım ($)")}
 ${num("food","Haftalık yemek ($)")}${num("other","Diğer gider / hafta ($)")}
 ${num("cut","Tahmini kesinti (%)",100,1)}${num("one","Tek seferlik gider ($)",50000,1)}</div>
 <p class="muted">Kesinti oranını ve kişisel giderlerini sen belirle. Başlangıçta sıfır kabul edilir. Tek seferlik alana uçak, program ve benzeri masrafları ekleyebilirsin.</p>
 ${j.refund?`<label class="yn"><input type="checkbox" id="rebate" ${s.refund?"checked":""}>Koşullu kira iadesini dahil et (en çok ${money(j.refund)}/hf.)</label><p class="muted">${j.bonus}</p>`:""}
 <h3>Olası ikinci iş</h3><div class="two">${num("extraH","Ek iş saati / hafta",60,1)}${num("extraW","Ek iş ücreti / saat ($)",200,.25)}</div><p class="muted">İkinci iş ayrı bir işverenle, girdiğin sabit ücret üzerinden modellenir. ${links(official.second,"Önce sponsor onayı al")}</p>
 </section><aside id="totals"></aside></div>`;
 updateBudget();
}
function updateBudget(){
 const s=scenario,j=job(s.id),result=calc(s),target=$("#totals");$("#weektxt").textContent=s.weeks+" hafta";
 const reason= (s.hours>40&&!s.ot)?"40 saatin üstünü hesaplamak için mesai ücretini yaz.":!s.wage?"Saatlik ücreti gir.":s.extraH&&!s.extraW?"İkinci iş için saatlik ücreti de gir.":s.hours+s.extraH>100?"Toplam saat 100’ü geçiyor. Saatleri kontrol et.":null;
 const {reg,over,br,add,tax,exp,per,rebate,total}=result;
 target.innerHTML=`<div class="panel budget-card">
 <div class="scoretop"><span>${esc(j.name)}</span><small>${s.weeks} hafta sonunda tahmini kalan</small><b>${reason?"…":money(total)}</b>
 <span>${reason?"Girdileri kontrol et":money(per)+" / hafta · "+(s.cut?"%"+s.cut+" kesinti varsayımı":"Vergi öncesi")}</span></div>
 <div class="scorebody">${reason?callout("warn","Eksik veya hatalı bilgi",reason,"amber"):`<h3>Haftalık döküm</h3>${kv([["Normal ücret",money(reg)],["Fazla mesai",money(over)],["Bahşiş ve ikinci iş",money(s.tips+add)],["Toplam brüt",money(br)],["Tahmini kesinti",money(-tax)],["Kira ve ulaşım",money(-s.rent-s.road)],["Yemek ve diğer",money(-s.food-s.other)],["Haftalık kalan",money(per)]])}
 <hr><h3>Sezon toplamı</h3>${kv([[s.weeks+" haftalık kalan",money(per*s.weeks)],["Koşullu iade",money(rebate)],["Tek seferlik gider",money(-s.one)],["Tahmini kalan","<b>"+money(total)+"</b>"]])}
 ${s.weeks*7>asDay(j.end[1])-asDay(j.start[0])+86400000?callout("warn","Süreyi kontrol et","Bu süre, işverenin en geniş tarih aralığını aşıyor.","amber"):""}
 <p class="muted">${j.dep===0?"Depozito yok.":j.dep===null?"Depozito belirsiz ($0 veya $160–320). Hesaba dahil değil.":"İade edilebilir "+money(j.dep)+" depozito sezon giderine dahil değil."} Kişisel giderler ve kesintiler ancak değer girersen hesaba katılır.</p>`}
 ${action("open:"+j.id,"İlan detayları","btn full")}</div></div>`
}
function guidePage(){
 const advice=[
 ["asda","house","Tek işle birikim ve konfor","Country Inn ile 40 saatte $590 kalıyor. Kahvaltı dahil, oda ve banyo iki kişilik. 30 Eylül’den önce dönmen gerekiyorsa Quality Inn’in bitiş aralığı daha esnek."],
 ["acq","bag","İkinci iş planı","Coral Seas’te tek işle $510 kalır. Tüm kira geri gelirse haftalık karşılığı $560 olur. Country Inn ile fark haftada $80, iade gerçekleşirse $30. Saatliği $17 olan örnek bir ek işte haftada 5 saat, iadesiz farkı da kapatır. Vergi ve ek giderler hariç."],
 ["aqq","wallet","İlan verisinde en yüksek tutar","Queen Anne Inn’de haftada $645, 12 haftada $7.740 kalır. Country Inn’den farkı 12 haftada $660. Açılış gecikip bir ücretli hafta kaybolursa ve yine 12 hafta kira ödersen avantaj biter."],
 ["awwa","clock","Fazla mesai senaryosu","Topping Rose’da 40 saatte $590, 45 saatte $710, 60 saatte $1.070 kalır. Bu hesap ilandaki $16 ve $24’e dayanır. Altı kişilik oda ve on kişilik banyo özellikle uzun haftalarda yorucu olabilir."],
 ["acaq","sun","Sahil ve boş zaman","Beach House Dewey haftada 32 saat, tesiste konaklama ve düzenli plaj etkinlikleriyle öne çıkıyor. $418 kalıyor. Daha çok saat istersen Spray Beach Hotel’de 40 saatte $530 ve yemek indirimi var."],
 ["Host","people","İnsanlarla tanışma ve geziler","Hyannis Harbor’da ekip gezileri, liman ve ada feribotları öne çıkıyor. Saatlik $20’ye rağmen haftalık $520 kalıyor. Üç tesis arasında çalışmak, ikinci bir işin programını zorlaştırıyor."]
 ];
 $("#main").innerHTML=`<div class="title-row"><div><div class="eyebrow">${I("book",16)} 2027 YAZI</div><h1>Danışman notları</h1></div>${info()}</div>
 <p class="caption">Önce tarihleri ele, sonra tek işten kalan parayı karşılaştır. İkinci iş ve mesaiyi ayrıca hesapla.</p>
 <div class="advice-grid">${advice.map(([id,ic,t,p])=>`<article class="panel advice"><div class="symbol">${I(ic,22)}</div><h3>${t}</h3><p>${p}</p>${action("open:"+id,job(id).name+I("next",15),"textbtn")}</article>`).join("")}</div>
 <article class="panel checks"><h2>Teklifi kabul etmeden önce</h2>
 ${callout("warn","New York’taki iki ücreti yazılı sor","2027 için açıklanan genel taban Long Island’da $17, Lake George bölgesinde $16. Topping Rose $16, Lakefront Terrace $15,50 + bahşiş yazmış. Varsa ücret mahsuplarını ve fazla mesaiyi InterExchange ile doğrula. Bu fark tek başına ihlal tespiti değildir.","amber")}${nyLink()}
 ${sponsor()}<h3>İşverene sorulacaklar</h3>
 ${["Geçen yaz housekeeping çalışanları düşük ve yüksek sezonda kaç ücretli saat aldı?","Aynı vardiyada kaç oda temizleniyor? Mola ücretli mi, çıkış saati sabit mi?","Konaklamayı yazılı ayırabilir miyim? İlk maaştan önce ne kadar ödemeliyim?","Akşam vardiyasından sonra eve nasıl döneceğim? Son servis kaçta?","Bonus, kira ve depozito iadesi hangi tarihe, ev kontrolüne veya performansa bağlı?"].map(t=>`<p class="checkline">${I("check",18)}${t}</p>`).join("")}
 <p class="muted">Her otelin detayında o ilana özel İngilizce soru, orijinal belge ve işveren bağlantısı var. Bütçeler vergiden ve kişisel harcamalardan önce karşılaştırıldı.</p></article>`
}
function download(data,type,name){
 const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement("a");
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function csv(){
 const rows=visible();
 if(!rows.length){toast("İndirilecek ilan yok.");return}
 const meta=["Otel","Şehir","Eyalet","Saatlik $","Saat/hf.","Brüt $/hf.","Kira $/hf.","Yol $/hf.","Vergi öncesi kalan $/hf.","Mesai ücreti","Bahşiş","Depozito","Kişi/oda","Kişi/banyo","Mesafe","Ulaşım","Yemek","Başlangıç 2027","Bitiş 2027","Sosyallik (yorum)","İkinci iş (yorum)","İkinci iş gerekçesi","Vardiya","Sosyal hayat","Kontenjan","Bonus","Konut","Faturalar","Kurallar","Çamaşır","Danışman notu","Teyit edilecekler","Soru","Kaynak","Sayfa","Profil"];
 const data=rows.map(j=>[j.name,j.city,states[j.st],j.pay,j.hours,gross(j),j.rent,j.travel,left(j),otText(j),tips[j.tip],deposit(j),j.room,j.bath,j.dist,j.move,j.food,period(j.start),period(j.end),namesLife[j.life],namesSecond[j.second],j.extra,j.sched,j.scene,j.slots,j.bonus,j.staying,j.bills,j.rules,j.wash,j.verdict,j.risk,j.ask,sources[j.id].file,j.pages,sources[j.id].host]);
 download("\uFEFF"+[meta,...data].map(r=>r.map(s=>'"'+(typeof s==="number"?String(s).replace(".",","):String(s).replaceAll('"','""'))+'"').join(";")).join("\r\n"),"text/csv;charset=utf-8","Yaz-Rotasi-2027.csv")
}
function render(){
 head();tray();
 if(isList())listPage();else if(page==="compare")comparePage();else if(page==="budget")budgetPage();else guidePage();
}
function go(p){
 if(modal.open)closeModal();
 const old=page;page=p;
 if(old!==p&&(p==="favs"||old==="favs")){query="";f=emptyFilters()}
 if(location.hash!=="#"+p)history.pushState({page:p},"","#"+p);
 render();window.scrollTo(0,0)
}
function toggle(set,id,key){
 if(set.has(id))set.delete(id);else set.add(id);
 save(key,[...set]);
 head();tray();
 if(isList())showResults();if(page==="compare")comparePage();
 if(modal.open&&detailId){const pos=modal.scrollTop;detail(detailId,detailTab);modal.scrollTop=pos}
}
document.addEventListener("click",async e=>{
 const el=e.target.closest("[data-a]"),tr=e.target.closest("[data-row]");
 if(!el){if(tr&&!e.target.closest("a,select,input")&&!window.getSelection()?.toString())detail(tr.dataset.row);return}
 const [a,k]=el.dataset.a.split(":");
 switch(a){
  case "page":go(k);break;
  case "fav":toggle(FAV,k,"favs");break;
  case "pick":if(!selected.has(k)&&selected.size===4){if(!modal.open)toast("En fazla dört otel seçebilirsin. Önce bir seçimi kaldır.");else{closeModal();go("compare");toast("Önce seçtiğin dört otelden birini çıkar.")}break}toggle(selected,k,"compare");break;
  case "trio":selected.clear();["acq","asda","awwa"].forEach(id=>selected.add(id));save("compare",[...selected]);render();break;
  case "clear":selected.clear();save("compare",[]);render();break;
  case "filter":filters();break;
  case "close":closeModal();break;
  case "draftreset":draft=emptyFilters();modal.querySelectorAll("[data-filter]").forEach(x=>{if(x.type==="checkbox")x.checked=false;else x.value=""});filterCount();break;
  case "applyfilters":f={...draft};closeModal();listPage();break;
  case "reset":f=emptyFilters();query="";listPage();break;
  case "lowrent":f={...emptyFilters(),rent:"50"};query="";section="stay";sort="default";listPage();break;
  case "mode":mode=k;listPage();break;
  case "section":section=k;showResults();break;
  case "order":sort=sort===k?"!"+k:k;showResults();break;
  case "budget":setHotel(k);go("budget");break;
  case "resetbudget":{const id=scenario.id;scenario=null;setHotel(id);budgetPage();break}
  case "preset":scenario.hours=+k;document.querySelector('[data-num="hours"]').value=k;updateBudget();break;
  case "copy":try{await navigator.clipboard.writeText(job(detailId).ask);el.textContent="Kopyalandı"}catch{const range=document.createRange();range.selectNodeContents($("#question"));window.getSelection().removeAllRanges();window.getSelection().addRange(range);el.textContent="Metni kopyala"}break;
  case "info":method();break;
  case "open":detail(k);break;
  case "detail":detail(detailId,+k);break;
  case "csv":csv();break;
  case "offline":{el.disabled=true;try{const response=await fetch("Yaz-Rotasi-2027.html");if(!response.ok)throw new Error();download(await response.blob(),"text/html;charset=utf-8","Yaz-Rotasi-2027.html")}catch{window.open("Yaz-Rotasi-2027.html","_blank")}finally{el.disabled=false}break}
 }
});
document.addEventListener("input",({target:t})=>{
 if(t.id==="q"){query=t.value;showResults()}
 if(t.hasAttribute("data-filter")){draft[t.dataset.filter]=t.type==="checkbox"?t.checked:t.value;filterCount()}
 if(t.id==="week"){scenario.weeks=+t.value;updateBudget()}
 if(t.hasAttribute("data-num")){
  const n=Math.min(+t.max,Math.max(0,+t.value));if(n!==+t.value)t.value=n;scenario[t.dataset.num]=n;updateBudget()
 }
 if(t.id==="rebate"){scenario.refund=t.checked;updateBudget()}
});
document.addEventListener("change",({target:t})=>{
 if(t.id==="state"){f.st=t.value;showResults()}
 if(t.id==="sort"){sort=t.value;showResults()}
 if(t.id==="add"&&t.value&&selected.size<4){toggle(selected,t.value,"compare")}
 if(t.id==="budgetJob"){setHotel(t.value);budgetPage()}
 if(t.hasAttribute("data-num")&&t.value==="")t.value="0";
});
function readPage(){const p=location.hash.slice(1);page=["list","favs","compare","budget","guide"].includes(p)?p:"list";render()}
const narrow=window.matchMedia("(max-width:749px)");
narrow.addEventListener("change",()=>{mode=narrow.matches?"grid":"list";if(isList()) listPage()});
window.addEventListener("popstate",()=>{if(modal.open)closeModal();readPage()});
readPage();

