const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const safe=v=>{try{const u=new URL(v);return u.protocol==="https:"?u.href:""}catch{return""}};
const EMAIL="ankitguptaa2026@gmail.com";
const skills=[
{i:"</>",t:"Programming",g:["Python","HTML","CSS","JavaScript"]},
{i:"ML",t:"Machine Learning",g:["Scikit-learn","Pandas","NumPy","Regression"]},
{i:"NLP",t:"Natural Language Processing",g:["TF-IDF","Cosine Similarity","Text Processing"]},
{i:"AI",t:"Generative AI · Learning",g:["LLMs","RAG","Embeddings","LangChain"]},
{i:"API",t:"Backend · Learning",g:["REST API","JSON","FastAPI","SQL"]},
{i:"Git",t:"Developer Tools",g:["Git","GitHub","VS Code","Colab","Streamlit"]}];
const projects=[
{t:"AI Resume Analyzer",i:"NLP",s:"development",d:"Resume analysis, job description matching and missing skill detection.",g:["Python","NLP","Scikit-learn","TF-IDF"],demo:"",code:"",p:"Job seekers need to identify gaps between their resume and job requirements.",a:"Resume Text → Preprocessing → TF-IDF → Cosine Similarity → Match Report",f:["Text similarity prototype","Resume and job description comparison","Missing keyword detection","PDF extraction and web interface under development"],n:"Complete the Streamlit interface and evaluate the similarity results."},
{t:"RAG-Based PDF Chatbot",i:"RAG",s:"planned",d:"A document question-answering chatbot using retrieval-augmented generation.",g:["LLM","LangChain","FAISS","Embeddings"],demo:"",code:"",p:"Long PDF documents are difficult to search and understand manually.",a:"PDF Upload → Chunking → Embeddings → FAISS → LLM Response",f:["PDF document upload","Semantic document search","Document-grounded answers","Source references"],n:"Implement the retrieval pipeline and validate responses on sample documents."},
{t:"AI Customer Support Assistant",i:"BOT",s:"planned",d:"AI-powered customer support based on verified product and company information.",g:["Gen AI","FastAPI","RAG","SQL"],demo:"",code:"",p:"Businesses spend significant time answering repetitive customer queries.",a:"Customer Query → Knowledge Retrieval → LLM → Response or Escalation",f:["Automated FAQ assistance","Product information retrieval","Knowledge base integration","Human escalation for unsupported questions"],n:"Build a curated knowledge base and FastAPI prototype."},
{t:"AI Job Search Agent",i:"AGENT",s:"planned",d:"Job discovery, resume matching and personalized application email drafting.",g:["AI Agents","APIs","Tool Calling","Automation"],demo:"",code:"",p:"Searching job listings and preparing relevant applications takes time.",a:"Job Source → Filter → Resume Matching → Application Draft",f:["Job discovery using permitted sources","Resume-based matching","Location and role filtering","Email drafting with human approval"],n:"Implement permitted job discovery tools and a review workflow."},
{t:"AI-Powered EdTech Platform",i:"EDTECH",s:"planned",d:"An AI-powered learning platform concept for AKG Study Group.",g:["LLM","RAG","FastAPI","Database","Docker"],demo:"",code:"",p:"Students need accurate study content, question practice and personalized learning support.",a:"Study Material → Retrieval → AI Tutor → Quiz Engine → Analytics",f:["AI study assistant","Notes generation","Reviewed MCQ generation","Mock tests","Student performance tracking"],n:"Start with one subject, a small knowledge base and a reviewed quiz system."},
{t:"Product Price Estimator",i:"ML",s:"completed",d:"Machine learning application for product price prediction using regression.",g:["Python","Pandas","Regression","Streamlit"],demo:"",code:"",p:"Estimate product prices from available product attributes.",a:"Dataset → Preprocessing → Regression Model → Streamlit Interface",f:["Data preprocessing","Regression-based prediction","Interactive Streamlit interface","Streamlit Cloud deployment"],n:"Add the verified repository URL, demo URL and documented model evaluation."}];

