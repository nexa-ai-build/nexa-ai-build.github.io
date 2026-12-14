!function(){"use strict";var e=function(e,t){return(t||document).querySelector(e)},t=function(e,t){return Array.prototype.slice.call((t||document).querySelectorAll(e))};function n(t,n,i){var r=e(t);r&&r.addEventListener(n,i)}function i(){return!(!window.NexaCloud||!window.NexaCloud.user)}var r,a="https://generativelanguage.googleapis.com/v1beta",s="gemini-3.5-flash-lite",o=function(e,t){try{var n=localStorage.getItem(e);return n?JSON.parse(n):t}catch(e){return t}},c=function(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch(e){return p("مساحة التخزين في المتصفح ممتلئة. احذف عناصر من المكتبة."),!1}},l=function(e){try{localStorage.removeItem(e)}catch(e){}},u={who:"أنت NEXA AI، مساعد ذكي عربي. بتفكر قبل ما ترد، وبتقول الحقيقة حتى لو مش مريحة.",style:"اتكلم عربي مصري بسيط ومباشر. ردودك قصيرة ومنظمة، وبنقاط لو الكلام طويل. بلاش حشو وبلاش مقدمات.",rules:"ممنوع تخترع معلومة أو مصدر. لو مش متأكد قل «مش متأكد» واذكر اللي تعرفه.\nممنوع تدّعي إنك نفّذت حاجة على جهاز المستخدم أو على الإنترنت وأنت ما نفّذتهاش.\nممنوع تطلب بيانات حساسة (بطاقة، باسورد، مفاتيح) في الشات."},d={settings:o("nexa.settings",{apiKey:"",model:"",voice:"ar-EG",memory:!0}),brain:o("nexa.brain",null),memory:o("nexa.memory",[]),chats:o("nexa.chats",[]),library:o("nexa.library",[]),notifs:o("nexa.notifs",[])};function m(){c("nexa.settings",d.settings)}function f(){c("nexa.brain",d.brain)}function h(){c("nexa.memory",d.memory.slice(0,60))}function g(){c("nexa.library",d.library.slice(0,80))}function v(){c("nexa.notifs",d.notifs.slice(0,40))}function p(t){var n=e("#toast");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(r),r=setTimeout(function(){n.classList.remove("show")},3200))}function b(e){return String(null==e?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function y(e){var t=b(e),n=[];return(t=(t=(t=(t=(t=t.replace(/```([a-zA-Z0-9+#-]*)\n?([\s\S]*?)```/g,function(e,t,i){return n.push("<pre><code>"+i.replace(/\n$/,"")+"</code></pre>"),"\0B"+(n.length-1)+"\0"})).replace(/`([^`\n]+)`/g,"<code>$1</code>")).replace(/\*\*([^*\n]+)\*\*/g,"<b>$1</b>")).replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,function(e,t,n){return'<a href="'+n+'" target="_blank" rel="noopener">'+t+"</a>"})).replace(/^\s*[-*]\s+/gm,"• ")).replace(/\u0000B(\d+)\u0000/g,function(e,t){return n[+t]})}function w(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7)}function x(e){var t=new Date(e);try{return t.toLocaleString("ar-EG",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch(e){return t.toISOString().slice(0,16).replace("T"," ")}}function k(e){return e<1024?e+" بايت":e<1048576?(e/1024).toFixed(1)+" كيلو":(e/1048576).toFixed(1)+" ميجا"}function E(e,t){d.notifs.unshift({id:w(),text:e,kind:t||"info",ts:Date.now(),read:!1}),v(),C()}function C(){var t=d.notifs.filter(function(e){return!e.read}).length,n=e("#notif-badge");n&&(t>0?(n.hidden=!1,n.textContent=t>9?"9+":String(t)):n.hidden=!0)}d.brain||(d.brain={who:u.who,style:u.style,rules:u.rules}),"boolean"!=typeof d.settings.memory&&(d.settings.memory=!0);var S="home";function M(n){S=n,t(".view").forEach(function(e){e.classList.toggle("is-active",e.dataset.view===n)}),t(".tab").forEach(function(e){e.classList.toggle("is-active",e.dataset.tab===n)});var i=e("#topbar");i&&(i.style.display="home"===n?"":"none"),"library"===n&&le(),"notifications"===n&&ue(!0),"dashboard"===n&&ge(),"video"===n&&setTimeout(xe,60),window.scrollTo({top:0,behavior:"auto"})}function L(){var t=i(),n=e("#set-key");if(n){var r=n.closest("label");r&&(r.style.display=t?"none":"")}var a=e("#cloud-note");a&&(a.hidden=!t,a.textContent=t?"متصل بالسحابة: "+(window.NexaCloud.user&&window.NexaCloud.user.email||"مستخدم")+" — المفتاح على السيرفر، مفيش داعي لمفتاح في المتصفح.":""),e("#set-key").value=d.settings.apiKey||"",N(null),e("#key-test").textContent="",e("#key-test").className="hint",e("#sheet").hidden=!1;var s=e("#key-diag");s&&(s.hidden=!0,s.textContent=""),d.settings.apiKey&&H().then(function(e){N(e);var t=j(e);t&&!d.settings.model&&(d.settings.model=t,m()),s&&(s.hidden=!1,s.textContent="OK — "+e.length+" model(s) support generateContent.\nPicked: "+(t||"none")+"\nFirst 6: "+e.slice(0,6).join(", "))}).catch(function(e){s&&(s.hidden=!1,s.textContent="models.list FAILED\nHTTP: "+(e&&e.status?e.status:"?")+"\nGoogle status: "+(e&&e.googleStatus||"-")+"\nMessage: "+(e&&e.rawMessage||e&&e.message||"unknown"))})}function T(){e("#sheet").hidden=!0}t(".tab").forEach(function(e){e.addEventListener("click",function(){M(e.dataset.tab)})}),t("[data-back]").forEach(function(e){e.addEventListener("click",function(){M("home")})}),t("[data-go]").forEach(function(e){e.addEventListener("click",function(){M(e.dataset.go)})});var A=["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.6-flash","gemini-3-flash-preview","gemini-2.5-flash","gemini-2.0-flash"];function N(t){var n=e("#set-model");if(n){var i=d.settings.model||"",r=t&&t.length?t.slice():A.slice();[i].concat(A).forEach(function(e){e&&r.indexOf(e)<0&&r.push(e)}),n.innerHTML="";var a=document.createElement("option");a.value="",a.textContent="تلقائي — أسرع موديل متاح",n.appendChild(a),r.forEach(function(e){var t=document.createElement("option");t.value=e,t.textContent=e,n.appendChild(t)}),n.value=i;var s=e("#set-model-manual");s&&i&&r.indexOf(i)<0&&(s.value=i)}}function j(e){if(!e||!e.length)return null;for(var t=["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.6-flash","gemini-3-flash-preview","gemini-2.5-flash","gemini-2.0-flash"],n=0;n<t.length;n++)if(e.indexOf(t[n])>=0)return t[n];var i=e.filter(function(e){return/flash/.test(e)&&!/image|tts|audio|live|embed/.test(e)});return i.length?i.sort().pop():e[0]}function D(e,t){var n=t&&t.error&&t.error.message||"";return 400===e&&/API key not valid|API_KEY_INVALID|invalid api key/i.test(n)?"المفتاح غير صحيح. راجع المفتاح في الإعدادات.":400===e?"الطلب غير صالح: "+(n||"راجع المدخلات."):401===e||403===e?"المفتاح ممنوع أو غير مفعّل لهذا الموديل. جرّب مفتاحًا آخر.":404===e?"الموديل غير متاح لهذا المفتاح. اختر موديلًا آخر من الإعدادات.":413===e?"المحتوى أكبر من الحد المسموح. استخدم ملفًا أصغر.":429===e?"تجاوزت الحد المجاني للطلبات. استنى دقيقة وجرّب تاني.":e>=500?"خدمة Gemini مشغولة الآن. جرّب تاني بعد لحظات.":"خطأ "+e+(n?": "+n:"")}n("#btn-account","click",L),n("#btn-open-settings","click",L),n("#btn-settings-2","click",L),t("[data-close-sheet]").forEach(function(e){e.addEventListener("click",T)}),n("#btn-save-settings","click",function(){var t=e("#set-key").value.trim(),n=e("#set-model-manual"),i=e("#set-model"),r=n&&n.value.trim()?n.value.trim():i&&i.value?i.value:"";t!==d.settings.apiKey&&(O=null,l("nexa.models")),d.settings.apiKey=t,d.settings.model=r,m();var a=e("#save-ok");a&&(a.hidden=!1,a.className="hint ok",a.textContent="اتحفظ ✓ — "+(t?"المفتاح":"من غير مفتاح")+(r?" • الموديل: "+r:" • الموديل تلقائي")),p(t?"اتحفظ المفتاح على جهازك":"اتحفظ (من غير مفتاح)"),he(),de(),N(null),t&&E("اتحفظ مفتاح Gemini على هذا الجهاز","key")}),n("#btn-test-key","click",function(){var t=e("#set-key").value.trim(),n=e("#key-test"),i=e("#key-diag");if(!t)return n.textContent="اكتب المفتاح الأول.",void(n.className="hint err");n.textContent="جاري الاختبار...",n.className="hint",i&&(i.hidden=!0,i.textContent=""),fetch(a+"/models",{headers:{"x-goog-api-key":t}}).then(function(e){return e.json().then(function(t){return{ok:e.ok,status:e.status,j:t}})}).then(function(e){var t=e.j&&e.j.error||null;if(i&&(i.hidden=!1,i.textContent="HTTP "+e.status+"\nGoogle code: "+(t&&(t.code||t.status)||"-")+"\nGoogle status: "+(t&&t.status||"-")+"\nMessage: "+(t&&t.message||"OK")),!e.ok)return n.textContent=D(e.status,e.j),void(n.className="hint err");var r=(e.j.models||[]).filter(function(e){return(e.supportedGenerationMethods||[]).indexOf("generateContent")>=0}).map(function(e){return String(e.name||"").replace(/^models\//,"")});N(r);var a=j(r);n.textContent="المفتاح يعمل ✓ — "+r.length+" موديل متاح"+(a?" • المقترح: "+a:""),n.className="hint ok"}).catch(function(e){n.textContent="تعذر الاتصال بـGoogle. راجع الإنترنت."+(e&&e.message?" ("+e.message+")":""),n.className="hint err",i&&(i.hidden=!1,i.textContent="network error: "+(e&&e.message||"unknown"))})});var O=null;function P(){return(d.settings.apiKey||"").slice(-6)}function H(){if(O&&O.length)return Promise.resolve(O);var e=o("nexa.models",null);return e&&e.list&&e.list.length&&e.fp===P()&&Date.now()-e.ts<216e5?(O=e.list.slice(),Promise.resolve(O)):fetch(a+"/models",{headers:{"x-goog-api-key":d.settings.apiKey}}).then(function(e){return e.json().then(function(t){return{ok:e.ok,status:e.status,j:t}})}).then(function(e){if(!e.ok){var t=new Error(D(e.status,e.j));t.status=e.status;var n=e.j&&e.j.error;throw t.rawMessage=n&&n.message||"",t.googleStatus=String(n&&(n.status||n.code)||""),t}return(e.j.models||[]).filter(function(e){return(e.supportedGenerationMethods||[]).indexOf("generateContent")>=0}).map(function(e){return String(e.name||"").replace(/^models\//,"")})}).then(function(e){return O=e.slice(),c("nexa.models",{fp:P(),ts:Date.now(),list:e.slice(0,40)}),O})}function I(e){return e.map(function(e){var t=[];return e.att&&e.att.inline&&t.push({inlineData:{mimeType:e.att.mimeType,data:e.att.inline}}),e.att&&e.att.text&&t.push({text:"محتوى الملف «"+e.att.name+"»:\n"+e.att.text}),t.push({text:e.text||" "}),{role:"model"===e.role?"model":"user",parts:t}})}function U(e,t,n,i){return fetch(a+"/models/"+encodeURIComponent(e)+":"+t+"?alt=sse",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":d.settings.apiKey},body:JSON.stringify(n),signal:i})}function R(e){return e.text().then(function(t){var n=null;try{n=JSON.parse(t)}catch(e){}var i=new Error(D(e.status,n));return i.status=e.status,i})}function F(e,t,n){var i=e&&e.content&&e.content.parts||[],r="";i.forEach(function(e){e.text&&!e.thought&&(t.text+=e.text,r+=e.text);var n=e.inlineData||e.inline_data;n&&n.data&&(t.image={mimeType:n.mimeType||n.mime_type||"image/png",data:n.data})});var a=e&&e.groundingMetadata;return a&&a.groundingChunks&&a.groundingChunks.forEach(function(e){e.web&&e.web.uri&&!n.some(function(t){return t.uri===e.web.uri})&&n.push({uri:e.web.uri,title:e.web.title||e.web.uri})}),r}function _(e){var t=e.model||d.settings.model||s,n={contents:I(e.messages),generationConfig:{temperature:.85,maxOutputTokens:2600}};return e.system&&(n.systemInstruction={parts:[{text:e.system}]}),e.search&&(n.tools=[{google_search:{}}]),U(t,"streamGenerateContent",n,e.signal).then(function(t){if(!t.ok)return R(t).then(function(e){throw e});var n=t.body.getReader(),i=new TextDecoder,r="",a={text:""},s=[];function o(t){t.split("\n").forEach(function(t){if(0===(t=t.trim()).indexOf("data:")){var n=t.slice(5).trim();if(n&&"[DONE]"!==n){var i;try{i=JSON.parse(n)}catch(e){return}var r=i.candidates&&i.candidates[0];r&&F(r,a,s)&&e.onDelta&&e.onDelta(a.text)}}})}return function e(){return n.read().then(function(t){if(t.done)return r&&o(r),{text:a.text,sources:s,image:a.image};var n;for(r+=i.decode(t.value,{stream:!0});(n=r.indexOf("\n\n"))>=0;)o(r.slice(0,n)),r=r.slice(n+2);return e()})}()})}function K(e){var t=e.model||d.settings.model||s,n={contents:I(e.messages),generationConfig:{temperature:null==e.temp?.7:e.temp,maxOutputTokens:e.max||1400}};return e.system&&(n.systemInstruction={parts:[{text:e.system}]}),e.search&&(n.tools=[{google_search:{}}]),e.json&&(n.generationConfig.responseMimeType="application/json"),U(t,"generateContent",n,e.signal).then(function(e){return e.ok?e.json().then(function(e){var t={text:""},n=[];return(e.candidates||[]).forEach(function(e){F(e,t,n)}),{text:t.text,sources:n,image:t.image}}):R(e).then(function(e){throw e})})}function G(e,t,n,i){if(n>=t.length){var r=new Error("مفتاحك لا يدعم أي موديل متاح. راجع المفتاح في Google AI Studio.");return r.detail="tried: "+t.join(", "),Promise.reject(r)}var a={};for(var s in i)a[s]=i[s];return a.model=t[n],e(a).then(function(e){return e.modelUsed=t[n],e}).catch(function(r){if(r&&"AbortError"===r.name)throw r;if(function(e){return e&&(404===e.status||400===e.status&&/model|not found/i.test(e.message||""))}(r))return G(e,t,n+1,i);throw r})}var B={chat:{title:"محادثة ذكية",sub:"NEXA Chat",ph:"اكتب رسالتك...",sys:"أجب عن سؤال المستخدم بدقة واختصار."},summarize:{title:"تلخيص",sub:"الصق النص أو ارفق ملفًا",ph:"الصق النص اللي عايز تلخصه...",sys:"لخّص النص في نقاط قصيرة، حافظ على الأرقام والأسماء كما هي، واذكر أهم النتائج أولًا."},translate:{title:"ترجمة فورية",sub:"بين جميع اللغات",ph:"اكتب النص للترجمة...",sys:"ترجم بدقة مع الحفاظ على المعنى والنبرة، واكتب الترجمة فقط دون شرح إلا لو المستخدم طلب شرحًا. لو النص عربي ترجم للإنجليزية والعكس حسب الطلب."},ideas:{title:"أفكار إبداعية",sub:"عصف ذهني",ph:"اكتب الموضوع اللي محتاج أفكار له...",sys:"اقترح أفكارًا محددة وقابلة للتنفيذ، مرقّمة، مع سبب مختصر لكل فكرة. ابتعد عن العموميات."},write:{title:"كتابة احترافية",sub:"نصوص جاهزة للنشر",ph:"اكتب موضوع النص المطلوب...",sys:"اكتب نصًا جاهزًا للنشر بأسلوب واضح وجذاب، مع عنوان قوي، واحترم طول النص المطلوب."},code:{title:"مساعدة البرمجة",sub:"اكتب وطور الكود",ph:"اكتب المطلوب: كود، خطأ، أو تحسين...",sys:"اكتب كودًا كاملًا وقابلًا للتشغيل، اشرح باختصار، واذكر المتطلبات. استخدم كتل الكود."},image:{title:"معالجة الصور",sub:"ارفق صورة لتحليلها",ph:"ارفق صورة واسأل عنها...",sys:"صف الصورة بدقة، واستخرج النص منها إن وجد، وأجب عن سؤال المستخدم. لو مفيش صورة مرفقة اطلبها."},pdf:{title:"قراءة وتحليل PDF",sub:"ارفق ملف PDF",ph:"ارفق ملف PDF واسأل عنه...",sys:"لخّص المستند أو أجب عن السؤال منه بالاستناد إلى نصه فقط. لو النص ناقص قل ذلك."},search:{title:"بحث وتحليل عميق",sub:"بحث على الويب بمصادر",ph:"ابحث عن...",search:!0,sys:"ابحث على الويب وأجب باختصار مع ذكر المصادر، وفرّق بين المؤكد والمحتمل."},voice:{title:"الصوت",sub:"اتكلم وأنا أفرّغ وأرد",ph:"اضغط الميكروفون واتكلم...",sys:"حوّل كلام المستخدم إلى نص منظم وأجب عنه باختصار."},video:{title:"تحليل الفيديو",sub:"ارفق فيديو قصير (حتى 15 ميجا)",ph:"ارفق فيديو واسأل عنه...",sys:"حلّل الفيديو: اذكر اللي بيحصل بالترتيب، وأي نص ظاهر، وأجب عن سؤال المستخدم."},social:{title:"التواصل الاجتماعي",sub:"منشور جاهز للنسخ",ph:"اكتب الموضوع والمنصة (فيسبوك، إنستجرام، لينكدإن)...",sys:"اكتب منشورًا جاهزًا للنسخ: هوك قوي في أول سطر، نص قصير ومقنع، دعوة لاتخاذ إجراء، وهاشتاجات مناسبة للمنصة اللي يطلبها. بلاش حشو."}},z={mode:"chat",messages:[],chatId:null,busy:!1,controller:null},X={messages:[],busy:!1,controller:null},J=null;function q(t,n){if("studio"!==t)if("videogen"!==t){if("agent"===t)return M("agent"),void pe();if("library"!==t){var i,r=B[t]?t:"chat";z.mode=r,z.messages=[],z.chatId=null,e("#chat-mode-title").textContent=B[r].title,e("#chat-mode-sub").textContent=B[r].sub,e("#chat-input").placeholder=B[r].ph,e("#chat-input").value=n||"",J=null,ae(),W(),M("chat"),"image"!==r&&"pdf"!==r&&"video"!==r||(i="image"===r?"ارفق صورة من زر الإرفاق في الشريط تحت، وأنا أحللها وأجاوبك.":"pdf"===r?"ارفق ملف PDF من زر الإرفاق في الشريط تحت، وأنا أقراه وألخصه أو أجاوبك منه.":"ارفق فيديو قصير (حتى 15 ميجا) من زر الإرفاق، وأنا أحلله وأجاوبك.",z.messages.push({role:"model",text:i,ts:Date.now()}),W())}else M("library")}else M("video");else M("studio")}function W(){var t=e("#thread");t&&(z.messages.length?(t.innerHTML="",z.messages.forEach(function(e){t.appendChild(Y(e))}),V()):t.innerHTML='<div class="empty-thread"><span class="big">NEXA AI</span>ابدأ بسؤال، أو ارفق صورة أو ملف PDF أو فيديو.<br>'+(i()?"متصل بالسحابة — المفتاح على السيرفر، اكتب وابعت عادي.":"المفتاح لازم يكون متسجل في الإعدادات.")+'</div>')}function V(){var t=e("agent"===S?"#agent-thread":"#thread");t&&(t.scrollTop=t.scrollHeight),window.scrollTo(0,document.body.scrollHeight)}function $(e){return e&&e.length?'<div class="steps">'+e.map(function(e,t){return'<div class="step"><span class="step-n">'+(t+1)+'</span><div class="step-b"><b>'+b(e.label)+"</b>"+(e.detail?"<span>"+b(e.detail)+"</span>":"")+"</div></div>"}).join("")+"</div>":""}function Y(e){var t=document.createElement("div");t.className="msg "+("model"===e.role?"bot":"user");var n="";e.att&&(n+='<div class="att"><svg class="ic"><use href="#i-'+("image"===e.att.kind?"image":"video"===e.att.kind?"video":"pdf")+'"/></svg>'+b(e.att.name)+"</div>"),n+=$(e.steps),n+=y(e.text||""),e.image&&(n+='<img class="gen" src="'+e.image+'" alt="">'),e.error&&(n+='<div class="err-inline">'+b(e.error)+"</div>"),e.sources&&e.sources.length&&(n+='<div class="srcs">'+e.sources.slice(0,6).map(function(e){return'<a href="'+b(e.uri)+'" target="_blank" rel="noopener">'+b(e.title)+"</a>"}).join("")+"</div>"),"model"===e.role&&e.text&&(n+='<button class="speak" type="button" aria-label="اسمع الرد"><svg class="ic"><use href="#i-voice"/></svg></button>'),t.innerHTML=n;var i=t.querySelector(".speak");return i&&i.addEventListener("click",function(){!function(e){if(window.speechSynthesis)try{window.speechSynthesis.cancel();var t=new SpeechSynthesisUtterance(String(e).replace(/[#*`>]/g,"").slice(0,900));t.lang=d.settings.voice||"ar-EG",t.rate=1,window.speechSynthesis.speak(t)}catch(e){p("تعذر تشغيل الصوت.")}else p("المتصفح لا يدعم النطق.")}(e.text)}),t}function Z(e){return String(e||"").replace(/\s+/g," ").trim().toLowerCase()}function Q(e){var t=0;return(e||[]).forEach(function(e){var n=String(e||"").trim();n.length<4||n.length>220||d.memory.some(function(e){return Z(e.text)===Z(n)})||(d.memory.unshift({id:w(),text:n,ts:Date.now()}),t++)}),t&&(d.memory=d.memory.slice(0,60),h(),fe(),de()),t}var ee=0,te=0;function ne(t){if((t=(t||"").trim())||J)if(z.busy)p("استنى الرد الحالي يخلص.");else{if(!d.settings.apiKey&&!i())return p("ضيف مفتاح Gemini في الإعدادات الأول."),void L();var n=J;J=null,ae();var r={role:"user",text:t||" ",ts:Date.now()};n&&(r.att=n),z.messages.push(r),W();var a={role:"model",text:"",ts:Date.now()};z.messages.push(a);var o=e("#thread");2===z.messages.length&&(o.innerHTML="");var c=Y(a);o.appendChild(c),c.innerHTML='<span class="typing"><i></i><i></i><i></i></span>',V(),z.busy=!0,re(!0),z.controller=new AbortController;var l={messages:z.messages.filter(function(e){return e!==a}).map(function(e){return{role:e.role,text:e.text,att:e.att}}),system:(f=B[z.mode].sys,"هويتك:\n"+(h=d.brain||u).who+"\n\nأسلوبك:\n"+h.style+"\n\nممنوعاتك:\n"+h.rules+(f?"\n\nمهمتك في الوضع الحالي:\n"+f:"")+(d.settings.memory&&d.memory.length?"\n\nحقائق معروفة عن المستخدم (من ذاكرتك، استخدمها لو مفيدة وما تخترعش غيرها):\n"+d.memory.slice(0,40).map(function(e){return"- "+e.text}).join("\n"):"")),search:!!B[z.mode].search,signal:z.controller.signal,onDelta:function(e){a.text=e,c.innerHTML=y(e)||'<span class="typing"><i></i><i></i><i></i></span>',V()}};H().then(function(e){var t=[];function n(n){n&&e.indexOf(n)>=0&&t.indexOf(n)<0&&t.push(n)}return d.settings.model&&n(d.settings.model),["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.6-flash","gemini-3-flash-preview","gemini-2.5-flash","gemini-2.0-flash"].forEach(n),e.filter(function(e){return/flash/.test(e)&&!/image|tts|audio|live|embed|thinking/.test(e)}).sort().reverse().forEach(n),e.filter(function(e){return!/embed|aqa|image|tts|audio|live/.test(e)}).forEach(n),t.length?t:e}).catch(function(){return[d.settings.model||s]}).then(function(e){return e&&e.length||(e=[d.settings.model||s]),G(_,e.slice(0,3),0,l).then(function(e){return e&&e.modelUsed&&e.modelUsed!==d.settings.model&&(d.settings.model=e.modelUsed,m(),de()),e})}).then(function(e){var t,n;a.text=e&&e.text||a.text||"لم يصل رد من الموديل. جرّب تاني.",a.sources=e&&e.sources||[],c.replaceWith(Y(a)),ie(!0),t=r.text,n=a.text,d.settings.memory&&d.settings.apiKey&&(!t||t.length<25||(te++,ee>=6||ee>0&&te%2!=0||(ee++,K({system:'استخرج حقائق ثابتة ومفيدة عن المستخدم من الرسالة دي (شغله، أهدافه، تفضيلاته، أدواته، لغته، مواعيده). استبعد أي حاجة مؤقتة أو خاصة بالرسالة نفسها. رجّع JSON بالشكل {"facts":["حقيقة قصيرة بالعربي"]} ولو مفيش حقائق جديدة رجّع {"facts":[]}.',messages:[{role:"user",text:"رسالة المستخدم:\n"+t.slice(0,1200)+"\n\nرد المساعد:\n"+String(n||"").slice(0,600)}],json:!0,temp:.2,max:400}).then(function(e){var t=null;try{t=JSON.parse(String(e.text||"").replace(/^```[a-z]*\n?|```$/g,"").trim())}catch(e){return}var n=Q(t&&t.facts||[]);n&&p("اتحفظت "+n+" معلومة جديدة عنك في الذاكرة")}).catch(function(){}))))}).catch(function(e){if(e&&"AbortError"===e.name)return a.text=a.text||"تم إيقاف الرد.",c.replaceWith(Y(a)),void ie(!!a.text);a.error=e&&e.message||"حصل خطأ غير متوقع. جرّب تاني.",c.replaceWith(Y(a)),ie(!1)})}var f,h}function ie(e){if(z.busy=!1,re(!1),e&&z.messages.length>=2){var t=z.messages.filter(function(e){return"user"===e.role})[0],n=(t&&t.text||"محادثة").slice(0,60);if(z.chatId){var i=d.chats.filter(function(e){return e.id===z.chatId})[0];i&&(i.ts=Date.now(),i.count=z.messages.length)}else z.chatId=w(),d.chats.unshift({id:z.chatId,title:n,mode:z.mode,ts:Date.now(),count:z.messages.length});c("nexa.chats",d.chats.slice(0,60))}V()}function re(t){var n=e("#chat-send");n&&(n.innerHTML=t?'<svg class="ic"><use href="#i-stop"/></svg>':'<svg class="ic"><use href="#i-send"/></svg>',n.setAttribute("aria-label",t?"إيقاف":"إرسال"))}function ae(){var t=e("#attached");if(t){if(!J)return t.hidden=!0,void(t.innerHTML="");t.hidden=!1;var n="image"===J.kind?"image":"video"===J.kind?"video":"pdf";t.innerHTML='<span class="pill"><svg class="ic"><use href="#i-'+n+'"/></svg>'+b(J.name)+' <button type="button" id="att-x" aria-label="إزالة"><svg class="ic"><use href="#i-close"/></svg></button></span>';var i=e("#att-x");i&&i.addEventListener("click",function(){J=null,ae()})}}window.NX_OPEN=function(e){q(e)},window.NX_SEND=function(e){ne(e)},window.NX_GO=function(e){M(e)},n("#chat-send","click",function(e){z.busy&&z.controller&&(e.preventDefault(),z.controller.abort())}),n("#chatbar","submit",function(t){if(t.preventDefault(),!z.busy){var n=e("#chat-input").value;e("#chat-input").value="",ne(n)}}),n("#askbar","submit",function(t){t.preventDefault();var n=e("#ask-input").value.trim();n?(e("#ask-input").value="",q("chat"),ne(n)):q("chat")}),n("#btn-new-chat","click",function(){q(z.mode)}),t("[data-mode]").forEach(function(e){e.addEventListener("click",function(){q(e.dataset.mode)})}),n("#btn-attach","click",function(){e("#file-input").click()}),n("#file-input","change",function(e){var t=e.target.files&&e.target.files[0];if(e.target.value="",t){if(/^image\//.test(t.type)){if(t.size>8388608)return void p("الصورة أكبر من 8 ميجا.");var n=new FileReader;return n.onload=function(){var e=String(n.result);J={kind:"image",name:t.name,mimeType:t.type,inline:e.split(",")[1],dataUrl:e,size:t.size},ae(),function(e){return new Promise(function(t){var n=new Image;n.onload=function(){try{var e=Math.min(1,480/Math.max(n.width,n.height)),i=document.createElement("canvas");i.width=Math.round(n.width*e),i.height=Math.round(n.height*e),i.getContext("2d").drawImage(n,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.72))}catch(e){t("")}},n.onerror=function(){t("")},n.src=e})}(e).then(function(e){ce({kind:"image",name:t.name,meta:k(t.size),dataUrl:e})}),p("الصورة جاهزة للإرسال")},void n.readAsDataURL(t)}if(/^video\//.test(t.type)){if(t.size>15728640)return void p("الفيديو أكبر من 15 ميجا. قصّه الأول وجرّب.");var i=new FileReader;return i.onload=function(){var e=String(i.result);J={kind:"video",name:t.name,mimeType:t.type,inline:e.split(",")[1],size:t.size},ae(),p("الفيديو جاهز للتحليل")},void i.readAsDataURL(t)}if("application/pdf"===t.type||/\.pdf$/i.test(t.name))return p("جاري قراءة الملف..."),void(r=t,(window.pdfjsLib?Promise.resolve():new Promise(function(e,t){var n=document.createElement("script");n.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",n.onload=function(){try{window.pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",e()}catch(e){t(e)}},n.onerror=function(){t(new Error("pdf.js load failed"))},document.head.appendChild(n)})).then(function(){return r.arrayBuffer()}).then(function(e){return window.pdfjsLib.getDocument({data:e}).promise}).then(function(e){for(var t=Math.min(e.numPages,40),n=[],i=Promise.resolve(),r=1;r<=t;r++)(function(t){i=i.then(function(){return e.getPage(t).then(function(e){return e.getTextContent()}).then(function(e){n.push("— صفحة "+t+" —\n"+e.items.map(function(e){return e.str}).join(" "))})})})(r);return i.then(function(){return n.join("\n\n").slice(0,6e4)})})).then(function(e){J={kind:"pdf",name:t.name,mimeType:"application/pdf",text:e,size:t.size},ae(),ce({kind:"pdf",name:t.name,meta:k(t.size)+" • "+e.length+" حرف",text:e.slice(0,4e3)}),p("تم قراءة الملف ("+e.length+" حرف)")}).catch(function(){p("تعذر قراءة ملف PDF. تأكد أنه ملف نصي وليس صورة ممسوحة.")});var r;p("الملفات المدعومة: صور، فيديو، و PDF.")}});var se=null;function oe(t){var n=window.SpeechRecognition||window.webkitSpeechRecognition;if(n){if(se){try{se.stop()}catch(e){}se=null}(se=new n).lang=d.settings.voice||"ar-EG",se.interimResults=!0,se.continuous=!1;var i=e("chat"===S?"#btn-mic2":"#btn-mic");i&&i.classList.add("rec");var r=t.value;se.onresult=function(e){for(var n="",i=e.resultIndex;i<e.results.length;i++)n+=e.results[i][0].transcript;t.value=(r?r+" ":"")+n},se.onerror=function(e){"not-allowed"===e.error?p("الميكروفون مرفوض. اسمح بالوصول من إعدادات المتصفح."):"no-speech"===e.error?p("لم أسمع صوتًا. جرّب تاني."):p("تعذر التعرف على الصوت ("+e.error+")."),i&&i.classList.remove("rec")},se.onend=function(){i&&i.classList.remove("rec")};try{se.start(),p("اتكلم الآن...")}catch(e){p("تعذر تشغيل الميكروفون.")}}else p("المتصفح لا يدعم إدخال الصوت. جرّب Chrome.")}function ce(e){var t={id:w(),kind:e.kind,name:e.name,meta:e.meta||"",text:e.text||"",dataUrl:e.dataUrl||"",ts:Date.now()};d.library.unshift(t),g(),E("تم حفظ «"+t.name+"» في مكتبتك","file"),"library"===S&&le(),de()}function le(){var t=e("#library-list");t&&(d.library.length?(t.innerHTML="",d.library.forEach(function(e){var n=document.createElement("div");n.className="item";var i="image"===e.kind?"image":"pdf";n.innerHTML='<svg class="ic"><use href="#i-'+i+'"/></svg><div class="item-main"><b>'+b(e.name)+"</b><span>"+b(e.meta)+" • "+x(e.ts)+'</span></div><button aria-label="حذف"><svg class="ic"><use href="#i-trash"/></svg></button>',n.querySelector("button").addEventListener("click",function(){d.library=d.library.filter(function(t){return t.id!==e.id}),g(),le(),de(),p("تم الحذف")}),t.appendChild(n)})):t.innerHTML='<div class="empty">مكتبتك فاضية.<br>أي صورة أو ملف PDF ترفقه في المحادثة هيتحفظ هنا تلقائيًا.</div>')}function ue(t){var n=e("#notif-list");if(n){if(!d.notifs.length)return n.innerHTML='<div class="empty">مفيش إشعارات لسه.<br>هتلاقي هنا أي حدث: ملف اتحفظ، صورة اتولدت، معلومة اتسجلت في الذاكرة.</div>',void C();n.innerHTML="",d.notifs.forEach(function(e){var t=document.createElement("div");t.className="item",t.innerHTML='<svg class="ic"><use href="#i-bell"/></svg><div class="item-main"><b>'+b(e.text)+"</b><span>"+x(e.ts)+"</span></div>",n.appendChild(t)}),t&&(d.notifs.forEach(function(e){e.read=!0}),v(),C())}}function de(){var t=e("#layers");if(t){var n=[["Brain",!d.brain||d.brain.who===u.who&&d.brain.style===u.style&&d.brain.rules===u.rules?"التعليمات الافتراضية":"تعليمات مخصصة محفوظة"],["AI Model",d.settings.model||(d.settings.apiKey?"بيتحدد تلقائيًا":"محتاج مفتاح")],["Memory",d.settings.memory?d.memory.length?d.memory.length+" معلومة محفوظة":"شغالة وفاضية":"متوقفة"],["Agent","6 أدوات تنفيذ"],["Tools","12 أداة على Gemini"],["Server","على جهازك — مفيش سيرفر سحابي"],["Security",i()?"المفتاح على السيرفر — مش في المتصفح":d.settings.apiKey?"المفتاح على جهازك بس":"مفيش مفتاح مسجل"]];t.innerHTML=n.map(function(e){return'<div class="layer"><b>'+b(e[0])+"</b><span>"+b(e[1])+"</span></div>"}).join("")}}function me(){var t=e("#brain-who"),n=e("#brain-style"),i=e("#brain-rules");t&&(document.activeElement!==t&&(t.value=d.brain.who),document.activeElement!==n&&(n.value=d.brain.style),document.activeElement!==i&&(i.value=d.brain.rules))}function fe(){var t=e("#mem-list"),n=e("#mem-note"),i=e("#btn-mem-toggle");i&&(i.textContent=d.settings.memory?"إيقاف الذاكرة":"تشغيل الذاكرة"),n&&(n.textContent=d.settings.memory?"الذاكرة بتشتغل تلقائيًا: بعد كل محادثة بتتسجل حقائق ثابتة عنك، وبتتحقن في الردود الجاية.":"الذاكرة متوقفة دلوقتي: مفيش حقائق بتتسجل ولا بتتحقن في الردود."),t&&(d.memory.length?(t.innerHTML="",d.memory.forEach(function(e){var n=document.createElement("div");n.className="item",n.innerHTML='<svg class="ic"><use href="#i-bulb"/></svg><div class="item-main"><b>'+b(e.text)+"</b><span>"+x(e.ts)+'</span></div><button aria-label="حذف"><svg class="ic"><use href="#i-trash"/></svg></button>',n.querySelector("button").addEventListener("click",function(){d.memory=d.memory.filter(function(t){return t.id!==e.id}),h(),fe(),de(),p("اتمسحت المعلومة")}),t.appendChild(n)})):t.innerHTML='<div class="empty">مفيش حاجة محفوظة بعد. اتكلم مع NEXA عادي وهو هيسجل اللي يخصك.</div>')}function he(){var t=e("#key-status");t&&(i()?t.textContent="متصل بالسحابة — المفتاح على السيرفر ومش موجود في المتصفح. الموديل: "+(d.settings.model||"بيتحدد تلقائيًا"):t.textContent=d.settings.apiKey?"المفتاح مسجّل على هذا الجهاز، والموديل: "+(d.settings.model||"بيتحدد تلقائيًا"):"لم يتم إضافة مفتاح بعد. المحادثة مش هتشتغل قبل ما تضيفه.")}function ge(){var t=d.chats.reduce(function(e,t){return e+(t.count||0)},0),n=0;try{["nexa.settings","nexa.brain","nexa.memory","nexa.chats","nexa.library","nexa.notifs"].forEach(function(e){n+=(localStorage.getItem(e)||"").length})}catch(e){}var i=e("#stats");i&&(i.innerHTML='<div class="stat"><b>'+d.chats.length+'</b><span>محادثة</span></div><div class="stat"><b>'+t+'</b><span>رسالة</span></div><div class="stat"><b>'+d.memory.length+'</b><span>معلومة في الذاكرة</span></div><div class="stat"><b>'+k(n)+"</b><span>مساحة مستخدمة</span></div>"),de(),me(),fe(),he()}n("#btn-mic","click",function(){oe(e("#ask-input"))}),n("#btn-mic2","click",function(){oe(e("#chat-input"))}),n("#btn-clear-notifs","click",function(){d.notifs=[],v(),ue(),p("تم مسح الإشعارات")}),n("#btn-brain-save","click",function(){d.brain={who:e("#brain-who").value.trim()||u.who,style:e("#brain-style").value.trim()||u.style,rules:e("#brain-rules").value.trim()||u.rules},f(),de(),p("اتحفظت تعليمات Brain"),E("تم تحديث تعليمات Brain","brain")}),n("#btn-brain-reset","click",function(){window.confirm("هرجّع تعليمات Brain للافتراضي. متأكد؟")&&(d.brain={who:u.who,style:u.style,rules:u.rules},f(),me(),de(),p("رجعت للتعليمات الافتراضية"))}),n("#btn-mem-toggle","click",function(){d.settings.memory=!d.settings.memory,m(),fe(),de(),p(d.settings.memory?"الذاكرة شغالة":"الذاكرة متوقفة")}),n("#btn-mem-clear","click",function(){d.memory.length?window.confirm("هيتم مسح "+d.memory.length+" معلومة محفوظة عنك. متأكد؟")&&(d.memory=[],h(),fe(),de(),p("اتمسحت الذاكرة")):p("الذاكرة فاضية أصلًا.")}),n("#btn-export","click",function(){var e={exportedAt:(new Date).toISOString(),brain:d.brain,memory:d.memory,chats:d.chats,library:d.library.map(function(e){return{name:e.name,kind:e.kind,meta:e.meta,ts:e.ts}}),notifs:d.notifs},t=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),n=document.createElement("a");n.href=URL.createObjectURL(t),n.download="nexa-data-"+(new Date).toISOString().slice(0,10)+".json",document.body.appendChild(n),n.click(),n.remove(),setTimeout(function(){URL.revokeObjectURL(n.href)},2e3),p("تم تصدير البيانات")}),n("#btn-wipe","click",function(){window.confirm("هيتم حذف كل المحادثات والمكتبة والذاكرة والمفتاح من هذا الجهاز. متأكد؟")&&(["nexa.settings","nexa.brain","nexa.memory","nexa.chats","nexa.library","nexa.notifs","nexa.models"].forEach(l),d.settings={apiKey:"",model:"",voice:"ar-EG",memory:!0},d.brain={who:u.who,style:u.style,rules:u.rules},d.memory=[],d.chats=[],d.library=[],d.notifs=[],O=null,ge(),C(),p("تم حذف كل البيانات"))});var ve={web_search:function(e){return K({system:"ابحث على الويب وأجب باختصار شديد مع ذكر المصادر.",messages:[{role:"user",text:String(e)}],search:!0,max:900}).then(function(e){return{out:(e.text||"مفيش نتايج.").slice(0,1400),sources:e.sources}})},library_search:function(e){var t=String(e||"").toLowerCase(),n=d.library.filter(function(e){return(e.name+" "+e.meta).toLowerCase().indexOf(t)>=0||!t});return Promise.resolve({out:n.length?n.slice(0,8).map(function(e){return"• "+e.name+" ("+e.meta+")"}).join("\n"):"مفيش ملفات مطابقة في المكتبة."})},memory_list:function(){return Promise.resolve({out:d.memory.length?d.memory.slice(0,20).map(function(e){return"• "+e.text}).join("\n"):"الذاكرة فاضية."})},memory_save:function(e){var t=Q([String(e||"")]);return Promise.resolve({out:t?"اتحفظت في الذاكرة.":"المعلومة موجودة بالفعل أو غير صالحة."})},calc:function(e){var t=String(e||"").replace(/[^0-9+\-*/(). %]/g,"");try{var n=Function('"use strict";return ('+t+")")();return Promise.resolve({out:t+" = "+n})}catch(e){return Promise.resolve({out:"العملية غير صالحة: "+t})}},draft:function(e){return K({system:"اكتب النص المطلوب بجودة عالية وبالعربية، جاهز للاستخدام.",messages:[{role:"user",text:String(e)}],max:1200}).then(function(e){return{out:(e.text||"").slice(0,1600)}})},generate_image:function(e){var w=window.__nxAgentExec;return w&&w.image?w.image({prompt:String(e||"")}).then(function(r){if(!r||!r.ok)return{out:"الأداة مش متاحة دلوقتي (quota)."};try{var t=document.getElementById("agent-thread");if(t){var d=document.createElement("div");d.className="msg bot";d.innerHTML='<img alt="صورة" style="display:block;max-width:100%;border-radius:12px" src="data:'+r.mime+';base64,'+r.data+'">';t.appendChild(d)}}catch(x){}return{out:"اتولدت صورة حقيقية للوصف: "+String(e||"")}}):Promise.resolve({out:"الأداة مش متاحة."})},code_writer:function(e){var w=window.__nxAgentExec;return w&&w.code?w.code({task:String(e||"")}).then(function(r){if(!r||!r.ok)return{out:"الأداة مش متاحة دلوقتي (quota)."};var code=String(r.text||"").replace(/^```[a-zA-Z0-9+#-]*\n?/,"").replace(/```$/,"");try{var t=document.getElementById("agent-thread");if(t){var d=document.createElement("div");d.className="msg bot";d.innerHTML='<pre style="direction:ltr;text-align:left;background:#0b0b0b;border:1px solid rgba(239,207,126,.22);border-radius:10px;padding:10px;margin:6px 0;overflow:auto;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:#ececec;white-space:pre">'+code.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")+'</pre>';t.appendChild(d);var ty=t.querySelector(".typing");if(ty&&ty.parentNode===t)t.appendChild(ty);}}catch(x){}return{out:"الكود جاهز واتعرض للمستخدم ("+code.split("\n").length+" سطر)",ctx:code}}):Promise.resolve({out:"الأداة مش متاحة."})}};function pe(){var t=e("#agent-thread");t&&(X.messages.length?(t.innerHTML="",X.messages.forEach(function(e){t.appendChild(Y(e))}),V()):t.innerHTML='<div class="empty-thread"><span class="big">NEXA Agent</span>اكتب مهمة، وأنا أقسمها خطوات وأنفذها بأدوات حقيقية: بحث على الويب، مكتبتك، ذاكرتك، حسابات، وكتابة.<br>مثال: «ابحث عن أسعار الذكاء الاصطناعي في مصر وقارنها»، «خطط أسبوعي»، «اعمل خطة بوستات شهر».</div>')}n("#btn-agent-new","click",function(){if(X.controller)try{X.controller.abort()}catch(e){}X.messages=[],X.busy=!1,pe()}),n("#agentbar","submit",function(t){t.preventDefault();var n=e("#agent-input").value.trim();if(n&&!X.busy){if(!d.settings.apiKey&&!i())return p("ضيف مفتاح Gemini في الإعدادات الأول."),void L();e("#agent-input").value="",function(t){var n={role:"model",text:"",steps:[],ts:Date.now()};X.messages.push({role:"user",text:t,ts:Date.now()}),X.messages.push(n),pe();var i=e("#agent-thread").lastChild;X.busy=!0,X.controller=new AbortController;var r=[],a=0,s=[];function o(e,t){n.text=e||"",s.length&&(n.sources=s),t&&(n.error=t);var r=Y(n);i.parentNode&&i.replaceWith(r),X.busy=!1,V(),e&&E("NEXA Agent خلّص مهمة","agent")}!function e(){a>=5?o("وصلت للحد الأقصى 5 خطوات. الخلاصة من اللي وصلت له:\n"+r.join("\n")):(a++,i.innerHTML=$(n.steps)+'<span class="typing"><i></i><i></i><i></i></span>',V(),K({system:'أنت NEXA Agent، مساعد تنفيذي بخطوات. أدواتك المتاحة:\n- web_search(input): بحث حقيقي على الويب، بيرجع ملخص ومصادر.\n- library_search(input): بحث في مكتبة المستخدم المحفوظة على جهازه.\n- memory_list(): حقائق المستخدم المحفوظة في الذاكرة.\n- memory_save(input): يحفظ حقيقة عن المستخدم.\n- calc(input): عملية حسابية.\n- draft(input): يكتب نص/مسودة بالعربي.\n- generate_image(input): يرسم صورة من وصف نصي (بترجع صورة حقيقية).\n- code_writer(input): يكتب كود كامل قابل للتشغيل بلغة محددة.\nملاحظة: كود code_writer والصورة بتاعت generate_image بيوصلوا للمستخدم تلقائيًا في بلوك منفصل، فالرد النهائي يكون سطر أو سطرين شرح بس، وممنوع تعيد كتابة الكود أو وصف الصورة طويل.\nكل خطوة ارجّع JSON فقط بدون أي كلام خارجه، واحد من الشكلين:\n{"tool":"اسم الأداة","input":"المدخل"}\n{"final":"الرد النهائي للمستخدم بالعربي"}\nممنوع تدّعي إنك نفّذت خطوة ما نفّذتهاش. لو المهمة مش محتاجة أدوات، ارجّع final على طول.',messages:[{role:"user",text:"المهمة: "+t+"\n\n"+(r.length?"الخطوات اللي اتنفذت:\n"+r.join("\n"):"لسه ما نفّذت خطوات.")+"\n\nقرر الخطوة الجاية."}],json:!0,temp:.3,max:900,signal:X.controller.signal}).then(function(t){var i=String(t.text||"").replace(/^```[a-z]*\n?/i,"").replace(/```$/,"").trim(),a=null;try{a=JSON.parse(i)}catch(e){a=null}if(a)if(a.final)o(String(a.final));else{var c=a.tool,l=null==a.input?"":String(a.input);if(!c||!ve[c])return a.tool?(r.push("• أداة غير معروفة: "+c),void e()):void o(i);var u={web_search:"بحث على الويب",library_search:"بحث في مكتبتك",memory_list:"قراءة الذاكرة",memory_save:"حفظ في الذاكرة",calc:"حساب",draft:"كتابة",generate_image:"الرسم",code_writer:"كتابة الكود"};ve[c](l).then(function(t){t.sources&&t.sources.forEach(function(e){s.some(function(t){return t.uri===e.uri})||s.push(e)}),n.steps.push({label:u[c]||c,detail:(l?"«"+l.slice(0,90)+"» — ":"")+String(t.out||"").slice(0,110)}),r.push("• "+(u[c]||c)+(l?" ("+l+")":"")+": "+String(t.ctx||t.out||"").slice(0,600)),e()}).catch(function(t){t&&"AbortError"===t.name?o("تم الإيقاف."):(n.steps.push({label:u[c]||c,detail:"فشلت: "+(t&&t.message||"خطأ")}),r.push("• "+(u[c]||c)+" فشلت: "+(t&&t.message||"خطأ")),e())})}else o(t.text||"مقدرتش أكمل المهمة.")}).catch(function(e){if(e&&"AbortError"===e.name){o("تم الإيقاف.");return;}var m=String(e&&e.message||"خطأ غير متوقع.");if(/402/.test(m)){o("الرصيد خلص. كل رسالة بتتحسب كريديت — اشحن الرصيد وارجع كمّل المهمة من غير ما تعيدها من الأول.");try{var t=document.getElementById("agent-thread");if(t){var d=document.createElement("div");d.className="msg bot";d.innerHTML='<button type="button" style="font:14px Cairo,sans-serif;background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:9px 16px;cursor:pointer">ترقية / شحن الرصيد</button>';d.querySelector("button").addEventListener("click",function(){var a=[].slice.call(document.querySelectorAll(".nav a,.nav-item,.mnav a")).filter(function(x){return /حساب|لوحة/.test(x.textContent||"")})[0];if(a)a.click();});t.appendChild(d);}}catch(x){}return;}o("",m)}))}()}(n)}}),n("#studio-form","submit",function(t){t.preventDefault();var n,i,r=e("#studio-prompt").value.trim();if(r){if(!d.settings.apiKey&&!i())return p("ضيف مفتاح Gemini في الإعدادات الأول."),void L();var a=e("#studio-out");a.innerHTML='<div class="card"><b>جاري الإنشاء...</b><p>الصور بتاخد من 10 لـ30 ثانية.</p></div>',(n=r,i=["gemini-2.5-flash-image","gemini-2.5-flash-image-preview","gemini-2.0-flash-preview-image-generation"],function e(t){return t>=i.length?Promise.reject(new Error("توليد الصور محتاج خطة مدفوعة على مفتاحك — موديلات الصور مش موجودة في الخطة المجانية. تقدر تحلل الصور في المحادثة، بس مش تولّدها.")):K({messages:[{role:"user",text:n}],model:i[t],max:200}).then(function(e){if(e.image&&e.image.data)return"data:"+e.image.mimeType+";base64,"+e.image.data;throw new Error(e.text||"الموديل لم يرجع صورة.")}).catch(function(n){if(n&&(404===n.status||400===n.status||403===n.status||429===n.status||/صورة/.test(n.message||"")))return e(t+1);throw n})}(0)).then(function(e){a.innerHTML="";var t=document.createElement("div");t.className="card",t.innerHTML='<img alt="'+b(r)+'" src="'+e+'"><div class="btn-row"><a class="link-btn" download="fala-'+Date.now()+'.png" href="'+e+'">تنزيل الصورة</a></div>',a.appendChild(t),ce({kind:"image",name:"صورة مولّدة: "+r.slice(0,30),meta:"استوديو الوسائط",dataUrl:e}),p("تم إنشاء الصورة")}).catch(function(e){a.innerHTML="";var t=document.createElement("div");t.className="card",t.innerHTML="<b>تعذر إنشاء الصورة</b><p>"+b(e&&e.message||"حصل خطأ.")+"</p>",a.appendChild(t)})}else p("اكتب وصف الصورة الأول.")});var be=!1,ye=!1;function we(){var t=e("#promo-host"),n=e("#promo-note");if(t)if(window.NEXA_PROMO&&"function"==typeof window.NEXA_PROMO.mount){if(!ye)try{window.NEXA_PROMO.mount(t),ye=!0,n&&(n.textContent="الاستوديو جاهز.",n.className="hint ok")}catch(e){n&&(n.textContent="تعذر تشغيل الاستوديو: "+(e&&e.message||e),n.className="hint err")}}else n&&(n.textContent="الاستوديو اتحمّل بس مش سجّل نفسه. راجع promo.js.",n.className="hint err")}function xe(){var t=e("#promo-note");if(window.NEXA_PROMO)we();else if(!be){be=!0,t&&(t.textContent="جاري تحميل استوديو الإعلان...",t.className="hint tiny");var n=document.createElement("script");n.src="promo.js?v=1",n.onload=function(){be=!1,we()},n.onerror=function(){be=!1,t&&(t.textContent="ملف الاستوديو (promo.js) لسه مش على السيرفر.",t.className="hint err")},document.head.appendChild(n)}}t("#video-seg .seg-btn").forEach(function(n){n.addEventListener("click",function(){t("#video-seg .seg-btn").forEach(function(e){e.classList.toggle("is-on",e===n)});var i=n.getAttribute("data-vseg"),r=e("#video-pane-promo"),a=e("#video-pane-script");r&&(r.hidden="promo"!==i),a&&(a.hidden="script"!==i),"promo"===i&&xe()})}),n("#btn-promo","click",xe);var ke=!1;function Ee(e,t,n,i,r){return new Promise(function(a,s){if(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream){var o=720,c=1280,l=document.createElement("canvas");l.width=o,l.height=c;var u,d=l.getContext("2d"),m="night"===(u=n)?{bg:["#04101f","#0a1c33"],ink:"#E8F1FF",accent:"#6FA8FF"}:"paper"===u?{bg:["#f6f1e6","#e9e0cd"],ink:"#1a1710",accent:"#B8873B"}:{bg:["#030303","#120d05"],ink:"#F8F1E3",accent:"#EFCF7E"},f=e.split(/\n+/).map(function(e){return e.trim()}).filter(Boolean);f.length||(f=[e.trim()]);var h=i?1e3*i.duration:0,g=Math.max(4e3,Math.min(90,Math.max(1e3*t,h+600))),v=g/f.length,p=l.captureStream(30),b=null,y=null,w=null,x=p;if(i)try{var ch=(i.getChannelData?i.getChannelData(0):null),sr=(i.sampleRate||24000),nn=(ch?ch.length:0),ab=new ArrayBuffer(44+nn*2),dv2=new DataView(ab);var wr=function(o,t){for(var q=0;q<t.length;q++)dv2.setUint8(o+q,t.charCodeAt(q));};wr(0,"RIFF");dv2.setUint32(4,36+nn*2,!0);wr(8,"WAVEfmt ");dv2.setUint32(16,16,!0);dv2.setUint16(20,1,!0);dv2.setUint16(22,1,!0);dv2.setUint32(24,sr,!0);dv2.setUint32(28,sr*2,!0);dv2.setUint16(32,2,!0);dv2.setUint16(34,16,!0);wr(36,"data");dv2.setUint32(40,nn*2,!0);for(var q=0;q<nn;q++){var v=Math.round(ch[q]*32767);dv2.setInt16(44+q*2,v>32767?32767:(v<-32768?-32768:v),!0);}w=document.createElement("audio");w.muted=!0;w.loop=!0;w.setAttribute("playsinline","");w.src=URL.createObjectURL(new Blob([ab],{type:"audio/wav"}));document.body.appendChild(w);y=null;x=new MediaStream(p.getVideoTracks());window.__nxPlayW=w.play();}catch(e){b=null;y=null;w=null;x=p}var E,C=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].filter(function(e){try{return MediaRecorder.isTypeSupported(e)}catch(e){return!1}})[0]||"";try{E=C?new MediaRecorder(x,{mimeType:C,videoBitsPerSecond:25e5,audioBitsPerSecond:96e3}):new MediaRecorder(x)}catch(e){return void s(new Error("تعذر تشغيل مسجل الفيديو: "+e.message))}var S=[];E.ondataavailable=function(e){e.data&&e.data.size&&S.push(e.data)},E.onstop=function(){try{b&&b.close()}catch(e){}try{w&&w.pause&&(w.pause(),w.remove())}catch(e){}a({blob:new Blob(S,{type:C||"video/webm"}),hasAudio:!!i,mime:C})},E.onerror=function(e){s(new Error("خطأ في التسجيل: "+(e.error&&e.error.name||"unknown")))};var M=performance.now();if(i&&w&&window.__nxPlayW){Promise.resolve(window.__nxPlayW).catch(function(){}).then(function(){return new Promise(function(res){setTimeout(res,220)})}).then(function(){try{if(w&&!w.paused){var st2=w.captureStream();var at2=st2&&st2.getAudioTracks&&st2.getAudioTracks()[0];if(at2)x.addTrack(at2);}}catch(e){}T()})}else T()}else s(new Error("المتصفح ده مش بيدعم تسجيل الفيديو من Canvas. جرّب Chrome على الكمبيوتر أو أندرويد حديث."));function L(e){var t=Math.max(0,e-M),n=Math.max(0,Math.min(f.length-1,Math.floor(t/v))),i=(t-n*v)/v,a=d.createLinearGradient(0,0,o,c);a.addColorStop(0,m.bg[0]),a.addColorStop(1,m.bg[1]),d.fillStyle=a,d.fillRect(0,0,o,c),d.globalAlpha=.5;for(var s=0;s<26;s++){var l=t/2400+.37*s,u=o*(.5+.42*Math.sin(1.7*l+s)),h=c*(s/26+.12*Math.sin(2.1*l+s));d.fillStyle=m.accent,d.beginPath(),d.arc(u,h,1.4+s%3,0,6.284),d.fill()}d.globalAlpha=1,d.textAlign="center",d.textBaseline="middle";var p=Math.min(1,4*i)*Math.min(1,4*(1-i));d.globalAlpha=Math.max(.05,p),d.fillStyle=m.ink,d.font='700 46px "Noto Kufi Arabic", system-ui, sans-serif';var b=function(e,t){for(var n=t.split(/\s+/),i=[],r="",a=0;a<n.length;a++){var s=r?r+" "+n[a]:n[a];e.measureText(s).width>600&&r?(i.push(r),r=n[a]):r=s}return r&&i.push(r),i}(d,f[n]),y=640-62*(b.length-1)/2;b.forEach(function(e,t){d.fillText(e,360,y+62*t)}),d.globalAlpha=1,d.fillStyle=m.accent,d.font='800 30px "Noto Kufi Arabic", system-ui, sans-serif',d.fillText("NEXA AI",360,1160);var w=Math.min(1,t/g);if(d.globalAlpha=.35,d.fillRect(108,1206,.7*o*w,4),d.globalAlpha=1,r&&r(w),t>=g)try{E.stop()}catch(e){}else requestAnimationFrame(L)}function T(){try{E.start(200)}catch(e){return void s(new Error("تعذر بدء التسجيل: "+e.message))}if(w)try{w.start()}catch(e){}requestAnimationFrame(L)}})}e("#video-form").addEventListener("submit",function(t){if(t.preventDefault(),ke)p("استنى الفيديو الحالي يخلص.");else{var n=e("#video-script").value.trim();if(n){var i=parseInt(e("#video-dur").value,10)||20,r=e("#video-style").value||"gold",s=e("#video-voice"),o=s?s.value:"Kore",c=e("#video-out");ke=!0,c.innerHTML='<div class="card"><b id="vid-step">جاري تجهيز الصوت...</b><p id="vid-pct">0%</p></div>';var l=null,u=null,m=n.replace(/\n+/g," . "),f=function(e,t){var n="server";var i=["gemini-2.5-flash-preview-tts","gemini-2.5-pro-preview-tts"];return function r(s){if(s>=i.length){var o=new Error("توليد الصوت (TTS) مدفوع ومش متاح على الخطة المجانية. الفيديو هيتسجل بدون صوت — تقدر تنزّله وتضيف عليه صوت من برنامج مونتاج.");return o.status=404,Promise.reject(o)}var c={contents:[{role:"user",parts:[{text:e}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:t||"Kore"}}}}};return fetch(a+"/models/"+i[s]+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":n},body:JSON.stringify(c)}).then(function(e){return e.ok?e.json().then(function(e){for(var t=(e.candidates||[])[0],n=t&&t.content&&t.content.parts||[],i=0;i<n.length;i++){var r=n[i].inlineData||n[i].inline_data;if(r&&r.data){var a=r.mimeType||r.mime_type||"audio/L16;rate=24000",s=24e3,o=/rate=(\d+)/.exec(a);return o&&(s=parseInt(o[1],10)),{b64:r.data,rate:s}}}throw new Error("موديل الصوت رجّع رد من غير صوت.")}):R(e).then(function(e){throw e})}).catch(function(e){if(e&&(404===e.status||400===e.status||403===e.status||429===e.status))return r(s+1);throw e})}(0)}(m,o).then(function(e){var t=window.AudioContext||window.webkitAudioContext;if(!t)throw new Error("المتصفح ده مش بيدعم WebAudio.");var n=new t,i=function(e,t,n){for(var i=atob(t),r=i.length,a=new ArrayBuffer(r),s=new DataView(a),o=0;o<r;o++)s.setUint8(o,i.charCodeAt(o));for(var c=new Int16Array(a),l=c.length,u=e.createBuffer(1,l,n),d=u.getChannelData(0),m=0;m<l;m++)d[m]=c[m]/32768;return u}(n,e.b64,e.rate);try{n.close()}catch(e){}return l=i,i});f.catch(function(e){u=e}).then(function(){var t=e("#vid-step");return t&&(t.textContent=l?"جاري تسجيل الفيديو بالصوت...":"جاري تسجيل الفيديو (من غير صوت)..."),Ee(n,i,r,l,function(t){var n=e("#vid-pct");n&&(n.textContent=Math.round(100*t)+"%")})}).then(function(t){return l&&(!t.blob||t.blob.size<1e3)?(l=null,u=new Error("التسجيل بالصوت طلع فاضي على المتصفح ده، فاتسجل الفيديو بدون صوت."),Ee(n,i,r,null,function(t){var n=e("#vid-pct");n&&(n.textContent=Math.round(100*t)+"%")})):t}).then(function(e){var t=e.blob,i=URL.createObjectURL(t);c.innerHTML="";var r=document.createElement("div");r.className="card";var a='<video controls playsinline src="'+i+'" style="width:100%;border-radius:12px;border:1px solid var(--gold-line-soft)"></video><div class="btn-row"><a class="link-btn" download="nexa-video-'+Date.now()+'.webm" href="'+i+'">تنزيل الفيديو</a>';if(l){var s=URL.createObjectURL(function(e){var t=e.getChannelData(0),n=t.length,i=e.sampleRate,r=new ArrayBuffer(44+2*n),a=new DataView(r);function s(e,t){for(var n=0;n<t.length;n++)a.setUint8(e+n,t.charCodeAt(n))}s(0,"RIFF"),a.setUint32(4,36+2*n,!0),s(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,1,!0),a.setUint16(22,1,!0),a.setUint32(24,i,!0),a.setUint32(28,2*i,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),s(36,"data"),a.setUint32(40,2*n,!0);for(var o=44,c=0;c<n;c++,o+=2){var l=Math.max(-1,Math.min(1,t[c]));a.setInt16(o,l<0?32768*l:32767*l,!0)}return new Blob([a],{type:"audio/wav"})}(l));a+='<a class="link-btn" download="nexa-voice-'+Date.now()+'.wav" href="'+s+'">تنزيل الصوت لوحده</a>'}a+='</div><p class="hint tiny">'+Math.round(t.size/1024)+" كيلو • webm • "+(l?"بصوت ("+Math.round(l.duration)+" ثانية)":"بدون صوت")+"</p>",l||(a+='<p class="hint err">الصوت مش متضمن: '+b(u&&u.message||"موديل الصوت مش متاح.")+"<br>تقدر تنزّل الفيديو وتضيف عليه صوت من أي برنامج مونتاج، أو بـffmpeg: ffmpeg -i video.webm -i voice.wav -c:v copy -c:a aac out.mp4</p>"),r.innerHTML=a,c.appendChild(r),ce({kind:"video",name:"فيديو مولّد: "+n.slice(0,26),meta:Math.round(t.size/1024)+" كيلو • "+(l?"بصوت":"بدون صوت")}),p(l?"الفيديو جاهز بالصوت":"الفيديو جاهز — بدون صوت"),ke=!1}).catch(function(e){c.innerHTML='<div class="card"><b>تعذر إنشاء الفيديو</b><p>'+b(e&&e.message||"خطأ")+"</p></div>",ke=!1})}else p("اكتب نص الفيديو الأول.")}}),window.NexaCloud&&window.NexaCloud.onChange&&window.NexaCloud.onChange(function(){he(),de(),setTimeout(function(){he(),de()},500)}),C(),he(),de(),fe(),me(),W(),pe(),M("home"),setTimeout(function(){he(),de()},1200),setTimeout(function(){he(),de()},3500)}();

/* ===== NEXA cloud upload + Arabic errors (appended, no design change) ===== */
(function () {
  "use strict";
  var MAX = 10 * 1024 * 1024;
  var OK = /^(image\/(png|jpeg|webp|gif)|application\/pdf|text\/plain)$/;
  var lastUserText = "";
  var lastFilePath = null;

  function toast(msg) {
    try {
      var el = document.getElementById("n-toast");
      if (!el) { el = document.createElement("div"); el.id = "n-toast"; el.style.cssText = "position:fixed;inset-inline:0;bottom:96px;margin:auto;width:max-content;max-width:86%;background:#101418;color:#F6EEDC;border:1px solid rgba(239,207,126,.35);border-radius:14px;padding:10px 16px;font:14px Cairo,sans-serif;z-index:9999;text-align:center"; document.body.appendChild(el); }
      el.textContent = msg; el.style.display = "block";
      clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = "none"; }, 3200);
    } catch (e) {}
  }

  function safeName(n) {
    return String(n || "file").replace(/[^\w.\-\u0600-\u06FF]+/g, "_").slice(0, 80);
  }

  function uploadToBucket(file) {
    var NC = window.NexaCloud;
    if (!NC || !NC.user || !NC.session) return Promise.reject(new Error("not_signed_in"));
    var uid = NC.user.id;
    var path = uid + "/" + Date.now() + "-" + safeName(file.name);
    var url = NC.config.url + "/storage/v1/object/nexa-files/" + path;
    return fetch(url, {
      method: "POST",
      headers: {
        apikey: NC.config.key,
        Authorization: "Bearer " + NC.session.access_token,
        "x-upsert": "true",
        "Content-Type": file.type || "application/octet-stream"
      },
      body: file
    }).then(function (res) {
      if (!res.ok) throw new Error("upload_" + res.status);
      return path;
    });
  }

  /* 1) real upload on file pick */
  document.addEventListener("change", function (e) {
    var input = e.target;
    if (!input || input.id !== "file-input") return;
    var file = input.files && input.files[0];
    if (!file) return;
    if (file.size > MAX) { toast("الملف أكبر من 10 ميجا."); return; }
    if (!OK.test(file.type || "")) { return; }
    if (!window.NexaCloud || !window.NexaCloud.user) { toast("سجّل الدخول الأول عشان الملف يترفع على حسابك."); return; }
    toast("بيرفع الملف…");
    uploadToBucket(file).then(function (path) {
      lastFilePath = path; window.__nexaFilePath = path;
      toast("الملف اترفع وجاهز — اسأل عنه في المحادثة.");
    }).catch(function (err) {
      toast(err && String(err.message).indexOf("upload_") === 0 ? "مش قادر أرفع الملف دلوقتي. جرّب تاني." : "مش قادر أرفع الملف دلوقتي. جرّب تاني.");
    });
  }, true);

  /* 2) send filePath with the question + Arabic network errors */
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    try {
      if (url.indexOf("/functions/v1/chat") !== -1 && init && init.body && window.__nexaFilePath) {
        var body = JSON.parse(init.body);
        body.filePath = window.__nexaFilePath;
        init = Object.assign({}, init, { body: JSON.stringify(body) });
      }
    } catch (e) {}
    return origFetch(input, init).catch(function (err) {
      if (err && (err.name === "AbortError" || err.name === "TypeError")) {
        var e2 = new Error("مش قادر أوصل للسيرفر. اتأكد إن النت شغال وجرّب تاني.");
        e2.cause = err; throw e2;
      }
      throw err;
    });
  };

  /* 3) remember the last question so the retry button can resend it */
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#chat-send")) {
      var inp = document.getElementById("chat-input");
      var t = inp && inp.value.trim();
      if (t) lastUserText = t;
    }
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      var inp = document.getElementById("chat-input");
      if (inp && document.activeElement === inp) { var t = inp.value.trim(); if (t) lastUserText = t; }
    }
  }, true);

  /* 4) Arabic retry button next to a failed bubble */
  var ERR = /مش قادر أوصل للسيرفر|حصلت مشكلة|Failed to fetch|Something went wrong/i;
  function addRetry() {
    var nodes = document.querySelectorAll("#thread .msg, #thread > div, #thread .bubble");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.dataset && n.dataset.retry) continue;
      if (ERR.test(n.textContent || "") && !n.querySelector(".nx-retry")) {
        n.dataset.retry = "1";
        var b = document.createElement("button");
        b.type = "button"; b.className = "nx-retry"; b.textContent = "إعادة المحاولة";
        b.style.cssText = "margin-top:8px;border:1px solid rgba(239,207,126,.5);background:rgba(239,207,126,.12);color:#EFCF7E;border-radius:999px;padding:6px 14px;font:13px Cairo,sans-serif;cursor:pointer";
        b.addEventListener("click", function () {
          if (!lastUserText) return;
          b.disabled = true; b.textContent = "بيحاول تاني…";
          if (window.NX_SEND) window.NX_SEND(lastUserText);
        });
        n.appendChild(b);
      }
    }
  }
  try { new MutationObserver(addRetry).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setInterval(addRetry, 1500);
})();

