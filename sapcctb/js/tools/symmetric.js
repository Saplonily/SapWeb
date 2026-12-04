import{buildToolPage as I,copyOutput as T,swapIO as A}from"./tool-factory.js";import{CIPHERS as q,DEFAULT_ITERATIONS as k,DIGESTS as x,KDFS as C,MAX_ITERATIONS as i,MIN_ITERATIONS as n,decryptOpenSSL as L,encryptOpenSSL as D,hasWebCrypto as F}from"../crypto-core.js";const N=`
    <button type="button" class="mk-help-btn" id="sm-help-btn"
      aria-label="查看密文格式与参数说明" title="查看密文格式与参数说明">?</button>`;const O=`
  <dialog class="mk-help" id="sm-help" aria-labelledby="sm-help-title">
    <div class="mk-help-head">
      <h2 class="mk-help-title" id="sm-help-title">密文格式与参数</h2>
      <button type="button" class="mk-help-close" id="sm-help-close" aria-label="关闭">×</button>
    </div>
    <p class="mk-help-desc">
      这个页面复刻的是 <code>openssl enc</code> 的口令加密。密文本身是二进制，
      直接贴出来是一堆乱码，所以约定：<b>输入框和输出框里的密文一律是 Base64</b>。
      加密时输入卡填明文、输出卡给 Base64；解密时反过来。
    </p>
    <dl class="mk-help-list">
      <div class="mk-help-row">
        <dt>密文</dt>
        <dd><code>Salted__</code>（8 字节）+ 盐（8 字节）+ AES-256-CBC 密文，整体再 Base64 一遍</dd>
      </div>
      <div class="mk-help-row">
        <dt>盐</dt>
        <dd>每次加密随机生成 8 字节，就写在上面的头部里；解密时自动读出来，不需要另填</dd>
      </div>
      <div class="mk-help-row">
        <dt>密码</dt>
        <dd>按 UTF-8 编码成字节，和盐一起交给 PBKDF2</dd>
      </div>
      <div class="mk-help-row">
        <dt>密钥</dt>
        <dd>PBKDF2 派生 48 字节：前 32 字节是 AES-256 的密钥，后 16 字节是 IV</dd>
      </div>
      <div class="mk-help-row">
        <dt>摘要</dt>
        <dd>PBKDF2 用的 HMAC 摘要，openssl 的 <code>-md</code> 默认就是 SHA-256</dd>
      </div>
      <div class="mk-help-row">
        <dt>迭代</dt>
        <dd><code>-iter</code>，默认 10000；它也是密钥的一部分，解密时必须和加密时一致</dd>
      </div>
      <div class="mk-help-row">
        <dt>填充</dt>
        <dd>PKCS#7（openssl 的默认），解密时自动去掉</dd>
      </div>
    </dl>
    <p class="mk-help-note">
      对应的命令行：
      <code>openssl enc -aes-256-cbc -pbkdf2 -iter 10000 -md sha256 -pass pass:口令 -in 明文 -out 密文</code>。
      解密的 <code>-d</code> 再加上 <code>-base64</code>，就能直接吃本页面复制出来的那串。
    </p>
    <p class="mk-help-note">
      解密结果按 UTF-8 解码，不是合法 UTF-8 的字节会显示成
      <span class="mk-help-fffd">�</span>——这个页面只处理文本，二进制文件请走命令行。
    </p>
    <p class="mk-help-note">
      因为盐每次都随机，同样的明文和同样的密码，每次加密出来的密文都不一样，这是正常的。
    </p>
    <p class="mk-help-note">
      计算用的是浏览器原生 WebCrypto，需要 https 或 localhost 打开；直接用
      <code>file://</code> 打开 dist/index.html 时这个页面会不可用。
    </p>
  </dialog>`;function K(l){const h=I(l,{id:"sm",title:"对称加解密",headExtra:N,input:{placeholder:"加密：在这里输入明文；解密：在这里输入 Base64 密文…"},output:{placeholder:"加密结果是 Base64 密文，解密结果是明文…"},controls:[{type:"select",id:"sm-cipher",label:"算法",options:q.map(e=>({value:e.id,label:e.label}))},{type:"select",id:"sm-kdf",label:"密钥派生",options:C.map(e=>({value:e.id,label:e.label}))},{type:"select",id:"sm-digest",label:"摘要",options:x.map(e=>({value:e.id,label:e.label}))},{type:"number",id:"sm-iter",label:"迭代次数",value:k,step:1,min:n,max:i,cls:"sm-iter"},{type:"password",id:"sm-pass",label:"密码",cls:"sm-pass",placeholder:"口令"}],actions:[{id:"sm-encrypt",label:"加密",cls:"primary",run:()=>v("encrypt")},{id:"sm-decrypt",label:"解密",cls:"outline",run:()=>v("decrypt")}],extraActions:[{id:"sm-copy",label:"复制",cls:"secondary",run:T},{id:"sm-swap",label:"互换 ⇄",cls:"outline",run:A}],customSlot:O});if(!h)return;const{input:c,output:p,showError:s}=h;const E=l.querySelector("#sm-cipher");const w=l.querySelector("#sm-kdf");const g=l.querySelector("#sm-digest");const t=l.querySelector("#sm-iter");const b=l.querySelector("#sm-pass");const u=l.querySelector("#sm-encrypt");const m=l.querySelector("#sm-decrypt");const o=l.querySelector("#sm-help");l.querySelector("#sm-help-btn").addEventListener("click",()=>{if(!o.open)o.showModal()});l.querySelector("#sm-help-close").addEventListener("click",()=>o.close());o.addEventListener("click",e=>{if(e.target===o)o.close()});let r=false;function y(e){r=Boolean(e);u.disabled=r;m.disabled=r;u.textContent=e==="encrypt"?"加密中…":"加密";m.textContent=e==="decrypt"?"解密中…":"解密"}function B(){const e=t.value.trim();const d=Number(e);if(e===""||!Number.isInteger(d)){s("迭代次数要填一个整数");t.focus();return null}if(d<n||d>i){s(`迭代次数要在 ${n}–${i} 之间`);t.focus();return null}return d}async function v(e){if(r)return;const d=b.value;if(d===""){s("请先填密码");b.focus();return}const f=B();if(f===null)return;if(c.value.trim()===""){p.value="";s(null);return}const S={password:d,iterations:f,digest:g.value,cipher:E.value};y(e);try{if(e==="encrypt"){const a=await D({...S,plaintext:c.value});p.value=a.base64}else{const a=await L({...S,base64:c.value});p.value=a.plaintext}s(null)}catch(a){p.value="";s(a.message)}finally{y(null)}}t.addEventListener("change",()=>{const e=Number(t.value.trim());if(t.value.trim()===""||!Number.isInteger(e)){t.value=String(k);return}t.value=String(Math.min(i,Math.max(n,e)))});w.title="目前只有 PBKDF2（openssl 的 -pbkdf2）";if(!F()){s("当前环境没有 WebCrypto：请用 https 或 localhost 打开，file:// 下用不了");u.disabled=true;m.disabled=true}c.focus()}export{K as mount};
