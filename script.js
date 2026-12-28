const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='nashikHomes1';
const P99='https://www.99acres.com/';
const CITY=P99+'property-rates-and-price-trends-in-nashik-prffid';
// name, colour, lat, lng (approx.), ₹/sq ft, source, url, date note
const A=[
['Gangapur Road','#2f5573',20.012,73.752,5400,'99acres locality table',P99+'property-rates-and-price-trends-in-makhmalabad-nasik-prffid','published about April 2026'],
['College Road','#8a4655',20.006,73.765,7500,'Eshaan Realty (upper end of range)','https://www.eshaanrealty.com/blog/nashik-flat-market-update-august-2026-locality-prices','August 2026'],
['Indira Nagar','#2e6b62',19.968,73.787,4650,'99acres locality page',P99+'indira-nagar-nasik-overview-piffid','page date not shown'],
['Pathardi Phata','#9a5b2c',19.946,73.768,4500,'99acres city page',CITY,'December 2026'],
['Nashik Road','#46608a',19.947,73.841,4600,'99acres city page',CITY,'December 2026'],
['Panchavati','#8f453a',20.012,73.800,4250,'99acres city page',CITY,'December 2026'],
['Satpur','#5d6b33',19.996,73.729,3650,'99acres city page',CITY,'December 2026'],
['Deolali','#705a4a',19.944,73.834,4662,'99acres registry transaction average',P99+'deolali-nasik-overview-piffid','page date not shown']];
const area=n=>A.find(a=>a[0]==n)||A[0];
const TYPES=['Apartment','House','Villa','Plot','Commercial'];
const VIEWS=['Front','Living room','Kitchen','Main bedroom','Second bedroom','Bathroom','Balcony','Parking','Floor plan'];
const art=(col,label,i)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"><rect width="600" height="400" fill="${col}" opacity=".18"/><rect y="290" width="600" height="110" fill="${col}" opacity=".35"/><path d="M${100+i*9} 290V170l120-80 120 80v120z" fill="${col}" opacity=".8"/><rect x="${370-i*5}" y="${180+i*5}" width="110" height="${110-i*5}" fill="${col}"/><text x="24" y="42" font-size="24" font-family="sans-serif" fill="#222">${label} (sample)</text></svg>`);
const backup={};
const PX=[16901852,33811740,7920814,15434035,33708081,27675599,38820748,30052119,37253624,11346371,14589883,5212808,39485846,34718517,26690684,10260291,6546397,31696817,20055691,17649474,34455810,1826357];
const px=(i,w=800)=>`https://images.pexels.com/photos/${PX[i%PX.length]}/pexels-photo-${PX[i%PX.length]}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const KW={Front:'house,exterior','Living room':'livingroom',Kitchen:'kitchen','Main bedroom':'bedroom','Second bedroom':'bedroom,interior',Bathroom:'bathroom',Balcony:'balcony',Parking:'parking','Floor plan':'floorplan'};
const pics=p=>{let u=p.photos||[],col=area(p.area)[1],n=(+p.id.slice(1)%9000)*10;
return u.concat(VIEWS.slice(0,Math.max(0,9-u.length)).map((v,i)=>{let k=p.type=='Plot'?'land,field':p.type=='Commercial'?(i?'office,interior':'office,building'):KW[v],url=`https://loremflickr.com/600/400/${k}?lock=${n+i}`;if(!i&&p.type!='Plot')url=px(db.list.findIndex(x=>x.id==p.id)+22);backup[url]=art(col,p.type=='Plot'||p.type=='Commercial'?'View '+(i+1):v,i);return url})).slice(0,10)};
document.addEventListener('error',e=>{let t=e.target;if(t.tagName=='IMG'&&backup[t.getAttribute('src')])t.src=backup[t.getAttribute('src')]},true);