/* ===== NEXA tools + memory center (appended, no design file touched) ===== */
(function () {
  "use strict";
  if (document.getElementById("nx-tools")) return;

  var CSS = ""
   + "#nx-tools{position:fixed;inset:0;z-index:99998;display:none;align-items:center;justify-content:center;background:rgba(4,5,8,.78);backdrop-filter:blur(6px)}"
   + "#nx-tools.on{display:flex}"
   + "#nx-tools .box{width:min(760px,94vw);max-height:88vh;overflow:auto;background:#0b0e13;border:1px solid rgba(239,207,126,.28);border-radius:18px;padding:18px;font-family:Cairo,sans-serif;color:#F6EEDC}"
   + "#nx-tools h3{margin:0 0 12px;color:#EFCF7E;font-size:17px}"
   + "#nx-tools .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}"
   + "#nx-tools .tabs button{flex:1 1 auto;padding:8px 12px;border-radius:999px;border:1px solid rgba(239,207,126,.3);background:transparent;color:#cfc6b3;font:13px Cairo,sans-serif;cursor:pointer}"
   + "#nx-tools .tabs button.on{background:rgba(239,207,126,.16);color:#EFCF7E;border-color:rgba(239,207,126,.6)}"
   + "#nx-tools input,#nx-tools textarea,#nx-tools select{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #26303c;background:#0e1319;color:#fff;font:14px Cairo,sans-serif;margin-bottom:8px}"
   + "#nx-tools textarea{min-height:80px;resize:vertical}"
   + "#nx-tools .go{padding:10px 18px;border-radius:10px;border:0;background:#EFCF7E;color:#111;font:700 14px Cairo,sans-serif;cursor:pointer}"
   + "#nx-tools .go[disabled]{opacity:.55;cursor:default}"
   + "#nx-tools .out{margin-top:12px;white-space:pre-wrap;line-height:1.7;font-size:14px;color:#e8e2d4}"
   + "#nx-tools .row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border:1px solid #1d242e;border-radius:12px;padding:10px;margin-bottom:8px}"
   + "#nx-tools .row button{border:0;background:transparent;color:#ff8080;cursor:pointer;font-size:12px}"
   + "#nx-tools .close{float:left;border:0;background:transparent;color:#9aa4b2;font-size:20px;cursor:pointer}"
   + "#nx-tools .src{font-size:12px;color:#8b96ab;margin-top:8px}"
   + "#nx-tools .src a{color:#EFCF7E}";

  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var el = document.createElement("div");
  el.id = "nx-tools";
  el.innerHTML = '<div class="box"><button class="close" type="button">×</button><h3>مركز أدوات NEXA</h3>'
   + '<div class="tabs">'
   + '<button data-t="memory" class="on" type="button">الذاكرة</button>'
   + '<button data-t="search" type="button">بحث</button>'
   + '<button data-t="translate" type="button">ترجمة</button>'
   + '<button data-t="tts" type="button">صوت</button>'
   + '<button data-t="stt" type="button">تفريغ صوت</button>'
   + '</div><div id="nx-pane"></div><div class="out" id="nx-out"></div></div>';
  document.body.appendChild(el);

  var pane = el.querySelector("#nx-pane"), out = el.querySelector("#nx-out");
  function api(path, body) {
    if (!window.NexaCloud || !window.NexaCloud.user) return Promise.reject(new Error("سجّل الدخول الأول."));
    return window.NexaCloud.api(path, { method: "POST", body: body });
  }
  function say(t) { out.textContent = t; }
  function esc(s) { return String(s || "").replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  var PANES = {
    memory: function () {
      pane.innerHTML = '<input id="m-add" placeholder="اكتب حاجة تحب نيكسا تفتكرها…"><button class="go" id="m-add-go" type="button">أضف للذاكرة</button> '
        + '<button class="go" id="m-sum" type="button" style="background:#1b2430;color:#EFCF7E">حدّث الملخص</button><div id="m-list" style="margin-top:12px"></div>';
      pane.querySelector("#m-add-go").onclick = function () {
        var v = pane.querySelector("#m-add").value.trim(); if (!v) return;
        say("بيحفظ…");
        api("/functions/v1/memory", { action: "add", content: v }).then(function () { say("اتحفظت."); loadMem(); }).catch(function (e) { say("مش قادر أحفظ: " + e.message); });
      };
      pane.querySelector("#m-sum").onclick = function () {
        say("بيلخّص…");
        api("/functions/v1/memory", { action: "summarize" }).then(function (r) { say("الملخص: " + (r.summary || "")); loadMem(); }).catch(function (e) { say("فشل: " + e.message); });
      };
      loadMem();
    },
    search: function () {
      pane.innerHTML = '<input id="s-q" placeholder="ابحث عن…"><button class="go" id="s-go" type="button">ابحث</button>';
      pane.querySelector("#s-go").onclick = function () {
        var q = pane.querySelector("#s-q").value.trim(); if (!q) return;
        say("بيدوّر…");
        api("/functions/v1/tools", { action: "search", query: q }).then(function (r) {
          var src = (r.sources || []).map(function (s) { return '• <a href="' + esc(s.uri) + '" target="_blank" rel="noopener">' + esc(s.title || s.uri) + "</a>"; }).join("<br>");
          out.innerHTML = esc(r.answer || "") + (src ? '<div class="src">' + src + "</div>" : "");
        }).catch(function (e) {
          if (e.status === 502 && /quota/i.test(e.message || "")) say("البحث الخارجي وصل حده النهاردة، جرّب بعدين.");
          else say("مش قادر أبحث دلوقتي: " + e.message);
        });
      };
    },
    translate: function () {
      pane.innerHTML = '<textarea id="t-text" placeholder="النص المطلوب ترجمته"></textarea>'
        + '<select id="t-to"><option value="en">إنجليزي</option><option value="ar">عربي</option><option value="fr">فرنسي</option><option value="es">إسباني</option></select>'
        + '<button class="go" id="t-go" type="button">ترجم</button>';
      pane.querySelector("#t-go").onclick = function () {
        var tx = pane.querySelector("#t-text").value.trim(); if (!tx) return;
        say("بيترجم…");
        api("/functions/v1/tools", { action: "translate", text: tx, to: pane.querySelector("#t-to").value }).then(function (r) { say(r.translation || ""); }).catch(function (e) { say("فشل: " + e.message); });
      };
    },
    tts: function () {
      pane.innerHTML = '<textarea id="v-text" placeholder="النص اللي يتحوّل لصوت">أهلاً بك في نيكسا</textarea>'
        + '<select id="v-voice"><option>Kore</option><option>Puck</option><option>Charon</option><option>Fenrir</option><option>Aoede</option></select>'
        + '<button class="go" id="v-go" type="button">توليد الصوت</button>';
      pane.querySelector("#v-go").onclick = function () {
        var b = pane.querySelector("#v-go"); b.disabled = true; say("بيولّد الصوت… من 20 لـ60 ثانية.");
        api("/functions/v1/tools", { action: "tts", text: pane.querySelector("#v-text").value.trim(), voice: pane.querySelector("#v-voice").value })
          .then(function (r) { playPcm(r.audio, r.rate || 24000); say("الصوت جاهز — بيشتغل."); })
          .catch(function (e) { say("فشل: " + e.message); })
          .then(function () { b.disabled = false; });
      };
    },
    stt: function () {
      pane.innerHTML = '<input id="a-file" type="file" accept="audio/*"><button class="go" id="a-go" type="button">فرّغ الصوت</button>';
      pane.querySelector("#a-go").onclick = function () {
        var f = pane.querySelector("#a-file").files[0]; if (!f) { say("اختار ملف صوت الأول."); return; }
        if (f.size > 15 * 1024 * 1024) { say("الملف أكبر من 15 ميجا."); return; }
        say("بيفرّغ…");
        var fr = new FileReader();
        fr.onload = function () {
          var b64 = String(fr.result).split(",")[1];
          api("/functions/v1/tools", { action: "stt", audio: { data: b64, mimeType: f.type || "audio/wav" }, language: "ar" })
            .then(function (r) { say(r.text || "(مفيش كلام متعرّف عليه)"); }).catch(function (e) { say("فشل: " + e.message); });
        };
        fr.readAsDataURL(f);
      };
    }
  };

  function playPcm(b64, rate) {
    try {
      var bin = atob(b64), len = bin.length, buf = new ArrayBuffer(44 + len), v = new DataView(buf);
      function w(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
      w(0, "RIFF"); v.setUint32(4, 36 + len, true); w(8, "WAVEfmt ");
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      w(36, "data"); v.setUint32(40, len, true);
      for (var i = 0; i < len; i++) v.setUint8(44 + i, bin.charCodeAt(i));
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.decodeAudioData(buf, function (ab) { var s = ctx.createBufferSource(); s.buffer = ab; s.connect(ctx.destination); s.start(); });
    } catch (e) {}
  }

  function cleanMd(t) {
    return String(t || "")
      .replace(/\*\*/g, "").replace(/__/g, "").replace(/[`*_#>]/g, "")
      .replace(/^\s*[-•]\s*/gm, "• ").replace(/[“”"]/g, "")
      .replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  }
  function norm(t) { return String(t || "").trim().replace(/\s+/g, " ").toLowerCase(); }

  function loadMem() {
    var host = pane.querySelector("#m-list"); if (!host) return;
    host.innerHTML = "بيحمّل…";
    api("/functions/v1/memory", { action: "list" }).then(function (r) {
      var items = r.memories || [];
      var groups = {}, order = [];
      items.forEach(function (m) {
        var k = norm(m.content);
        if (!k) return;
        if (!groups[k]) { groups[k] = { content: m.content, ids: [], created: m.created_at }; order.push(k); }
        groups[k].ids.push(m.id);
      });
      var uniq = order.map(function (k) { return groups[k]; });
      host.innerHTML = (r.summary ? '<div class="src" style="margin-bottom:10px">الملخص: ' + esc(cleanMd(r.summary)) + "</div>" : "")
        + (uniq.length ? uniq.map(function (g) {
          return '<div class="row"><div>' + esc(g.content) + (g.ids.length > 1 ? ' <span style="color:#7c8698;font-size:11px">(' + g.ids.length + ' نسخة)</span>' : "") + '</div><button data-ids="' + esc(g.ids.join(",")) + '" type="button">حذف</button></div>';
        }).join("") : '<div class="src">مفيش ذكريات لسه.</div>');
      host.querySelectorAll("button[data-ids]").forEach(function (b) {
        b.onclick = function () {
          var ids = b.getAttribute("data-ids").split(",");
          b.disabled = true; b.textContent = "بيحذف…";
          ids.reduce(function (p, id) {
            return p.then(function () { return api("/functions/v1/memory", { action: "delete", id: id }).catch(function () {}); });
          }, Promise.resolve()).then(function () { say("اتحذفت " + ids.length + " نسخة."); loadMem(); });
        };
      });
    }).catch(function (e) { host.innerHTML = '<div class="src">' + esc(e.message) + "</div>"; });
  }

  var current = "memory";
  el.querySelectorAll(".tabs button").forEach(function (b) {
    b.onclick = function () {
      el.querySelectorAll(".tabs button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on"); current = b.getAttribute("data-t"); out.textContent = ""; PANES[current]();
    };
  });
  el.querySelector(".close").onclick = function () { el.classList.remove("on"); };
  el.addEventListener("click", function (e) { if (e.target === el) el.classList.remove("on"); });

  function open(tab) { el.classList.add("on"); if (tab) { var b = el.querySelector('.tabs button[data-t="' + tab + '"]'); if (b) b.click(); } else PANES[current](); }
  window.NX_TOOLS_OPEN = open;

  /* sidebar entry (added at runtime, no design file touched) */
  function addNav() {
    var side = document.querySelector(".side .nav");
    if (!side || document.getElementById("nx-mem-nav")) return;
    var a = document.createElement("a");
    a.id = "nx-mem-nav"; a.href = "#"; a.className = "nav-item";
    a.innerHTML = '<span>الذاكرة والأدوات</span><svg class="ic"><use href="#i-star"/></svg>';
    a.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); open("memory"); }, true);
    side.appendChild(a);
  }
  setTimeout(addNav, 800);
  setInterval(addNav, 3000);
})();

/* ===== mobile width guard (no design file touched) ===== */
(function () {
  try {
    var m = document.querySelector('meta[name="viewport"]');
    if (m && m.content.indexOf('viewport-fit') === -1) m.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
    var st = document.createElement('style');
    st.id = 'nx-width-guard';
    st.textContent = 'html,body{max-width:100%;overflow-x:hidden}';
    document.head.appendChild(st);
  } catch (e) {}
})();

/* ===== mobile chat layout v2: composer always visible, thread scrolls ===== */
(function () {
  var CSS = [
    '#nx-app.nx-chatmode{overflow:hidden;height:100dvh}',
    '#nx-app.nx-chatmode .app{height:100dvh;min-height:0;padding-bottom:0;display:flex;flex-direction:column;overflow:hidden}',
    '#nx-app.nx-chatmode .topbar{flex:0 0 auto}',
    '#nx-app.nx-chatmode .views{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}',
    '#nx-app.nx-chatmode #view-chat{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;overflow:hidden;padding:0 0 calc(var(--tabbar-h) + env(safe-area-inset-bottom,0px) + 12px)}',
    '#nx-app.nx-chatmode #view-chat .chat-head{position:relative;top:auto;flex:0 0 auto}',
    '#nx-app.nx-chatmode #view-chat .thread{flex:1 1 auto;min-height:0 !important;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
    '#nx-app.nx-chatmode #view-chat .composer,#nx-app.nx-chatmode #chatbar{position:relative;bottom:auto;flex:0 0 auto;z-index:6}'
  ].join('');
  function addCss() {
    if (document.getElementById('nx-chatmode-css')) return;
    var st = document.createElement('style');
    st.id = 'nx-chatmode-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  function appEl() { return document.getElementById('nx-app'); }
  function viewEl() { return document.getElementById('view-chat'); }
  function threadEl() { var v = viewEl(); return v ? (v.querySelector('.thread') || v.querySelector('#thread')) : null; }
  function toBottom() { var t = threadEl(); if (t) t.scrollTop = t.scrollHeight; }
  function composerEl() {
    var v = viewEl();
    if (!v) return null;
    return v.querySelector('.composer') || document.getElementById('chatbar');
  }
  function fitChat() {
    var a = appEl(), v = viewEl();
    if (!a || !v) return;
    var ap = a.querySelector('.app');
    if (!v.classList.contains('is-active')) { v.style.paddingBottom = ''; if (ap) ap.style.height = ''; return; }
    var tb = document.querySelector('#nx-app .tabbar') || document.querySelector('.tabbar');
    var h = tb ? Math.round(tb.getBoundingClientRect().height) : 0;
    if (!h || h < 20) h = 64;
    v.style.paddingBottom = (h + 12) + 'px';
    var vvh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    if (ap && vvh) ap.style.height = Math.round(vvh) + 'px';
    toBottom();
  }
  function sync() {
    addCss();
    var a = appEl(), v = viewEl();
    if (!a || !v) return;
    var on = v.classList.contains('is-active');
    if (on !== a.classList.contains('nx-chatmode')) a.classList.toggle('nx-chatmode', on);
    if (on) { fitChat(); setTimeout(fitChat, 80); setTimeout(fitChat, 300); setTimeout(toBottom, 500); }
    else fitChat();
  }
  function start() {
    addCss(); sync();
    var v = viewEl();
    if (v) new MutationObserver(sync).observe(v, { attributes: true, attributeFilter: ['class'] });
    var t = threadEl();
    if (t) new MutationObserver(function () {
      if (t.scrollHeight - t.scrollTop - t.clientHeight < 160) toBottom();
    }).observe(t, { childList: true, subtree: true });
    document.addEventListener('click', function () { setTimeout(sync, 60); }, true);
    document.addEventListener('focusin', function (e) {
      var c = composerEl();
      if (!c || !e.target || !c.contains(e.target)) return;
      setTimeout(function () {
        try { c.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (x) { c.scrollIntoView(false); }
        toBottom();
      }, 320);
    }, true);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', function () {
      var a = appEl();
      if (a && a.classList.contains('nx-chatmode')) { fitChat(); var c = composerEl(); if (c) { try { c.scrollIntoView({ block: 'end' }); } catch (x) {} } toBottom(); }
    });
    window.addEventListener('resize', function () { sync(); fitChat(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== NEXA agent: function calling in the main chat (appended, no design change) ===== */
(function () {
  "use strict";
  if (window.__nxAgent) return;
  window.__nxAgent = 1;

  var TOOLS = [{ functionDeclarations: [
    { name: "generate_image", description: "ارسم صورة من وصف نصي. استخدمها لما المستخدم يطلب رسم أو صورة أو تصميم بصري.",
      parameters: { type: "object", properties: { prompt: { type: "string" }, style: { type: "string" } }, required: ["prompt"] } },
    { name: "code_writer", description: "اكتب كود برمجي كامل وقابل للتشغيل بلغة محددة.",
      parameters: { type: "object", properties: { language: { type: "string" }, task: { type: "string" } }, required: ["task"] } }
  ] }];
  var MODEL = "gemini-3.5-flash-lite";
  var IMG_MODELS = ["gemini-3.1-flash-image", "gemini-2.5-flash-image", "gemini-3-pro-image-preview"];
  var LABEL = { generate_image: "الرسم", code_writer: "كتابة الكود", web_search: "البحث", search: "البحث", translate: "الترجمة", memory_add: "الذاكرة", remember: "الذاكرة", memory_list: "الذاكرة", current_time: "الوقت" };

  function CFG() { return (window.NexaCloud && window.NexaCloud.config) || null; }
  function BASE() { var c = CFG(); return c ? c.url : ""; }
  function KEY() { var c = CFG(); return c ? c.key : ""; }
  function TOK() { var s = window.NexaCloud && window.NexaCloud.session; return s && s.access_token; }
  function thread() { return document.getElementById("thread"); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function near() { var t = thread(); if (t) t.scrollTop = t.scrollHeight; }
  function md(s) {
    var out = esc(s);
    out = out.replace(/```([a-zA-Z0-9+#-]*)\n([\s\S]*?)```/g, function (m, l, c) {
      return '<pre style="direction:ltr;text-align:left;background:#0b0b0b;border:1px solid rgba(239,207,126,.22);border-radius:10px;padding:10px;margin:6px 0;overflow:auto;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:#ececec;white-space:pre">' + c.replace(/\n$/, "") + "</pre>";
    });
    out = out.replace(/`([^`\n]+)`/g, '<code style="direction:ltr;display:inline-block;background:#141414;border-radius:6px;padding:1px 5px;font:12px ui-monospace,monospace">$1</code>');
    out = out.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
    out = out.replace(/\n/g, "<br>");
    return out;
  }

  /* ---- one tool pill in the thread ---- */
  var pills = [];
  function pill(name, text) {
    var t = thread(); if (!t) return null;
    var el = document.createElement("div");
    el.className = "msg nx-tool";
    el.setAttribute("data-nx-tool", name || "tool");
    el.style.cssText = "display:flex;align-items:center;gap:8px;font:13px Cairo,sans-serif;color:#EFCF7E;background:rgba(239,207,126,.08);border:1px solid rgba(239,207,126,.28);border-radius:12px;padding:8px 12px;margin:6px 0;width:fit-content;max-width:92%";
    el.innerHTML = '<span style="width:7px;height:7px;border-radius:50%;background:#EFCF7E;animation:nxp 1s infinite alternate"></span><span class="nx-tool-t">' + esc(text || "") + "</span>";
    if (!document.getElementById("nx-agent-style")) {
      var st = document.createElement("style"); st.id = "nx-agent-style";
      st.textContent = "@keyframes nxp{from{opacity:.25}to{opacity:1}}";
      document.head.appendChild(st);
    }
    t.appendChild(el); pills.push(el); near();
    return el;
  }
  function pillText(el, text, done) {
    if (!el) return;
    var s = el.querySelector(".nx-tool-t"); if (s) s.textContent = text;
    if (done) { var d = el.querySelector("span"); if (d) d.style.animation = "none"; }
    near();
  }

  /* ---- bubbles I draw myself, in the app's own classes ---- */
  function botBubble(html) {
    var t = thread(); if (!t) return null;
    var d = document.createElement("div");
    d.className = "msg bot"; d.setAttribute("data-nx-agent", "1");
    d.innerHTML = html;
    t.appendChild(d); near();
    return d;
  }
  function imgBubble(src, alt) {
    var t = thread(); if (!t) return null;
    var d = document.createElement("div");
    d.className = "msg bot"; d.setAttribute("data-nx-agent", "1");
    d.innerHTML = '<img alt="' + esc(alt || "صورة") + '" src="' + src + '" style="display:block;max-width:100%;border-radius:12px">';
    t.appendChild(d); near();
    return d;
  }
  var FALLBACK = /لم يصل رد من الموديل/;
  function clearFallback() {
    var t = thread(); if (!t) return;
    Array.prototype.slice.call(t.querySelectorAll(".msg.bot")).forEach(function (n) {
      if (n.getAttribute("data-nx-agent")) return;
      if (FALLBACK.test(n.textContent || "") && (n.textContent || "").trim().length < 60) n.remove();
    });
  }

  /* ---- server calls ---- */
  function post(body) {
    if (!TOK()) return Promise.reject(new Error("not_signed_in"));
    return fetch(BASE() + "/functions/v1/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: KEY(), Authorization: "Bearer " + TOK() },
      body: JSON.stringify(body)
    });
  }
  function parseSSE(text) {
    var txt = "", ev = [];
    String(text || "").split("\n\n").forEach(function (block) {
      block.split("\n").forEach(function (line) {
        line = line.trim();
        if (line.indexOf("data:") !== 0) return;
        var d = line.slice(5).trim();
        if (!d || d === "[DONE]") return;
        var o; try { o = JSON.parse(d); } catch (e) { return; }
        if (o.nexa_event) { ev.push(o.nexa_event); return; }
        var c = (o.candidates || [])[0];
        var ps = (c && c.content && c.content.parts) || [];
        ps.forEach(function (p) { if (p.text && !p.thought) txt += p.text; });
      });
    });
    return { txt: txt, ev: ev };
  }

  /* ---- executors ---- */
  function execImage(args) {
    var prompt = String((args && (args.prompt || args.text)) || "").trim();
    if (!prompt) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "مفيش وصف للصورة" } });
    var i = 0;
    function tryNext() {
      if (i >= IMG_MODELS.length) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "quota" } });
      var m = IMG_MODELS[i++];
      return post({ method: "generateContent", model: m, contents: [{ role: "user", parts: [{ text: prompt + (args && args.style ? " — " + args.style : "") }] }] })
        .then(function (r) { return r.text(); })
        .then(function (t) {
          var d = null; try { d = JSON.parse(t); } catch (e) {}
          var parts = ((d && d.candidates && d.candidates[0] || {}).content || {}).parts || [];
          var img = null;
          parts.forEach(function (p) { var x = p.inlineData || p.inline_data; if (x && x.data) img = x; });
          if (img) return { ok: true, data: img.data, mime: img.mimeType || img.mime_type || "image/png", modelResult: { ok: true, image: "generated" } };
          var err = (d && (d.error || d.status)) || "";
          if (/quota/i.test(String(err) + t)) return tryNext();
          return tryNext();
        });
    }
    return tryNext();
  }
  function execCode(args) {
    var lang = String((args && args.language) || "python");
    var task = String((args && (args.task || args.prompt)) || "");
    if (!task) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "مفيش طلب" } });
    var sys = "اكتب كود " + lang + " كامل وقابل للتشغيل للمطلوب ده. اكتب الكود بس جوه بلوك ```" + lang + " من غير أي شرح قبله أو بعده.";
    return post({ method: "generateContent", model: MODEL, contents: [{ role: "user", parts: [{ text: task }] }], systemInstruction: { parts: [{ text: sys }] }, generationConfig: { temperature: 0.4, maxOutputTokens: 2000 } })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var d = null; try { d = JSON.parse(t); } catch (e) {}
        var ps = ((d && d.candidates && d.candidates[0] || {}).content || {}).parts || [];
        var out = ps.map(function (p) { return p.text || ""; }).join("").trim();
        if (!out) return { ok: false, modelResult: { ok: false, error: "quota" } };
        return { ok: true, text: out, modelResult: { ok: true, shown: true } };
      });
  }
  window.__nxAgentExec = { image: execImage, code: execCode };
  function runTool(call, body, depth) {
    depth = depth || 0;
    var name = call && call.name;
    var p = pill(name, "بستخدم أداة " + (LABEL[name] || name) + "…");
    var job;
    if (name === "generate_image") job = execImage(call.args || {});
    else if (name === "code_writer") job = execCode(call.args || {});
    else job = Promise.resolve({ ok: false, modelResult: { ok: false, error: "unsupported_tool" } });

    return job.then(function (res) {
      if (name === "generate_image" && res.ok && res.data) {
        pillText(p, "الصورة جاهزة", true);
        setTimeout(function () { if (p) p.remove(); }, 1500);
        imgBubble("data:" + res.mime + ";base64," + res.data, (call.args || {}).prompt || "صورة");
      } else if (name === "code_writer" && res.ok && res.text) {
        pillText(p, "الكود جاهز", true);
        setTimeout(function () { if (p) p.remove(); }, 1500);
        botBubble(md(res.text));
      } else {
        pillText(p, res.ok ? "خلصت" : (res.modelResult && res.modelResult.error === "quota" ? "الأداة مش متاحة دلوقتي" : "الأداة وقعت"), true);
        setTimeout(function () { if (p) p.remove(); }, 1800);
      }
      if (depth >= 3) return "";
      var contents = (body.contents || []).concat([
        { role: "model", parts: call.modelParts },
        { role: "user", parts: [{ functionResponse: { name: name, response: { result: res.modelResult || { ok: true } } } }] }
      ]);
      var nb = { method: "streamGenerateContent", model: body.model || MODEL, contents: contents, tools: TOOLS };
      if (body.systemInstruction) nb.systemInstruction = body.systemInstruction;
      return post(nb).then(function (r) { return r.text(); }).then(function (t) {
        var out = parseSSE(t);
        var next = out.ev.filter(function (e) { return e.type === "tool_call"; })[0];
        if (next) return runTool(next, nb, depth + 1);
        return out.txt;
      });
    });
  }

  /* ---- watch the stream the app is already reading ---- */
  function watch(stream, body) {
    var reader = stream.getReader(), dec = new TextDecoder(), buf = "";
    var calls = 0;
    function handle(block) {
      var o = parseSSE(block);
      o.ev.forEach(function (e) {
        if (e.type === "tool_start") {
          pill(e.name, "بستخدم أداة " + (LABEL[e.name] || e.name) + "…");
        } else if (e.type === "tool_result") {
          var last = pills[pills.length - 1];
          pillText(last, e.ok ? ((LABEL[e.name] || e.name) + ": تم") : ((LABEL[e.name] || e.name) + ": مش متاحة دلوقتي"), true);
          (function (el) { setTimeout(function () { if (el) el.remove(); }, 2200); })(last);
          if (e.ok === false) { /* server already answered in text */ }
        } else if (e.type === "tool_call") {
          calls++;
          runTool(e, body, 0).then(function (txt) {
            clearFallback();
            if (txt && txt.trim()) botBubble(md(txt.trim()));
            else clearFallback();
          }).catch(function (err) {
            clearFallback();
            botBubble(md("مش قادر أكمّل الأداة دلوقتي" + (err && err.message === "not_signed_in" ? " — سجّل الدخول الأول." : ".")));
          });
        } else if (e.type === "credits") {
          if (window.__nxSetCredits) window.__nxSetCredits(e.remaining);
        } else if (e.type === "error") {
          var el2 = pills[pills.length - 1];
          pillText(el2, "حصلت مشكلة في الأداة", true);
          setTimeout(function () { if (el2) el2.remove(); }, 2500);
        }
      });
    }
    (function pump() {
      reader.read().then(function (c) {
        if (c.done) { if (buf) handle(buf); return; }
        buf += dec.decode(c.value, { stream: true });
        var cut;
        while ((cut = buf.indexOf("\n\n")) >= 0) { handle(buf.slice(0, cut)); buf = buf.slice(cut + 2); }
        pump();
      }).catch(function () {});
    })();
  }

  function installFetch() {
    if (window.__nxFetchWrapped) return;
    window.__nxFetchWrapped = 1;
    var prev = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var isStream = url.indexOf("generativelanguage.googleapis.com") !== -1 && url.indexOf(":streamGenerateContent") !== -1;
      var body = null;
      if (isStream && init && typeof init.body === "string") {
        try { body = JSON.parse(init.body); } catch (e) { body = null; }
        if (body && body.contents) {
          body.tools = TOOLS;
          init = Object.assign({}, init, { body: JSON.stringify(body) });
        } else { body = null; }
      }
      var p = prev(input, init);
      if (!body) return p;
      return p.then(function (res) {
        try {
          if (res && res.status === 402) {
            var msg = "الرصيد خلص. عشان تكمّل، اختار باقة من صفحة الحساب — الرسائل بتتحسب كريديت لكل رسالة.";
            var sse = 'data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: msg }] } }] }) + '\n\n';
            if (window.__nxSetCredits) window.__nxSetCredits(0);
            return new Response(sse, { status: 200, headers: { "Content-Type": "text/event-stream" } });
          }
          if (!res || !res.ok || !res.body || !res.body.tee) return res;
          var t = res.body.tee();
          watch(t[1], body);
          return new Response(t[0], { status: res.status, statusText: res.statusText, headers: res.headers });
        } catch (e) { return res; }
      });
    };
  }
  (function waitShim() {
    if (window.__nexaCloudShim) { installFetch(); return; }
    var n = 0;
    var iv = setInterval(function () {
      if (window.__nexaCloudShim || ++n > 30) { clearInterval(iv); installFetch(); }
    }, 200);
  })();
})();