/* =========================================================
   CERTIFICATES  (add only real, verifiable ones)
   Example:
   {t:"Machine Learning Specialization", by:"Coursera", year:"2025", url:"https://..."}
========================================================= */
const certificates=[
{t:"Machine Learning with scikit-learn",by:"LinkedIn Learning",year:"Dec 2026",g:["Machine Learning","Artificial Intelligence (AI)","Scikit-learn"],url:"https://lnkd.in/dzrNp4rJ"}
];
/* =========================================================
   ACHIEVEMENTS  (edit freely)
========================================================= */
const achievements=[
{i:"EDU",t:"B.Tech Graduate, 2026",d:"Completed Computer Science / IT at BM Group of Institutions."},
{i:"ML",t:"First ML app deployed",d:"Product Price Estimator, a regression model with a Streamlit interface, deployed on Streamlit Cloud."},
{i:"AI",t:"Six-project AI roadmap",d:"Projects across NLP, RAG, AI agents and machine learning, from prototype to planned builds."}
];
const SL={completed:"Completed",development:"In Development",planned:"Planned"};
const tags=a=>a.map(x=>`<span class="tag">${esc(x)}</span>`).join("");
const GH="https://github.com/ankitgupta2026";
const link=(u,t,c,i)=>{const v=safe(u);if(v)return `<a href="${esc(v)}" class="btn ${c}" target="_blank" rel="noopener noreferrer">${t}</a>`;
if(t==="Live Demo")return i===undefined?"":`<button class="btn ${c} open" data-i="${i}">Case Study</button>`;
return `<a href="${GH}" class="btn ${c}" target="_blank" rel="noopener noreferrer">GitHub</a>`};

/* render */
$("#sg").innerHTML=skills.map(s=>`<article class="sp sk rv"><div class="sym">${esc(s.i)}</div><h3>${esc(s.t)}</h3><div class="tags">${tags(s.g)}</div></article>`).join("");
$("#pg").innerHTML=projects.map((p,i)=>`<article class="sp pc" data-s="${p.s}"><div class="art"><div class="pi">${esc(p.i)}</div></div><div class="pb"><span class="st ${p.s}">${SL[p.s]}</span><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><div class="tags">${tags(p.g)}</div><div class="pbt">${link(p.demo,"Live Demo","pri",i)}${link(p.code,"View Code","")}</div><button class="det" data-i="${i}">View Case Study</button></div></article>`).join("");
$("#mt").innerHTML=[...new Set(skills.flatMap(s=>s.g))].map(x=>`<span>${esc(x)}</span>`).join("").repeat(2);
const count=s=>projects.filter(p=>p.s===s).length;
$("#stats").innerHTML=[[projects.length,"Projects"],[count("completed"),"Completed"],[count("development"),"In development"],[new Set(skills.flatMap(s=>s.g)).size,"Tools & skills"]].map(([n,l])=>`<div class="stat rv"><b data-n="${n}">0</b><small>${l}</small></div>`).join("");


/* certificates + achievements */
if(certificates.length){$("#cg2").innerHTML=certificates.map(x=>{const u=safe(x.url);return `<article class="sp sk rv"><div class="sym">✓</div><h3>${esc(x.t)}</h3><p class="meta">${esc(x.by||"")}${x.year?" · "+esc(x.year):""}</p>${x.g?`<div class="tags">${tags(x.g)}</div>`:""}${u?`<a class="cl" href="${esc(u)}" target="_blank" rel="noopener noreferrer">View credential</a>`:""}</article>`}).join("")}
else{$("#certificates").remove();$$('a[href="#certificates"]').forEach(a=>a.parentElement.remove())}
if(achievements.length){$("#ag2").innerHTML=achievements.map(x=>`<article class="sp sk ach rv"><div class="sym">${esc(x.i)}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></article>`).join("")}
else{$("#achievements").remove();$$('a[href="#achievements"]').forEach(a=>a.parentElement.remove())}

/* hero code typing */
const lines=[['<span class="k">class</span> <span class="f">Ankit</span>:'],['  role = <span class="st">"Aspiring AI Engineer"</span>'],['  focus = [<span class="st">"ML"</span>, <span class="st">"NLP"</span>, <span class="st">"RAG"</span>]'],['  location = <span class="st">"Gurugram, India"</span>'],[''],['  <span class="k">def</span> <span class="f">goal</span>(self):'],['    <span class="k">return</span> <span class="st">"Build real-world AI products"</span>']];
$("#code").innerHTML=lines.map(l=>l[0]).join("\n");

/* typing role */
const roles=["Aspiring AI Engineer","Python Developer","Machine Learning Enthusiast","Generative AI Learner"];
let ri=0,ci=0,del=false;
(function type(){const r=roles[ri];ci+=del?-1:1;$("#typing").textContent=r.slice(0,ci);let sp=del?38:75;
if(!del&&ci===r.length){del=true;sp=1600}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;sp=300}
setTimeout(type,sp)})();
if(RM){$("#typing").textContent=roles[0]}