function seed(){
const L=[];
A.forEach((a,i)=>[0,1,2].forEach(j=>{
const type=j==0?'Apartment':j==1?'Apartment':TYPES[1+i%4],deal=j==1?'Rent':'Buy';
const beds=/Plot|Commercial/.test(type)?0:1+(i+j)%3,sq=450+beds*280+i*15+j*40;
L.push({id:'p'+i+j,owner:i%2?'u3':'u2',status:i==7&&j==2?'pending':'approved',area:a[0],type,deal,beds,sqft:sq,
price:deal=='Rent'?Math.round(sq*a[4]*.0032/500)*500:Math.round(sq*a[4]*(.94+j*.05)/1e4)*1e4,
title:(beds?beds+' BHK ':'')+type+' in '+a[0],desc:'Sample listing for demonstration. Good road access, with schools and shops nearby.',photos:[]})}));
const U=[['u1','Admin','admin@demo.in','admin123','Admin'],['u2','Asha (Agent)','agent@demo.in','agent123','Agent'],['u3','Ravi (Agent)','ravi@demo.in','agent123','Agent'],['u4','Neha (Buyer)','buyer@demo.in','buyer123','Buyer']].map(([id,name,email,pass,role])=>({id,name,email,pass,role,saved:[]}));
return{users:U,list:L,enq:[],me:null,area:'',pos:null,theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}}
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){}
db=db||seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch(e){say('Browser storage is full or blocked. This change will be lost on reload.');return false}};
const say=t=>{$('#msg').textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>$('#msg').textContent='',3500)};
const me=()=>db.users.find(u=>u.id==db.me);
const role=()=>me()?.role||'Guest';
const inr=n=>'₹'+(n>=1e7?(n/1e7).toFixed(2)+' Cr':n>=1e5?(n/1e5).toFixed(1)+' L':Math.round(n).toLocaleString('en-IN'));
const price=p=>inr(p.price)+(p.deal=='Rent'?'/month':'');
const canEdit=p=>role()=='Admin'||(role()=='Agent'&&p.owner==db.me);
const live=()=>db.list.filter(p=>p.status=='approved');
let cmp=[],F={q:'',deal:'',area:'',type:'',beds:'',max:''};

const dist=(a,b)=>Math.hypot((a[0]-b[0])*111,(a[1]-b[1])*104.6);
const origin=()=>db.pos||(db.area?[area(db.area)[2],area(db.area)[3]]:null);
const near=()=>{let o=origin();return o?[...A].sort((a,b)=>dist(o,[a[2],a[3]])-dist(o,[b[2],b[3]])):A};

const opts=(list,sel,any)=>(any?`<option value="">${any}</option>`:'')+list.map(v=>`<option ${v==sel?'selected':''}>${v}</option>`).join('');
const card=p=>`<article class="card" style="--c:${area(p.area)[1]}"><a href="#p/${p.id}"><img src="${pics(p)[0]}" alt="" loading="lazy"><h3>${esc(p.title)}</h3></a><b>${price(p)}</b><div class="mute">${p.area}, ${p.sqft} sq ft, for ${p.deal=='Buy'?'sale':'rent'}</div>${actions(p)}</article>`;
const actions=p=>`<div class="row">${role()=='Buyer'||role()=='Guest'?`<button data-a="fav" data-id="${p.id}">${me()?.saved.includes(p.id)?'♥ Saved':'♡ Save'}</button>`:''}<button data-a="cmp" data-id="${p.id}">${cmp.includes(p.id)?'✓ Comparing':'Compare'}</button></div>`;
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<p>No properties here yet. Try clearing a filter or <a href="#home">browse all</a>.</p>';

function results(){
let order=near().map(a=>a[0]),max=+F.max||Infinity;
let l=live().filter(p=>(!F.deal||p.deal==F.deal)&&(!F.area||p.area==F.area)&&(!F.type||p.type==F.type)&&(!F.beds||(F.beds=='4+'?p.beds>=4:p.beds==F.beds))&&p.price<=max&&(p.title+p.area+p.desc).toLowerCase().includes(F.q.toLowerCase())).sort((a,b)=>order.indexOf(a.area)-order.indexOf(b.area));
return `<p class="mute">${l.length} properties${origin()?', nearest areas first':''}</p>`+grid(l)}