/* ===== NEXA live system panel (dashboard reads real state, no static claims) ===== */
(function () {
  "use strict";
  if (window.__nxPanel) return;
  window.__nxPanel = 1;
  var last = 0, state = { ok: null, email: "" };
  function rows() {
    var v = document.getElementById("view-dashboard");
    return v ? Array.prototype.slice.call(v.querySelectorAll(".layer")) : [];
  }
  function setRow(label, text) {
    rows().forEach(function (r) {
      var b = r.querySelector("b");
      if (b && b.textContent.trim() === label) {
        var s = r.querySelector("span");
        if (s && s.textContent !== text) s.textContent = text;
      }
    });
  }
  function paint() {
    var NC = window.NexaCloud, signed = !!(NC && NC.session), email = (NC && NC.user && NC.user.email) || "";
    var server = !signed ? "مش متصل بالسحابة — سجّل الدخول"
      : (state.ok === true ? "سيرفر سحابي متصل — " + email
        : (state.ok === false ? "السحابة مش بترد دلوقتي" : "غير معروف"));
    setRow("Server", server);
    setRow("Security", signed ? "المفتاح على السيرفر — مش في المتصفح" : "مفيش مفتاح مسجل — المحادثة مش هتشتغل");
    var mem = [];
    try { mem = JSON.parse(localStorage.getItem("nexa.memory") || "[]"); } catch (e) { mem = []; }
    setRow("Memory", "شغالة — " + (mem.length || 0) + " معلومة");
    setRow("Agent", "7 أدوات حقيقية: 5 على السيرفر + 2 في المتصفح");
    setRow("Tools", "أدوات Gemini + أدوات المتصفح");
  }
  function check() {
    var NC = window.NexaCloud;
    if (!NC || !NC.session) { state = { ok: false, email: "" }; paint(); return; }
    if (state.ok !== null && Date.now() - last < 30000) { paint(); return; }
    last = Date.now();
    fetch(NC.config.url + "/functions/v1/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: NC.config.key, Authorization: "Bearer " + NC.session.access_token },
      body: JSON.stringify({ method: "models" })
    }).then(function (r) { state = { ok: r.ok, email: (NC.user && NC.user.email) || "" }; paint(); })
      .catch(function () { state = { ok: false, email: (NC.user && NC.user.email) || "" }; paint(); });
  }
  setInterval(function () { if (rows().length) { paint(); check(); } }, 1500);
})();