/* filter */
$$("#fb button").forEach(b=>b.addEventListener("click",()=>{
$$("#fb button").forEach(x=>{x.classList.remove("on");x.setAttribute("aria-pressed","false")});
b.classList.add("on");b.setAttribute("aria-pressed","true");
$$(".pc").forEach(c=>{c.hidden=!(b.dataset.f==="all"||c.dataset.s===b.dataset.f);if(!c.hidden&&!RM)c.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:350})})}));

/* modal */
const modal=$("#modal");
$$(".det,.open").forEach(b=>b.addEventListener("click",()=>{const p=projects[+b.dataset.i];
$("#mtitle").textContent=p.t;
$("#mc").innerHTML=`<span class="st ${p.s}">${SL[p.s]}</span><h3>Problem Statement</h3><p>${esc(p.p)}</p><h3>System Architecture</h3><p>${esc(p.a)}</p><h3>Technologies</h3><div class="tags">${tags(p.g)}</div><h3>Project Features</h3><ul>${p.f.map(f=>`<li>${esc(f)}</li>`).join("")}</ul><h3>Next Steps</h3><p>${esc(p.n)}</p><div class="pbt">${link(p.demo,"Live Demo","pri")}${link(p.code,"View Code","")}</div>`;
modal.showModal()}));
$("#close").addEventListener("click",()=>modal.close());
modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});

/* theme */
const root=document.documentElement;
const isDark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
try{const t=localStorage.getItem("theme");if(t)root.dataset.theme=t}catch{}
function upTheme(){$("#theme").textContent=isDark()?"☀":"☾";$("#theme").setAttribute("aria-label",isDark()?"Switch to light mode":"Switch to dark mode")}
$("#theme").addEventListener("click",()=>{const n=isDark()?"light":"dark";root.dataset.theme=n;try{localStorage.setItem("theme",n)}catch{}upTheme()});
upTheme();

/* menu */
$("#menu").addEventListener("click",()=>{const o=$("#links").classList.toggle("open");$("#menu").textContent=o?"✕":"☰";$("#menu").setAttribute("aria-expanded",String(o))});
$$("#links a").forEach(a=>a.addEventListener("click",()=>{$("#links").classList.remove("open");$("#menu").textContent="☰";$("#menu").setAttribute("aria-expanded","false")}));

/* reveal + counters */
function count_up(el){const n=+el.dataset.n;if(RM){el.textContent=n;return}let v=0;const t=setInterval(()=>{v++;el.textContent=v;if(v>=n)clearInterval(t)},120)}
if("IntersectionObserver"in window&&!RM){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vis");const b=e.target.querySelector("[data-n]");if(b)count_up(b);io.unobserve(e.target)}}),{threshold:.1});
$$(".rv").forEach(el=>io.observe(el))}
else{$$(".rv").forEach(el=>el.classList.add("vis"));$$("[data-n]").forEach(count_up)}

/* spotlight + tilt */
$$(".sp").forEach(c=>c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));
if(!RM&&matchMedia("(pointer: fine)").matches){$$(".pc").forEach(c=>{
c.addEventListener("mousemove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*7+"deg");c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*7+"deg")});
c.addEventListener("mouseleave",()=>{c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")})})}

/* scroll progress + active nav */
const secs=$$("main section[id]"),nl=$$("#links a");
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
$("#bar").style.width=h>0?Math.min(100,y/h*100)+"%":"0%";$("#top").classList.toggle("show",y>450);
let cur="home";secs.forEach(s=>{if(y>=s.offsetTop-160)cur=s.id});
nl.forEach(l=>{const a=l.getAttribute("href")==="#"+cur;l.classList.toggle("active",a);a?l.setAttribute("aria-current","location"):l.removeAttribute("aria-current")})}
addEventListener("scroll",onScroll,{passive:true});onScroll();
$("#top").addEventListener("click",()=>scrollTo({top:0,behavior:RM?"auto":"smooth"}));

/* copy email + form */
$("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(EMAIL);$("#copy").textContent="Email Copied";setTimeout(()=>$("#copy").textContent="Copy Email Address",2000)}catch{$("#fs").textContent="Please copy this email manually: "+EMAIL}});
$("#cf").addEventListener("submit",e=>{e.preventDefault();
const v=id=>$("#"+id).value.trim(),n=v("name"),em=v("email"),it=$("#interest").value,sb=v("subject"),m=v("message");
if(!n||!em||!it||!sb||!m){$("#fs").textContent="Please complete all required fields.";return}
const body=`Name: ${n}\nEmail: ${em}\nTopic: ${it}\n\n${m}`;
$("#fs").textContent="Your email draft is ready. Review and send it in your email application.";
location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(sb)}&body=${encodeURIComponent(body)}`});
$("#yr").textContent=new Date().getFullYear();