function home(){
let o=origin();
return `<div class="hero" style="--img:url('${px(4,1400)}')"><h1>Find your place in Nashik</h1><div class="row"><button class="pri" data-l="geo">Use my location</button><select data-pick>${opts(A.map(a=>a[0]),db.area,'Or pick an area')}</select></div></div>
<h2>${o?'Prices near you':'Prices by area'}</h2><div class="tiles">${near().map(a=>`<div class="tile" style="--c:${a[1]}"><b>${a[0]}</b><strong>₹${a[4].toLocaleString('en-IN')}</strong><small>per sq ft${o?', '+dist(o,[a[2],a[3]]).toFixed(1)+' km':''}</small><small><a href="${a[6]}" target="_blank" rel="noopener">${a[5]}</a>, ${a[7]}</small><small>checked 28 Dec 2026</small></div>`).join('')}</div>
<p class="mute">Indicative sale rates, not live. Sources use different methods, so compare areas with care.</p>
<div class="row"><input data-f="q" placeholder="Search" value="${esc(F.q)}"><select data-f="deal">${opts(['Buy','Rent'],F.deal,'Buy or rent')}</select><select data-f="area">${opts(A.map(a=>a[0]),F.area,'All areas')}</select><select data-f="type">${opts(TYPES,F.type,'All types')}</select><select data-f="beds">${opts(['1','2','3','4+'],F.beds,'Bedrooms')}</select><input data-f="max" type="number" min="0" placeholder="Max budget ₹" value="${esc(F.max)}"></div><div id="res">${results()}</div>`}

function detail(id){
let p=db.list.find(x=>x.id==id);
if(!p||(p.status!='approved'&&!canEdit(p)))return '<p>This listing is not available. <a href="#home">Browse listings</a></p>';
let im=pics(p),u=me(),o=db.users.find(x=>x.id==p.owner);
return `<div style="--c:${area(p.area)[1]}"><h1>${esc(p.title)}</h1><h2>${price(p)}</h2><img class="main" id="big" src="${im[0]}" alt="Property photo" style="max-width:760px"><div class="thumbs">${im.map((s,i)=>`<img src="${s}" data-a="pic" alt="Photo ${i+1}" tabindex="0" class="${i?'':'on'}">`).join('')}</div>
<p>${p.type} for ${p.deal=='Buy'?'sale':'rent'} in ${p.area}. ${p.beds?p.beds+' bedrooms, ':''}${p.sqft} sq ft. Listed by ${esc(o?.name||'Nashik Homes')}.</p><p>${esc(p.desc)}</p>${actions(p)}${p.deal=='Buy'?`<a class="btn" href="#emi/${p.price}">Calculate EMI</a>`:''}
<h2>Enquire</h2>${role()=='Buyer'?`<form class="form" data-s="enq" data-id="${p.id}"><input name="name" required value="${esc(u.name)}" aria-label="Name"><input name="phone" required pattern="[6-9][0-9]{9}" placeholder="10-digit mobile number"><textarea name="text" required>I am interested in this property.</textarea><button class="pri">Send enquiry</button></form>`:role()=='Guest'?'<p><a href="#login">Log in as a buyer</a> to send an enquiry.</p>':'<p class="mute">Enquiries are sent from buyer accounts.</p>'}</div>`}

const enqTable=l=>l.length?`<div class="scroll"><table><tr><th>Date</th><th>Property</th><th>From</th><th>Message</th></tr>${l.map(e=>`<tr><td>${e.date}</td><td>${esc(db.list.find(p=>p.id==e.pid)?.title||'Removed listing')}</td><td>${esc(e.name)}<br>${esc(e.phone)}</td><td>${esc(e.text)}</td></tr>`).join('')}</table></div>`:'<p>No enquiries yet.</p>';