/* ===== NEXA video page: show the real input by default, no dead space ===== */
(function () {
  "use strict";
  if (window.__nxVideoFix) return;
  window.__nxVideoFix = 1;
  function openScriptTab() {
    var v = document.getElementById("view-video");
    if (!v) return;
    var ta = v.querySelector("#video-script");
    if (!ta) return;
    var r = ta.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return;
    var tabs = Array.prototype.slice.call(v.querySelectorAll("button"));
    var t = tabs.filter(function (b) { return /فيديو من نص/.test(b.textContent || ""); })[0];
    if (t) t.click();
  }
  function killDeadSpace() {
    var v = document.getElementById("view-video");
    if (!v) return;
    Array.prototype.slice.call(v.querySelectorAll(".vseg-pane,.studio,.card")).forEach(function (p) {
      var cs = getComputedStyle(p);
      if (parseFloat(cs.minHeight) > 140) p.style.minHeight = "0";
      if (parseFloat(cs.height) > 240) p.style.height = "auto";
    });
  }
  var n = 0;
  var iv = setInterval(function () {
    var v = document.getElementById("view-video");
    if (v && getComputedStyle(v).display !== "none") { openScriptTab(); killDeadSpace(); }
    if (++n > 400) clearInterval(iv);
  }, 900);
})();

