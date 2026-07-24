(()=>{"use strict";const D=window.TH_COMPETENCY_DATA,$=id=>document.getElementById(id),P=D.positions.filter(p=>p.active),S={department:null,subDepartment:null,positionId:null,skillId:null,positionQuery:"",skillQuery:"",collapsed:new Set()},E={home:$("homeView"),explorer:$("explorerView"),search:$("searchView"),brandHome:$("brandHome"),backHome:$("backHome"),searchBackHome:$("searchBackHome"),departmentCards:$("departmentCards"),recentSection:$("recentSection"),recentList:$("recentList"),departmentPositionsSection:$("departmentPositionsSection"),departmentPositionsTitle:$("departmentPositionsTitle"),departmentPositionsMeta:$("departmentPositionsMeta"),departmentPositionPills:$("departmentPositionPills"),statDepartment:$("statDepartment"),statPosition:$("statPosition"),statSkill:$("statSkill"),statBehavior:$("statBehavior"),globalSearch:$("globalSearch"),selectedDepartmentName:$("selectedDepartmentName"),selectedDepartmentMeta:$("selectedDepartmentMeta"),subDepartmentSelect:$("subDepartmentSelect"),positionSearch:$("positionSearch"),positionList:$("positionList"),positionCount:$("positionCount"),breadcrumbs:$("breadcrumbs"),roleGrade:$("roleGrade"),roleName:$("roleName"),roleCode:$("roleCode"),roleSummary:$("roleSummary"),factDepartment:$("factDepartment"),factSubDepartment:$("factSubDepartment"),factSkillCount:$("factSkillCount"),factDemand:$("factDemand"),skillTotalBadge:$("skillTotalBadge"),skillSearch:$("skillSearch"),skillGroups:$("skillGroups"),skillDetail:$("skillDetail"),appVersion:$("appVersion"),dataUpdated:$("dataUpdated"),searchResults:$("searchResults")};const norm=t=>String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(),esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),uniq=a=>[...new Set(a.filter(Boolean))],pct=v=>v==null||v===""?"—":`${(Number(v)*100).toFixed(1).replace(".0","")}%`,PRESET_DEPARTMENTS=["Ban giám đốc","Ban Phát triển bền vững","Ban xúc tiến thương mại_KDQT","Đối ngoại và Truyền thông","Nghiên cứu & Phát triển Sản phẩm","Nhân sự","Pháp chế","Quản lý Chất lượng","Quỹ Vì Tầm Vóc Việt","Tài chính"],deps=()=>[...PRESET_DEPARTMENTS,...uniq(P.map(p=>p.department)).filter(d=>!PRESET_DEPARTMENTS.includes(d)).sort((a,b)=>a.localeCompare(b,"vi"))],subs=()=>uniq(P.filter(p=>p.department===S.department).map(p=>p.subDepartment)).sort((a,b)=>a.localeCompare(b,"vi")),poss=()=>{const q=norm(S.positionQuery);return P.filter(p=>p.department===S.department&&p.subDepartment===S.subDepartment&&(!q||norm(p.positionName).includes(q))).sort((a,b)=>(a.sortOrder||999)-(b.sortOrder||999))},pos=id=>P.find(p=>p.positionId===id),assigned=id=>(D.positionSkills[id]||[]).map(a=>({...a,skill:D.skills[a.skillId]})).filter(x=>x.skill&&x.skill.active);function stars(n,max=5){n=Math.max(0,Math.min(max,Number(n)||0));return `<span class="stars">${Array.from({length:max},(_,i)=>`<span class="${i<n?"on":""}">★</span>`).join("")}</span>`}
function departmentIcon(name){
 const n=norm(name);
 const common='viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
 if(n.includes("ban giam doc"))return `<svg ${common}><path class="icon-line-a" d="M4 21v-9l8-5 8 5v9"/><path class="icon-line-b" d="M9 21v-5h6v5"/><path class="icon-line-c" d="M8 10V5h8v5"/><path d="M6 21h12"/></svg>`;
 if(n.includes("phat trien ben vung"))return `<svg ${common}><path class="icon-line-a" d="M12 21c4.5-3.1 7-7 7-11.5C15 9.5 12.5 7 12 3c-.5 4-3 6.5-7 6.5C5 14 7.5 17.9 12 21Z"/><path class="icon-line-b" d="M12 20V9"/><path class="icon-line-c" d="M12 14c-2-1.8-3.8-2.5-5.5-2.6"/><path d="M12 12c1.8-1.6 3.4-2.2 5-2.3"/></svg>`;
 if(n.includes("xuc tien thuong mai")||n.includes("kdqt"))return `<svg ${common}><circle class="icon-line-a" cx="12" cy="12" r="9"/><path class="icon-line-b" d="M3 12h18"/><path class="icon-line-c" d="M12 3a15 15 0 0 1 0 18"/><path d="M12 3a15 15 0 0 0 0 18"/><path d="m16 8 3-3"/><path d="M19 5v4"/></svg>`;
 if(n.includes("doi ngoai")||n.includes("truyen thong"))return `<svg ${common}><path class="icon-line-a" d="m3 11 14-6v14L3 13v-2Z"/><path class="icon-line-b" d="M7 14v5"/><path class="icon-line-c" d="M15 8.5v7"/><path d="M19 9c1 .8 1.5 1.8 1.5 3S20 14.2 19 15"/></svg>`;
 if(n.includes("nghien cuu")||n.includes("phat trien san pham"))return `<svg ${common}><path class="icon-line-a" d="M9 3h6"/><path class="icon-line-b" d="M10 3v5l-5 9a2.5 2.5 0 0 0 2.2 4h9.6A2.5 2.5 0 0 0 19 17l-5-9V3"/><path class="icon-line-c" d="M8 15h8"/><circle cx="10" cy="17.5" r=".7"/><circle cx="14" cy="13" r=".7"/></svg>`;
 if(n.includes("nhan su"))return `<svg ${common}><circle class="icon-line-a" cx="9" cy="8" r="3.5"/><path class="icon-line-b" d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3A4.5 4.5 0 0 1 15 18.5V20"/><circle class="icon-line-c" cx="17.5" cy="9" r="2.5"/><path d="M16 14h1.7A3.3 3.3 0 0 1 21 17.3V20"/></svg>`;
 if(n.includes("phap che"))return `<svg ${common}><path class="icon-line-a" d="M12 3v18"/><path class="icon-line-b" d="M6 6h12"/><path class="icon-line-c" d="m5 6-3 6h6L5 6Z"/><path d="m19 6-3 6h6l-3-6Z"/><path d="M8 21h8"/></svg>`;
 if(n.includes("quan ly chat luong"))return `<svg ${common}><path class="icon-line-a" d="M12 3 4.5 6v5c0 5 3.2 8.3 7.5 10 4.3-1.7 7.5-5 7.5-10V6L12 3Z"/><path class="icon-line-b" d="m8.5 12 2.2 2.2 4.8-5"/><path class="icon-line-c" d="M7 7.5h3"/></svg>`;
 if(n.includes("quy vi tam voc viet"))return `<svg ${common}><path class="icon-line-a" d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z"/><path class="icon-line-b" d="M8 13h8"/><path class="icon-line-c" d="M12 9v8"/></svg>`;
 if(n.includes("tai chinh"))return `<svg ${common}><path class="icon-line-a" d="M3 10h18"/><path class="icon-line-b" d="M5 10v8M9 10v8M15 10v8M19 10v8"/><path class="icon-line-c" d="M2 18h20"/><path d="m12 3 9 5H3l9-5Z"/></svg>`;
 return `<svg ${common}><rect class="icon-line-a" x="4" y="3" width="16" height="18" rx="2"/><path class="icon-line-b" d="M8 7h2M14 7h2M8 11h2M14 11h2"/><path class="icon-line-c" d="M10 21v-3h4v3"/></svg>`;
}
function show(v){E.home.classList.toggle("hidden",v!=="home");E.explorer.classList.toggle("hidden",v!=="explorer");E.search.classList.toggle("hidden",v!=="search")}function renderHome(){
 show("home");
 E.statDepartment.textContent=deps().length;E.statPosition.textContent=P.length;E.statSkill.textContent=Object.keys(D.skills).length;
 E.statBehavior.textContent=Object.values(D.levels).reduce((s,arr)=>s+arr.reduce((a,l)=>a+(l.behaviors?.length||0),0),0);
 E.departmentCards.innerHTML=deps().map(dep=>{const pos=P.filter(p=>p.department===dep),subs=uniq(pos.map(p=>p.subDepartment));
 return `<button class="department-card" data-department="${esc(dep)}"><span class="department-card-glow"></span><span class="department-card-icon">${departmentIcon(dep)}</span><span class="department-card-name">${esc(dep)}</span><span class="department-card-count" aria-label="${pos.length} vị trí">${pos.length}</span></button>`}).join("");
 E.departmentCards.querySelectorAll("[data-department]").forEach(b=>b.onclick=()=>showDepartmentPositions(b.dataset.department));
 E.departmentPositionsSection.classList.add("hidden");
 renderRecent()
}
function showDepartmentPositions(dep){
 S.department=dep;
 const items=P.filter(p=>p.department===dep).sort((a,b)=>(a.sortOrder||999)-(b.sortOrder||999));
 E.departmentCards.querySelectorAll("[data-department]").forEach(b=>b.classList.toggle("active",b.dataset.department===dep));
 E.departmentPositionsTitle.textContent=dep;
 E.departmentPositionsMeta.textContent=items.length?`${items.length} vị trí`:"Chưa cập nhật vị trí";
 E.departmentPositionPills.innerHTML=items.length
 ?items.map(p=>`<button class="position-pill" data-home-position="${p.positionId}">${esc(p.positionName)}</button>`).join("")
 :`<div class="empty-department-message"><span>${departmentIcon(dep)}</span><p>Dữ liệu vị trí của Phòng ban này sẽ được cập nhật sau.</p></div>`;
 E.departmentPositionPills.querySelectorAll("[data-home-position]").forEach(b=>b.onclick=()=>{
   const p=pos(b.dataset.homePosition);if(!p)return;openDepartment(p.department,p.positionId);remember(p.positionId)
 });
 E.departmentPositionsSection.classList.remove("hidden");
 requestAnimationFrame(()=>E.departmentPositionsSection.scrollIntoView({behavior:"smooth",block:"start"}))
}
function openDepartment(dep,pid=null){S.department=dep;S.subDepartment=subs()[0]||null;S.positionId=pid;S.skillId=null;S.positionQuery="";E.positionSearch.value="";if(pid){const p=pos(pid);if(p)S.subDepartment=p.subDepartment}renderExplorer();show("explorer")}function renderExplorer(){E.selectedDepartmentName.textContent=S.department;const pp=P.filter(p=>p.department===S.department);E.selectedDepartmentMeta.textContent=`${pp.length} vị trí · ${subs().length} bộ phận`;E.subDepartmentSelect.innerHTML=subs().map(s=>`<option ${s===S.subDepartment?"selected":""}>${esc(s)}</option>`).join("");if(!S.positionId||!pos(S.positionId)||pos(S.positionId).subDepartment!==S.subDepartment)S.positionId=poss()[0]?.positionId||null;renderPositions();if(S.positionId)renderPosition()}function renderPositions(){const ps=poss();E.positionCount.textContent=ps.length;E.positionList.innerHTML=ps.map(p=>`<button class="position-item ${p.positionId===S.positionId?"selected":""}" data-position="${p.positionId}"><span class="position-dot"></span><span class="position-copy"><strong>${esc(p.positionName)}</strong><small>${esc(p.gradeGroup||"")}</small></span></button>`).join("")||'<div class="no-results">Không tìm thấy vị trí.</div>';E.positionList.querySelectorAll("[data-position]").forEach(b=>b.onclick=()=>{S.positionId=b.dataset.position;S.skillId=null;renderPositions();renderPosition();remember(S.positionId);E.explorer.classList.add("sidebar-auto-collapsed")})}function demand(a){return a.length?Math.round(a.reduce((s,x)=>s+x.requiredLevel/Math.max(1,x.skill.levelCount||5),0)/a.length*100):0}function renderPosition(){const p=pos(S.positionId);if(!p)return;E.breadcrumbs.innerHTML=[p.department,p.subDepartment,p.positionName].map((x,i)=>`${i?"<span>›</span>":""}<span>${esc(x)}</span>`).join("");E.roleGrade.textContent=p.gradeGroup||"Vị trí";E.roleName.textContent=p.positionName;E.roleCode.textContent=p.positionId;E.roleSummary.textContent=p.summary||"Chưa có mô tả.";E.factDepartment.textContent=p.department;E.factSubDepartment.textContent=p.subDepartment;const a=assigned(p.positionId);E.factSkillCount.textContent=a.length;E.factDemand.textContent=demand(a)+"%";E.skillTotalBadge.textContent=a.length;renderGroups(a);const x=a.find(v=>v.skillId===S.skillId)||a[0];if(x){S.skillId=x.skillId;renderSkill(x)}}const order=t=>({"Năng lực cốt lõi":0,"Kỹ năng mềm":1,"Kỹ năng chuyên môn":2}[t]??9);function viSkillName(skill){
 const raw=String(skill?.name||"").trim();
 const en=String(skill?.englishName||"").trim();
 if(en&&raw.toLowerCase().endsWith(en.toLowerCase())){
   return raw.slice(0,raw.length-en.length).replace(/[\s\-–—/|:]+$/,"").trim()
 }
 return raw
}
function renderGroups(a){
 const q=norm(S.skillQuery),types=new Map();
 a.filter(x=>!q||norm(x.skill.name).includes(q)||norm(x.skill.group).includes(q)).forEach(x=>{
   const type=x.skill.type||"Khác";
   if(!types.has(type))types.set(type,[]);
   types.get(type).push(x)
 });
 E.skillGroups.innerHTML=[...types.entries()].sort((a,b)=>order(a[0])-order(b[0])).map(([type,items])=>{
   const typeKey=`type:${type}`,typeCollapsed=S.collapsed.has(typeKey);
   let content="";
   if(type==="Kỹ năng mềm"){
     const subgroups=new Map();
     items.forEach(x=>{
       const subgroup=x.skill.group||"Khác";
       if(!subgroups.has(subgroup))subgroups.set(subgroup,[]);
       subgroups.get(subgroup).push(x)
     });
     content=[...subgroups.entries()].map(([subgroup,subitems])=>{
       const subKey=`sub:${subgroup}`,subCollapsed=S.collapsed.has(subKey);
       return `<div class="skill-subgroup">
         <button class="subgroup-button" data-collapse-key="${esc(subKey)}">
           <span>${esc(subgroup)} (${subitems.length})</span>
           <span>${subCollapsed?"›":"⌄"}</span>
         </button>
         <div class="skill-items ${subCollapsed?"collapsed":""}">
           ${subitems.map(x=>`<button class="skill-item ${x.skillId===S.skillId?"selected":""}" data-skill="${x.skillId}">
             <span>${esc(viSkillName(x.skill))}</span>${stars(x.requiredLevel,x.skill.levelCount||5)}
           </button>`).join("")}
         </div>
       </div>`
     }).join("")
   }else{
     content=`<div class="skill-items">${items.map(x=>`<button class="skill-item ${x.skillId===S.skillId?"selected":""}" data-skill="${x.skillId}">
       <span>${esc(viSkillName(x.skill))}</span>${stars(x.requiredLevel,x.skill.levelCount||5)}
     </button>`).join("")}</div>`
   }
   return `<section class="skill-group">
     <button class="group-button" data-collapse-key="${esc(typeKey)}">
       <span>${esc(type)} (${items.length})</span>
       <span>${typeCollapsed?"›":"⌄"}</span>
     </button>
     <div class="type-content ${typeCollapsed?"collapsed":""}">${content}</div>
   </section>`
 }).join("");
 E.skillGroups.querySelectorAll("[data-collapse-key]").forEach(b=>b.onclick=()=>{
   const key=b.dataset.collapseKey;
   S.collapsed.has(key)?S.collapsed.delete(key):S.collapsed.add(key);
   renderPosition()
 });
 E.skillGroups.querySelectorAll("[data-skill]").forEach(b=>b.onclick=()=>{
   S.skillId=b.dataset.skill;
   renderPosition()
 })
}function kpi(v,l){return `<div class="kpi"><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`}function renderSkill(a){
 const s=a.skill,levels=D.levels[s.skillId]||[],req=Math.min(a.requiredLevel,s.levelCount||5);
 E.skillDetail.innerHTML=`
   <div class="skill-sticky">
     <div class="skill-title-line">
       <h2>${esc(viSkillName(s))}</h2>
       ${s.highValue?'<span class="tag high">Kỹ năng giá trị cao</span>':""}
       <span class="tag">${esc(s.type)}</span>
     </div>
     <div class="skill-required-stars" aria-label="Cấp độ yêu cầu">${stars(req,s.levelCount||5)}</div>
   </div>
   <div class="skill-scroll-body">
     <div class="kpi-grid">
       ${kpi(pct(s.frequency),"Tần suất trong vai trò")}
       ${kpi(pct(s.specificity),"Tính đặc thù kỹ năng")}
       ${kpi(pct(s.growth5y),"Tăng trưởng nhu cầu 5 năm")}
       ${kpi(pct(s.wagePremium),"Mức cộng thêm thu nhập")}
     </div>
     <div class="definition-section">
       <h3>Định nghĩa</h3>
       <p>${esc(s.definition||"Chưa có định nghĩa.")}</p>
     </div>
     <div class="levels-section">
       <h3 class="levels-title">Các cấp độ năng lực</h3>
       ${levels.map(l=>`
         <div class="level-row ${l.level===req?"required":""}">
           <div class="level-cell level-label">
             <div class="level-stars ${l.level===req?"required-stars":""}">${stars(l.level,s.levelCount||5)}</div>
             <div class="level-name">${esc(l.levelName||`Cấp ${l.level}`)}</div>
             ${l.level===req?'<span class="required-badge">Cấp độ yêu cầu</span>':""}
           </div>
           <div class="level-cell level-description">
             <ul class="behavior-list">
               ${(l.behaviors?.length?l.behaviors:[l.description]).filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join("")}
             </ul>
           </div>
         </div>`).join("")}
     </div>
   </div>`
}function find(q){q=norm(q);const r=[];P.forEach(p=>{if([p.positionName,p.department,p.subDepartment,p.summary].some(v=>norm(v).includes(q)))r.push({kind:"Vị trí",title:p.positionName,sub:`${p.department} › ${p.subDepartment}`,pid:p.positionId})});Object.values(D.skills).forEach(s=>{if([s.name,s.group,s.type,s.definition].some(v=>norm(v).includes(q))){const p=P.find(p=>(D.positionSkills[p.positionId]||[]).some(a=>a.skillId===s.skillId));r.push({kind:"Kỹ năng",title:s.name,sub:s.type,pid:p?.positionId,sid:s.skillId})}});return r.slice(0,80)}function renderSearch(q){show("search");const r=find(q);E.searchResults.innerHTML=`<h1>Kết quả cho “${esc(q)}”</h1>${r.length?`<div class="result-grid">${r.map((x,i)=>`<article class="result-card" data-result="${i}"><small>${esc(x.kind)}</small><h3>${esc(x.title)}</h3><p>${esc(x.sub)}</p></article>`).join("")}</div>`:'<div class="no-results">Không tìm thấy kết quả.</div>'}`;E.searchResults.querySelectorAll("[data-result]").forEach(c=>c.onclick=()=>{const x=r[+c.dataset.result];if(!x.pid)return;const p=pos(x.pid);openDepartment(p.department,p.positionId);S.skillId=x.sid||null;renderExplorer()})}function remember(id){let r=JSON.parse(localStorage.getItem("th-recent")||"[]");r=[id,...r.filter(x=>x!==id)].slice(0,5);localStorage.setItem("th-recent",JSON.stringify(r))}function renderRecent(){const a=JSON.parse(localStorage.getItem("th-recent")||"[]").map(pos).filter(Boolean);E.recentSection.classList.toggle("hidden",!a.length);E.recentList.innerHTML=a.map(p=>`<button class="recent-card" data-recent="${p.positionId}"><strong>${esc(p.positionName)}</strong><span>${esc(p.department)} › ${esc(p.subDepartment)}</span></button>`).join("");E.recentList.querySelectorAll("[data-recent]").forEach(b=>b.onclick=()=>{const p=pos(b.dataset.recent);openDepartment(p.department,p.positionId)})}
E.brandHome.onclick=renderHome;E.backHome.onclick=renderHome;E.searchBackHome.onclick=renderHome;E.subDepartmentSelect.onchange=e=>{S.subDepartment=e.target.value;S.positionId=null;S.skillId=null;renderExplorer()};E.positionSearch.oninput=e=>{S.positionQuery=e.target.value;renderPositions()};E.skillSearch.oninput=e=>{S.skillQuery=e.target.value;renderPosition()};let timer;E.globalSearch.oninput=e=>{clearTimeout(timer);const q=e.target.value.trim();timer=setTimeout(()=>q?renderSearch(q):renderHome(),140)};E.appVersion.textContent=D.meta.version;E.dataUpdated.textContent=`Cập nhật ${D.meta.updated}`;renderHome()})();