function dash(){
let r=role();
if(r=='Guest')return login();
if(r=='Buyer')return '<h1>My enquiries</h1>'+enqTable(db.enq.filter(e=>e.buyer==db.me));
let mine=db.list.filter(canEdit),ids=mine.map(p=>p.id);
return `<h1>${r} dashboard</h1><div class="stats">${[['Listings',mine.length],['Pending',mine.filter(p=>p.status=='pending').length],['Enquiries',db.enq.filter(e=>r=='Admin'||ids.includes(e.pid)).length],...(r=='Admin'?[['Users',db.users.length]]:[])].map(([n,v])=>`<div class="stat">${n}<strong>${v}</strong></div>`).join('')}</div><a class="btn pri" href="#edit">Add listing</a>
<h2>Listings</h2><div class="scroll"><table>${mine.map(p=>`<tr><td><a href="#p/${p.id}">${esc(p.title)}</a></td><td>${price(p)}</td><td>${p.status}</td><td>${r=='Admin'&&p.status=='pending'?`<button data-a="ok" data-id="${p.id}">Approve</button> `:''}<a class="btn" href="#edit/${p.id}">Edit</a>${r=='Admin'?` <button data-a="del" data-id="${p.id}">Delete</button>`:''}</td></tr>`).join('')}</table></div>
${r=='Admin'?`<h2>Users</h2><div class="scroll"><table>${db.users.map(u=>`<tr><td>${esc(u.name)}<br>${esc(u.email)}</td><td>${u.id==db.me?'Admin (you)':`<select data-role="${u.id}">${opts(['Admin','Agent','Buyer'],u.role)}</select> <button data-a="deluser" data-id="${u.id}">Delete</button>`}</td></tr>`).join('')}</table></div>`:''}
<h2>Enquiries</h2>${enqTable(db.enq.filter(e=>r=='Admin'||ids.includes(e.pid)))}`}

function edit(id){
let p=db.list.find(x=>x.id==id);
if(!['Admin','Agent'].includes(role())||(id&&(!p||!canEdit(p))))return '<p>You do not have permission to edit this.</p>';
p=p||{title:'',price:'',sqft:'',beds:2,desc:''};
return `<h1>${id?'Edit':'Add'} listing</h1><form class="form" data-s="list" data-id="${id||''}"><label>Title<br><input name="title" required value="${esc(p.title)}"></label><select name="deal">${opts(['Buy','Rent'],p.deal)}</select><select name="area">${opts(A.map(a=>a[0]),p.area)}</select><select name="type">${opts(TYPES,p.type)}</select><label>Bedrooms<br><input name="beds" type="number" min="0" max="10" required value="${p.beds}"></label><label>Area in sq ft<br><input name="sqft" type="number" min="1" required value="${p.sqft}"></label><label>Price in ₹ (monthly for rent)<br><input name="price" type="number" min="1" required value="${p.price}"></label><textarea name="desc" required placeholder="Description">${esc(p.desc)}</textarea><label>Photos (up to 10; replaces earlier uploads)<br><input name="files" type="file" accept="image/*" multiple></label><button class="pri">Save listing</button></form>`}