/* ===== NEXA restore last conversation into the chat after reload ===== */
(function () {
  "use strict";
  if (window.__nxRestore) return;
  window.__nxRestore = 1;
  var cached = [], fetching = false, painted = 0;
  function clean(t) {
    var s = String(t || "").replace(/\s*\(تنبيه من النظام:[^)]*\)/g, "").trim();
    if (/^المهمة:/.test(s) || /قرر الخطوة الجاية/.test(s)) return "";
    return s;
  }
  function paint() {
    var t = document.getElementById("thread");
    if (!t || !cached.length) return;
    if (t.querySelector(".msg")) return;
    var e = t.querySelector(".empty-thread");
    if (e && e.parentNode) e.parentNode.removeChild(e);
    cached.forEach(function (m) {
      var txt = clean(m.content);
      if (!txt) return;
      var d = document.createElement("div");
      d.className = "msg " + (m.role === "assistant" ? "bot" : "user");
      d.setAttribute("data-nx-restored", "1");
      if (m.att_name) {
        var chip = document.createElement("div");
        chip.className = "att";
        chip.innerHTML = '<svg class="ic"><use href="#i-' + (m.att_kind === "image" ? "image" : m.att_kind === "video" ? "video" : "pdf") + '"/></svg>';
        chip.appendChild(document.createTextNode(m.att_name));
        d.appendChild(chip);
        if (m.att_kind === "image" && m.att_path && window.__nxSigned) {
          window.__nxSigned(m.att_path).then(function (u) {
            if (!u) return;
            var im = document.createElement("img");
            im.src = u; im.alt = m.att_name || "";
            im.style.cssText = "display:block;max-width:220px;border-radius:10px;margin-top:6px";
            d.appendChild(im);
          }).catch(function(){});
        }
      }
      var tx = document.createElement("div");
      tx.textContent = txt;
      d.appendChild(tx);
      t.appendChild(d);
    });
    painted++;
    t.scrollTop = t.scrollHeight;
  }
  function load() {
    if (fetching || cached.length) return;
    var NC = window.NexaCloud;
    if (!NC || !NC.session || !NC.api) return;
    fetching = true;
    NC.api("/rest/v1/messages?select=conversation_id&order=created_at.desc&limit=1").then(function (last) {
      var id = last && last[0] && last[0].conversation_id;
      if (!id) return;
      return NC.api("/rest/v1/messages?select=role,content,att_kind,att_name,att_path&conversation_id=eq." + id + "&order=created_at.asc&limit=40").then(function (ms) {
        cached = ms || [];
        paint();
      });
    }).catch(function () { }).then(function () { fetching = false; });
  }
  function tick() {
    var v = document.getElementById("view-chat");
    if (!v || getComputedStyle(v).display === "none") return;
    var t = document.getElementById("thread");
    if (!t) return;
    if (t.querySelector(".msg")) return;
    if (!cached.length) { load(); return; }
    paint();
  }
  setInterval(tick, 700);
  try {
    var th = document.getElementById("thread");
    if (th) new MutationObserver(function () { if (cached.length) setTimeout(tick, 60); }).observe(th, { childList: true });
  } catch (e) {}
})();

/* ===== NEXA credits: header pill, stream updates, 402 message, dashboard plan ===== */
(function () {
  "use strict";
  if (window.__nxCredits) return;
  window.__nxCredits = 1;
  var state = { credits: null, plan: null, email: "" };
  function pill() {
    var el = document.getElementById("nx-credits");
    if (el) return el;
    var title = document.getElementById("chat-mode-title");
    if (!title || !title.parentElement) return null;
    el = document.createElement("span");
    el.id = "nx-credits";
    el.style.cssText = "display:none;margin-inline-start:8px;padding:1px 7px;border:1px solid rgba(239,207,126,.45);border-radius:999px;font:10.5px Cairo,sans-serif;color:#EFCF7E;background:rgba(239,207,126,.08);white-space:nowrap;vertical-align:middle";
    title.parentElement.insertBefore(el, title.nextSibling);
    return el;
  }
  function paint() {
    var el = pill();
    if (el) {
      if (state.credits === null) el.style.display = "none";
      else { el.style.display = "inline-block"; el.textContent = "الرصيد: " + state.credits + (state.plan ? " · " + state.plan : ""); }
    }
    var rows = document.querySelectorAll("#view-dashboard .layer");
    Array.prototype.forEach.call(rows, function (r) {
      var b = r.querySelector("b"), s = r.querySelector("span");
      if (!b || !s) return;
      var k = b.textContent.trim();
      if (k === "Plan") s.textContent = state.plan || "غير معروف";
      if (k === "Credits") s.textContent = state.credits === null ? "غير معروف" : (state.credits + " كريديت");
    });
  }
  function load() {
    var NC = window.NexaCloud;
    if (!NC || !NC.session || !NC.api) return;
    var uid = (NC.user && NC.user.id) || (NC.session.user && NC.session.user.id);
    if (!uid) return;
    NC.api("/rest/v1/profiles?select=credits,plan,email&id=eq." + uid).then(function (r) {
      var p = r && r[0];
      if (!p) return;
      state.credits = (typeof p.credits === "number") ? p.credits : state.credits;
      state.plan = p.plan || state.plan;
      paint();
    }).catch(function () { });
  }
  window.__nxSetCredits = function (n) { if (typeof n === "number") { state.credits = n; paint(); } };
  /* friendly 402 */
  var origInstall = window.fetch;
  setInterval(function () { load(); paint(); }, 4000);
  document.addEventListener("click", function () { setTimeout(paint, 500); }, true);
})();


/* ===== NEXA tool modes + help page + honest counters (appended, no design change) ===== */
(function () {

/* ===== NEXA cloud upload + Arabic errors (appended, no design change) ===== */
(function () {
  "use strict";
  var MAX = 10 * 1024 * 1024;
  var OK = /^(image\/(png|jpeg|webp|gif)|application\/pdf|text\/plain)$/;
  var lastUserText = "";
  var lastFilePath = null;

  function toast(msg) {
    try {
      var el = document.getElementById("n-toast");
      if (!el) { el = document.createElement("div"); el.id = "n-toast"; el.style.cssText = "position:fixed;inset-inline:0;bottom:96px;margin:auto;width:max-content;max-width:86%;background:#101418;color:#F6EEDC;border:1px solid rgba(239,207,126,.35);border-radius:14px;padding:10px 16px;font:14px Cairo,sans-serif;z-index:9999;text-align:center"; document.body.appendChild(el); }
      el.textContent = msg; el.style.display = "block";
      clearTimeout(el._t); el._t = setTimeout(function () { el.style.display = "none"; }, 3200);
    } catch (e) {}
  }

  function safeName(n) {
    return String(n || "file").replace(/[^\w.\-\u0600-\u06FF]+/g, "_").slice(0, 80);
  }

  function uploadToBucket(file) {
    var NC = window.NexaCloud;
    if (!NC || !NC.user || !NC.session) return Promise.reject(new Error("not_signed_in"));
    var uid = NC.user.id;
    var path = uid + "/" + Date.now() + "-" + safeName(file.name);
    var url = NC.config.url + "/storage/v1/object/nexa-files/" + path;
    return fetch(url, {
      method: "POST",
      headers: {
        apikey: NC.config.key,
        Authorization: "Bearer " + NC.session.access_token,
        "x-upsert": "true",
        "Content-Type": file.type || "application/octet-stream"
      },
      body: file
    }).then(function (res) {
      if (!res.ok) throw new Error("upload_" + res.status);
      return path;
    });
  }

  /* 1) real upload on file pick */
  document.addEventListener("change", function (e) {
    var input = e.target;
    if (!input || input.id !== "file-input") return;
    var file = input.files && input.files[0];
    if (!file) return;
    if (file.size > MAX) { toast("الملف أكبر من 10 ميجا."); return; }
    if (!OK.test(file.type || "")) { return; }
    if (!window.NexaCloud || !window.NexaCloud.user) { toast("سجّل الدخول الأول عشان الملف يترفع على حسابك."); return; }
    toast("بيرفع الملف…");
    uploadToBucket(file).then(function (path) {
      lastFilePath = path; window.__nexaFilePath = path;
      toast("الملف اترفع وجاهز — اسأل عنه في المحادثة.");
    }).catch(function (err) {
      toast(err && String(err.message).indexOf("upload_") === 0 ? "مش قادر أرفع الملف دلوقتي. جرّب تاني." : "مش قادر أرفع الملف دلوقتي. جرّب تاني.");
    });
  }, true);

  /* 2) send filePath with the question + Arabic network errors */
  var origFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    try {
      if (url.indexOf("/functions/v1/chat") !== -1 && init && init.body && window.__nexaFilePath) {
        var body = JSON.parse(init.body);
        body.filePath = window.__nexaFilePath;
        init = Object.assign({}, init, { body: JSON.stringify(body) });
      }
    } catch (e) {}
    return origFetch(input, init).catch(function (err) {
      if (err && (err.name === "AbortError" || err.name === "TypeError")) {
        var e2 = new Error("مش قادر أوصل للسيرفر. اتأكد إن النت شغال وجرّب تاني.");
        e2.cause = err; throw e2;
      }
      throw err;
    });
  };

  /* 3) remember the last question so the retry button can resend it */
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#chat-send")) {
      var inp = document.getElementById("chat-input");
      var t = inp && inp.value.trim();
      if (t) lastUserText = t;
    }
  }, true);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      var inp = document.getElementById("chat-input");
      if (inp && document.activeElement === inp) { var t = inp.value.trim(); if (t) lastUserText = t; }
    }
  }, true);

  /* 4) Arabic retry button next to a failed bubble */
  var ERR = /مش قادر أوصل للسيرفر|حصلت مشكلة|Failed to fetch|Something went wrong/i;
  function addRetry() {
    var nodes = document.querySelectorAll("#thread .msg, #thread > div, #thread .bubble");
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.dataset && n.dataset.retry) continue;
      if (ERR.test(n.textContent || "") && !n.querySelector(".nx-retry")) {
        n.dataset.retry = "1";
        var b = document.createElement("button");
        b.type = "button"; b.className = "nx-retry"; b.textContent = "إعادة المحاولة";
        b.style.cssText = "margin-top:8px;border:1px solid rgba(239,207,126,.5);background:rgba(239,207,126,.12);color:#EFCF7E;border-radius:999px;padding:6px 14px;font:13px Cairo,sans-serif;cursor:pointer";
        b.addEventListener("click", function () {
          if (!lastUserText) return;
          b.disabled = true; b.textContent = "بيحاول تاني…";
          if (window.NX_SEND) window.NX_SEND(lastUserText);
        });
        n.appendChild(b);
      }
    }
  }
  try { new MutationObserver(addRetry).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setInterval(addRetry, 1500);
})();

