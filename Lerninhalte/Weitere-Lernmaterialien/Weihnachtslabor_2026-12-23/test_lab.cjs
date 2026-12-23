const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"QUATTRO_Weihnachtslabor_2026.html"),"utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class N {constructor(){this.children=[];this.handlers={};this.style={};this.attrs={};this.value="";this.checked=false;this.textContent="";this.className=""}append(...ns){this.children.push(...ns)}replaceChildren(){this.children=[]}addEventListener(k,f){this.handlers[k]=f}setAttribute(k,v){this.attrs[k]=v}click(){return this.handlers.click?.()}}
const e={};const get=id=>e[id]??=new N();get("textA").value="Audit fehlt";get("textB").value="Audit vorhanden";
const document={getElementById:get,createElement:()=>new N()};let printed=false;const window={print:()=>{printed=true}};
const ctx=vm.createContext({document,window});vm.runInContext(script,ctx);
let n=0;function check(name,c){assert.ok(c,name);console.log("PASS",name);n++}
const run=s=>vm.runInContext(s,ctx);
check("German tokens and punctuation",JSON.stringify(run('tokenize("Größe, 24!")'))==='["größe",",","24","!"]');
check("default cosine 0.5",get("similarity").textContent==="0,500"&&get("vocabsize").textContent===3);
check("tokens counted",get("tokensA").children.length===2&&get("vector").children.length===3);
get("preset2").click();check("synonyms different word forms",get("similarity").textContent==="0,000");
get("preset3").click();check("quantity contrast",get("similarity").textContent==="0,667");
get("preset4").click();check("identical",get("similarity").textContent==="1,000");
get("textA").value="";get("textB").value="Audit";get("textA").handlers.input();check("zero norm undefined",get("similarity").textContent==="nicht definiert");
check("bag ignores order",run('comparison("Audit fehlt","fehlt Audit").sim')===1);
get("textA").value="<img onerror=alert(1)>";get("analyze").click();check("text-only untrusted rendering",!script.includes("innerHTML")&&get("tokensA").children.length>2);
for(const id of ["q1","q2","q3"]){get(id).checked=true;get(id).handlers.change()}
check("all technical checks remain HOLD",get("gate").textContent.includes("HOLD · 3/3")&&get("gate").textContent.includes("Q4 offen"));
check("six quiz questions",get("quizQuestions").children.length===6);
const correct=[1,0,2,1,0,1];
get("quizQuestions").children.forEach((card,i)=>card.children[1].children[correct[i]].click());
check("all correct unlock greeting",get("quizScore").textContent==="6 / 6 Sterne"&&get("bonus").className==="bonus show");
get("quizQuestions").children[0].children[1].children[0].click();check("changed answer updates score",get("quizScore").textContent==="5 / 6 Sterne"&&get("bonus").className==="bonus");
get("restart").click();check("reset quiz",get("quizScore").textContent==="0 / 6 Sterne");
get("print").click();check("print action",printed);
check("no APIs or external dependencies",!/(fetch\(|XMLHttpRequest|WebSocket)/.test(script)&&!/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(html));
check("embedded sample image",html.includes("data:image/png;base64,"));
console.log(n+"/"+n+" local DOM/logic checks, not a browser or model benchmark.");