const field=(n,l,t='text',x='')=>`<label class="f"><input name="${n}" type="${t}" placeholder=" " required ${x}><span>${l}</span></label>`;
function login(k){
k=['agent','admin'].includes(k)?k:'buyer';
let R=k[0].toUpperCase()+k.slice(1),[img,h,t]={buyer:[20,'Welcome home','Save homes, compare them and contact agents.'],agent:[2,'Agent workspace','Manage your listings and enquiries.'],admin:[33808,'Admin console','Approve listings and manage users.']}[k];
return `<div class="auth ${k}" style="--img:url('${px(img==33808?9:img,1400)}')">${k=='admin'?'':`<div class="photo"><h1>${h}</h1><p>${t}</p></div>`}<div class="pane"><div class="row">${['buyer','agent','admin'].map(x=>`<a class="btn ${x==k?'pri':''}" href="#login/${x}">${x[0].toUpperCase()+x.slice(1)}</a>`).join('')}</div>
<h2>${k=='admin'?h:R+' log in'}</h2><form class="form" data-s="login" data-role="${R}">${field('email','Email','email')}${field('pass','Password','password')}<button class="pri">Log in</button></form><div class="row"><button data-a="demo" data-id="${k}">Use demo ${k} login</button></div>
${k=='admin'?'<p class="mute">Admin accounts cannot be created here.</p>':`<details><summary>Create ${k=='agent'?'an agent':'a buyer'} account</summary><br><form class="form" data-s="signup"><input type="hidden" name="role" value="${R}">${field('name','Name')}${field('email','Email','email')}${field('pass','Password (6+ characters)','password','minlength="6"')}<button class="pri">Create account</button></form></details>`}</div></div>`}

function compare(){
let l=cmp.map(i=>db.list.find(p=>p.id==i)).filter(Boolean);
if(!l.length)return '<h1>Compare</h1><p>Choose Compare on up to 3 properties.</p>';
let rows=[['Price',price],['Area',p=>p.area],['Type',p=>p.type],['For',p=>p.deal],['Bedrooms',p=>p.beds||'None'],['Size',p=>p.sqft+' sq ft'],['Per sq ft',p=>inr(p.price/p.sqft)]];
return `<h1>Compare</h1><div class="scroll"><table><tr><th></th>${l.map(p=>`<th><a href="#p/${p.id}">${esc(p.title)}</a><br><button data-a="cmp" data-id="${p.id}">Remove</button></th>`).join('')}</tr>${rows.map(([n,f])=>`<tr><th>${n}</th>${l.map(p=>`<td>${f(p)}</td>`).join('')}</tr>`).join('')}</table></div>`}

const emi=v=>`<h1>EMI calculator</h1><form class="form" id="emi"><label>Property price ₹<br><input name="p" type="number" min="0" value="${+v||5000000}"></label><label>Down payment %<br><input name="d" type="number" min="0" max="100" value="20"></label><label>Interest % a year<br><input name="r" type="number" min="0" step="0.05" value="8.5"></label><label>Years<br><input name="y" type="number" min="1" max="30" value="20"></label></form><h2 id="out"></h2><p class="mute">An estimate. The rate is an example, so check your lender's current offer.</p>`;
function calc(){let f=$('#emi');if(!f)return;let P=f.p.value*(1-f.d.value/100),r=f.r.value/1200,n=f.y.value*12,m=r?P*r/(1-(1+r)**-n):P/n;$('#out').textContent=n>0&&P>=0?`EMI ₹${Math.round(m).toLocaleString('en-IN')} a month. Loan ${inr(P)}, total interest ${inr(m*n-P)}.`:'Enter valid values.'}