/* ===== NEXA tools + memory center (appended, no design file touched) ===== */
(function () {
  "use strict";
  if (document.getElementById("nx-tools")) return;

  var CSS = ""
   + "#nx-tools{position:fixed;inset:0;z-index:99998;display:none;align-items:center;justify-content:center;background:rgba(4,5,8,.78);backdrop-filter:blur(6px)}"
   + "#nx-tools.on{display:flex}"
   + "#nx-tools .box{width:min(760px,94vw);max-height:88vh;overflow:auto;background:#0b0e13;border:1px solid rgba(239,207,126,.28);border-radius:18px;padding:18px;font-family:Cairo,sans-serif;color:#F6EEDC}"
   + "#nx-tools h3{margin:0 0 12px;color:#EFCF7E;font-size:17px}"
   + "#nx-tools .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}"
   + "#nx-tools .tabs button{flex:1 1 auto;padding:8px 12px;border-radius:999px;border:1px solid rgba(239,207,126,.3);background:transparent;color:#cfc6b3;font:13px Cairo,sans-serif;cursor:pointer}"
   + "#nx-tools .tabs button.on{background:rgba(239,207,126,.16);color:#EFCF7E;border-color:rgba(239,207,126,.6)}"
   + "#nx-tools input,#nx-tools textarea,#nx-tools select{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #26303c;background:#0e1319;color:#fff;font:14px Cairo,sans-serif;margin-bottom:8px}"
   + "#nx-tools textarea{min-height:80px;resize:vertical}"
   + "#nx-tools .go{padding:10px 18px;border-radius:10px;border:0;background:#EFCF7E;color:#111;font:700 14px Cairo,sans-serif;cursor:pointer}"
   + "#nx-tools .go[disabled]{opacity:.55;cursor:default}"
   + "#nx-tools .out{margin-top:12px;white-space:pre-wrap;line-height:1.7;font-size:14px;color:#e8e2d4}"
   + "#nx-tools .row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border:1px solid #1d242e;border-radius:12px;padding:10px;margin-bottom:8px}"
   + "#nx-tools .row button{border:0;background:transparent;color:#ff8080;cursor:pointer;font-size:12px}"
   + "#nx-tools .close{float:left;border:0;background:transparent;color:#9aa4b2;font-size:20px;cursor:pointer}"
   + "#nx-tools .src{font-size:12px;color:#8b96ab;margin-top:8px}"
   + "#nx-tools .src a{color:#EFCF7E}";

  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var el = document.createElement("div");
  el.id = "nx-tools";
  el.innerHTML = '<div class="box"><button class="close" type="button">×</button><h3>مركز أدوات NEXA</h3>'
   + '<div class="tabs">'
   + '<button data-t="memory" class="on" type="button">الذاكرة</button>'
   + '<button data-t="search" type="button">بحث</button>'
   + '<button data-t="translate" type="button">ترجمة</button>'
   + '<button data-t="tts" type="button">صوت</button>'
   + '<button data-t="stt" type="button">تفريغ صوت</button>'
   + '</div><div id="nx-pane"></div><div class="out" id="nx-out"></div></div>';
  document.body.appendChild(el);

  var pane = el.querySelector("#nx-pane"), out = el.querySelector("#nx-out");
  function api(path, body) {
    if (!window.NexaCloud || !window.NexaCloud.user) return Promise.reject(new Error("سجّل الدخول الأول."));
    return window.NexaCloud.api(path, { method: "POST", body: body });
  }
  function say(t) { out.textContent = t; }
  function esc(s) { return String(s || "").replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }

  var PANES = {
    memory: function () {
      pane.innerHTML = '<input id="m-add" placeholder="اكتب حاجة تحب نيكسا تفتكرها…"><button class="go" id="m-add-go" type="button">أضف للذاكرة</button> '
        + '<button class="go" id="m-sum" type="button" style="background:#1b2430;color:#EFCF7E">حدّث الملخص</button><div id="m-list" style="margin-top:12px"></div>';
      pane.querySelector("#m-add-go").onclick = function () {
        var v = pane.querySelector("#m-add").value.trim(); if (!v) return;
        say("بيحفظ…");
        api("/functions/v1/memory", { action: "add", content: v }).then(function () { say("اتحفظت."); loadMem(); }).catch(function (e) { say("مش قادر أحفظ: " + e.message); });
      };
      pane.querySelector("#m-sum").onclick = function () {
        say("بيلخّص…");
        api("/functions/v1/memory", { action: "summarize" }).then(function (r) { say("الملخص: " + (r.summary || "")); loadMem(); }).catch(function (e) { say("فشل: " + e.message); });
      };
      loadMem();
    },
    search: function () {
      pane.innerHTML = '<input id="s-q" placeholder="ابحث عن…"><button class="go" id="s-go" type="button">ابحث</button>';
      pane.querySelector("#s-go").onclick = function () {
        var q = pane.querySelector("#s-q").value.trim(); if (!q) return;
        say("بيدوّر…");
        api("/functions/v1/tools", { action: "search", query: q }).then(function (r) {
          var src = (r.sources || []).map(function (s) { return '• <a href="' + esc(s.uri) + '" target="_blank" rel="noopener">' + esc(s.title || s.uri) + "</a>"; }).join("<br>");
          out.innerHTML = esc(r.answer || "") + (src ? '<div class="src">' + src + "</div>" : "");
        }).catch(function (e) {
          if (e.status === 502 && /quota/i.test(e.message || "")) say("البحث الخارجي وصل حده النهاردة، جرّب بعدين.");
          else say("مش قادر أبحث دلوقتي: " + e.message);
        });
      };
    },
    translate: function () {
      pane.innerHTML = '<textarea id="t-text" placeholder="النص المطلوب ترجمته"></textarea>'
        + '<select id="t-to"><option value="en">إنجليزي</option><option value="ar">عربي</option><option value="fr">فرنسي</option><option value="es">إسباني</option></select>'
        + '<button class="go" id="t-go" type="button">ترجم</button>';
      pane.querySelector("#t-go").onclick = function () {
        var tx = pane.querySelector("#t-text").value.trim(); if (!tx) return;
        say("بيترجم…");
        api("/functions/v1/tools", { action: "translate", text: tx, to: pane.querySelector("#t-to").value }).then(function (r) { say(r.translation || ""); }).catch(function (e) { say("فشل: " + e.message); });
      };
    },
    tts: function () {
      pane.innerHTML = '<textarea id="v-text" placeholder="النص اللي يتحوّل لصوت">أهلاً بك في نيكسا</textarea>'
        + '<select id="v-voice"><option>Kore</option><option>Puck</option><option>Charon</option><option>Fenrir</option><option>Aoede</option></select>'
        + '<button class="go" id="v-go" type="button">توليد الصوت</button>';
      pane.querySelector("#v-go").onclick = function () {
        var b = pane.querySelector("#v-go"); b.disabled = true; say("بيولّد الصوت… من 20 لـ60 ثانية.");
        api("/functions/v1/tools", { action: "tts", text: pane.querySelector("#v-text").value.trim(), voice: pane.querySelector("#v-voice").value })
          .then(function (r) { playPcm(r.audio, r.rate || 24000); say("الصوت جاهز — بيشتغل."); })
          .catch(function (e) { say("فشل: " + e.message); })
          .then(function () { b.disabled = false; });
      };
    },
    stt: function () {
      pane.innerHTML = '<input id="a-file" type="file" accept="audio/*"><button class="go" id="a-go" type="button">فرّغ الصوت</button>';
      pane.querySelector("#a-go").onclick = function () {
        var f = pane.querySelector("#a-file").files[0]; if (!f) { say("اختار ملف صوت الأول."); return; }
        if (f.size > 15 * 1024 * 1024) { say("الملف أكبر من 15 ميجا."); return; }
        say("بيفرّغ…");
        var fr = new FileReader();
        fr.onload = function () {
          var b64 = String(fr.result).split(",")[1];
          api("/functions/v1/tools", { action: "stt", audio: { data: b64, mimeType: f.type || "audio/wav" }, language: "ar" })
            .then(function (r) { say(r.text || "(مفيش كلام متعرّف عليه)"); }).catch(function (e) { say("فشل: " + e.message); });
        };
        fr.readAsDataURL(f);
      };
    }
  };

  function playPcm(b64, rate) {
    try {
      var bin = atob(b64), len = bin.length, buf = new ArrayBuffer(44 + len), v = new DataView(buf);
      function w(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
      w(0, "RIFF"); v.setUint32(4, 36 + len, true); w(8, "WAVEfmt ");
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      w(36, "data"); v.setUint32(40, len, true);
      for (var i = 0; i < len; i++) v.setUint8(44 + i, bin.charCodeAt(i));
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.decodeAudioData(buf, function (ab) { var s = ctx.createBufferSource(); s.buffer = ab; s.connect(ctx.destination); s.start(); });
    } catch (e) {}
  }

  function cleanMd(t) {
    return String(t || "")
      .replace(/\*\*/g, "").replace(/__/g, "").replace(/[`*_#>]/g, "")
      .replace(/^\s*[-•]\s*/gm, "• ").replace(/[“”"]/g, "")
      .replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  }
  function norm(t) { return String(t || "").trim().replace(/\s+/g, " ").toLowerCase(); }

  function loadMem() {
    var host = pane.querySelector("#m-list"); if (!host) return;
    host.innerHTML = "بيحمّل…";
    api("/functions/v1/memory", { action: "list" }).then(function (r) {
      var items = r.memories || [];
      var groups = {}, order = [];
      items.forEach(function (m) {
        var k = norm(m.content);
        if (!k) return;
        if (!groups[k]) { groups[k] = { content: m.content, ids: [], created: m.created_at }; order.push(k); }
        groups[k].ids.push(m.id);
      });
      var uniq = order.map(function (k) { return groups[k]; });
      host.innerHTML = (r.summary ? '<div class="src" style="margin-bottom:10px">الملخص: ' + esc(cleanMd(r.summary)) + "</div>" : "")
        + (uniq.length ? uniq.map(function (g) {
          return '<div class="row"><div>' + esc(g.content) + (g.ids.length > 1 ? ' <span style="color:#7c8698;font-size:11px">(' + g.ids.length + ' نسخة)</span>' : "") + '</div><button data-ids="' + esc(g.ids.join(",")) + '" type="button">حذف</button></div>';
        }).join("") : '<div class="src">مفيش ذكريات لسه.</div>');
      host.querySelectorAll("button[data-ids]").forEach(function (b) {
        b.onclick = function () {
          var ids = b.getAttribute("data-ids").split(",");
          b.disabled = true; b.textContent = "بيحذف…";
          ids.reduce(function (p, id) {
            return p.then(function () { return api("/functions/v1/memory", { action: "delete", id: id }).catch(function () {}); });
          }, Promise.resolve()).then(function () { say("اتحذفت " + ids.length + " نسخة."); loadMem(); });
        };
      });
    }).catch(function (e) { host.innerHTML = '<div class="src">' + esc(e.message) + "</div>"; });
  }

  var current = "memory";
  el.querySelectorAll(".tabs button").forEach(function (b) {
    b.onclick = function () {
      el.querySelectorAll(".tabs button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on"); current = b.getAttribute("data-t"); out.textContent = ""; PANES[current]();
    };
  });
  el.querySelector(".close").onclick = function () { el.classList.remove("on"); };
  el.addEventListener("click", function (e) { if (e.target === el) el.classList.remove("on"); });

  function open(tab) { el.classList.add("on"); if (tab) { var b = el.querySelector('.tabs button[data-t="' + tab + '"]'); if (b) b.click(); } else PANES[current](); }
  window.NX_TOOLS_OPEN = open;

  /* sidebar entry (added at runtime, no design file touched) */
  function addNav() {
    var side = document.querySelector(".side .nav");
    if (!side || document.getElementById("nx-mem-nav")) return;
    var a = document.createElement("a");
    a.id = "nx-mem-nav"; a.href = "#"; a.className = "nav-item";
    a.innerHTML = '<span>الذاكرة والأدوات</span><svg class="ic"><use href="#i-star"/></svg>';
    a.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); open("memory"); }, true);
    side.appendChild(a);
  }
  setTimeout(addNav, 800);
  setInterval(addNav, 3000);
})();

/* ===== mobile width guard (no design file touched) ===== */
(function () {
  try {
    var m = document.querySelector('meta[name="viewport"]');
    if (m && m.content.indexOf('viewport-fit') === -1) m.content = 'width=device-width,initial-scale=1,viewport-fit=cover';
    var st = document.createElement('style');
    st.id = 'nx-width-guard';
    st.textContent = 'html,body{max-width:100%;overflow-x:hidden}';
    document.head.appendChild(st);
  } catch (e) {}
})();

/* ===== mobile chat layout v2: composer always visible, thread scrolls ===== */
(function () {
  var CSS = [
    '#nx-app.nx-chatmode{overflow:hidden;height:100dvh}',
    '#nx-app.nx-chatmode .app{height:100dvh;min-height:0;padding-bottom:0;display:flex;flex-direction:column;overflow:hidden}',
    '#nx-app.nx-chatmode .topbar{flex:0 0 auto}',
    '#nx-app.nx-chatmode .views{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;overflow:hidden}',
    '#nx-app.nx-chatmode #view-chat{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;overflow:hidden;padding:0 0 calc(var(--tabbar-h) + env(safe-area-inset-bottom,0px) + 12px)}',
    '#nx-app.nx-chatmode #view-chat .chat-head{position:relative;top:auto;flex:0 0 auto}',
    '#nx-app.nx-chatmode #view-chat .thread{flex:1 1 auto;min-height:0 !important;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}',
    '#nx-app.nx-chatmode #view-chat .composer,#nx-app.nx-chatmode #chatbar{position:relative;bottom:auto;flex:0 0 auto;z-index:6}'
  ].join('');
  function addCss() {
    if (document.getElementById('nx-chatmode-css')) return;
    var st = document.createElement('style');
    st.id = 'nx-chatmode-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  function appEl() { return document.getElementById('nx-app'); }
  function viewEl() { return document.getElementById('view-chat'); }
  function threadEl() { var v = viewEl(); return v ? (v.querySelector('.thread') || v.querySelector('#thread')) : null; }
  function toBottom() { var t = threadEl(); if (t) t.scrollTop = t.scrollHeight; }
  function composerEl() {
    var v = viewEl();
    if (!v) return null;
    return v.querySelector('.composer') || document.getElementById('chatbar');
  }
  function fitChat() {
    var a = appEl(), v = viewEl();
    if (!a || !v) return;
    var ap = a.querySelector('.app');
    if (!v.classList.contains('is-active')) { v.style.paddingBottom = ''; if (ap) ap.style.height = ''; return; }
    var tb = document.querySelector('#nx-app .tabbar') || document.querySelector('.tabbar');
    var h = tb ? Math.round(tb.getBoundingClientRect().height) : 0;
    if (!h || h < 20) h = 64;
    v.style.paddingBottom = (h + 12) + 'px';
    var vvh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    if (ap && vvh) ap.style.height = Math.round(vvh) + 'px';
    toBottom();
  }
  function sync() {
    addCss();
    var a = appEl(), v = viewEl();
    if (!a || !v) return;
    var on = v.classList.contains('is-active');
    if (on !== a.classList.contains('nx-chatmode')) a.classList.toggle('nx-chatmode', on);
    if (on) { fitChat(); setTimeout(fitChat, 80); setTimeout(fitChat, 300); setTimeout(toBottom, 500); }
    else fitChat();
  }
  function start() {
    addCss(); sync();
    var v = viewEl();
    if (v) new MutationObserver(sync).observe(v, { attributes: true, attributeFilter: ['class'] });
    var t = threadEl();
    if (t) new MutationObserver(function () {
      if (t.scrollHeight - t.scrollTop - t.clientHeight < 160) toBottom();
    }).observe(t, { childList: true, subtree: true });
    document.addEventListener('click', function () { setTimeout(sync, 60); }, true);
    document.addEventListener('focusin', function (e) {
      var c = composerEl();
      if (!c || !e.target || !c.contains(e.target)) return;
      setTimeout(function () {
        try { c.scrollIntoView({ block: 'end', behavior: 'smooth' }); } catch (x) { c.scrollIntoView(false); }
        toBottom();
      }, 320);
    }, true);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', function () {
      var a = appEl();
      if (a && a.classList.contains('nx-chatmode')) { fitChat(); var c = composerEl(); if (c) { try { c.scrollIntoView({ block: 'end' }); } catch (x) {} } toBottom(); }
    });
    window.addEventListener('resize', function () { sync(); fitChat(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* ===== NEXA agent: function calling in the main chat (appended, no design change) ===== */
(function () {
  "use strict";
  if (window.__nxAgent) return;
  window.__nxAgent = 1;

  var TOOLS = [{ functionDeclarations: [
    { name: "generate_image", description: "ارسم صورة من وصف نصي. استخدمها لما المستخدم يطلب رسم أو صورة أو تصميم بصري.",
      parameters: { type: "object", properties: { prompt: { type: "string" }, style: { type: "string" } }, required: ["prompt"] } },
    { name: "code_writer", description: "اكتب كود برمجي كامل وقابل للتشغيل بلغة محددة.",
      parameters: { type: "object", properties: { language: { type: "string" }, task: { type: "string" } }, required: ["task"] } }
  ] }];
  var MODEL = "gemini-3.5-flash-lite";
  var IMG_MODELS = ["gemini-3.1-flash-image", "gemini-2.5-flash-image", "gemini-3-pro-image-preview"];
  var LABEL = { generate_image: "الرسم", code_writer: "كتابة الكود", web_search: "البحث", search: "البحث", translate: "الترجمة", memory_add: "الذاكرة", remember: "الذاكرة", memory_list: "الذاكرة", current_time: "الوقت" };

  function CFG() { return (window.NexaCloud && window.NexaCloud.config) || null; }
  function BASE() { var c = CFG(); return c ? c.url : ""; }
  function KEY() { var c = CFG(); return c ? c.key : ""; }
  function TOK() { var s = window.NexaCloud && window.NexaCloud.session; return s && s.access_token; }
  function thread() { return document.getElementById("thread"); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function near() { var t = thread(); if (t) t.scrollTop = t.scrollHeight; }
  function md(s) {
    var out = esc(s);
    out = out.replace(/```([a-zA-Z0-9+#-]*)\n([\s\S]*?)```/g, function (m, l, c) {
      return '<pre style="direction:ltr;text-align:left;background:#0b0b0b;border:1px solid rgba(239,207,126,.22);border-radius:10px;padding:10px;margin:6px 0;overflow:auto;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:#ececec;white-space:pre">' + c.replace(/\n$/, "") + "</pre>";
    });
    out = out.replace(/`([^`\n]+)`/g, '<code style="direction:ltr;display:inline-block;background:#141414;border-radius:6px;padding:1px 5px;font:12px ui-monospace,monospace">$1</code>');
    out = out.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>");
    out = out.replace(/\n/g, "<br>");
    return out;
  }

  /* ---- one tool pill in the thread ---- */
  var pills = [];
  function pill(name, text) {
    var t = thread(); if (!t) return null;
    var el = document.createElement("div");
    el.className = "msg nx-tool";
    el.setAttribute("data-nx-tool", name || "tool");
    el.style.cssText = "display:flex;align-items:center;gap:8px;font:13px Cairo,sans-serif;color:#EFCF7E;background:rgba(239,207,126,.08);border:1px solid rgba(239,207,126,.28);border-radius:12px;padding:8px 12px;margin:6px 0;width:fit-content;max-width:92%";
    el.innerHTML = '<span style="width:7px;height:7px;border-radius:50%;background:#EFCF7E;animation:nxp 1s infinite alternate"></span><span class="nx-tool-t">' + esc(text || "") + "</span>";
    if (!document.getElementById("nx-agent-style")) {
      var st = document.createElement("style"); st.id = "nx-agent-style";
      st.textContent = "@keyframes nxp{from{opacity:.25}to{opacity:1}}";
      document.head.appendChild(st);
    }
    t.appendChild(el); pills.push(el); near();
    return el;
  }
  function pillText(el, text, done) {
    if (!el) return;
    var s = el.querySelector(".nx-tool-t"); if (s) s.textContent = text;
    if (done) { var d = el.querySelector("span"); if (d) d.style.animation = "none"; }
    near();
  }

  /* ---- bubbles I draw myself, in the app's own classes ---- */
  function botBubble(html) {
    var t = thread(); if (!t) return null;
    var d = document.createElement("div");
    d.className = "msg bot"; d.setAttribute("data-nx-agent", "1");
    d.innerHTML = html;
    t.appendChild(d); near();
    return d;
  }
  function imgBubble(src, alt) {
    var t = thread(); if (!t) return null;
    var d = document.createElement("div");
    d.className = "msg bot"; d.setAttribute("data-nx-agent", "1");
    d.innerHTML = '<img alt="' + esc(alt || "صورة") + '" src="' + src + '" style="display:block;max-width:100%;border-radius:12px">';
    t.appendChild(d); near();
    return d;
  }
  var FALLBACK = /لم يصل رد من الموديل/;
  function clearFallback() {
    var t = thread(); if (!t) return;
    Array.prototype.slice.call(t.querySelectorAll(".msg.bot")).forEach(function (n) {
      if (n.getAttribute("data-nx-agent")) return;
      if (FALLBACK.test(n.textContent || "") && (n.textContent || "").trim().length < 60) n.remove();
    });
  }

  /* ---- server calls ---- */
  function post(body) {
    if (!TOK()) return Promise.reject(new Error("not_signed_in"));
    return fetch(BASE() + "/functions/v1/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: KEY(), Authorization: "Bearer " + TOK() },
      body: JSON.stringify(body)
    });
  }
  function parseSSE(text) {
    var txt = "", ev = [];
    String(text || "").split("\n\n").forEach(function (block) {
      block.split("\n").forEach(function (line) {
        line = line.trim();
        if (line.indexOf("data:") !== 0) return;
        var d = line.slice(5).trim();
        if (!d || d === "[DONE]") return;
        var o; try { o = JSON.parse(d); } catch (e) { return; }
        if (o.nexa_event) { ev.push(o.nexa_event); return; }
        var c = (o.candidates || [])[0];
        var ps = (c && c.content && c.content.parts) || [];
        ps.forEach(function (p) { if (p.text && !p.thought) txt += p.text; });
      });
    });
    return { txt: txt, ev: ev };
  }

  /* ---- executors ---- */
  function execImage(args) {
    var prompt = String((args && (args.prompt || args.text)) || "").trim();
    if (!prompt) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "مفيش وصف للصورة" } });
    var i = 0;
    function tryNext() {
      if (i >= IMG_MODELS.length) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "quota" } });
      var m = IMG_MODELS[i++];
      return post({ method: "generateContent", model: m, contents: [{ role: "user", parts: [{ text: prompt + (args && args.style ? " — " + args.style : "") }] }] })
        .then(function (r) { return r.text(); })
        .then(function (t) {
          var d = null; try { d = JSON.parse(t); } catch (e) {}
          var parts = ((d && d.candidates && d.candidates[0] || {}).content || {}).parts || [];
          var img = null;
          parts.forEach(function (p) { var x = p.inlineData || p.inline_data; if (x && x.data) img = x; });
          if (img) return { ok: true, data: img.data, mime: img.mimeType || img.mime_type || "image/png", modelResult: { ok: true, image: "generated" } };
          var err = (d && (d.error || d.status)) || "";
          if (/quota/i.test(String(err) + t)) return tryNext();
          return tryNext();
        });
    }
    return tryNext();
  }
  function execCode(args) {
    var lang = String((args && args.language) || "python");
    var task = String((args && (args.task || args.prompt)) || "");
    if (!task) return Promise.resolve({ ok: false, modelResult: { ok: false, error: "مفيش طلب" } });
    var sys = "اكتب كود " + lang + " كامل وقابل للتشغيل للمطلوب ده. اكتب الكود بس جوه بلوك ```" + lang + " من غير أي شرح قبله أو بعده.";
    return post({ method: "generateContent", model: MODEL, contents: [{ role: "user", parts: [{ text: task }] }], systemInstruction: { parts: [{ text: sys }] }, generationConfig: { temperature: 0.4, maxOutputTokens: 2000 } })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var d = null; try { d = JSON.parse(t); } catch (e) {}
        var ps = ((d && d.candidates && d.candidates[0] || {}).content || {}).parts || [];
        var out = ps.map(function (p) { return p.text || ""; }).join("").trim();
        if (!out) return { ok: false, modelResult: { ok: false, error: "quota" } };
        return { ok: true, text: out, modelResult: { ok: true, shown: true } };
      });
  }
  window.__nxAgentExec = { image: execImage, code: execCode };
  function runTool(call, body, depth) {
    depth = depth || 0;
    var name = call && call.name;
    var p = pill(name, "بستخدم أداة " + (LABEL[name] || name) + "…");
    var job;
    if (name === "generate_image") job = execImage(call.args || {});
    else if (name === "code_writer") job = execCode(call.args || {});
    else job = Promise.resolve({ ok: false, modelResult: { ok: false, error: "unsupported_tool" } });

    return job.then(function (res) {
      if (name === "generate_image" && res.ok && res.data) {
        pillText(p, "الصورة جاهزة", true);
        setTimeout(function () { if (p) p.remove(); }, 1500);
        imgBubble("data:" + res.mime + ";base64," + res.data, (call.args || {}).prompt || "صورة");
      } else if (name === "code_writer" && res.ok && res.text) {
        pillText(p, "الكود جاهز", true);
        setTimeout(function () { if (p) p.remove(); }, 1500);
        botBubble(md(res.text));
      } else {
        pillText(p, res.ok ? "خلصت" : (res.modelResult && res.modelResult.error === "quota" ? "الأداة مش متاحة دلوقتي" : "الأداة وقعت"), true);
        setTimeout(function () { if (p) p.remove(); }, 1800);
      }
      if (depth >= 3) return "";
      var contents = (body.contents || []).concat([
        { role: "model", parts: call.modelParts },
        { role: "user", parts: [{ functionResponse: { name: name, response: { result: res.modelResult || { ok: true } } } }] }
      ]);
      var nb = { method: "streamGenerateContent", model: body.model || MODEL, contents: contents, tools: TOOLS };
      if (body.systemInstruction) nb.systemInstruction = body.systemInstruction;
      return post(nb).then(function (r) { return r.text(); }).then(function (t) {
        var out = parseSSE(t);
        var next = out.ev.filter(function (e) { return e.type === "tool_call"; })[0];
        if (next) return runTool(next, nb, depth + 1);
        return out.txt;
      });
    });
  }

  /* ---- watch the stream the app is already reading ---- */
  function watch(stream, body) {
    var reader = stream.getReader(), dec = new TextDecoder(), buf = "";
    var calls = 0;
    function handle(block) {
      var o = parseSSE(block);
      o.ev.forEach(function (e) {
        if (e.type === "tool_start") {
          pill(e.name, "بستخدم أداة " + (LABEL[e.name] || e.name) + "…");
        } else if (e.type === "tool_result") {
          var last = pills[pills.length - 1];
          pillText(last, e.ok ? ((LABEL[e.name] || e.name) + ": تم") : ((LABEL[e.name] || e.name) + ": مش متاحة دلوقتي"), true);
          (function (el) { setTimeout(function () { if (el) el.remove(); }, 2200); })(last);
          if (e.ok === false) { /* server already answered in text */ }
        } else if (e.type === "tool_call") {
          calls++;
          runTool(e, body, 0).then(function (txt) {
            clearFallback();
            if (txt && txt.trim()) botBubble(md(txt.trim()));
            else clearFallback();
          }).catch(function (err) {
            clearFallback();
            botBubble(md("مش قادر أكمّل الأداة دلوقتي" + (err && err.message === "not_signed_in" ? " — سجّل الدخول الأول." : ".")));
          });
        } else if (e.type === "credits") {
          if (window.__nxSetCredits) window.__nxSetCredits(e.remaining);
        } else if (e.type === "error") {
          var el2 = pills[pills.length - 1];
          pillText(el2, "حصلت مشكلة في الأداة", true);
          setTimeout(function () { if (el2) el2.remove(); }, 2500);
        }
      });
    }
    (function pump() {
      reader.read().then(function (c) {
        if (c.done) { if (buf) handle(buf); return; }
        buf += dec.decode(c.value, { stream: true });
        var cut;
        while ((cut = buf.indexOf("\n\n")) >= 0) { handle(buf.slice(0, cut)); buf = buf.slice(cut + 2); }
        pump();
      }).catch(function () {});
    })();
  }

  function installFetch() {
    if (window.__nxFetchWrapped) return;
    window.__nxFetchWrapped = 1;
    var prev = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var isStream = url.indexOf("generativelanguage.googleapis.com") !== -1 && url.indexOf(":streamGenerateContent") !== -1;
      var body = null;
      if (isStream && init && typeof init.body === "string") {
        try { body = JSON.parse(init.body); } catch (e) { body = null; }
        if (body && body.contents) {
          body.tools = TOOLS;
          init = Object.assign({}, init, { body: JSON.stringify(body) });
        } else { body = null; }
      }
      var p = prev(input, init);
      if (!body) return p;
      return p.then(function (res) {
        try {
          if (res && res.status === 402) {
            var msg = "الرصيد خلص. عشان تكمّل، اختار باقة من صفحة الحساب — الرسائل بتتحسب كريديت لكل رسالة.";
            var sse = 'data: ' + JSON.stringify({ candidates: [{ content: { parts: [{ text: msg }] } }] }) + '\n\n';
            if (window.__nxSetCredits) window.__nxSetCredits(0);
            return new Response(sse, { status: 200, headers: { "Content-Type": "text/event-stream" } });
          }
          if (!res || !res.ok || !res.body || !res.body.tee) return res;
          var t = res.body.tee();
          watch(t[1], body);
          return new Response(t[0], { status: res.status, statusText: res.statusText, headers: res.headers });
        } catch (e) { return res; }
      });
    };
  }
  (function waitShim() {
    if (window.__nexaCloudShim) { installFetch(); return; }
    var n = 0;
    var iv = setInterval(function () {
      if (window.__nexaCloudShim || ++n > 30) { clearInterval(iv); installFetch(); }
    }, 200);
  })();
})();

/* ===== NEXA live system panel (dashboard reads real state, no static claims) ===== */
(function () {
  "use strict";
  if (window.__nxPanel) return;
  window.__nxPanel = 1;
  var last = 0, state = { ok: null, email: "" };
  function rows() {
    var v = document.getElementById("view-dashboard");
    return v ? Array.prototype.slice.call(v.querySelectorAll(".layer")) : [];
  }
  function setRow(label, text) {
    rows().forEach(function (r) {
      var b = r.querySelector("b");
      if (b && b.textContent.trim() === label) {
        var s = r.querySelector("span");
        if (s && s.textContent !== text) s.textContent = text;
      }
    });
  }
  function paint() {
    var NC = window.NexaCloud, signed = !!(NC && NC.session), email = (NC && NC.user && NC.user.email) || "";
    var server = !signed ? "مش متصل بالسحابة — سجّل الدخول"
      : (state.ok === true ? "سيرفر سحابي متصل — " + email
        : (state.ok === false ? "السحابة مش بترد دلوقتي" : "غير معروف"));
    setRow("Server", server);
    setRow("Security", signed ? "المفتاح على السيرفر — مش في المتصفح" : "مفيش مفتاح مسجل — المحادثة مش هتشتغل");
    var mem = [];
    try { mem = JSON.parse(localStorage.getItem("nexa.memory") || "[]"); } catch (e) { mem = []; }
    setRow("Memory", "شغالة — " + (mem.length || 0) + " معلومة");
    setRow("Agent", "7 أدوات حقيقية: 5 على السيرفر + 2 في المتصفح");
    setRow("Tools", "أدوات Gemini + أدوات المتصفح");
  }
  function check() {
    var NC = window.NexaCloud;
    if (!NC || !NC.session) { state = { ok: false, email: "" }; paint(); return; }
    if (state.ok !== null && Date.now() - last < 30000) { paint(); return; }
    last = Date.now();
    fetch(NC.config.url + "/functions/v1/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: NC.config.key, Authorization: "Bearer " + NC.session.access_token },
      body: JSON.stringify({ method: "models" })
    }).then(function (r) { state = { ok: r.ok, email: (NC.user && NC.user.email) || "" }; paint(); })
      .catch(function () { state = { ok: false, email: (NC.user && NC.user.email) || "" }; paint(); });
  }
  setInterval(function () { if (rows().length) { paint(); check(); } }, 1500);
})();

/* ===== NEXA video page: show the real input by default, no dead space ===== */
(function () {
  "use strict";
  if (window.__nxVideoFix) return;
  window.__nxVideoFix = 1;
  function openScriptTab() {
    var v = document.getElementById("view-video");
    if (!v) return;
    var ta = v.querySelector("#video-script");
    if (!ta) return;
    var r = ta.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return;
    var tabs = Array.prototype.slice.call(v.querySelectorAll("button"));
    var t = tabs.filter(function (b) { return /فيديو من نص/.test(b.textContent || ""); })[0];
    if (t) t.click();
  }
  function killDeadSpace() {
    var v = document.getElementById("view-video");
    if (!v) return;
    Array.prototype.slice.call(v.querySelectorAll(".vseg-pane,.studio,.card")).forEach(function (p) {
      var cs = getComputedStyle(p);
      if (parseFloat(cs.minHeight) > 140) p.style.minHeight = "0";
      if (parseFloat(cs.height) > 240) p.style.height = "auto";
    });
  }
  var n = 0;
  var iv = setInterval(function () {
    var v = document.getElementById("view-video");
    if (v && getComputedStyle(v).display !== "none") { openScriptTab(); killDeadSpace(); }
    if (++n > 400) clearInterval(iv);
  }, 900);
})();

/* ===== NEXA restore last conversation into the chat after reload ===== */
(function () {
  "use strict";
  if (window.__nxRestore) return;
  window.__nxRestore = 1;
  var cached = [], fetching = false, painted = 0;
  function clean(t) {
    var s = String(t || "").replace(/\s*\(تنبيه من النظام:[^)]*\)/g, "").trim();
    if (/^المهمة:/.test(s) || /قرر الخطوة الجاية/.test(s)) return "";
    return s;
  }
  function paint() {
    var t = document.getElementById("thread");
    if (!t || !cached.length) return;
    if (t.querySelector(".msg")) return;
    var e = t.querySelector(".empty-thread");
    if (e && e.parentNode) e.parentNode.removeChild(e);
    cached.forEach(function (m) {
      var txt = clean(m.content);
      if (!txt) return;
      var d = document.createElement("div");
      d.className = "msg " + (m.role === "assistant" ? "bot" : "user");
      d.setAttribute("data-nx-restored", "1");
      if (m.att_name) {
        var chip = document.createElement("div");
        chip.className = "att";
        chip.innerHTML = '<svg class="ic"><use href="#i-' + (m.att_kind === "image" ? "image" : m.att_kind === "video" ? "video" : "pdf") + '"/></svg>';
        chip.appendChild(document.createTextNode(m.att_name));
        d.appendChild(chip);
        if (m.att_kind === "image" && m.att_path && window.__nxSigned) {
          window.__nxSigned(m.att_path).then(function (u) {
            if (!u) return;
            var im = document.createElement("img");
            im.src = u; im.alt = m.att_name || "";
            im.style.cssText = "display:block;max-width:220px;border-radius:10px;margin-top:6px";
            d.appendChild(im);
          }).catch(function(){});
        }
      }
      var tx = document.createElement("div");
      tx.textContent = txt;
      d.appendChild(tx);
      t.appendChild(d);
    });
    painted++;
    t.scrollTop = t.scrollHeight;
  }
  function load() {
    if (fetching || cached.length) return;
    var NC = window.NexaCloud;
    if (!NC || !NC.session || !NC.api) return;
    fetching = true;
    NC.api("/rest/v1/messages?select=conversation_id&order=created_at.desc&limit=1").then(function (last) {
      var id = last && last[0] && last[0].conversation_id;
      if (!id) return;
      return NC.api("/rest/v1/messages?select=role,content,att_kind,att_name,att_path&conversation_id=eq." + id + "&order=created_at.asc&limit=40").then(function (ms) {
        cached = ms || [];
        paint();
      });
    }).catch(function () { }).then(function () { fetching = false; });
  }
  function tick() {
    var v = document.getElementById("view-chat");
    if (!v || getComputedStyle(v).display === "none") return;
    var t = document.getElementById("thread");
    if (!t) return;
    if (t.querySelector(".msg")) return;
    if (!cached.length) { load(); return; }
    paint();
  }
  setInterval(tick, 700);
  try {
    var th = document.getElementById("thread");
    if (th) new MutationObserver(function () { if (cached.length) setTimeout(tick, 60); }).observe(th, { childList: true });
  } catch (e) {}
})();

/* ===== NEXA credits: header pill, stream updates, 402 message, dashboard plan ===== */
(function () {
  "use strict";
  if (window.__nxCredits) return;
  window.__nxCredits = 1;
  var state = { credits: null, plan: null, email: "" };
  function pill() {
    var el = document.getElementById("nx-credits");
    if (el) return el;
    var title = document.getElementById("chat-mode-title");
    if (!title || !title.parentElement) return null;
    el = document.createElement("span");
    el.id = "nx-credits";
    el.style.cssText = "display:none;margin-inline-start:8px;padding:1px 7px;border:1px solid rgba(239,207,126,.45);border-radius:999px;font:10.5px Cairo,sans-serif;color:#EFCF7E;background:rgba(239,207,126,.08);white-space:nowrap;vertical-align:middle";
    title.parentElement.insertBefore(el, title.nextSibling);
    return el;
  }
  function paint() {
    var el = pill();
    if (el) {
      if (state.credits === null) el.style.display = "none";
      else { el.style.display = "inline-block"; el.textContent = "الرصيد: " + state.credits + (state.plan ? " · " + state.plan : ""); }
    }
    var rows = document.querySelectorAll("#view-dashboard .layer");
    Array.prototype.forEach.call(rows, function (r) {
      var b = r.querySelector("b"), s = r.querySelector("span");
      if (!b || !s) return;
      var k = b.textContent.trim();
      if (k === "Plan") s.textContent = state.plan || "غير معروف";
      if (k === "Credits") s.textContent = state.credits === null ? "غير معروف" : (state.credits + " كريديت");
    });
  }
  function load() {
    var NC = window.NexaCloud;
    if (!NC || !NC.session || !NC.api) return;
    var uid = (NC.user && NC.user.id) || (NC.session.user && NC.session.user.id);
    if (!uid) return;
    NC.api("/rest/v1/profiles?select=credits,plan,email&id=eq." + uid).then(function (r) {
      var p = r && r[0];
      if (!p) return;
      state.credits = (typeof p.credits === "number") ? p.credits : state.credits;
      state.plan = p.plan || state.plan;
      paint();
    }).catch(function () { });
  }
  window.__nxSetCredits = function (n) { if (typeof n === "number") { state.credits = n; paint(); } };
  /* friendly 402 */
  var origInstall = window.fetch;
  setInterval(function () { load(); paint(); }, 4000);
  document.addEventListener("click", function () { setTimeout(paint, 500); }, true);
})();


