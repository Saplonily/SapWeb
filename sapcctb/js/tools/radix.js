import{bindCopyButton as R}from"../ui.js";import{BASES as G,DEFAULT_FRAC_DIGITS as N,applyDots as U,formatNumber as B,parseNumber as O}from"../radix-core.js";const D=1;const q=512;const T="…";const E=10;function H(o){o.innerHTML=`
    <div class="tool-head">
      <h1 class="tool-title">进制转换</h1>
    </div>

    <div class="tool-stack">
      <section class="card tool-pane">
        <h2 class="card-title">配置</h2>
        <div class="rd-config">
          <div class="field field-inline">
            <label class="field-label" for="rd-mode">小数显示</label>
            <select id="rd-mode" class="input input-sm">
              <option value="trunc">截断</option>
              <option value="round">四舍五入</option>
              <option value="cycle">循环节</option>
            </select>
          </div>
          <div class="field field-inline">
            <label class="field-label" for="rd-frac">小数位上限</label>
            <input id="rd-frac" class="input input-sm rd-frac" type="number"
              min="${D}" max="${q}" step="1" value="${N}">
          </div>
          <label class="switch-row">
            <span class="switch">
              <input type="checkbox" id="rd-prefix">
              <span class="track"><span class="thumb"></span></span>
            </span>
            输出前缀
          </label>
          <label class="switch-row">
            <span class="switch">
              <input type="checkbox" id="rd-upper" checked>
              <span class="track"><span class="thumb"></span></span>
            </span>
            十六进制大写
          </label>
        </div>
      </section>

      <section class="card tool-pane">
        <h2 class="card-title">数字</h2>
        <div class="rd-rows">
          ${G.map(e=>`
          <div class="rd-row" data-row="${e.radix}">
            <label class="rd-name" for="rd-${e.radix}">${e.name}<span class="rd-base">${e.radix}</span></label>
            <div class="rd-field">
              <input id="rd-${e.radix}" class="input mono rd-input" type="text"
                spellcheck="false" autocomplete="off" data-radix="${e.radix}">
              <div class="rd-display mono" data-display="${e.radix}"></div>
            </div>
            <button type="button" class="btn btn-secondary" data-copy="${e.radix}">复制</button>
          </div>`).join("")}
        </div>
        <div class="rd-actions">
          <button type="button" class="btn btn-outline" id="rd-clear">清空</button>
        </div>
      </section>
    </div>

    <div class="tool-error" id="rd-error" role="alert"></div>
  `;const a=new Map;o.querySelectorAll(".rd-input").forEach(e=>{a.set(Number(e.dataset.radix),e)});const w=new Map;const S=new Map;o.querySelectorAll(".rd-row").forEach(e=>{const t=Number(e.dataset.row);w.set(t,e);S.set(t,e.querySelector(".rd-display"))});const l=new Map;const u=o.querySelector("#rd-frac");const x=o.querySelector("#rd-mode");const k=o.querySelector("#rd-prefix");const A=o.querySelector("#rd-upper");const v=o.querySelector("#rd-error");let p=E;function m(e,t){for(const r of a.values())r.removeAttribute("aria-invalid");if(!t){v.textContent="";v.classList.remove("show");return}v.textContent=t;v.classList.add("show");if(e)e.setAttribute("aria-invalid","true")}function $(){const e=Math.trunc(Number(u.value));if(!Number.isFinite(e))return N;return Math.min(q,Math.max(D,e))}function _(){return{fracDigits:$(),mode:x.value,prefix:k.checked,upper:A.checked}}function C(e,{text:t,dotAt:r,truncated:c}){const s=[];const n=c?T:"";const i=t.indexOf(".");if(i<0||!r.length){s.push(document.createTextNode(t+n))}else{const f=t.slice(i+1);let d=t.slice(0,i+1);let g=0;for(const M of[...r].sort((b,F)=>b-F)){d+=f.slice(g,M+1);s.push(document.createTextNode(d));const b=document.createElement("i");b.className="rd-dot";s.push(b);d="";g=M+1}s.push(document.createTextNode(d+f.slice(g)+n))}e.replaceChildren(...s)}function h(){const e=x.value==="cycle";for(const[t,r]of w){const c=l.get(t);const s=e&&t!==p&&!!c;r.classList.toggle("is-locked",s);if(s)C(S.get(t),c)}}function I(e){const t=l.get(e);if(t&&w.get(e).classList.contains("is-locked")){return U(t.text,t.dotAt)}return L(a.get(e).value)}function L(e){return e.replace(/…+$/,"")}function y(e){const t=a.get(e);if(!t)return;p=e;if(t.value.replace(/[\s_]/g,"")===""){for(const[s,n]of a){if(s!==e)n.value=""}l.clear();m(null,"");h();return}let r;try{r=O(t.value,e)}catch(s){m(t,s.message);h();return}m(null,"");const c=_();l.clear();for(const[s,n]of a){if(s===e)continue;const{text:i,truncated:f,dotAt:d}=B(r,s,c);n.value=i+(f?T:"");l.set(s,{text:i,dotAt:d,truncated:f})}h()}for(const[e,t]of a){t.addEventListener("input",()=>y(e));t.addEventListener("focus",()=>{const r=L(t.value);if(r!==t.value)t.value=r});R(o.querySelector(`[data-copy="${e}"]`),()=>I(e))}u.addEventListener("input",()=>{if(u.value.trim()==="")return;y(p)});u.addEventListener("change",()=>{u.value=String($());y(p)});for(const e of[x,k,A]){e.addEventListener("change",()=>y(p))}o.querySelector("#rd-clear").addEventListener("click",()=>{for(const e of a.values())e.value="";l.clear();m(null,"");h();a.get(E).focus()});a.get(E).focus()}export{H as mount};
