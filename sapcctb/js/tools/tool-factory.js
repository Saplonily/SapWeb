function h(l,t){const{id:s,title:m}=t;const u=(t.controls||[]).map(e=>{switch(e.type){case"number":return`
            <div class="field field-inline">
              <label class="field-label" for="${e.id}">${e.label}</label>
              <input id="${e.id}" class="input input-sm ${e.cls||""}" type="number"
                step="${e.step??1}" ${e.min!=null?`min="${e.min}"`:""}
                ${e.max!=null?`max="${e.max}"`:""} value="${e.value??0}">
            </div>`;case"switch":return`
            <label class="switch-row">
              <span class="switch">
                <input type="checkbox" id="${e.id}" ${e.checked?"checked":""}>
                <span class="track"><span class="thumb"></span></span>
              </span>
              ${e.label}
            </label>`;case"select":return`
            <div class="field field-inline">
              <label class="field-label" for="${e.id}">${e.label}</label>
              <select id="${e.id}" class="input input-sm">
                ${(e.options||[]).map(a=>`<option value="${a.value}">${a.label}</option>`).join("")}
              </select>
            </div>`;case"text":return`
            <div class="field field-inline">
              <label class="field-label" for="${e.id}">${e.label}</label>
              <input id="${e.id}" class="input input-sm ${e.cls||""}" type="text"
                ${e.maxlength!=null?`maxlength="${e.maxlength}"`:""}
                spellcheck="false" value="${e.value??""}">
            </div>`;case"password":return`
            <div class="field field-inline">
              <label class="field-label" for="${e.id}">${e.label}</label>
              <input id="${e.id}" class="input input-sm ${e.cls||""}" type="password"
                ${e.maxlength!=null?`maxlength="${e.maxlength}"`:""}
                ${e.placeholder?`placeholder="${e.placeholder}"`:""}
                autocomplete="new-password" spellcheck="false" value="${e.value??""}">
            </div>`;default:return""}}).join("");const c=(t.actions||[]).map(e=>`<button type="button" class="btn btn-${e.cls||"primary"}" id="${e.id}">${e.label}</button>`).join("");const p=(t.extraActions||[]).map(e=>`<button type="button" class="btn btn-${e.cls||"secondary"}" id="${e.id}">${e.label}</button>`).join("");l.innerHTML=`
    <div class="tool-head${t.headExtra?" mk-head":""}">
      <h1 class="tool-title">${m}</h1>
      ${t.headExtra||""}
    </div>

    <div class="tool-stack">
      <section class="card tool-pane">
        <h2 class="card-title">输入</h2>
        <textarea id="${s}-input" class="input mono" spellcheck="false"
          placeholder="${t.input.placeholder}"></textarea>
        ${t.inputExtra||""}
      </section>

      ${u||c||p?`
      <div class="tool-controls">
        <div class="controls-actions">
          ${c}
          ${p}
        </div>
        ${u?`<div class="controls-fields">${u}</div>`:""}
      </div>`:""}

      <section class="card tool-pane">
        <h2 class="card-title">输出</h2>
        <textarea id="${s}-output" class="input mono" readonly spellcheck="false"
          placeholder="${t.output.placeholder}"></textarea>
        ${t.outputExtra||""}
      </section>
    </div>

    ${t.customSlot||""}

    <div class="tool-error" id="${s}-error" role="alert"></div>
  `;const n=l.querySelector(`#${s}-input`);const i=l.querySelector(`#${s}-output`);const r=l.querySelector(`#${s}-error`);if(!n||!i||!r)return;function o(e){if(e){r.textContent=e;r.classList.add("show");i.setAttribute("aria-invalid","true")}else{r.classList.remove("show");i.removeAttribute("aria-invalid")}}function d(){if(n.value.trim()===""){i.value="";o(null);return true}return false}function $(e,{label:a}){const v=Number(e.value);if(e.value.trim()===""||!Number.isFinite(v)){throw new Error(`${a}必须是数字`)}return v}(t.actions||[]).forEach(e=>{const a=l.querySelector(`#${e.id}`);if(a)a.addEventListener("click",()=>e.run({input:n,output:i,showError:o,clearOutputIfEmpty:d,readNumber:$}))});(t.extraActions||[]).forEach(e=>{const a=l.querySelector(`#${e.id}`);if(a)a.addEventListener("click",()=>e.run({input:n,output:i,showError:o,clearOutputIfEmpty:d}))});n.addEventListener("input",()=>o(null));return{input:n,output:i,showError:o,clearOutputIfEmpty:d,readNumber:$}}async function b(l){const t=l.output.value;if(!t)return;const{copyText:s}=await import("../ui.js");await s(t)}function x(l){const t=l.output.value;if(!t)return;l.input.value=t;l.output.value="";l.showError(null)}export{h as buildToolPage,b as copyOutput,x as swapIO};