const I={Home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',Buy:'M4 21V3h10v18M14 9h6v12M2 21h20M8 7h2M8 11h2M8 15h2',Rent:'M14 8a6 6 0 1 0-4 5.700L12 16h3v3h4v-4l-5.500-5.500zM7 7h.1',Location:'M12 22s7-6.500 7-13a7 7 0 1 0-14 0c0 6.500 7 13 7 13zM12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',Prices:'M4 20V10M10 20V4M16 20v-7M22 20H2',Saved:'M12 21C-6 9 6-1 12 7c6-8 18 2 0 14z',Compare:'M8 3v18M8 3L4 7M8 3l4 4M16 21V3M16 21l-4-4M16 21l4-4',EMI:'M5 3h14v18H5zM8 7h8M8 12h2M14 12h2M8 17h2M14 17h2',Dashboard:'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z','Add listing':'M12 5v14M5 12h14',Theme:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z',Account:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-8 16-8 16 0'};
const ico=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
function sidebar(){
let u=me(),r=role(),l=(h,n,t=n,b)=>`<a href="#${h}">${ico(n)}${t}${b?`<em>${b}</em>`:''}</a>`;
return `<div class="brand">Nashik Homes<button data-l="menu" aria-label="Menu">☰</button></div><nav><h6>Explore</h6>${l('home','Home')}${l('buy','Buy')}${l('rent','Rent')}${l('location','Location','Location and map')}${l('prices','Prices','Area prices')}<h6>Tools</h6>${r=='Buyer'?l('saved','Saved','Saved',u.saved.length):''}${l('compare','Compare','Compare',cmp.length)}${l('emi','EMI','EMI calculator')}<h6>Account</h6>${u?l('dash','Dashboard',r=='Buyer'?'My enquiries':'Dashboard')+(r!='Buyer'?l('edit','Add listing'):''):l('login','Account','Log in')}<button data-a="theme">${ico('Theme')}${db.theme=='dark'?'Light':'Dark'} mode</button>${u?`<div class="who"><i>${esc(u.name[0])}</i><div><b>${esc(u.name)}</b><br><small>${r}</small></div></div><button data-a="out">Log out</button>`:''}</nav>`}

const getJSON=async u=>{let r=await fetch(u,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error(r.status);return r.json()};
const OSM='https://nominatim.openstreetmap.org/';
const map=(a,b)=>`<iframe title="Map" src="https://www.openstreetmap.org/export/embed.html?bbox=${b-.015},${a-.01},${+b+.015},${+a+.01}&layer=mapnik&marker=${a},${b}"></iframe><small class="mute">Map data © OpenStreetMap contributors</small>`;
async function setPos(a,b,label){
if(dist([a,b],[20,73.78])>40)return say('That point is outside Nashik. Search an area or pick one.');
db.pos=[a,b];db.area=A.reduce((x,y)=>dist(db.pos,[x[2],x[3]])<dist(db.pos,[y[2],y[3]])?x:y)[0];db.label=label||'';save();render();
if(!label)try{let j=await getJSON(`${OSM}reverse?format=jsonv2&lat=${a}&lon=${b}`);db.label=j.display_name;save();render()}catch(e){say('Location set. The address lookup did not respond.')}}
function location_(){
let o=origin();
return `<h1>Location and map</h1><div class="row"><button class="pri" data-l="geo">Use my GPS location</button><button data-l="ip">Estimate from internet connection</button></div><form class="row" id="find"><input name="q" required placeholder="Search a place in Nashik"><button>Search</button></form><div id="hits" class="row"></div>
${o?`<p><b>${db.pos?'Your point':db.area}</b><br>${esc(db.label||'')}</p>${map(...o)}<div class="row">${['school','hospital','bank','restaurant','fuel'].map(k=>`<button data-l="near" data-k="${k}">Nearby: ${k}</button>`).join('')}</div><div id="near"></div><h2>Closest areas</h2><div class="row">${near().slice(0,4).map(a=>`<a class="btn" href="#home">${a[0]}, ${dist(o,[a[2],a[3]]).toFixed(1)} km</a>`).join('')}</div>`:'<p>Set a location to see the map and what is nearby.</p>'}`}
const prices=()=>`<h1>Area prices</h1><div class="card">${[...A].sort((a,b)=>b[4]-a[4]).map(a=>`<p style="--c:${a[1]}">${a[0]}: <b>₹${a[4].toLocaleString('en-IN')}</b> per sq ft<span class="bar" style="display:block;width:${a[4]/75}%"></span><small class="mute"><a href="${a[6]}" target="_blank" rel="noopener">${a[5]}</a>, ${a[7]}, checked 28 Dec 2026</small></p>`).join('')}</div>`;
document.addEventListener('click',async e=>{
let b=e.target.closest('[data-l]');if(!b)return;let k=b.dataset.l;
if(k=='menu')return $('header').classList.toggle('open');
if(k=='geo'){if(!navigator.geolocation)return say('GPS is not available here.');say('Finding you…');
navigator.geolocation.getCurrentPosition(g=>setPos(g.coords.latitude,g.coords.longitude),x=>say(x.code==1?'Location permission was denied. Allow it in browser settings or search instead.':'GPS did not respond. Search instead.'),{enableHighAccuracy:true,timeout:15000})}
if(k=='ip')try{let j=await getJSON('https://ipapi.co/json/');setPos(j.latitude,j.longitude)}catch(x){say('The estimate service did not respond. Search instead.')}
if(k=='hit')setPos(+b.dataset.a1,+b.dataset.o,b.textContent);
if(k=='near'){let box=$('#near'),[a,o]=origin(),t=b.dataset.k;box.textContent='Loading…';
try{let j=await getJSON('https://overpass-api.de/api/interpreter?data='+encodeURIComponent(`[out:json][timeout:15];nwr(around:2500,${a},${o})[amenity=${t}];out center 60;`));
let l=j.elements.filter(x=>x.tags?.name).map(x=>{let c=x.center||x;return[x.tags.name,dist([a,o],[c.lat,c.lon])]}).sort((x,y)=>x[1]-y[1]).slice(0,8);
box.innerHTML=l.length?`<ul>${l.map(x=>`<li>${esc(x[0])}, ${x[1].toFixed(1)} km</li>`).join('')}</ul>`:'No named places found within 2.5 km.'}catch(x){box.textContent='The places service is busy. Try again in a minute.'}}});
document.addEventListener('submit',async e=>{
if(e.target.id!='find')return;let box=$('#hits');box.textContent='Searching…';
try{let j=await getJSON(`${OSM}search?format=jsonv2&limit=5&viewbox=73.65,20.08,73.92,19.88&bounded=1&q=${encodeURIComponent(e.target.q.value)}`);
box.innerHTML=j.length?j.map(x=>`<button data-l="hit" data-a1="${x.lat}" data-o="${x.lon}">${esc(x.display_name)}</button>`).join(''):'No match in Nashik. Try a shorter name.'}catch(x){box.textContent='Search did not respond. Try again shortly.'}});

function render(){
let [v,id]=location.hash.slice(1).split('/'),u=me();
document.documentElement.dataset.theme=db.theme;
document.documentElement.style.setProperty('--c',db.area?area(db.area)[1]:'#8e1b26');
$('header').innerHTML=sidebar();$('header').classList.remove('open');
$('main').innerHTML=v=='p'?detail(id):v=='location'?location_():v=='prices'?prices():v=='login'?login(id):v=='dash'?dash():v=='edit'?edit(id):v=='compare'?compare():v=='emi'?emi(id):v=='saved'?'<h1>Saved properties</h1>'+(role()=='Buyer'?grid(live().filter(p=>u.saved.includes(p.id))):'<p>Log in as a buyer.</p>'):home();
document.querySelectorAll('header a').forEach(a=>a.classList.toggle('on',a.hash=='#'+(v||'home')));
calc()}
const go=h=>{location.hash==h?render():location.hash=h};

document.addEventListener('click',e=>{
let b=e.target.closest('[data-a]');if(!b)return;
let {a,id}=b.dataset,adm=role()=='Admin';
if(a=='pic'){$('#big').src=b.src;document.querySelectorAll('.thumbs img').forEach(i=>i.classList.toggle('on',i==b));return}
if((a=='del'||a=='deluser')&&!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to delete';return}
if(a=='theme')db.theme=db.theme=='dark'?'light':'dark';
if(a=='out'){db.me=null;save();return go('#home')}
if(a=='demo'){db.me=db.users.find(u=>u.email==id+'@demo.in')?.id||null;save();if(!db.me)return say('That demo account was deleted.');return go(id=='buyer'?'#home':'#dash')}
if(a=='fav'){if(!me())return go('#login');let s=me().saved;s.includes(id)?s.splice(s.indexOf(id),1):s.push(id)}
if(a=='cmp'){if(cmp.includes(id))cmp=cmp.filter(x=>x!=id);else if(cmp.length<3)cmp.push(id);else return say('You can compare 3 at a time.')}
if(a=='ok'&&adm)db.list.find(p=>p.id==id).status='approved';
if(a=='del'&&adm)db.list=db.list.filter(p=>p.id!=id);
if(a=='deluser'&&adm){db.users=db.users.filter(u=>u.id!=id);db.list.forEach(p=>{if(p.owner==id)p.owner=db.me})}
save();render()});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.a=='pic')e.target.click()});
document.addEventListener('input',e=>{let t=e.target;if(t.dataset.f){F[t.dataset.f]=t.value;$('#res').innerHTML=results()}calc()});
document.addEventListener('change',e=>{let t=e.target;
if('pick'in t.dataset){db.area=t.value;db.pos=null;db.label='';save();render()}
if(t.dataset.role&&role()=='Admin'){db.users.find(u=>u.id==t.dataset.role).role=t.value;save();render()}});