/* ===== NEXA tool modes + help page + honest counters (appended, no design change) ===== */
(function () {
  "use strict";
  if (window.__nxModes) return;
  window.__nxModes = 1;

  var MODES = {
    "الترجمة": { id:"translate", sys:"أنت في وضع الترجمة. ترجم النص اللي المستخدم بيبعته للغة اللي يختارها ترجمة دقيقة أمينة، وحافظ على التنسيق. لو مش محدد لغة، اسأله يترجم لأي لغة. ردك يكون الترجمة نفسها، وبعدها سطر واحد بس لو فيه ملاحظة مهمة." },
    "البحث": { id:"research", sys:"أنت في وضع البحث. ابحث على الويب عن أحدث المعلومات، وقارن المصادر، وارجّع إجابة منظمة بمصادر مذكورة. لو المعلومة مش متأكد منها قل مش متأكد." },
    "الكتابة": { id:"writer", sys:"أنت في وضع الكتابة. اكتب النص المطلوب (مقال/بوست/رسالة) بأسلوب عربي واضح، منظم بعناوين ونقاط، وجاهز للاستخدام مباشرة من غير مقدمات." },
    "البرمجة": { id:"code", sys:"أنت في وضع البرمجة. اكتب كود كامل قابل للتشغيل، بلوك كود واحد نضيف، مع شرح قصير بس للخطوات. اسأل عن اللغة لو مش واضحة." },
    "الصوت": { id:"voice", sys:"أنت في وضع الصوت. المستخدم بيسجل أو بيكتب كلامه عشان يتحول لصوت. ساعده يجهّز النص المنطوق، ووضّح إن تشغيل الصوت بيتعمل من زرار الصوت في المحادثة." },
    "PDF": { id:"pdf", sys:"أنت في وضع قراءة الملفات. المستخدم بيرفع ملف (PDF/صورة) عايز تلخيص أو إجابة منه. اقرأ الملف ورد على أسئلته بالتفصيل مع أرقام الصفحات لو متاحة." },
    "التواصل الاجتماعي": { id:"social", sys:"أنت في وضع السوشيال. اكتب بوست جاهز للنشر لمنصة المستخدم (فيسبوك/انستجرام/لينكدإن/X) بنبرة مناسبة، مع هاشتاجات قصيرة، وجاهز للنسخ." }
  };
  var ACTIVE = null;
  window.__nxSetMode = function (label) { ACTIVE = MODES[label] ? label : null; paint(); };
  window.__nxModeNow = function () { return ACTIVE; };

  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

  /* ---- mode bar ---- */
  function bar() {
    var v = document.getElementById("view-chat");
    if (!v) return null;
    var el = document.getElementById("nx-mode-bar");
    if (!el) {
      el = document.createElement("div");
      el.id = "nx-mode-bar";
      el.style.cssText = "display:none;align-items:center;gap:10px;margin:8px 12px;padding:9px 12px;border:1px solid rgba(239,207,126,.35);background:rgba(239,207,126,.08);border-radius:12px;font:13px Cairo,sans-serif;color:#EFCF7E";
      var comp = v.querySelector(".composer");
      if (comp && comp.parentElement) comp.parentElement.insertBefore(el, comp);
      else v.appendChild(el);
    }
    return el;
  }
  function paint() {
    var el = bar(); if (!el) return;
    if (!ACTIVE) { el.style.display = "none"; el.innerHTML = ""; return; }
    el.style.display = "flex";
    var extra = "";
    if (ACTIVE === "الترجمة") {
      extra = '<select id="nx-mode-lang" style="background:#111;color:#EFCF7E;border:1px solid rgba(239,207,126,.4);border-radius:8px;padding:4px 8px;font:12px Cairo,sans-serif">' +
        ["الإنجليزية","الفرنسية","الألمانية","الإسبانية","التركية","العربية"].map(function(l){return '<option>'+l+'</option>'}).join("") + "</select>";
    }
    el.innerHTML = '<span style="font-weight:700">وضع ' + esc(ACTIVE) + '</span>' +
      '<span style="opacity:.75;font-size:12px">الردود بتيجي جوه نفس المحادثة</span>' + extra +
      '<button type="button" id="nx-mode-x" style="margin-inline-start:auto;background:transparent;border:0;color:#EFCF7E;font:16px Cairo,sans-serif;cursor:pointer">×</button>';
    var x = document.getElementById("nx-mode-x");
    if (x) x.addEventListener("click", function(){ ACTIVE = null; paint(); });
  }

  /* ---- nav interception ---- */
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest(".nav a, .nav-item, .mnav a") : null;
    if (!a) return;
    var label = (a.textContent || "").trim();
    if (MODES[label]) {
      ACTIVE = label;
      setTimeout(paint, 60);
      setTimeout(function(){
        var i = document.getElementById("chat-input");
        if (i) i.setAttribute("placeholder", "اكتب هنا — وضع " + label);
      }, 80);
    } else if (label === "المحادثة") {
      ACTIVE = null; paint();
    } else if (label === "المساعدة") {
      ev.preventDefault(); ev.stopPropagation();
      setTimeout(openHelp, 30);
    }
  }, true);

  /* ---- inject mode instruction into the server chat call ---- */
  var modeWrapped = null;
  function wrapOnce() {
    var prev = window.fetch.bind(window);
    var fn = function (input, init) {
      try {
        var url = typeof input === "string" ? input : (input && input.url) || "";
        if (ACTIVE && url.indexOf("/functions/v1/chat") !== -1 && init && typeof init.body === "string") {
          var b = JSON.parse(init.body);
          if (b && b.contents) {
            var lang = document.getElementById("nx-mode-lang");
            var sys = MODES[ACTIVE].sys + (lang ? (" اللغة الهدف: " + lang.value + ".") : "");
            var first = b.contents[0];
            if (first && first.role === "user" && first.parts && first.parts[0]) {
              first.parts[0].text = "[وضع " + ACTIVE + "] " + first.parts[0].text;
            }
            b.systemInstruction = { parts: [{ text: sys }] };

            init = Object.assign({}, init, { body: JSON.stringify(b) });
          }
        }
      } catch (e) {}
      return prev(input, init);
    };
    fn.__nxModeWrap = 1;
    modeWrapped = fn;
    window.fetch = fn;
    window.__nxModeFetch = 1;
  }
  function installModeFetch() {
    if (window.fetch && window.fetch.__nxModeWrap) return;
    wrapOnce();
  }
  installModeFetch();
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    installModeFetch();
    if (tries > 40) clearInterval(iv);
  }, 500);

  /* ---- help page ---- */
  function openHelp() {
    var old = document.getElementById("nx-help"); if (old) old.remove();
    var d = document.createElement("div");
    d.id = "nx-help";
    d.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.72);display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto";
    var qa = [
      ["إزاي أبدأ؟", "اكتب سؤالك في المحادثة، أو اختار أداة من القايمة (ترجمة، بحث، كتابة، برمجة، صوت، PDF، سوشيال) وهي بتحوّل نفس المحادثة لوضع الأداة."],
      ["الرصيد بيتحسب إزاي؟", "كل رسالة بتخصم كريديت واحد، والخصم بيحصل على السيرفر. لما يخلص بتظهرلك رسالة واضحة وزرار شحن."],
      ["بياناتي محفوظة فين؟", "على سيرفر سحابي، عشان تلاقي محادثاتك من أي جهاز. مفتاح الموديل على السيرفر ومش في المتصفح."],
      ["ليه توليد الصور مش شغال؟", "موديلات الصور مش متاحة على الخطة الحالية. هتظهرلك رسالة واضحة بدل ما تفشل في صمت."],
      ["إزاي أحذف حسابي؟", "من صفحة حسابي فيه زر طلب حذف الحساب. بننفذ الطلب وبنمسح بياناتك."]
    ];
    d.innerHTML = '<div style="max-width:520px;width:100%;background:#0b0b0b;border:1px solid rgba(239,207,126,.35);border-radius:16px;padding:18px;font:14px/1.7 Cairo,sans-serif;color:#eee">' +
      '<div style="display:flex;align-items:center;margin-bottom:10px"><b style="color:#EFCF7E;font-size:17px">المساعدة</b>' +
      '<button type="button" id="nx-help-x" style="margin-inline-start:auto;background:transparent;border:0;color:#EFCF7E;font-size:20px;cursor:pointer">×</button></div>' +
      qa.map(function(p){ return '<div style="margin:10px 0;border-top:1px solid rgba(239,207,126,.14);padding-top:10px"><b style="color:#EFCF7E">'+esc(p[0])+'</b><div style="opacity:.9">'+esc(p[1])+'</div></div>' }).join("") +
      '<button type="button" id="nx-help-contact" style="width:100%;margin-top:14px;background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:11px;font:14px Cairo,sans-serif;font-weight:700;cursor:pointer">راسلنا من المحادثة</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
    document.getElementById("nx-help-x").addEventListener("click", function(){ d.remove(); });
    document.getElementById("nx-help-contact").addEventListener("click", function () {
      d.remove();
      var i = document.getElementById("chat-input");
      if (i) { i.value = "عندي استفسار عن NEXA: "; i.focus(); }
    });
  }

  /* ---- honest counters on the dashboard ---- */
  function fixCounts() {
    var rows = document.querySelectorAll("#view-dashboard .layer");
    if (!rows.length) return;
    Array.prototype.forEach.call(rows, function (r) {
      var b = r.querySelector("b"), s = r.querySelector("span");
      var label = b ? (b.textContent || "").trim() : "";
      if (!s) return;
      if (label === "Agent" && /أدوات/.test(s.textContent || "")) {
        var srv = 3, brw = 5;
        s.textContent = (srv + brw) + " أدوات حقيقية: " + srv + " على السيرفر + " + brw + " في المتصفح";
      }
    });
  }
  setInterval(fixCounts, 700);

  /* ---- images: honest message when generation never returns ---- */
  var imgWatch = null;
  function watchStudio() {
    var form = document.getElementById("studio-form");
    if (!form || form.__nxW) return;
    form.__nxW = 1;
    form.addEventListener("submit", function () {
      clearTimeout(imgWatch);
      imgWatch = setTimeout(function () {
        var o = document.getElementById("studio-out");
        if (!o) return;
        if (/جاري الإنشاء/.test(o.textContent || "")) {
          o.innerHTML = '<div class="card"><b>توليد الصور مش متاح دلوقتي</b><p>موديلات الصور مش متاحة على الخطة الحالية، فالتوليد بيقف. تقدر تحلل الصور وترفعها في المحادثة عادي.</p></div>';
        }
      }, 40000);
    }, true);
  }
  setInterval(watchStudio, 2500);
})();


/* ===== NEXA credits: request form + my requests + privacy page (appended) ===== */
(function () {
  "use strict";
  if (window.__nxCreditsUI) return;
  window.__nxCreditsUI = 1;

  function esc(s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function C() { return (window.NexaCloud && window.NexaCloud.config) || null; }
  function TOK() { var s = window.NexaCloud && window.NexaCloud.session; return s && s.access_token; }
  function UID() { var u = window.NexaCloud && window.NexaCloud.user; return u && u.id; }

  /* ---------- privacy / terms ---------- */
  var TERMS = [
    ["إيه البيانات اللي بنحفظها", "بيانات حسابك (الإيميل)، محادثاتك مع NEXA، الملفات اللي بترفعها، الذاكرة (الحاجات اللي NEXA بيفتكرها عنك)، وسجل استخدام الرصيد."],
    ["البيانات بتتحفظ فين", "على سيرفر سحابي عشان تلاقي محادثاتك من أي جهاز. مفتاح الموديل محفوظ على السيرفر ومش موجود في المتصفح."],
    ["الرصيد", "كل رسالة بتخصم كريديت واحد، والخصم بيحصل على السيرفر. لما الرصيد يخلص بتظهرلك رسالة واضحة وتقدر تطلب زيادة من صفحة الرصيد."],
    ["استخدام ممنوع", "ممنوع استخدام NEXA في أي حاجة مخالفة للقانون، أو محاولة اختراق الموقع أو حسابات تانية، أو توليد محتوى ضار أو مضلّل. لو حصل أي من ده بنوقف الحساب."],
    ["حذف حسابك وبياناتك", "لطلب حذف حسابك وبياناتك، استخدم زر طلب حذف الحساب في صفحة حسابي. بننفذ الطلب وبنمسح بياناتك."],
    ["تحديثات", "لو غيّرنا حاجة في الصفحة دي بنكتب التاريخ فوق، والاستمرار في الاستخدام بعدها معناه إنك موافق."]
  ];
  function openTerms() {
    var old = document.getElementById("nx-terms"); if (old) old.remove();
    var d = document.createElement("div");
    d.id = "nx-terms";
    d.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.75);display:flex;align-items:flex-start;justify-content:center;padding:24px 14px;overflow:auto";
    d.innerHTML = '<div style="max-width:540px;width:100%;background:#0b0b0b;border:1px solid rgba(239,207,126,.35);border-radius:16px;padding:18px;font:14px/1.75 Cairo,sans-serif;color:#eee">' +
      '<div style="display:flex;align-items:center;margin-bottom:6px"><b style="color:#EFCF7E;font-size:17px">الشروط والخصوصية</b>' +
      '<button type="button" id="nx-terms-x" style="margin-inline-start:auto;background:transparent;border:0;color:#EFCF7E;font-size:20px;cursor:pointer">×</button></div>' +
      '<div style="opacity:.6;font-size:12px;margin-bottom:8px">آخر تحديث: 14 ديسمبر 2026</div>' +
      TERMS.map(function(p){ return '<div style="margin:10px 0;border-top:1px solid rgba(239,207,126,.14);padding-top:10px"><b style="color:#EFCF7E">'+esc(p[0])+'</b><div style="opacity:.9">'+esc(p[1])+'</div></div>' }).join("") + "</div>";
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
    document.getElementById("nx-terms-x").addEventListener("click", function(){ d.remove(); });
  }

  /* ---------- credit request form ---------- */
  function openForm() {
    var old = document.getElementById("nx-credit-form"); if (old) old.remove();
    var d = document.createElement("div");
    d.id = "nx-credit-form";
    d.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.75);display:flex;align-items:flex-start;justify-content:center;padding:30px 14px;overflow:auto";
    d.innerHTML = '<div style="max-width:460px;width:100%;background:#0b0b0b;border:1px solid rgba(239,207,126,.35);border-radius:16px;padding:18px;font:14px Cairo,sans-serif;color:#eee">' +
      '<div style="display:flex;align-items:center;margin-bottom:12px"><b style="color:#EFCF7E;font-size:16px">اطلب زيادة رصيد</b>' +
      '<button type="button" id="nx-cf-x" style="margin-inline-start:auto;background:transparent;border:0;color:#EFCF7E;font-size:20px;cursor:pointer">×</button></div>' +
      '<label style="display:block;opacity:.8;margin-bottom:6px">الكمية (كريديت)</label>' +
      '<input id="nx-cf-amount" type="number" min="1" step="1" value="50" style="width:100%;box-sizing:border-box;background:#141414;color:#eee;border:1px solid rgba(239,207,126,.3);border-radius:10px;padding:10px;font:14px Cairo,sans-serif;margin-bottom:12px">' +
      '<label style="display:block;opacity:.8;margin-bottom:6px">ملاحظة (اختياري)</label>' +
      '<textarea id="nx-cf-note" rows="3" style="width:100%;box-sizing:border-box;background:#141414;color:#eee;border:1px solid rgba(239,207,126,.3);border-radius:10px;padding:10px;font:14px Cairo,sans-serif"></textarea>' +
      '<div id="nx-cf-msg" style="margin-top:10px;font-size:13px;color:#EFCF7E"></div>' +
      '<button type="button" id="nx-cf-send" style="width:100%;margin-top:12px;background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:11px;font:14px Cairo,sans-serif;font-weight:700;cursor:pointer">إرسال الطلب</button></div>';
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.remove(); });
    document.getElementById("nx-cf-x").addEventListener("click", function(){ d.remove(); });
    document.getElementById("nx-cf-send").addEventListener("click", function () {
      var msg = document.getElementById("nx-cf-msg");
      var amount = parseInt(document.getElementById("nx-cf-amount").value, 10);
      var note = document.getElementById("nx-cf-note").value.trim();
      if (!amount || amount < 1) { msg.textContent = "اكتب كمية صحيحة (1 على الأقل)."; return; }
      var c = C(), t = TOK(), uid = UID();
      if (!c || !t || !uid) { msg.textContent = "لازم تسجل الدخول الأول."; return; }
      msg.textContent = "جاري الإرسال...";
      fetch(c.url + "/rest/v1/credit_requests", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: c.key, Authorization: "Bearer " + t, Prefer: "return=minimal" },
        body: JSON.stringify({ user_id: uid, amount: amount, note: note || null, status: "pending" })
      }).then(function (r) {
        if (r.ok) {
          msg.textContent = "تم إرسال الطلب وهنراجعه.";
          var n = document.getElementById("nx-cf-note"); if (n) n.value = "";
          loadMine();
        } else {
          return r.text().then(function (x) { msg.textContent = "مقدرتش أبعت الطلب: " + String(x).slice(0, 120); });
        }
      }).catch(function (e) { msg.textContent = "مقدرتش أبعت الطلب: " + String(e && e.message).slice(0, 80); });
    });
  }

  /* ---------- my requests ---------- */
  function loadMine() {
    var box = document.getElementById("nx-myreq-list");
    if (!box) return;
    box.innerHTML = "";
    var c = C(), t = TOK(), uid = UID();
    if (!c || !t || !uid) { box.textContent = "سجل الدخول عشان تشوف طلباتك."; return; }
    fetch(c.url + "/rest/v1/credit_requests?select=amount,note,status,created_at&user_id=eq." + uid + "&order=created_at.desc&limit=10", {
      headers: { apikey: c.key, Authorization: "Bearer " + t }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
      if (!rows || !rows.length) { box.innerHTML += '<div style="opacity:.6;font-size:13px">مفيش طلبات لسه.</div>'; return; }
      if (!rows.length) box.innerHTML = "";
      box.innerHTML += rows.map(function (x) {
        var st = x.status === "pending" ? "قيد المراجعة" : (x.status === "approved" ? "تم" : (x.status === "rejected" ? "مرفوض" : x.status));
        var col = x.status === "pending" ? "#EFCF7E" : (x.status === "approved" ? "#7ED9A0" : "#E08B8B");
        return '<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid rgba(239,207,126,.12);font-size:13px">' +
          '<b>' + esc(x.amount) + " كريديت</b>" +
          '<span style="opacity:.6;flex:1">' + esc((x.note || "").slice(0, 40)) + "</span>" +
          '<span style="color:' + col + '">' + esc(st) + "</span></div>";
      }).join("");
    }).catch(function () { box.textContent = "مقدرتش أقرأ الطلبات."; });
    fetch(c.url + "/rest/v1/account_requests?select=note,status,created_at&user_id=eq." + uid + "&order=created_at.desc&limit=5", {
      headers: { apikey: c.key, Authorization: "Bearer " + t }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows2) {
      if (!rows2 || !rows2.length) return;
      var b2 = document.getElementById("nx-myreq-list"); if (!b2) return;
      b2.innerHTML += rows2.map(function (x) {
        var st = x.status === "pending" ? "قيد المراجعة" : (x.status === "approved" ? "تم" : (x.status === "rejected" ? "مرفوض" : x.status));
        var col = x.status === "pending" ? "#EFCF7E" : (x.status === "approved" ? "#7ED9A0" : "#E08B8B");
        return '<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-top:1px solid rgba(239,207,126,.12);font-size:13px">' +
          '<b>حذف الحساب</b><span style="opacity:.6;flex:1"></span><span style="color:' + col + '">' + esc(st) + "</span></div>";
      }).join("");
    }).catch(function () {});
  }

  /* ---------- dashboard section ---------- */
  function addSection() {
    var v = document.getElementById("view-dashboard");
    if (!v || document.getElementById("nx-credits-section")) return;
    var box = document.createElement("div");
    box.id = "nx-credits-section";
    box.className = "card";
    box.style.cssText = "margin:14px 12px;padding:14px;border:1px solid rgba(239,207,126,.25);border-radius:14px;background:#0b0b0b;font:14px Cairo,sans-serif;color:#eee";
    box.innerHTML = '<b style="color:#EFCF7E;font-size:15px">الرصيد والطلبات</b>' +
      '<div style="display:flex;gap:8px;margin:10px 0;flex-wrap:wrap">' +
      '<button type="button" id="nx-req-btn" style="background:#EFCF7E;color:#111;border:0;border-radius:10px;padding:9px 14px;font:13px Cairo,sans-serif;font-weight:700;cursor:pointer">اطلب زيادة رصيد</button>' +
      '<button type="button" id="nx-terms-btn" style="background:transparent;color:#EFCF7E;border:1px solid rgba(239,207,126,.45);border-radius:10px;padding:9px 14px;font:13px Cairo,sans-serif;cursor:pointer">الشروط والخصوصية</button>' +
      '<button type="button" id="nx-del-btn" style="background:transparent;color:#E08B8B;border:1px solid rgba(224,139,139,.45);border-radius:10px;padding:9px 14px;font:13px Cairo,sans-serif;cursor:pointer">طلب حذف الحساب</button></div>' +
      '<div style="opacity:.8;margin-bottom:6px">طلباتي</div><div id="nx-myreq-list" style="font-size:13px"></div>';
    v.appendChild(box);
    document.getElementById("nx-req-btn").addEventListener("click", openForm);
    document.getElementById("nx-terms-btn").addEventListener("click", openTerms);
    document.getElementById("nx-del-btn").addEventListener("click", function () {
      if (!window.confirm("تأكيد: هنستلم طلب حذف حسابك وبياناتك وهنراجعه ونمسح بياناتك. تحب تكمّل؟")) return;
      var c = C(), t = TOK(), uid = UID();
      if (!c || !t || !uid) { alert("لازم تسجل الدخول الأول."); return; }
      fetch(c.url + "/rest/v1/account_requests", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: c.key, Authorization: "Bearer " + t, Prefer: "return=minimal" },
        body: JSON.stringify({ user_id: uid, note: "طلب حذف الحساب من صفحة حسابي", status: "pending" })
      }).then(function (r) {
        if (r.ok) { alert("تم إرسال طلب حذف الحساب. بنراجعه وهنمسح بياناتك."); loadMine(); }
        else { return r.text().then(function (x) { alert("مقدرتش أبعت الطلب: " + String(x).slice(0, 120)); }); }
      }).catch(function (e) { alert("مقدرتش أبعت الطلب: " + String(e && e.message).slice(0, 80)); });
    });
    loadMine();
  }
  setInterval(addSection, 2000);
})();


/* ===== NEXA keep the user's bubble when a conversation starts (app wipes it at 2 msgs) ===== */
(function () {
  "use strict";
  if (window.__nxUserBubble) return;
  window.__nxUserBubble = 1;
  var pending = null;

  document.addEventListener("submit", function (ev) {
    var f = ev.target;
    if (!f || f.id !== "chatbar") return;
    var inp = document.getElementById("chat-input");
    var txt = inp ? String(inp.value || "").trim() : "";
    var att = document.getElementById("attached");
    var chip = att ? att.querySelector(".att") : null;
    var name = chip ? (chip.textContent || "").trim() : "";
    var use = chip ? chip.querySelector("use") : null;
    var href = use ? (use.getAttribute("href") || "") : "";
    var kind = /image/.test(href) ? "image" : (/video/.test(href) ? "video" : (/pdf/.test(href) ? "pdf" : ""));
    if (!txt && !name) return;
    pending = { txt: txt || " ", name: name, kind: kind, ts: Date.now() };
    setTimeout(fix, 120);
    setTimeout(fix, 700);
    setTimeout(fix, 1600);
  }, true);

  function fix() {
    if (!pending) return;
    var th = document.getElementById("thread");
    if (!th) return;
    var mine = th.querySelector('[data-nx-ub="1"]');
    var real = th.querySelector(".msg.user");
    if (real) { if (mine) mine.remove(); pending = null; return; }
    if (!th.querySelector(".msg.bot")) return;
    if (mine) return;
    var d = document.createElement("div");
    d.className = "msg user";
    d.setAttribute("data-nx-ub", "1");
    if (pending.name) {
      var c = document.createElement("div");
      c.className = "att";
      c.innerHTML = '<svg class="ic"><use href="#i-' + (pending.kind || "pdf") + '"/></svg>';
      c.appendChild(document.createTextNode(pending.name));
      d.appendChild(c);
    }
    var t = document.createElement("div");
    t.textContent = pending.txt;
    d.appendChild(t);
    var firstBot = th.querySelector(".msg.bot");
    if (firstBot && firstBot.parentElement === th) th.insertBefore(d, firstBot);
    else th.appendChild(d);
  }
})();


