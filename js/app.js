
(()=>{"use strict";
const D=window.TH_COMPETENCY_DATA,$=id=>document.getElementById(id);
const S={department:null,subDepartment:null,positionId:null,skillId:null,positionSearch:"",skillSearch:"",globalSearch:"",collapsed:new Set()};
const E={
 explorer:$("explorer"),collapseBtn:$("collapseBtn"),mobileExplorerBtn:$("mobileExplorerBtn"),mobileBackdrop:$("mobileBackdrop"),
 departmentList:$("departmentList"),subDepartmentList:$("subDepartmentList"),positionList:$("positionList"),
 departmentCount:$("departmentCount"),subDepartmentCount:$("subDepartmentCount"),positionCount:$("positionCount"),
 positionSearch:$("positionSearch"),globalSearch:$("globalSearch"),skillSearch:$("skillSearch"),skillTotalBadge:$("skillTotalBadge"),
 breadcrumbs:$("breadcrumbs"),empty:$("emptyState"),detail:$("detailView"),results:$("searchResults"),
 roleGrade:$("roleGrade"),roleName:$("roleName"),roleSummary:$("roleSummary"),
 factDepartment:$("factDepartment"),factSubDepartment:$("factSubDepartment"),factSkillCount:$("factSkillCount"),factDemand:$("factDemand"),
 skillGroups:$("skillGroups"),skillDetail:$("skillDetail"),appVersion:$("appVersion"),dataUpdated:$("dataUpdated")
};
const P=D.positions.filter(p=>p.active);
const norm=t=>String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uniq=a=>[...new Set(a.filter(Boolean))];
const pct=v=>v==null||v===""?"—":`${(Number(v)*100).toFixed(1).replace(".0","")}%`;

function stars(n,max=5){
 n=Math.max(0,Math.min(max,Number(n)||0));
 return `<span class="stars" aria-label="${n}/${max} sao">${Array.from({length:max},(_,i)=>`<span class="${i<n?"on":""}">★</span>`).join("")}</span>`
}
const deps=()=>uniq(P.map(p=>p.department)).sort((a,b)=>a.localeCompare(b,"vi"));
const subs=()=>uniq(P.filter(p=>p.department===S.department).map(p=>p.subDepartment)).sort((a,b)=>a.localeCompare(b,"vi"));
const poss=()=>{
 const q=norm(S.positionSearch);
 return P.filter(p=>p.department===S.department&&p.subDepartment===S.subDepartment&&(!q||norm(p.positionName).includes(q)))
 .sort((a,b)=>(a.sortOrder||999)-(b.sortOrder||999))
};
const pos=id=>P.find(p=>p.positionId===id);
const assigned=id=>(D.positionSkills[id]||[]).map(a=>({...a,skill:D.skills[a.skillId]})).filter(x=>x.skill&&x.skill.active);

function button(label,sel,meta,cb,val){
 const b=document.createElement("button");
 b.type="button";b.className="choice"+(sel?" selected":"");
 b.innerHTML=`<span class="dot"></span><span class="copy">${esc(label)}</span>${meta?`<span class="meta">${esc(meta)}</span>`:""}`;
 b.onclick=()=>cb(val);return b
}

function renderExplorer(){
 const d=deps();
 E.departmentCount.textContent=d.length;
 E.departmentList.replaceChildren(...d.map(x=>button(x,x===S.department,`${P.filter(p=>p.department===x).length} vị trí`,selectDep,x)));
 const s=subs();
 E.subDepartmentCount.textContent=s.length;
 E.subDepartmentList.replaceChildren(...s.map(x=>button(x,x===S.subDepartment,String(P.filter(p=>p.department===S.department&&p.subDepartment===x).length),selectSub,x)));
 const ps=poss();
 E.positionCount.textContent=ps.length;
 E.positionList.replaceChildren(...ps.map(p=>button(p.positionName,p.positionId===S.positionId,p.gradeGroup,selectPos,p.positionId)));
 if(!ps.length)E.positionList.innerHTML='<div class="no-results">Không tìm thấy vị trí.</div>';
}
function selectDep(x){S.department=x;S.subDepartment=subs()[0]||null;S.positionId=S.skillId=null;renderExplorer();autoSelectFirstPosition()}
function selectSub(x){S.subDepartment=x;S.positionId=S.skillId=null;renderExplorer();autoSelectFirstPosition()}
function selectPos(id){S.positionId=id;S.skillId=null;S.globalSearch="";E.globalSearch.value="";renderExplorer();renderPosition();closeMobileExplorer()}
function autoSelectFirstPosition(){
 const first=poss()[0];
 if(first){S.positionId=first.positionId;renderExplorer();renderPosition()}else renderEmpty()
}
function renderEmpty(){
 E.detail.classList.add("hidden");E.results.classList.add("hidden");E.empty.classList.remove("hidden");
 E.breadcrumbs.innerHTML="<strong>TH Competency Explorer</strong>"
}
function demand(a){
 if(!a.length)return 0;
 return Math.round(a.reduce((s,x)=>s+x.requiredLevel/Math.max(1,x.skill.levelCount||5),0)/a.length*100)
}
function renderPosition(){
 const p=pos(S.positionId);if(!p)return renderEmpty();
 E.empty.classList.add("hidden");E.results.classList.add("hidden");E.detail.classList.remove("hidden");
 E.breadcrumbs.innerHTML=[p.department,p.subDepartment,p.positionName].map((x,i)=>`${i?"<span>›</span>":""}<span>${esc(x)}</span>`).join("");
 E.roleGrade.textContent=p.gradeGroup||"Vị trí";E.roleName.textContent=p.positionName;E.roleSummary.textContent=p.summary||"Chưa có mô tả.";
 E.factDepartment.textContent=p.department;E.factSubDepartment.textContent=p.subDepartment;
 const a=assigned(p.positionId);
 E.factSkillCount.textContent=a.length;E.factDemand.textContent=demand(a)+"%";E.skillTotalBadge.textContent=a.length;
 renderGroups(a);
 const selected=a.find(x=>x.skillId===S.skillId)||a[0];
 if(selected){S.skillId=selected.skillId;renderSkill(selected)}
 else E.skillDetail.innerHTML='<div class="placeholder"><h3>Chưa có kỹ năng</h3><p>Vị trí này chưa được mapping kỹ năng.</p></div>'
}
const order=t=>({"Năng lực cốt lõi":0,"Kỹ năng mềm":1,"Kỹ năng chuyên môn":2}[t]??9);
function renderGroups(a){
 const q=norm(S.skillSearch),filtered=a.filter(x=>!q||norm(x.skill.name).includes(q)||norm(x.skill.group).includes(q)),groups=new Map();
 filtered.forEach(x=>{const k=x.skill.type||"Khác";if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)});
 E.skillGroups.innerHTML="";
 [...groups.entries()].sort((a,b)=>order(a[0])-order(b[0])).forEach(([g,items])=>{
   const sec=document.createElement("section");sec.className="skill-group";const col=S.collapsed.has(g);
   const h=document.createElement("button");h.type="button";h.className="group-btn";
   h.innerHTML=`<span>${esc(g)} <b>${items.length}</b></span><span>${col?"›":"⌄"}</span>`;
   h.onclick=()=>{col?S.collapsed.delete(g):S.collapsed.add(g);renderPosition()};
   const list=document.createElement("div");list.className="skill-items"+(col?" collapsed":"");
   items.forEach(x=>{
     const b=document.createElement("button");b.type="button";b.className="skill"+(x.skillId===S.skillId?" selected":"");
     b.innerHTML=`<span class="skill-name">${esc(x.skill.name)}</span>${stars(x.requiredLevel,x.skill.levelCount||5)}`;
     b.onclick=()=>{S.skillId=x.skillId;renderPosition()};list.appendChild(b)
   });
   sec.append(h,list);E.skillGroups.appendChild(sec)
 });
 if(!filtered.length)E.skillGroups.innerHTML='<div class="no-results">Không tìm thấy kỹ năng.</div>'
}
function kpi(v,l){return `<div class="kpi"><div class="kpi-value">${esc(v)}</div><div class="kpi-label">${esc(l)}</div></div>`}
function renderSkill(a){
 const s=a.skill,lv=D.levels[s.skillId]||[],req=Math.min(a.requiredLevel,s.levelCount||5);
 E.skillDetail.innerHTML=`<div class="skill-main">
   <div class="title-line"><h3>${esc(s.name)}</h3>${s.highValue?'<span class="tag high">Kỹ năng giá trị cao</span>':""}<span class="tag">${esc(s.type)}</span></div>
   <div style="margin-top:8px">${stars(req,s.levelCount||5)}</div>
   <p class="short-def">${esc(s.definition||"Chưa có định nghĩa.")}</p>
   <div class="kpis">${kpi(pct(s.frequency),"Tần suất trong vai trò")}${kpi(pct(s.specificity),"Tính đặc thù kỹ năng")}${kpi(pct(s.growth5y),"Tăng trưởng nhu cầu 5 năm")}${kpi(pct(s.wagePremium),"Mức cộng thêm thu nhập")}</div>
 </div>
 <div class="section"><h4>Định nghĩa</h4><p>${esc(s.definition||"Chưa có định nghĩa.")}</p></div>
 ${lv.map(x=>`<div class="level-row ${x.level===req?"required":""}">
   <div class="level-cell">${stars(x.level,s.levelCount||5)}<div class="level-name">${esc(x.levelName)}</div></div>
   <div class="level-cell"><ul class="behaviors">${(x.behaviors?.length?x.behaviors:[x.description]).filter(Boolean).map(b=>`<li>${esc(b)}</li>`).join("")}</ul></div>
 </div>`).join("")}`
}
function search(q){
 q=norm(q);if(!q)return[];
 const r=[];
 P.forEach(p=>{if([p.positionName,p.department,p.subDepartment,p.summary].some(v=>norm(v).includes(q)))r.push({kind:"Vị trí",title:p.positionName,sub:`${p.department} › ${p.subDepartment}`,pid:p.positionId})});
 Object.values(D.skills).forEach(s=>{
   if([s.name,s.group,s.type,s.definition].some(v=>norm(v).includes(q))){
     const p=P.find(p=>(D.positionSkills[p.positionId]||[]).some(a=>a.skillId===s.skillId));
     r.push({kind:"Kỹ năng",title:s.name,sub:s.type,pid:p?.positionId,sid:s.skillId})
   }
 });
 return r.slice(0,80)
}
function renderSearch(){
 const q=S.globalSearch.trim();if(!q){S.positionId?renderPosition():renderEmpty();return}
 E.empty.classList.add("hidden");E.detail.classList.add("hidden");E.results.classList.remove("hidden");
 const r=search(q);E.breadcrumbs.innerHTML=`<strong>Kết quả tìm kiếm</strong><span>›</span><span>${esc(q)}</span>`;
 E.results.innerHTML=`<h2>Kết quả cho “${esc(q)}”</h2>${r.length?`<div class="result-grid">${r.map((x,i)=>`<article class="result" data-i="${i}"><small>${esc(x.kind)}</small><h3>${esc(x.title)}</h3><p>${esc(x.sub)}</p></article>`).join("")}</div>`:'<div class="no-results">Không tìm thấy kết quả.</div>'}`;
 E.results.querySelectorAll("[data-i]").forEach(c=>c.onclick=()=>{
   const x=r[+c.dataset.i];if(!x.pid)return;const p=pos(x.pid);
   S.department=p.department;S.subDepartment=p.subDepartment;S.positionId=p.positionId;S.skillId=x.sid||null;S.globalSearch="";
   E.globalSearch.value="";renderExplorer();renderPosition()
 })
}
function openMobileExplorer(){E.explorer.classList.add("mobile-open");E.mobileBackdrop.classList.remove("hidden")}
function closeMobileExplorer(){E.explorer.classList.remove("mobile-open");E.mobileBackdrop.classList.add("hidden")}
E.collapseBtn.onclick=()=>{
 E.explorer.classList.toggle("collapsed");
 localStorage.setItem("th-explorer-collapsed",E.explorer.classList.contains("collapsed")?"1":"0")
};
E.mobileExplorerBtn.onclick=openMobileExplorer;E.mobileBackdrop.onclick=closeMobileExplorer;
E.positionSearch.oninput=e=>{S.positionSearch=e.target.value;renderExplorer()};
E.skillSearch.oninput=e=>{S.skillSearch=e.target.value;if(S.positionId)renderPosition()};
let timer;E.globalSearch.oninput=e=>{clearTimeout(timer);S.globalSearch=e.target.value;timer=setTimeout(renderSearch,120)};
E.appVersion.textContent=D.meta.version;E.dataUpdated.textContent=`Cập nhật ${D.meta.updated}`;
if(localStorage.getItem("th-explorer-collapsed")==="1")E.explorer.classList.add("collapsed");
S.department=deps()[0]||null;S.subDepartment=subs()[0]||null;renderExplorer();autoSelectFirstPosition();
})();