const shrink=f=>new Promise((ok,no)=>{let i=new Image,u=URL.createObjectURL(f);i.onload=()=>{let c=document.createElement('canvas'),k=Math.min(1,700/i.width);c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.6))};i.onerror=no;i.src=u});
document.addEventListener('submit',async e=>{
e.preventDefault();
let f=e.target,s=f.dataset.s,d=Object.fromEntries(new FormData(f)),id=f.dataset.id;
if(!s)return;
if(s=='login'){let u=db.users.find(u=>u.email==d.email.toLowerCase()&&u.pass==d.pass&&u.role==f.dataset.role);if(!u)return say('Wrong email or password for this login page.');db.me=u.id;save();return go(u.role=='Buyer'?'#home':'#dash')}
if(s=='signup'){d.email=d.email.toLowerCase();if(db.users.some(u=>u.email==d.email))return say('That email already has an account. Log in.');if(!['Buyer','Agent'].includes(d.role))return;let u={...d,id:'u'+Date.now(),saved:[]};db.users.push(u);db.me=u.id;save();return go('#home')}
if(s=='enq'&&role()=='Buyer'){db.enq.unshift({...d,pid:id,buyer:db.me,date:new Date().toLocaleDateString('en-IN')});if(save()){f.reset();say('Enquiry saved. The agent can see it in this browser.')}}
if(s=='list'){
let old=db.list.find(p=>p.id==id);
if(!['Admin','Agent'].includes(role())||(old&&!canEdit(old)))return;
let files=[...f.files.files].slice(0,10),photos=old?.photos||[];
try{if(files.length)photos=await Promise.all(files.map(shrink))}catch(x){return say('One photo could not be read. Use JPG or PNG.')}
delete d.files;
let p={...old,...d,id:id||'p'+Date.now(),owner:old?.owner||db.me,status:role()=='Admin'?old?.status||'approved':'pending',photos,price:+d.price,beds:+d.beds,sqft:+d.sqft};
let before=db.list;db.list=old?before.map(x=>x.id==id?p:x):[p,...before];
if(!save()){db.list=before;return}
say(p.status=='pending'?'Saved. Waiting for admin approval.':'Listing saved.');go('#dash')}});
addEventListener('hashchange',()=>{let h=location.hash;if(/^#(home|buy|rent)$/.test(h))F.deal={'#buy':'Buy','#rent':'Rent'}[h]||'';render();scrollTo(0,0);if(h=='#buy'||h=='#rent')$('#res').scrollIntoView()});
render();