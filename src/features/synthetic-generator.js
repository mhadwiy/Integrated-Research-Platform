export function createHierarchicalSyntheticGenerator({ React, notify, saveDataset, existingDictionary }) {
const h=React.createElement;
const [g,sg]=React.useState({title:"Simulasi Model Penelitian",purpose:"Pembelajaran dan uji instrumen",sample:200,timestamp:false,scale:5,seed:20261230,start:"2026-01-01T08:00",end:"2026-03-31T17:00"});
const item=n=>({id:crypto.randomUUID(),name:"Item "+n,value:.7});
const sub=n=>({id:crypto.randomUUID(),name:"Subdimensi "+n,value:.7,items:[item(1),item(2),item(3)]});
const dim=n=>({id:crypto.randomUUID(),name:"Dimensi "+n,value:.7,subdimensions:[sub(1)]});
const makeC=n=>({id:crypto.randomUUID(),name:"Konstruk "+n,validity:.3,dimensions:[dim(1)]});
const [cs,sc]=React.useState([makeC(1)]),[busy,sb]=React.useState(false);
const historyKey="irp.synthetic.history.v2";
const [history,setHistory]=React.useState(()=>{try{return JSON.parse(localStorage.getItem(historyKey)||"[]")}catch{return []}});
const [relations,setRelations]=React.useState([]),[edgeFrom,setEdgeFrom]=React.useState("0"),[edgeTo,setEdgeTo]=React.useState("1"),[edgeBeta,setEdgeBeta]=React.useState(.3);
const restoreHistory=x=>{sg(x.config);sc(x.constructs);setRelations(x.relations||[]);notify("Konfigurasi riwayat dimuat. Anda dapat mengedit lalu generate kembali.")};
const addRelation=()=>{const from=Number(edgeFrom),to=Number(edgeTo);if(from===to||!cs[from]||!cs[to])return notify("Pilih dua konstruk yang berbeda.");const reaches=(a,b,seen=new Set())=>a===b?true:seen.has(a)?false:(seen.add(a),relations.filter(x=>x.from===a).some(x=>reaches(x.to,b,seen)));if(reaches(to,from))return notify("Relasi membentuk siklus. Ubah arah jalur agar model tetap acyclic.");if(relations.some(x=>x.from===from&&x.to===to))return notify("Jalur antar konstruk tersebut sudah ada.");setRelations(old=>[...old,{id:crypto.randomUUID(),from,to,beta:Math.max(.1,Math.min(.9,Number(edgeBeta)||.3))}])};
const setG=(k,v)=>sg(o=>({...o,[k]:v}));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:.7;
const sync=c=>{const dimensions=c.dimensions.map(d=>({...d,subdimensions:d.subdimensions.map(s=>({...s,value:avg(s.items.map(i=>i.value))})),value:avg(d.subdimensions.map(s=>avg(s.items.map(i=>i.value))))}));return {...c,dimensions,value:avg(dimensions.map(d=>d.value))}};
const upd=(ci,fn)=>sc(old=>old.map((c,i)=>i===ci?sync(fn(c)):c));
const name=(ci,di,si,ii,level,v)=>upd(ci,c=>({...c,name:level==="c"?v:c.name,dimensions:c.dimensions.map((d,i)=>i!==di?d:level==="d"?{...d,name:v}:{...d,subdimensions:d.subdimensions.map((s,j)=>j!==si?s:level==="s"?{...s,name:v}:{...s,items:s.items.map((x,k)=>k===ii?{...x,name:v}:x)})})}));
const setItem=(ci,di,si,ii,v)=>upd(ci,c=>({...c,dimensions:c.dimensions.map((d,i)=>i!==di?d:{...d,subdimensions:d.subdimensions.map((s,j)=>j!==si?s:{...s,items:s.items.map((x,k)=>k===ii?{...x,value:v}:x)})})}));
const setSub=(ci,di,si,v)=>upd(ci,c=>({...c,dimensions:c.dimensions.map((d,i)=>i!==di?d:{...d,subdimensions:d.subdimensions.map((s,j)=>j!==si?s:{...s,items:s.items.map(x=>({...x,value:v}))})})}));
const setDim=(ci,di,v)=>upd(ci,c=>({...c,dimensions:c.dimensions.map((d,i)=>i!==di?d:{...d,subdimensions:d.subdimensions.map(s=>({...s,items:s.items.map(x=>({...x,value:v}))}))})}));
const addDim=ci=>upd(ci,c=>({...c,dimensions:[...c.dimensions,dim(c.dimensions.length+1)]}));
const addSub=(ci,di)=>upd(ci,c=>({...c,dimensions:c.dimensions.map((d,i)=>i===di?{...d,subdimensions:[...d.subdimensions,sub(d.subdimensions.length+1)]}:d)}));
const addItem=(ci,di,si)=>upd(ci,c=>({...c,dimensions:c.dimensions.map((d,i)=>i===di?{...d,subdimensions:d.subdimensions.map((s,j)=>j===si?{...s,items:[...s.items,item(s.items.length+1)]}:s)}:d)}));
const remove=(ci,di,si,ii,level)=>upd(ci,c=>({...c,dimensions:level==="d"?(c.dimensions.length===1?c.dimensions:c.dimensions.filter((_,i)=>i!==di)):c.dimensions.map((d,i)=>i!==di?d:{...d,subdimensions:level==="s"?(d.subdimensions.length===1?d.subdimensions:d.subdimensions.filter((_,j)=>j!==si)):d.subdimensions.map((s,j)=>j!==si?s:{...s,items:s.items.length===1?s.items:s.items.filter((_,k)=>k!==ii)})})}));
const field=(label,v,fn,type="text",props={})=>h("div",{className:"form-field"},h("label",null,label),h("input",{type,value:v,onChange:e=>fn(type==="number"?Number(e.target.value):e.target.value),...props}));
const val=(label,v,fn)=>field(label,Number(v).toFixed(2),x=>fn(Math.max(.01,Math.min(.99,x))),"number",{min:.01,max:.99,step:.01});
const btn=(text,fn,cls="secondary",disabled=false)=>h("button",{type:"button",className:cls,onClick:fn,disabled},text);
const dimensions=(c,ci)=>c.dimensions.map((d,di)=>h("div",{className:"syn-dimension",key:d.id},
h("div",{className:"syn-node-head"},h("b",null,"Dimensi "+(di+1)+" · tersinkron "+d.value.toFixed(2)),btn("+ Subdimensi",()=>addSub(ci,di)),btn("− Dimensi",()=>remove(ci,di,0,0,"d"),"danger",c.dimensions.length===1)),
h("div",{className:"form-two"},field("Nama dimensi",d.name,v=>name(ci,di,0,0,"d",v)),val("Nilai parameter dimensi",d.value,v=>setDim(ci,di,v))),
d.subdimensions.map((s,si)=>h("div",{className:"syn-subdimension",key:s.id},
h("div",{className:"syn-node-head"},h("b",null,"Subdimensi "+(si+1)+" · tersinkron "+s.value.toFixed(2)),h("span",null,btn("+ Item",()=>addItem(ci,di,si)),btn("− Subdimensi",()=>remove(ci,di,si,0,"s"),"danger",d.subdimensions.length===1))),
h("div",{className:"form-two"},field("Nama subdimensi",s.name,v=>name(ci,di,si,0,"s",v)),val("Nilai parameter subdimensi",s.value,v=>setSub(ci,di,si,v))),
s.items.map((it,ii)=>h("div",{className:"syn-item-row",key:it.id},h("span",null,"Item "+(ii+1)),field("Nama item",it.name,v=>name(ci,di,si,ii,"i",v)),val("Nilai loading item",it.value,v=>setItem(ci,di,si,ii,v)),btn("−",()=>remove(ci,di,si,ii,"i"),"danger",s.items.length===1)))
))));
const cards=cs.map((c,ci)=>h("article",{className:"syn-construct",key:c.id},
h("header",{className:"syn-construct-head"},h("h3",null,"Konstruk "+(ci+1)),btn("− Hapus konstruk",()=>sc(old=>old.length===1?old:old.filter((_,i)=>i!==ci)),"danger",cs.length===1)),
h("div",{className:"form-two"},field("Nama konstruk",c.name,v=>name(ci,0,0,0,"c",v)),val("Ambang validitas item (r minimum)",c.validity,v=>upd(ci,x=>({...x,validity:v})))),
dimensions(c,ci),btn("+ Dimensi",()=>addDim(ci))));
const total=cs.reduce((a,c)=>a+c.dimensions.reduce((b,d)=>b+d.subdimensions.reduce((z,s)=>z+s.items.length,0),0),0);
const generate=async()=>{
if(!g.title.trim()||!g.purpose.trim())return notify("Judul penelitian dan tujuan simulasi wajib diisi.");
if(!Number.isInteger(g.sample)||g.sample<10||g.sample>50000)return notify("Jumlah sampel harus 10 sampai 50.000.");
if(!Number.isInteger(g.seed)||g.seed<0||g.seed>2147483647)return notify("Seed harus bilangan bulat 0 sampai 2.147.483.647.");
if(total>250)return notify("Jumlah item maksimum 250.");
    if(g.sample*total>2000000)return notify("Jumlah sampel × item melebihi 2.000.000 sel. Kurangi jumlah sampel atau item agar browser tetap stabil.");
if(g.timestamp&&new Date(g.end)<=new Date(g.start))return notify("Tanggal akhir harus setelah tanggal mulai.");
sb(true);
try{
let state=(g.seed>>>0)||1;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
const normal=()=>{const u=Math.max(rand(),1e-12),v=rand();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
const cols=["respondent_id"],labels={};
cs.forEach((c,ci)=>c.dimensions.forEach((d,di)=>d.subdimensions.forEach((s,si)=>s.items.forEach((it,ii)=>{const k="K"+(ci+1)+"_D"+(di+1)+"_SD"+(si+1)+"_I"+(ii+1);cols.push(k);labels[k]=c.name+" / "+d.name+" / "+s.name+" / "+it.name;}))));
if(g.timestamp)cols.push("timestamp");
const min=new Date(g.start).getTime(),max=new Date(g.end).getTime(),mid=(g.scale+1)/2,spread=(g.scale-1)/1.65,rows=[];
for(let n=0;n<g.sample;n++){const row={respondent_id:"R"+String(n+1).padStart(5,"0")};const latentByConstruct=cs.map(()=>normal());relations.forEach(edge=>{latentByConstruct[edge.to]=latentByConstruct[edge.to]*Math.sqrt(1-edge.beta*edge.beta)+edge.beta*latentByConstruct[edge.from]});cs.forEach((c,ci)=>{const latent=latentByConstruct[ci];c.dimensions.forEach((d,di)=>{const dl=.72*latent+.694*normal();d.subdimensions.forEach((s,si)=>{const sl=.78*dl+.626*normal();s.items.forEach((it,ii)=>{const k="K"+(ci+1)+"_D"+(di+1)+"_SD"+(si+1)+"_I"+(ii+1),signal=it.value*sl+Math.sqrt(Math.max(0,1-it.value*it.value))*normal();row[k]=Math.max(1,Math.min(g.scale,Math.round(mid+signal*spread)));});});});});if(g.timestamp)row.timestamp=new Date(min+rand()*(max-min)).toISOString();rows.push(row);}
const dictionary={...existingDictionary};cols.forEach(k=>dictionary[k]={label:labels[k]||k,type:k==="respondent_id"||k==="timestamp"?"text":"numeric",level:k==="respondent_id"?"id":k==="timestamp"?"nominal":"ordinal",role:"synthetic",valueLabels:{}});
const structure=cs.map(c=>({name:c.name,validityThreshold:c.validity,dimensions:c.dimensions.map(d=>({name:d.name,value:d.value,subdimensions:d.subdimensions.map(s=>({name:s.name,value:s.value,items:s.items.map(i=>({name:i.name,value:i.value}))}))}))}));
const meta={SIMULATED_DATA:true,title:g.title,purpose:g.purpose,seed:g.seed,generatorVersion:"IRP-Hierarchical-CTT 2.0",createdAt:new Date().toISOString(),sampleSize:g.sample,scale:"Likert 1-"+g.scale,timestampEnabled:g.timestamp,timestampStart:g.timestamp?g.start:null,timestampEnd:g.timestamp?g.end:null,constructs:structure,totalConstructs:cs.length,totalDimensions:cs.reduce((a,c)=>a+c.dimensions.length,0),totalSubdimensions:cs.reduce((a,c)=>a+c.dimensions.reduce((b,d)=>b+d.subdimensions.length,0),0),totalItems:total,method:"Hierarchical latent-variable simulation with item-level measurement error and ordinal discretization.",limitations:"Target values are simulation parameters, not guarantees of empirical validity or reliability."};
await saveDataset({rows,rawRows:structuredClone(rows),columns:cols,dictionary,sourceName:"SIMULATED_DATA_seed_"+g.seed+".csv",syntheticMeta:meta});const entry={id:crypto.randomUUID(),title:g.title,createdAt:new Date().toISOString(),config:structuredClone(g),constructs:structuredClone(cs),relations:structuredClone(relations),meta};const next=[entry,...history].slice(0,50);setHistory(next);localStorage.setItem(historyKey,JSON.stringify(next));notify("Dataset sintetis berhasil dibuat: "+g.sample+" responden, "+cs.length+" konstruk, "+total+" item.");
}catch(err){notify("Generator gagal: "+(err?.message||"kesalahan tidak diketahui"));}finally{sb(false);}
};
const modelView=h("section",{className:"panel syn-section"},h("h2",null,"C. Model Struktural Antar Konstruk"),h("p",null,"Atur arah pengaruh antar konstruk. Hubungan divisualisasikan sebagai model jalur dan koefisiennya memengaruhi simulasi variabel laten."),h("div",{className:"form-two"},h("div",{className:"form-field"},h("label",null,"Konstruk asal"),h("select",{value:edgeFrom,onChange:e=>setEdgeFrom(e.target.value)},cs.map((c,i)=>h("option",{value:String(i),key:c.id},c.name)))),h("div",{className:"form-field"},h("label",null,"Konstruk tujuan"),h("select",{value:edgeTo,onChange:e=>setEdgeTo(e.target.value)},cs.map((c,i)=>h("option",{value:String(i),key:c.id},c.name)))),val("Koefisien jalur (β)",edgeBeta,setEdgeBeta)),btn("+ Tambahkan jalur",addRelation,"primary"),h("div",{className:"syn-model-row"},cs.map((c,i)=>h("div",{className:"syn-model-node",key:c.id},h("b",null,c.name),h("small",null,"Konstruk "+(i+1)))),relations.map(edge=>h("div",{className:"syn-model-edge",key:edge.id},h("b",null,cs[edge.from]?.name+" → "+cs[edge.to]?.name),h("span",null,"β = "+edge.beta.toFixed(2)),btn("Hapus",()=>setRelations(old=>old.filter(x=>x.id!==edge.id)),"danger")))),relations.length?h("p",{className:"hint"},"Arah panah menunjukkan konstruk asal ke konstruk tujuan. Siklus antar konstruk tidak diperbolehkan."):h("p",null,"Belum ada jalur. Tambahkan hubungan antar konstruk untuk membentuk model."));
return h(React.Fragment,null,
h("div",{className:"notice warning"},"Dataset yang dihasilkan adalah simulasi, bukan data lapangan dan tidak boleh disajikan sebagai respons empiris."),
h("section",{className:"panel syn-section"},h("h2",null,"A. Isian Umum"),h("p",null,"Informasi penelitian dan parameter pembentukan dataset."),
h("div",{className:"form-two"},field("Judul penelitian",g.title,v=>setG("title",v)),field("Tujuan simulasi",g.purpose,v=>setG("purpose",v))),
h("div",{className:"form-two"},field("Jumlah sampel",g.sample,v=>setG("sample",v),"number",{min:10,max:50000}),h("div",{className:"form-field"},h("label",null,"Skala respons"),h("select",{value:g.scale,onChange:e=>setG("scale",Number(e.target.value))},[2,4,5,6,7,10].map(n=>h("option",{key:n,value:n},"Likert 1–"+n))))),
h("div",{className:"form-two"},field("Seed",g.seed,v=>setG("seed",v),"number",{min:0,max:2147483647}),h("div",{className:"syn-seed-help"},h("b",null,"Reproducibility"),h("span",null,"Seed dan konfigurasi sama menghasilkan data sama."))),
h("label",{className:"checkline"},h("input",{type:"checkbox",checked:g.timestamp,onChange:e=>setG("timestamp",e.target.checked)})," Sertakan timestamp"),
g.timestamp?h("div",{className:"form-two"},field("Waktu mulai",g.start,v=>setG("start",v),"datetime-local"),field("Waktu selesai",g.end,v=>setG("end",v),"datetime-local")):null),
h("section",{className:"panel syn-section"},h("h2",null,"B. Isian Konstruk"),h("p",null,"Mulai dari satu konstruk. Tambahkan konstruk lain sesuai model penelitian."),cards,btn("+ Konstruk",()=>sc(old=>[...old,makeC(old.length+1)]),"primary"),h("p",{className:"syn-summary"},cs.length+" konstruk · "+total+" item · maksimum 250 item")),
modelView,
h("section",{className:"panel syn-section"},h("h2",null,"D. Riwayat Generator"),h("p",null,"Riwayat disimpan secara lokal pada browser ini. Pilih Edit untuk memulihkan konfigurasi, memperbaikinya, dan menjalankan ulang tanpa membuat rancangan dari awal."),history.length?history.map(x=>h("div",{className:"run-row",key:x.id},h("div",null,h("b",null,x.title),h("small",null,new Date(x.createdAt).toLocaleString("id-ID")+" · "+x.meta.sampleSize+" sampel · "+x.meta.totalConstructs+" konstruk · "+x.meta.totalItems+" item")),btn("Edit konfigurasi",()=>restoreHistory(x)))):h("div",{className:"empty small"},h("h3",null,"Belum ada riwayat generate"),h("p",null,"Riwayat akan muncul setelah dataset pertama berhasil dibuat."))),
h("div",{className:"syn-footer"},h("p",null,"Nilai parameter dimensi dan subdimensi dihitung sebagai rerata nilai loading item turunannya. Perubahan nilai item memperbarui nilai induk secara otomatis. Nilai loading dan ambang validitas adalah parameter simulasi, bukan bukti validitas empiris."),h("button",{className:"primary",onClick:generate,disabled:busy},busy?"Membuat dataset…":"Generate dataset sintetis")));
}