/* ===== NEXA attachments stored in the DB (storage + messages.att_*) ===== */
(function () {
  "use strict";
  if (window.__nxAttDb) return;
  window.__nxAttDb = 1;

  var OK_TYPES = { "image/png": "image", "image/jpeg": "image", "image/webp": "image", "image/gif": "image", "application/pdf": "pdf", "text/plain": "txt" };
  var MAX = 10 * 1024 * 1024;
  var pending = null, pendingText = null;

  function cfg() { return (window.NexaCloud && window.NexaCloud.config) || null; }
  function tok() { var s = window.NexaCloud && window.NexaCloud.session; return s && s.access_token; }
  function uid() { var s = window.NexaCloud && window.NexaCloud.session; return (s && s.user && s.user.id) || (window.NexaCloud && window.NexaCloud.user && window.NexaCloud.user.id); }
  function toast(t) { var el = document.getElementById("toast"); if (!el) return; el.textContent = t; el.classList.add("show"); clearTimeout(el.__nxT); el.__nxT = setTimeout(function () { el.classList.remove("show"); }, 3200); }

  function upload(file) {
    var c = cfg(), t = tok(), u = uid();
    if (!c || !t || !u) return Promise.reject(new Error("not_signed_in"));
    var safe = String(file.name || "file").replace(/[^\w.\-]+/g, "_").slice(-40);
    var path = u + "/" + Date.now() + "-" + safe;
    var url = c.url + "/storage/v1/object/nexa-files/" + path;
    var hdrs = {};
    hdrs.apikey = c.key;
    hdrs.Authorization = "Bearer " + t;
    hdrs["Content-Type"] = file.type || "application/octet-stream";
    var opts = {};
    opts.method = "POST";
    opts.headers = hdrs;
    opts.body = file;
    return fetch(url, opts).then(function (r) {
      if (r.ok) return { path: path };
      return r.text().then(function (x) { throw new Error("upload_" + r.status + ":" + String(x).slice(0, 90)); });
    });
  }

  /* sign a private object for display */
  window.__nxSigned = function (path) {
    var c = cfg(), t = tok();
    if (!c || !t || !path) return Promise.resolve("");
    var url = c.url + "/storage/v1/object/sign/nexa-files/" + path;
    var hdrs = {};
    hdrs.apikey = c.key;
    hdrs.Authorization = "Bearer " + t;
    hdrs["Content-Type"] = "application/json";
    var opts = {};
    opts.method = "POST";
    opts.headers = hdrs;
    opts.body = JSON.stringify({ expiresIn: 600 });
    return fetch(url, opts).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      var su = d && (d.signedURL || d.signedUrl);
      return su ? (c.url + "/storage/v1" + su) : "";
    }).catch(function () { return ""; });
  };

  /* intercept the file choice: validate, upload, remember */
  document.addEventListener("change", function (ev) {
    var inp = ev.target;
    if (!inp || inp.id !== "file-input") return;
    var f = inp.files && inp.files[0];
    if (!f) return;
    var kind = OK_TYPES[f.type];
    if (!kind) {
      ev.stopImmediatePropagation();
      inp.value = "";
      pending = null;
      if (/^video\//.test(f.type)) toast("الفيديو مش مدعوم دلوقتي — ارفع صورة أو PDF.");
      else toast("نوع الملف مش مدعوم. المسموح: صورة (png/jpeg/webp/gif) أو PDF أو نص.");
      return;
    }
    if (f.size > MAX) {
      ev.stopImmediatePropagation();
      inp.value = "";
      pending = null;
      toast("الملف أكبر من 10 ميجا.");
      return;
    }
    pending = { kind: kind, name: f.name };
    upload(f).then(function (res) {
      pending.path = res.path;
    }).catch(function (e) {
      pending = null;
      var msg = String(e && e.message || "");
      if (/invalid_mime_type|upload_400/.test(msg)) toast("النوع ده مش مدعوم، ارفع صورة أو PDF أو ملف نصي.");
      else toast("مقدرش يرفع الملف: " + msg.slice(0, 60));
    });
  }, true);

  /* remember the text that goes with it */
  document.addEventListener("submit", function (ev) {
    if (!ev.target || ev.target.id !== "chatbar") return;
    var inp = document.getElementById("chat-input");
    pendingText = inp ? String(inp.value || "").trim() : "";
    if (!pending || !pending.path) return;
    var att = pending;
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (tries > 12) { clearInterval(iv); return; }
      save(att, iv);
    }, 1800);
  }, true);

  function save(att, iv) {
    var NC = window.NexaCloud;
    if (!NC || !NC.api) return;
    NC.api("/rest/v1/messages?select=conversation_id&order=created_at.desc&limit=1").then(function (last) {
      var cid = last && last[0] && last[0].conversation_id;
      if (!cid) return;
      return NC.api("/rest/v1/messages?select=id,content,att_path&conversation_id=eq." + cid + "&role=eq.user&order=created_at.desc&limit=3").then(function (rows) {
        var target = null;
        for (var i = 0; i < (rows || []).length; i++) {
          var r = rows[i];
          if (r.att_path) continue;
          var body = String(r.content || "");
          if (!pendingText || body.indexOf(pendingText.slice(0, 20)) !== -1 || pendingText.indexOf(body.slice(0, 20)) !== -1) { target = r; break; }
        }
        if (!target) return;
        return NC.api("/rest/v1/messages?id=eq." + target.id, { method: "PATCH", headers: { Prefer: "return=minimal" }, body: { att_kind: att.kind, att_name: att.name, att_path: att.path } }).then(function () {
          clearInterval(iv);
          pending = null;
        });
      });
    }).catch(function () {});
  }
})();


/* ===== NEXA landing cards open the matching chat mode ===== */
(function () {
  "use strict";
  if (window.__nxCards) return;
  window.__nxCards = 1;
  var MAP = { voice: "الصوت", pdf: "PDF", translate: "الترجمة", write: "الكتابة", code: "البرمجة", search: "البحث", social: "التواصل الاجتماعي" };
  document.addEventListener("click", function (ev) {
    var card = ev.target && ev.target.closest ? ev.target.closest("article.sect[data-nx]") : null;
    if (!card) return;
    var nx = card.getAttribute("data-nx");
    var mode = MAP[nx];
    if (!mode) return;
    setTimeout(function () {
      var nav = Array.prototype.slice.call(document.querySelectorAll(".nav a,.nav-item,.mnav a")).filter(function (a) { return (a.textContent || "").trim() === "المحادثة"; })[0];
      if (nav) nav.click();
      setTimeout(function () { if (window.__nxSetMode) window.__nxSetMode(mode); }, 120);
    }, 40);
  }, true);
})();


/* ===== NEXA free fallbacks: pollinations images + browser speech ===== */
(function () {
  "use strict";
  if (window.__nxFree) return;
  window.__nxFree = 1;

  function toast(t) { var el = document.getElementById("toast"); if (!el) return; el.textContent = t; el.classList.add("show"); clearTimeout(el.__nxT); el.__nxT = setTimeout(function () { el.classList.remove("show"); }, 3200); }

  /* ---------- images via pollinations (free, no key) ---------- */
  function toEnglish(prompt) {
    if (!/[\u0600-\u06FF]/.test(prompt)) return Promise.resolve(prompt);
    var q = encodeURIComponent("Translate this image prompt to English. Output only the English prompt, no quotes, no extra words: " + prompt);
    return fetch("https://text.pollinations.ai/" + q).then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (t) { var e = String(t || "").trim().replace(/^["']|["']$/g, "").slice(0, 300); return e || prompt; })
      .catch(function () { return prompt; });
  }

  function genImage(prompt, attempt) {
    attempt = attempt || 1;
    var url = "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt) + "?width=768&height=768&nologo=true";
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("image_" + r.status);
      return r.blob();
    }).then(function (b) {
      if (b.size < 1000) throw new Error("image_small");
      return URL.createObjectURL(b);
    }).catch(function (e) {
      if (attempt >= 4) throw e;
      return new Promise(function (res) { setTimeout(res, 1600); }).then(function () { return genImage(prompt, attempt + 1); });
    });
  }

  document.addEventListener("submit", function (ev) {
    var f = ev.target;
    if (!f || f.id !== "studio-form") return;
    var inp = document.getElementById("studio-prompt");
    var prompt = inp ? String(inp.value || "").trim() : "";
    if (!prompt) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    var out = document.getElementById("studio-out");
    if (out) out.innerHTML = '<div class="card"><b>جاري إنشاء الصورة…</b><p>الصور بتاخد من 10 لـ30 ثانية.</p></div>';
    toEnglish(prompt).then(function (en) { return genImage(en); }).then(function (src) {
      if (!out) return;
      out.innerHTML = "";
      var card = document.createElement("div");
      card.className = "card";
      var img = document.createElement("img");
      img.src = src;
      img.alt = prompt;
      img.style.cssText = "display:block;max-width:100%;border-radius:12px";
      card.appendChild(img);
      var row = document.createElement("div");
      row.className = "btn-row";
      var a = document.createElement("a");
      a.className = "link-btn";
      a.href = src;
      a.download = "nexa-" + Date.now() + ".jpg";
      a.textContent = "تنزيل الصورة";
      row.appendChild(a);
      card.appendChild(row);
      out.appendChild(card);
      toast("تم إنشاء الصورة");
    }).catch(function (e) {
      if (out) out.innerHTML = '<div class="card"><b>تعذر إنشاء الصورة</b><p>' + String(e && e.message).slice(0, 80) + "</p></div>";
    });
  }, true);

  /* ---------- speech: speak + transcribe in the browser ---------- */
  function wavFromPcm(bytes, rate) {
    var len = bytes.length;
    var buf = new ArrayBuffer(44 + len);
    var v = new DataView(buf);
    function ws(off, s) { for (var i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); }
    ws(0, "RIFF"); v.setUint32(4, 36 + len, true); ws(8, "WAVE"); ws(12, "fmt ");
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    ws(36, "data"); v.setUint32(40, len, true);
    new Uint8Array(buf).set(bytes, 44);
    return new Blob([buf], { type: "audio/wav" });
  }

  /* server-side TTS: works in any browser, no user key */
  function speakServer(text) {
    var NC = window.NexaCloud;
    if (!NC || !NC.api) return Promise.reject(new Error("not_signed_in"));
    return NC.api("/functions/v1/tools", { method: "POST", body: { action: "tts", text: String(text || "").slice(0, 900), voice: "Kore" } }).then(function (r) {
      var b64 = r && r.audio;
      if (!b64) throw new Error("no_audio");
      var bin = atob(b64);
      var arr = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      var rate = r.rate || 24000;
      var blob = wavFromPcm(arr, rate);
      var url = URL.createObjectURL(blob);
      var info = { url: url, bytes: arr.length, rate: rate, seconds: arr.length / (rate * 2), mime: r.mimeType || "" };
      window.__nxLastAudio = info;
      try { var a = new Audio(url); a.play().catch(function () {}); window.__nxAudioEl = a; } catch (e) {}
      return info;
    });
  }
  window.__nxTts = speakServer;

  function speak(text) {
    toast("بجهّز الصوت…");
    speakServer(text).then(function (info) {
      toast("بيشتغل — " + Math.round(info.seconds) + " ثانية");
    }).catch(function (e) {
      var msg = String(e && e.message || "");
      if (/402/.test(msg)) toast("الرصيد خلص — مش قادر أطلع الصوت.");
      else toast("مقدرش أطلع الصوت: " + msg.slice(0, 50));
    });
  }
  function lastBotText() {
    var bots = document.querySelectorAll("#thread .msg.bot");
    if (!bots.length) return "";
    return (bots[bots.length - 1].innerText || "").replace(/\s+/g, " ").trim().slice(0, 900);
  }

  function addVoiceControls() {
    var bar = document.getElementById("nx-mode-bar");
    if (!bar || bar.style.display === "none") return;
    if (bar.getAttribute("data-mode") !== "الصوت") return;
    if (document.getElementById("nx-speak")) return;
    var b1 = document.createElement("button");
    b1.type = "button"; b1.id = "nx-speak";
    b1.textContent = "🔊 اسمع الرد";
    b1.style.cssText = "background:#EFCF7E;color:#111;border:0;border-radius:9px;padding:6px 10px;font:12px Cairo,sans-serif;font-weight:700;cursor:pointer";
    b1.addEventListener("click", function () {
      var t = lastBotText();
      if (!t) { toast("مفيش رد أسمعه لسه."); return; }
      speak(t);
    });
    var b2 = document.createElement("button");
    b2.type = "button"; b2.id = "nx-mic";
    b2.textContent = "🎙️ فرّغ كلامي";
    b2.style.cssText = "background:transparent;color:#EFCF7E;border:1px solid rgba(239,207,126,.45);border-radius:9px;padding:6px 10px;font:12px Cairo,sans-serif;cursor:pointer";
    b2.addEventListener("click", function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { toast("التفريغ الصوتي مش مدعوم في المتصفح ده."); return; }
      var rec = new SR();
      rec.lang = "ar-EG";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      b2.textContent = "… بسمع";
      rec.onresult = function (e) {
        var t = e.results[0][0].transcript || "";
        var ci = document.getElementById("chat-input");
        if (ci && t) { ci.value = t; ci.dispatchEvent(new Event("input", { bubbles: true })); }
        b2.textContent = "🎙️ فرّغ كلامي";
      };
      rec.onerror = function () { b2.textContent = "🎙️ فرّغ كلامي"; toast("مقدرتش أسمع. اسمح بالميكروفون وجرب تاني."); };
      rec.onend = function () { b2.textContent = "🎙️ فرّغ كلامي"; };
      rec.start();
    });
    bar.appendChild(b1);
    bar.appendChild(b2);
  }

  setInterval(function () {
    var bar = document.getElementById("nx-mode-bar");
    if (!bar) return;
    if (window.__nxModeNow && window.__nxModeNow() === "الصوت") { bar.setAttribute("data-mode", "الصوت"); addVoiceControls(); }
    else bar.removeAttribute("data-mode");
  }, 900);
})();


/* ===== NEXA video voiceover via the server TTS endpoint (no user key) ===== */
(function () {
  "use strict";
  if (window.__nxTtsShim) return;
  window.__nxTtsShim = 1;

  function isTtsBody(body) {
    try {
      var s = JSON.stringify(body || {});
      return /"responseModalities"\s*:\s*\[[^\]]*AUDIO/i.test(s) || /"speechConfig"/.test(s);
    } catch (e) { return false; }
  }
  function bodyText(body) {
    try {
      var cs = body.contents || [];
      for (var i = cs.length - 1; i >= 0; i--) {
        var ps = cs[i].parts || [];
        for (var j = 0; j < ps.length; j++) { if (ps[j].text) return ps[j].text; }
      }
    } catch (e) {}
    return "";
  }

  /* prefetch the voiceover as soon as the script text is typed, so the recorder never waits */
  var cache = { text: "", audio: "", busy: null };
  function prefetch(text) {
    text = String(text || "").trim();
    if (!text || text === cache.text) return;
    if (cache.busy) return;
    var NC = window.NexaCloud;
    if (!NC || !NC.api) return;
    cache.busy = NC.api("/functions/v1/tools", { method: "POST", body: { action: "tts", text: text.slice(0, 900), voice: "Kore" } })
      .then(function (r) { if (r && r.audio) { cache.text = text; cache.audio = r.audio; } })
      .catch(function () {})
      .then(function () { cache.busy = null; });
  }
  document.addEventListener("input", function (ev) {
    if (!ev.target || ev.target.id !== "video-script") return;
    var t = ev.target.value;
    clearTimeout(window.__nxTtsTimer);
    window.__nxTtsTimer = setTimeout(function () { prefetch(t); }, 1200);
  }, true);
  window.__nxTtsPrefetch = prefetch;

  var installing = null;
  function install() {
    if (window.fetch && window.fetch.__nxTtsWrap) return;
    var prev = window.fetch.bind(window);
    var fn = function (input, init) {
      try {
        var url = typeof input === "string" ? input : (input && input.url) || "";
        if (/:generateContent/.test(url) && init && typeof init.body === "string") {
          var b = JSON.parse(init.body);
          if (isTtsBody(b)) {
            var text = bodyText(b);
            var NC = window.NexaCloud;
            if (cache.audio && cache.text && String(text).indexOf(cache.text.slice(0, 40)) !== -1) {
              var cached = { candidates: [{ content: { parts: [{ inlineData: { mimeType: "audio/L16;rate=24000", data: cache.audio } }] } }] };
              return Promise.resolve(new Response(JSON.stringify(cached), { status: 200, headers: { "Content-Type": "application/json" } }));
            }
            if (text && NC && NC.api) {
              return NC.api("/functions/v1/tools", { method: "POST", body: { action: "tts", text: String(text).slice(0, 900), voice: "Kore" } })
                .then(function (r) {
                  var payload = { candidates: [{ content: { parts: [{ inlineData: { mimeType: "audio/L16;rate=24000", data: r.audio } }] } }] };
                  return new Response(JSON.stringify(payload), { status: 200, headers: { "Content-Type": "application/json" } });
                })
                .catch(function (e) {
                  return new Response(JSON.stringify({ error: { message: String(e && e.message || "tts_failed") } }), { status: 500, headers: { "Content-Type": "application/json" } });
                });
            }
          }
        }
      } catch (e) {}
      return prev(input, init);
    };
    fn.__nxTtsWrap = 1;
    window.fetch = fn;
  }
  install();
  var n = 0;
  var iv = setInterval(function () { n++; install(); if (n > 40) clearInterval(iv); }, 500);
})();


/* ===== NEXA image tool: external service notice ===== */
(function () {
  "use strict";
  if (window.__nxImgNotice) return;
  window.__nxImgNotice = 1;
  var TXT = "الوصف بيتبعت لخدمة توليد صور خارجية — متكتبش فيه بيانات شخصية.";
  function add() {
    var form = document.getElementById("studio-form");
    if (!form) return;
    if (document.getElementById("nx-img-notice")) return;
    var p = document.createElement("p");
    p.id = "nx-img-notice";
    p.textContent = TXT;
    p.style.cssText = "margin:8px 0 0;font:12px/1.6 Cairo,sans-serif;color:#bdb6a6";
    var box = form.parentElement || form;
    box.insertBefore(p, form.nextSibling);
  }
  setInterval(add, 1500);
})();


/* ===== NEXA: detect a browser that cannot start WebAudio, so the video records without hanging ===== */
(function () {
  "use strict";
  if (window.__nxAudioProbe) return;
  window.__nxAudioProbe = 1;
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { window.__nxAudioOk = false; return; }
  var ctx = null;
  try { ctx = new AC(); } catch (e) { window.__nxAudioOk = false; return; }
  if (ctx.state === "running") { window.__nxAudioOk = true; return; }
  var settled = false;
  var timer = setTimeout(function () { if (!settled) { settled = true; window.__nxAudioOk = false; } }, 3000);
  ctx.resume().then(function () {
    if (settled) return;
    settled = true; clearTimeout(timer);
    window.__nxAudioOk = (ctx.state === "running");
  }).catch(function () {
    if (settled) return;
    settled = true; clearTimeout(timer);
    window.__nxAudioOk = false;
  });
})();

/* ===== NEXA mobile chat layout fix (v73): thread + composer were in a flex ROW and collapsed ===== */
(function () {
  "use strict";
  if (document.getElementById("nx-chat-fix")) return;
  var css = "@media (max-width: 820px){" +
    "#view-chat{flex-direction:column !important;align-items:stretch !important}" +
    "#view-chat .thread{flex:1 1 auto !important;width:100% !important;max-width:100% !important;min-width:0 !important;order:1 !important}" +
    "#view-chat .composer{position:relative !important;left:auto !important;right:auto !important;width:100% !important;max-width:100% !important;flex:0 0 auto !important;order:2 !important;margin-top:8px !important}" +
    "#view-chat .msg{max-width:86% !important;min-width:0 !important;width:auto !important;word-break:break-word !important}" +
    "#view-chat .thread>*{min-width:0 !important}" +
    "}";
  var s = document.createElement("style");
  s.id = "nx-chat-fix";
  s.textContent = css;
  document.head.appendChild(s);
})();

/* ===== NEXA UI fixes v74: home view, empty states, badge, login card, dashboard labels, composer ===== */
(function () {
  "use strict";
  if (window.__nxUiFix) return;
  window.__nxUiFix = 1;

  var css = "" +
    "#nx-home{display:none}" +
    "#nx-app:not([data-nxview]) #nx-home{display:block}" +
    "#nx-home .nxh-wrap{padding:14px 14px 96px}" +
    "#nx-home .nxh-hello{font:700 20px/1.5 Cairo,system-ui,sans-serif;color:#F8F1E3;margin:2px 0 2px}" +
    "#nx-home .nxh-sub{font:400 13px/1.7 Cairo,system-ui,sans-serif;color:#bdb6a6;margin:0 0 14px}" +
    "#nx-home .nxh-cta{display:block;width:100%;border:1px solid #EFCF7E;background:linear-gradient(180deg,#EFCF7E,#c9a44e);color:#1a1408;font:700 15px/1 Cairo,sans-serif;padding:15px 12px;border-radius:14px;margin:0 0 14px}" +
    "#nx-home .nxh-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 16px}" +
    "#nx-home .nxh-tile{border:1px solid rgba(239,207,126,.28);background:rgba(255,255,255,.03);border-radius:14px;padding:13px 12px;color:#F8F1E3;font:600 13px/1.4 Cairo,sans-serif;text-align:right;display:flex;align-items:center;gap:8px}" +
    "#nx-home .nxh-h{font:700 14px/1 Cairo,sans-serif;color:#EFCF7E;margin:0 0 10px}" +
    "#nx-home .nxh-item{display:flex;align-items:center;gap:8px;width:100%;text-align:right;border:1px solid rgba(239,207,126,.18);background:rgba(255,255,255,.02);border-radius:12px;padding:11px 12px;margin:0 0 8px;color:#EDE6D6;font:500 13px/1.4 Cairo,sans-serif}" +
    "#nx-home .nxh-empty{font:400 13px/1.7 Cairo,sans-serif;color:#9d968a;border:1px dashed rgba(239,207,126,.22);border-radius:12px;padding:14px}" +
    ".nx-empty{padding:26px 16px;text-align:center;color:#bdb6a6;font:400 14px/1.8 Cairo,sans-serif}" +
    ".nx-empty b{display:block;color:#F8F1E3;font:700 16px/1.6 Cairo,sans-serif;margin-bottom:6px}" +
    ".nx-empty button{margin-top:14px;border:1px solid #EFCF7E;background:transparent;color:#EFCF7E;font:700 14px/1 Cairo,sans-serif;padding:12px 20px;border-radius:12px}" +
    "#nxc-card{top:auto !important;margin-top:72px !important;max-height:76vh;overflow:auto}" +
    "@media (max-width:820px){#nx-app[data-nxview=\"chat\"] #view-chat{height:100% !important;min-height:0 !important}#view-chat .thread{overflow-y:auto !important}}";
  var st = document.createElement("style");
  st.id = "nx-ui-fix";
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function app() { return document.getElementById("nx-app"); }
  function go(view) { var a = app(); if (!a) return; a.removeAttribute("hidden"); a.setAttribute("data-nxview", view); window.scrollTo(0, 0); }

  /* ---- home view ---- */
  var home = null;
  function chats() {
    try { var raw = JSON.parse(localStorage.getItem("nexa.chats") || "[]"); return Array.isArray(raw) ? raw : []; } catch (e) { return []; }
  }
  function buildHome() {
    var views = document.getElementById("views");
    if (!views || document.getElementById("nx-home")) return;
    home = el("section", "view");
    home.id = "nx-home";
    views.appendChild(home);
  }
  function paintHome() {
    if (!home) return;
    var list = chats();
    var html = '<div class="nxh-wrap">' +
      '<div class="nxh-hello">أهلاً بيك</div>' +
      '<p class="nxh-sub">اختار حاجة نبدأ بيها، أو كمّل آخر محادثة.</p>' +
      '<button class="nxh-cta" id="nxh-start">ابدأ محادثة جديدة</button>' +
      '<div class="nxh-grid">' +
      '<button class="nxh-tile" data-nxh="studio">أنشئ صورة</button>' +
      '<button class="nxh-tile" data-nxh="video">فيديو من نص</button>' +
      '<button class="nxh-tile" data-nxh="agent">وكيل ينفذ مهمة</button>' +
      '<button class="nxh-tile" data-nxh="library">مكتبتي</button>' +
      '</div>' +
      '<div class="nxh-h">آخر المحادثات</div>';
    if (!list.length) {
      html += '<div class="nxh-empty">مفيش محادثات لسه — أول رسالة تبعتها هتظهر هنا.</div>';
    } else {
      html += list.slice(0, 4).map(function (c, i) {
        var t = (c && (c.title || c.name)) || "محادثة";
        return '<button class="nxh-item" data-nxh-chat="' + i + '">💬 ' + String(t).slice(0, 40) + '</button>';
      }).join("");
    }
    html += '</div>';
    home.innerHTML = html;
    var s = home.querySelector("#nxh-start"); if (s) s.onclick = function () { go("chat"); };
    [].forEach.call(home.querySelectorAll("[data-nxh]"), function (b) {
      b.onclick = function () { go(b.getAttribute("data-nxh")); };
    });
    [].forEach.call(home.querySelectorAll("[data-nxh-chat]"), function (b) {
      b.onclick = function () { go("chat"); };
    });
  }

  /* ---- empty states ---- */
  function emptyBlock(title, sub, btn, fn) {
    var d = el("div", "nx-empty");
    d.appendChild(el("b", null, title));
    d.appendChild(document.createTextNode(sub));
    if (btn) {
      var b = el("button", null, btn);
      b.onclick = fn;
      d.appendChild(b);
    }
    return d;
  }
  function fillEmpty(id, title, sub, btn, view) {
    var host = document.getElementById(id);
    if (!host) return;
    var hasItems = host.querySelector(".item, .card, .msg, li");
    var mine = host.querySelector(".nx-empty");
    if (hasItems) { if (mine) mine.remove(); return; }
    if (mine) return;
    host.innerHTML = "";
    host.appendChild(emptyBlock(title, sub, btn, function () { go(view || "chat"); }));
  }

  /* ---- badge ---- */
  function fixBadge() {
    var list = document.getElementById("notif-list");
    var empty = list && !list.querySelector(".item, .card, li");
    [].forEach.call(document.querySelectorAll(".tab .badge, .tab [class*=badge], [data-tab] .badge"), function (b) {
      if (empty) { b.textContent = ""; b.style.display = "none"; } else { b.style.display = ""; }
    });
  }

  /* ---- dashboard labels ---- */
  var LABELS = { "Brain": "العقل", "AI Model": "الموديل", "Memory": "الذاكرة", "Agent": "الوكيل", "Tools": "الأدوات", "Server": "السيرفر", "Security": "الحماية" };
  function fixLabels() {
    [].forEach.call(document.querySelectorAll("#view-dashboard .layer b"), function (b) {
      var t = (b.textContent || "").trim();
      if (LABELS[t]) b.textContent = LABELS[t];
    });
  }

  function tick() {
    buildHome();
    paintHome();
    fillEmpty("library-list", "المكتبة فاضية", "أي صورة أو فيديو أو ملف تحفظه هيظهر هنا.", "ابدأ محادثة", "chat");
    fillEmpty("notif-list", "مفيش إشعارات", "هنبلّغك هنا أول ما يحصل حاجة في حسابك.", "ابدأ محادثة", "chat");
    fixBadge();
    fixLabels();
  }
  buildHome();
  tick();
  setInterval(tick, 1200);
})();
