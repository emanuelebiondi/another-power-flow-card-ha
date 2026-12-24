function t(t,e,o,r){var i,a=arguments.length,s=a<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,o,r);else for(var n=t.length-1;n>=0;n--)(i=t[n])&&(s=(a<3?i(s):a>3?i(e,o,s):i(e,o))||s);return a>3&&s&&Object.defineProperty(e,o,s),s}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,o=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap;let a=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const o=void 0!==e&&1===e.length;o&&(t=i.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&i.set(e,t))}return t}toString(){return this.cssText}};const s=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,o,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[r+1],t[0]);return new a(o,t,r)},n=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:_,getPrototypeOf:m}=Object,p=globalThis,u=p.trustedTypes,g=u?u.emptyScript:"",b=p.reactiveElementPolyfillSupport,y=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=null!==t;break;case Number:o=null===t?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch(t){o=null}}return o}},$=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let x=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(t,o,e);void 0!==r&&d(this.prototype,t,r)}}static getPropertyDescriptor(t,e,o){const{get:r,set:i}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const a=r?.call(this);i?.call(this,e),this.requestUpdate(t,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...h(t),..._(t)];for(const o of e)this.createProperty(o,t[o])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const o=this._$Eu(t,e);void 0!==o&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const t of o)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const o=e.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,r)=>{if(o)t.adoptedStyleSheets=r.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of r){const r=document.createElement("style"),i=e.litNonce;void 0!==i&&r.setAttribute("nonce",i),r.textContent=o.cssText,t.appendChild(r)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,o);if(void 0!==r&&!0===o.reflect){const i=(void 0!==o.converter?.toAttribute?o.converter:f).toAttribute(e,o.type);this._$Em=t,null==i?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,e){const o=this.constructor,r=o._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=o.getPropertyOptions(r),i="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=r;const a=i.fromAttribute(e,t.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,e,o,r=!1,i){if(void 0!==t){const a=this.constructor;if(!1===r&&(i=this[t]),o??=a.getPropertyOptions(t),!((o.hasChanged??$)(i,e)||o.useDefault&&o.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,o))))return;this.C(t,e,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:r,wrapped:i},a){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==i||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,o]of t){const{wrapped:t}=o,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,o,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[y("elementProperties")]=new Map,x[y("finalized")]=new Map,b?.({ReactiveElement:x}),(p.reactiveElementVersions??=[]).push("2.1.2");const v=globalThis,C=t=>t,k=v.trustedTypes,L=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,S="?"+M,B=`<${S}>`,E=document,F=()=>E.createComment(""),H=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,P="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,D=/>/g,N=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,O=/"/g,R=/^(?:script|style|textarea|title)$/i,U=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),W=U(1),j=U(2),G=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),Z=new WeakMap,K=E.createTreeWalker(E,129);function Y(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==L?L.createHTML(e):e}const Q=(t,e)=>{const o=t.length-1,r=[];let i,a=2===e?"<svg>":3===e?"<math>":"",s=I;for(let e=0;e<o;e++){const o=t[e];let n,l,d=-1,c=0;for(;c<o.length&&(s.lastIndex=c,l=s.exec(o),null!==l);)c=s.lastIndex,s===I?"!--"===l[1]?s=z:void 0!==l[1]?s=D:void 0!==l[2]?(R.test(l[2])&&(i=RegExp("</"+l[2],"g")),s=N):void 0!==l[3]&&(s=N):s===N?">"===l[0]?(s=i??I,d=-1):void 0===l[1]?d=-2:(d=s.lastIndex-l[2].length,n=l[1],s=void 0===l[3]?N:'"'===l[3]?O:V):s===O||s===V?s=N:s===z||s===D?s=I:(s=N,i=void 0);const h=s===N&&t[e+1].startsWith("/>")?" ":"";a+=s===I?o+B:d>=0?(r.push(n),o.slice(0,d)+A+o.slice(d)+M+h):o+M+(-2===d?e:h)}return[Y(t,a+(t[o]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class X{constructor({strings:t,_$litType$:e},o){let r;this.parts=[];let i=0,a=0;const s=t.length-1,n=this.parts,[l,d]=Q(t,e);if(this.el=X.createElement(l,o),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=K.nextNode())&&n.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(A)){const e=d[a++],o=r.getAttribute(t).split(M),s=/([.?@])?(.*)/.exec(e);n.push({type:1,index:i,name:s[2],strings:o,ctor:"."===s[1]?rt:"?"===s[1]?it:"@"===s[1]?at:ot}),r.removeAttribute(t)}else t.startsWith(M)&&(n.push({type:6,index:i}),r.removeAttribute(t));if(R.test(r.tagName)){const t=r.textContent.split(M),e=t.length-1;if(e>0){r.textContent=k?k.emptyScript:"";for(let o=0;o<e;o++)r.append(t[o],F()),K.nextNode(),n.push({type:2,index:++i});r.append(t[e],F())}}}else if(8===r.nodeType)if(r.data===S)n.push({type:2,index:i});else{let t=-1;for(;-1!==(t=r.data.indexOf(M,t+1));)n.push({type:7,index:i}),t+=M.length-1}i++}}static createElement(t,e){const o=E.createElement("template");return o.innerHTML=t,o}}function J(t,e,o=t,r){if(e===G)return e;let i=void 0!==r?o._$Co?.[r]:o._$Cl;const a=H(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),void 0===a?i=void 0:(i=new a(t),i._$AT(t,o,r)),void 0!==r?(o._$Co??=[])[r]=i:o._$Cl=i),void 0!==i&&(e=J(t,i._$AS(t,e.values),i,r)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,r=(t?.creationScope??E).importNode(e,!0);K.currentNode=r;let i=K.nextNode(),a=0,s=0,n=o[0];for(;void 0!==n;){if(a===n.index){let e;2===n.type?e=new et(i,i.nextSibling,this,t):1===n.type?e=new n.ctor(i,n.name,n.strings,this,t):6===n.type&&(e=new st(i,this,t)),this._$AV.push(e),n=o[++s]}a!==n?.index&&(i=K.nextNode(),a++)}return K.currentNode=E,r}p(t){let e=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),H(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==G&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&H(this._$AH)?this._$AA.nextSibling.data=t:this.T(E.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:o}=t,r="number"==typeof o?this._$AC(t):(void 0===o.el&&(o.el=X.createElement(Y(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new tt(r,this),o=t.u(this.options);t.p(e),this.T(o),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new X(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,r=0;for(const i of t)r===e.length?e.push(o=new et(this.O(F()),this.O(F()),this,this.options)):o=e[r],o._$AI(i),r++;r<e.length&&(this._$AR(o&&o._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=C(t).nextSibling;C(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,r,i){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=i,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=q}_$AI(t,e=this,o,r){const i=this.strings;let a=!1;if(void 0===i)t=J(this,t,e,0),a=!H(t)||t!==this._$AH&&t!==G,a&&(this._$AH=t);else{const r=t;let s,n;for(t=i[0],s=0;s<i.length-1;s++)n=J(this,r[o+s],e,s),n===G&&(n=this._$AH[s]),a||=!H(n)||n!==this._$AH[s],n===q?t=q:t!==q&&(t+=(n??"")+i[s+1]),this._$AH[s]=n}a&&!r&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class at extends ot{constructor(t,e,o,r,i){super(t,e,o,r,i),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??q)===G)return;const o=this._$AH,r=t===q&&o!==q||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,i=t!==q&&(o===q||r);r&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const nt=v.litHtmlPolyfillSupport;nt?.(X,et),(v.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;class dt extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,o)=>{const r=o?.renderBefore??e;let i=r._$litPart$;if(void 0===i){const t=o?.renderBefore??null;r._$litPart$=i=new et(e.insertBefore(F(),t),t,void 0,o??{})}return i._$AI(t),i})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ct=lt.litElementPolyfillSupport;ct?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},_t={attribute:!0,type:String,converter:f,reflect:!1,hasChanged:$},mt=(t=_t,e,o)=>{const{kind:r,metadata:i}=o;let a=globalThis.litPropertyMetadata.get(i);if(void 0===a&&globalThis.litPropertyMetadata.set(i,a=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),a.set(o.name,t),"accessor"===r){const{name:r}=o;return{set(o){const i=e.get.call(this);e.set.call(this,o),this.requestUpdate(r,i,t,!0,o)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=o;return function(o){const i=this[r];e.call(this,o),this.requestUpdate(r,i,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function pt(t){return(e,o)=>"object"==typeof o?mt(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}function ut(t){return pt({...t,state:!0,attribute:!1})}const gt="another-power-flow-card-ha",bt="another-power-flow-card-ha-editor",yt=168,ft=106,$t=[{name_it:"AUTO EV",name_en:"EV CHARGER",icon:"mdi:car-electric",color:"#EC4899",demoWatts:1840},{name_it:"POMPA CAL.",name_en:"HEAT PUMP",icon:"mdi:heat-pump",color:"#F97316",demoWatts:620}],wt={x:171,y:14,width:138,height:106},xt={x:328,y:14,width:138,height:106},vt={x:14,y:158,width:138,height:106},Ct={x:328,y:158,width:138,height:106},kt={168:{x:156,y:302,width:168,height:106,radius:22},272:{x:104,y:302,width:272,height:106,radius:22},354:{x:14,y:302,width:354,height:106,radius:22},452:{x:14,y:302,width:452,height:106,radius:22}},Lt=[{key:"pv_home",points:[{x:260,y:120},{x:260,y:189},{x:328,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.65,rounded:!0},{key:"pv_grid",points:[{x:220,y:120},{x:220,y:189},{x:152,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.72,rounded:!0},{key:"pv_batt",points:[{x:240,y:120},{x:240,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.5,rounded:!1},{key:"grid_home",points:[{x:152,y:211},{x:328,y:211}],pillLong:18,pillShort:6,scale:700,initialPhase:.3,rounded:!1},{key:"grid_batt",points:[{x:152,y:233},{x:220,y:233},{x:220,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.35,rounded:!0},{key:"batt_home",points:[{x:260,y:302},{x:260,y:233},{x:328,y:233}],pillLong:18,pillShort:6,scale:700,initialPhase:.7,rounded:!0},{key:"home_losses",points:[{x:397,y:158},{x:397,y:120}],pillLong:16,pillShort:6,scale:180,initialPhase:.5,rounded:!1}].reduce((t,e)=>(t[e.key]=e,t),{}),At={isLight:!1,pageBg:"#1C1C1C",cardBg:"#242424",cardBorder:"#363636",textPrimary:"#E1E1E1",textMuted:"#9B9B9B",trackIdle:"#2F2F2F",barTrack:"#2F2F2F",wellBg:"#0C1117",pv:"#F59E0B",pvTrack:"#5B3D0E",losses:"#A3E635",lossesTrack:"#3A4F14",home:"#10B981",gridIn:"#38BDF8",gridInTrack:"#103F5C",pillInBg:"#0E2E42",gridOut:"#A855F7",gridOutTrack:"#432066",pillOutBg:"#321B4B",gridBattPill:"#E1E1E1",gridBattTrack:"#454545",battChg:"#10B981",battChgText:"#34D399",battChgPower:"#34D399",battChgTrack:"#0E4B38",pillChgBg:"#0F3325",battDis:"#22D3EE",battDisTrack:"#0E4A5A",pillDisBg:"#103538",battLow:"#F59E0B",battLowText:"#FFB300",battLowTrack:"#5B3D0E",pillLowBg:"#2D2314",battIdleBar:"#38BDF8",pillIdleBg:"#2E2E2E"},Mt={isLight:!0,pageBg:"#FFFFFF",cardBg:"#F8FAFC",cardBorder:"#CBD5E1",textPrimary:"#0F172A",textMuted:"#64748B",trackIdle:"#E2E8F0",barTrack:"#E2E8F0",wellBg:"#E2E8F0",pv:"#D97706",pvTrack:"#FCD34D",losses:"#65A30D",lossesTrack:"#BEF264",home:"#059669",gridIn:"#0284C7",gridInTrack:"#7DD3FC",pillInBg:"#E0F2FE",gridOut:"#7C3AED",gridOutTrack:"#C4B5FD",pillOutBg:"#EDE9FE",gridBattPill:"#475569",gridBattTrack:"#94A3B8",battChg:"#059669",battChgText:"#15803D",battChgPower:"#059669",battChgTrack:"#6EE7B7",pillChgBg:"#DCFCE7",battDis:"#0891B2",battDisTrack:"#67E8F9",pillDisBg:"#CFFAFE",battLow:"#D97706",battLowText:"#B45309",battLowTrack:"#FDE68A",pillLowBg:"#FEF3C7",battIdleBar:"#0284C7",pillIdleBg:"#E2E8F0"},St=3420,Bt=55,Et=780,Ft=-1340,Ht=1245,Tt=82;function Pt(t,e,o){return Math.min(o,Math.max(e,t))}function It(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t){const e=Number.parseFloat(t.trim());if(Number.isFinite(e))return e}return 1}function zt(...t){for(const e of t)if("string"==typeof e&&e.trim().length>0)return e.trim();return""}function Dt(t){return"auto"===t||"dark"===t||"light"===t}function Nt(t){return"watts"===t||"auto_kw"===t||"kw"===t}function Vt(t){return 272===t||"272"===t||"centered"===t?272:354===t||"354"===t||"left"===t?354:452===t||"452"===t||"full"===t?452:yt}function Ot(t,e=""){if(Array.isArray(t)&&3===t.length){const e=t.map(t=>Pt(Math.round(Number(t)||0),0,255));return`#${e.map(t=>t.toString(16).padStart(2,"0")).join("").toUpperCase()}`}if("string"==typeof t){const e=t.trim();if(/^#[0-9a-fA-F]{6}$/.test(e))return e.toUpperCase();if(/^#[0-9a-fA-F]{3}$/.test(e)){const t=e[1],o=e[2],r=e[3];return`#${t}${t}${o}${o}${r}${r}`.toUpperCase()}}return e}function Rt(t){const e=Ot(t,"#000000");return[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)]}function Ut(t,e,o){const r=Pt(o,0,1),[i,a,s]=Rt(t),[n,l,d]=Rt(e);return`#${[Math.round(n+(i-n)*r),Math.round(l+(a-l)*r),Math.round(d+(s-d)*r)].map(t=>t.toString(16).padStart(2,"0")).join("").toUpperCase()}`}function Wt(t){const[e,o,r]=Rt(t),i=t=>{const e=t/255;return e<=.03928?e/12.92:Math.pow((e+.055)/1.055,2.4)};return.2126*i(e)+.7152*i(o)+.0722*i(r)}function jt(t){const e=t??{},o=e.entities??{},r="it"===(i=e.language)||"en"===i?e.language:"it";var i;const a={pv_power:zt(o.pv_power,e.pv_power,e.pv_power_entity),grid_power:zt(o.grid_power,e.grid_power,e.grid_power_entity),battery_soc:zt(o.battery_soc,e.battery_soc,e.battery_soc_entity),battery_power:zt(o.battery_power,e.battery_power,e.battery_power_entity),battery_autonomy:zt(o.battery_autonomy,e.battery_autonomy,e.battery_autonomy_entity),load_power:zt(o.load_power,e.load_power,e.load_power_entity),inverter_losses:zt(o.inverter_losses,e.inverter_losses,e.inverter_losses_entity)},s=(Array.isArray(e.individual)?e.individual.slice(0,2):[]).map((t,e)=>function(t,e,o){const r=$t[e],i=t??{},a="it"===o?r.name_it:r.name_en;return{index:e,entity:zt(i.entity),name:zt(i.name,a),icon:zt(i.icon,r.icon),color:Ot(i.color,r.color),secondary_entity:zt(i.secondary_entity),max_power:"number"==typeof i.max_power&&Number.isFinite(i.max_power)&&i.max_power>0?i.max_power:0,threshold:"number"==typeof i.threshold&&Number.isFinite(i.threshold)&&i.threshold>=0?i.threshold:20,show_zero:!1!==i.show_zero,show_home_percent:!1!==i.show_home_percent,subtract_from_home:Boolean(i.subtract_from_home),invert_sign:Boolean(i.invert_sign)}}(t,e,r)),n=e.nodes??{},l={pv:{name:zt(n.pv?.name),icon:zt(n.pv?.icon),color:Ot(n.pv?.color)},losses:{name:zt(n.losses?.name),icon:zt(n.losses?.icon),color:Ot(n.losses?.color)},grid:{name:zt(n.grid?.name),icon:zt(n.grid?.icon),color:Ot(n.grid?.color),export_color:Ot(n.grid?.export_color)},home:{name:zt(n.home?.name),icon:zt(n.home?.icon),color:Ot(n.home?.color)},battery:{name:zt(n.battery?.name),icon:zt(n.battery?.icon),color:Ot(n.battery?.color),discharge_color:Ot(n.battery?.discharge_color)}},d="number"==typeof e.min_flow_watts&&Number.isFinite(e.min_flow_watts)&&e.min_flow_watts>=0?e.min_flow_watts:20,c="number"==typeof e.grid_import_threshold&&Number.isFinite(e.grid_import_threshold)&&e.grid_import_threshold>=0?e.grid_import_threshold:100,h="number"==typeof e.flow_speed&&Number.isFinite(e.flow_speed)?Pt(e.flow_speed,.25,3):1,_=1===e.power_decimals||2===e.power_decimals?e.power_decimals:0,m="number"==typeof e.card_radius&&Number.isFinite(e.card_radius)?Pt(e.card_radius,0,32):20,p="number"==typeof e.outer_radius&&Number.isFinite(e.outer_radius)?Pt(e.outer_radius,0,32):20,u="number"==typeof e.battery_capacity_kwh&&Number.isFinite(e.battery_capacity_kwh)&&e.battery_capacity_kwh>0?e.battery_capacity_kwh:0;return{title:"string"==typeof e.title?e.title.trim():"",entities:a,individual:s,nodes:l,show_solar:!1!==e.show_solar,show_losses:!1!==e.show_losses,show_battery:!1!==e.show_battery,battery_width:Vt(e.battery_width),battery_capacity_kwh:u,show_home_mix_bar:!1!==e.show_home_mix_bar,show_battery_bar:!1!==e.show_battery_bar,show_status_pills:!1!==e.show_status_pills,theme:Dt(e.theme)?e.theme:"auto",language:r,invert_grid:Boolean(e.invert_grid)||It(e.grid_import_sign)<0,invert_battery:Boolean(e.invert_battery)||It(e.battery_charge_sign)<0,grid_import_threshold:c,min_flow_watts:d,animate_dots:!1!==e.animate_dots,flow_speed:h,power_format:Nt(e.power_format)?e.power_format:"watts",power_decimals:_,card_radius:m,outer_radius:p,transparent_background:Boolean(e.transparent_background),background_color:Ot(e.background_color),card_background_color:Ot(e.card_background_color),border_color:Ot(e.border_color),background_color_dark:Ot(e.background_color_dark),card_background_color_dark:Ot(e.card_background_color_dark),border_color_dark:Ot(e.border_color_dark),background_color_light:Ot(e.background_color_light),card_background_color_light:Ot(e.card_background_color_light),border_color_light:Ot(e.border_color_light),demo_mode:Boolean(e.demo_mode)}}function Gt(t,e){if(!t||!e)return null;const o=t.states[e];if(!o)return null;const r=o.state?.trim();if(!r)return null;const i=r.toLowerCase();if("unavailable"===i||"unknown"===i||"none"===i||"nan"===i)return null;const a=r.replace(",","."),s=Number.parseFloat(a);return Number.isFinite(s)?s:null}function qt(t,e){const o=Gt(t,e);if(null===o)return null;const r=t?.states[e]?.attributes?.unit_of_measurement;if("string"==typeof r){const t=r.trim().toLowerCase();if("kw"===t)return 1e3*o;if("mw"===t)return 1e6*o}return o}function Zt(t,e){if(!t||!e)return"";const o=t.states[e];if(!o)return"";const r=o.state?.trim();if(!r)return"";const i=r.toLowerCase();if("unavailable"===i||"unknown"===i||"none"===i)return"";const a="string"==typeof o.attributes?.unit_of_measurement?o.attributes.unit_of_measurement.trim():"";return a?`${r} ${a}`:r}function Kt(t,e,o=0){if(null===t||!Number.isFinite(t))return"-- W";const r=Math.abs(t)<.05?0:t;if("kw"===e||"auto_kw"===e&&Math.abs(r)>=1e3){return`${(r/1e3).toFixed(0===o?2:o)} kW`}return`${r.toFixed(o)} W`}function Yt(t,e,o=0){if(null===t||!Number.isFinite(t))return"-- W";const r=Math.round(t);if(0===r)return"kw"===e?`${(0).toFixed(0===o?2:o)} kW`:"0 W";const i=Kt(Math.abs(t),e,o);return r>0?`+${i}`:`-${i}`}function Qt(t,e,o=!0){let r;r="light"===e.theme||"dark"!==e.theme&&("boolean"==typeof t?.themes?.darkMode?!t.themes.darkMode:!o);const i=r?{...Mt}:{...At},a=r?e.background_color_light||e.background_color:e.background_color_dark||e.background_color,s=r?e.card_background_color_light||e.card_background_color:e.card_background_color_dark||e.card_background_color,n=r?e.border_color_light||e.border_color:e.border_color_dark||e.border_color;if(a&&(i.pageBg=a),s){i.cardBg=s;const t=Wt(s)>=.35;if(t!==r){const e=t?Mt:At;i.textPrimary=e.textPrimary,i.textMuted=e.textMuted,i.barTrack=e.barTrack,i.wellBg=e.wellBg,i.pillIdleBg=e.pillIdleBg,i.trackIdle=e.trackIdle}}n&&(i.cardBorder=n);const l=r?.45:.32,d=r?.16:.22;return e.nodes.pv.color&&(i.pv=e.nodes.pv.color,i.pvTrack=Ut(i.pv,i.cardBg,l)),e.nodes.losses.color&&(i.losses=e.nodes.losses.color,i.lossesTrack=Ut(i.losses,i.cardBg,l)),e.nodes.home.color&&(i.home=e.nodes.home.color),e.nodes.grid.color&&(i.gridIn=e.nodes.grid.color,i.gridInTrack=Ut(i.gridIn,i.cardBg,l),i.pillInBg=Ut(i.gridIn,i.cardBg,d)),e.nodes.grid.export_color&&(i.gridOut=e.nodes.grid.export_color,i.gridOutTrack=Ut(i.gridOut,i.cardBg,l),i.pillOutBg=Ut(i.gridOut,i.cardBg,d)),e.nodes.battery.color&&(i.battChg=e.nodes.battery.color,i.battChgText=i.battChg,i.battChgPower=i.battChg,i.battChgTrack=Ut(i.battChg,i.cardBg,l),i.pillChgBg=Ut(i.battChg,i.cardBg,d)),e.nodes.battery.discharge_color&&(i.battDis=e.nodes.battery.discharge_color,i.battDisTrack=Ut(i.battDis,i.cardBg,l),i.pillDisBg=Ut(i.battDis,i.cardBg,d)),i}function Xt(t){const e=Math.max(0,Math.round(60*t)),o=Math.floor(e/60),r=e%60;return o<=0?`${r}m`:0===r?`${o}h`:`${o}h ${String(r).padStart(2,"0")}m`}function Jt(t,e,o,r="discharge"){if(!Number.isFinite(t)||t>48||t<=.02||Number.isNaN(e.getTime()))return"";const i=new Date(e.getTime()+1e3*Math.round(3600*t)),a=new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),s=new Date(i.getFullYear(),i.getMonth(),i.getDate()).getTime(),n=Math.round((s-a)/864e5),l=String(i.getHours()).padStart(2,"0"),d=String(i.getMinutes()).padStart(2,"0");if(n<=0){return`${"charge"===r?o?"Piena":"Full":o?"Fine":"End"} ~${l}:${d}`}return 1===n?`${o?"Domani":"Tomorrow"} ~${l}:${d}`:`+${n}${o?"g":"d"} ~${l}:${d}`}function te(t,e,o,r,i,a,s){const n=s?"AUTONOMIA":"AUTONOMY";if(null===e)return{title:n,main:"--",sub:s?"In attesa dato":"Waiting data"};if("charge"===t&&o>i){const t=(100-e)/100*r/(o/1e3);return t<=.02?{title:s?"FINE CARICA":"FULL IN",main:s?"Piena":"Full",sub:"100%"}:{title:s?"FINE CARICA":"FULL IN",main:t>99?"> 99h":Xt(t),sub:Jt(t,a,s,"charge")||(s?"Carica attiva":"Charging")}}if("discharge"===t&&Math.abs(o)>i){const t=e/100*r/(Math.abs(o)/1e3);return t<=.02?{title:n,main:"0m",sub:s?"Batteria scarica":"Battery empty"}:{title:n,main:t>99?"> 99h":Xt(t),sub:Jt(t,a,s,"discharge")||(s?"Consumo minimo":"Minimal load")}}return{title:n,main:e>=95?"> 24h":"--",sub:"Standby"}}function ee(t,e,o,r,i,a,s){const n="it"===e.language,l=n?"AUTONOMIA":"AUTONOMY";if(o){if("charge"===r){const t=1.25;return{title:n?"FINE CARICA":"FULL IN",main:Xt(t),sub:Jt(t,s,n,"charge")||(n?"Carica attiva":"Charging")}}if("discharge"===r&&null!==i&&Math.abs(a)>0){const t=Math.min(48,i/100*5e3/Math.abs(a));return{title:l,main:Xt(t),sub:Jt(t,s,n,"discharge")||(n?"Modalità demo":"Demo mode")}}return{title:l,main:"> 24h",sub:"Standby"}}const d=e.entities.battery_autonomy;if(d){const o=t?.states[d],c=o?.state?.trim()??"",h=c.toLowerCase();if(!o||!c||"unavailable"===h||"unknown"===h||"none"===h||"nan"===h)return e.battery_capacity_kwh>0?te(r,i,a,e.battery_capacity_kwh,e.min_flow_watts,s,n):{title:l,main:"--",sub:"charge"===r?n?"Carica attiva":"Charging":"idle"===r?"Standby":n?"In attesa dato":"Waiting data"};const _=function(t,e){const o=t.toLowerCase(),r=o.match(/^(\d{1,3}):([0-5]\d)$/);if(r)return{isHours:!0,hours:Number.parseInt(r[1],10)+Number.parseInt(r[2],10)/60};const i=o.replace(",",".").match(/^([+-]?\d+(?:\.\d+)?)\s*([a-z]*)$/);if(!i)return{isHours:!1,hours:0};const a=Number.parseFloat(i[1]);if(!Number.isFinite(a))return{isHours:!1,hours:0};const s=i[2]||("string"==typeof e?e.trim().toLowerCase():"");return""===s||"h"===s||"hr"===s||"hrs"===s||"hour"===s||"hours"===s||"ora"===s||"ore"===s?{isHours:!0,hours:a}:"m"===s||"min"===s||"mins"===s||"minute"===s||"minutes"===s||"minuto"===s||"minuti"===s?{isHours:!0,hours:a/60}:"s"===s||"sec"===s||"secs"===s||"second"===s||"seconds"===s||"secondo"===s||"secondi"===s?{isHours:!0,hours:a/3600}:"d"===s||"day"===s||"days"===s||"g"===s||"giorno"===s||"giorni"===s?{isHours:!0,hours:24*a}:{isHours:!1,hours:0}}(c,o.attributes?.unit_of_measurement);return _.isHours?_.hours<=.02?"charge"===r?{title:l,main:n?"In carica":"Charging",sub:n?"Carica attiva":"Charging"}:{title:l,main:"0m",sub:n?"Batteria scarica":"Battery empty"}:_.hours>99?{title:l,main:"> 99h",sub:"charge"===r?n?"Carica attiva":"Charging":n?"Consumo minimo":"Minimal load"}:{title:l,main:Xt(_.hours),sub:"charge"===r?n?"Carica attiva":"Charging":Jt(_.hours,s,n,"discharge")||(n?"Consumo minimo":"Minimal load")}:{title:l,main:c,sub:"charge"===r?n?"Carica attiva":"Charging":n?"Previsione HA":"HA forecast"}}return e.battery_capacity_kwh>0?te(r,i,a,e.battery_capacity_kwh,e.min_flow_watts,s,n):{title:l,main:"--",sub:"charge"===r?n?"Carica attiva":"Charging":"idle"===r?"Standby":n?"Nessun sensore":"No sensor"}}function oe(t,e,o,r=new Date){const i=e.demo_mode||!function(t){const e=Object.values(t.entities).some(t=>t.length>0),o=t.individual.some(t=>t.entity.length>0);return e||o}(e),a="it"===e.language;let s,n,l,d,c,h;if(i)s=e.show_solar?St:0,n=e.show_losses?Bt:0,l=Et,d=Ft,c=e.show_battery?Ht:0,h=e.show_battery?Tt:null;else{const o=e.show_solar?qt(t,e.entities.pv_power):0,r=qt(t,e.entities.grid_power),i=e.show_battery?qt(t,e.entities.battery_power):0,a=qt(t,e.entities.load_power),_=e.show_battery?function(t,e){const o=Gt(t,e);return null===o?null:Pt(o,0,100)}(t,e.entities.battery_soc):null,m=e.show_losses&&e.entities.inverter_losses?qt(t,e.entities.inverter_losses):0;s=null!==o?Math.max(0,o):null,l=null!==a?Math.max(0,a):null,n=null!==m?Math.max(0,m):null,d=null!==r?r*(e.invert_grid?-1:1):null,c=null!==i?i*(e.invert_battery?-1:1):null,h=_}const _=[];let m=0;for(const r of e.individual){let a;if(i)a=$t[r.index].demoWatts;else if(r.entity){const e=qt(t,r.entity);a=null!==e?Math.max(0,r.invert_sign?-e:e):null}else a=null;const s=a??0,n=s>r.threshold;if(!r.show_zero&&s<=r.threshold&&!i)continue;if(!i&&!r.entity)continue;r.subtract_from_home&&null!==a&&(m+=s);const d=0===_.length?"home_extra_0":"home_extra_1",c=Ut(r.color,o.cardBg,o.isLight?.45:.32),h=Ut(r.color,o.cardBg,o.isLight?.16:.22),p=r.secondary_entity?Zt(t,r.secondary_entity):"",u=l??0,g=!p&&r.show_home_percent&&u>20&&null!==a?`${Math.min(100,Math.round(s/u*100))}%`:"",b=r.max_power>0?Pt(s/r.max_power,0,1):n?1:0;_.push({index:r.index,segmentKey:d,config:r,watts:a,active:n,valueLabel:Kt(a,e.power_format,e.power_decimals),badgeLabel:p||g,fillRatio:b,accentColor:r.color,trackColor:c,pillBg:h,pillText:r.color})}const p=null!==l?Math.max(0,l-m):null,u=s??0,g=l??0,b=d??0,y=c??0,f=n??0,$=b>0?b:0,w=b<0?-b:0,x=y>0?y:0,v=y<0?-y:0,C=Math.min(u,g),k=e.show_battery?Math.min(Math.max(0,u-C),x):0,L=Math.min(Math.max(0,u-C-k),w),A=e.show_battery?Math.min(Math.max(0,g-C),v):0,M=Math.min(Math.max(0,g-C-A),$),S=e.show_battery?Math.min(Math.max(0,x-k),Math.max(0,$-M)):0,B=e.show_losses?f:0,E={pv_home:C,pv_grid:L,pv_batt:k,grid_home:M,grid_batt:S,batt_home:A,home_losses:B,home_extra_0:_[0]?.watts??0,home_extra_1:_[1]?.watts??0},F=e.min_flow_watts,H=e.grid_import_threshold,T={pv_home:e.show_solar&&C>F,pv_grid:e.show_solar&&L>F,pv_batt:e.show_solar&&e.show_battery&&k>F,grid_home:M>H,grid_batt:e.show_battery&&S>H,batt_home:e.show_battery&&A>F,home_losses:e.show_losses&&B>5,home_extra_0:Boolean(_[0]?.active),home_extra_1:Boolean(_[1]?.active)},P=b>H?"import":b<-F?"export":"idle",I=y>F?"charge":y<-F?"discharge":"idle",z="import"===P?a?"PRELEVA":"IMPORT":"export"===P?a?"IMMETTE":"EXPORT":a?"NEUTRA":"IDLE",D="charge"===I?a?"CARICA":"CHARGING":"discharge"===I?a?"SCARICA":"DISCHARGE":a?"STANDBY":"IDLE",N=null!==h&&h<=20,V=ee(t,e,i,I,h,y,r),O=null===c?"-- W":"charge"===I?Yt(Math.abs(y),e.power_format,e.power_decimals):"discharge"===I?Yt(-Math.abs(y),e.power_format,e.power_decimals):Kt(0,e.power_format,e.power_decimals),R=function(t,e,o,r,i,a,s){if(t<=5)return[];let n=Math.round(e/t*ft),l=Math.round(o/t*ft),d=Math.round(r/t*ft);e<=15?n=0:n<6&&(n=6),o<=15?l=0:l<6&&(l=6),r<=a?d=0:d<6&&(d=6),e>i&&n<6&&(n=6),o>i&&l<6&&(l=6);const c=(n>0?1:0)+(l>0?1:0)+(d>0?1:0),h=ft-(c>1?2*(c-1):0),_=n+l+d;if(_>h&&_>0){n=n>0?Math.max(6,Math.floor(n*h/_)):0,l=l>0?Math.max(6,Math.floor(l*h/_)):0,d=d>0?Math.max(6,Math.floor(d*h/_)):0;const t=n+l+d-h;t>0&&(d>=n&&d>=l?d=Math.max(6,d-t):l>=n&&l>=d?l=Math.max(6,l-t):n=Math.max(6,n-t))}const m=n+l+d;if(m>0&&m<h){const t=h-m;n>=l&&n>=d&&n>0?n+=t:l>=n&&l>=d&&l>0?l+=t:d>0&&(d+=t)}const p=[];let u=0;const g=(t,e,o)=>{e<=0||(p.push({kind:t,x:u,width:e,color:o}),u+=e+2)};return g("pv",n,s.pv),g("batt",l,s.battDis),g("grid",d,s.gridIn),p}(g,C,A,M,F,H,o);return{isDemo:i,pvActive:e.show_solar&&u>F,lossesActive:e.show_losses&&f>5,gridMode:P,batteryMode:I,solarWatts:s,inverterWatts:n,homeWatts:p,gridSignedWatts:d,batterySignedWatts:c,batterySocPercent:h,solarLabel:Kt(s,e.power_format,e.power_decimals),lossesLabel:Kt(n,e.power_format,e.power_decimals),homeLabel:Kt(p,e.power_format,e.power_decimals),gridLabel:null===d?"-- W":Kt(Math.abs(d),e.power_format,e.power_decimals),gridPillLabel:z,batterySocLabel:(U=h,null!==U&&Number.isFinite(U)?`${Math.round(Pt(U,0,100))}%`:"--%"),batteryPowerLabel:O,batteryStateLabel:D,batteryLow:N,batteryForecastTitle:V.title,batteryForecastMain:V.main,batteryForecastSub:V.sub,flows:E,activeTracks:T,homeMixSegments:R,extraLoads:_};var U}function re(t){let e=0;for(let o=1;o<t.length;o++)e+=Math.hypot(t[o].x-t[o-1].x,t[o].y-t[o-1].y);return e}function ie(t,e,o,r,i,a=1){if(!e||!Number.isFinite(o)||i<=0)return t;const s=re(r.points);if(s<=0)return t;let n=(t+Pt(o/r.scale,1,6)/.06*a*i/s)%1;return n<0&&(n+=1),n}function ae(t,e){const o=t.points,r=re(o),i=Pt(e,0,1)*r;let a=0,s=o[0].x,n=o[0].y,l=!1;for(let t=1;t<o.length;t++){const e=o[t-1],r=o[t],d=r.x-e.x,c=r.y-e.y,h=Math.hypot(d,c);if(!(h<=0)){if(a+h>=i||t===o.length-1){const t=Pt((i-a)/h,0,1);s=e.x+d*t,n=e.y+c*t,l=Math.abs(c)>Math.abs(d);break}a+=h}}const d=l?t.pillShort:t.pillLong,c=l?t.pillLong:t.pillShort;return{x:s-d/2,y:n-c/2,width:d,height:c}}const se={pv_power:"Sensore Potenza Solare (PV)",grid_power:"Sensore Potenza Rete",battery_soc:"Sensore Batteria SOC (%)",battery_power:"Sensore Potenza Batteria",battery_autonomy:"Sensore Autonomia Batteria (opzionale)",load_power:"Sensore Carico Casa",inverter_losses:"Sensore Perdite Inverter (opzionale)",show_solar:"Mostra riquadro Solare",show_losses:"Mostra riquadro Perdite",show_battery:"Mostra riquadro Batteria",battery_width:"Larghezza riquadro Batteria",battery_capacity_kwh:"Capacità batteria (kWh, stima senza sensore)",entity:"Sensore potenza carico",name:"Titolo riquadro",icon:"Icona MDI",secondary_entity:"Entità secondaria / badge (opzionale)",max_power:"Potenza massima barra (W, 0 = barra fissa)",threshold:"Soglia attivazione flusso (W)",show_zero:"Mostra riquadro anche a 0 W",show_home_percent:"Mostra % sul carico Casa (se senza badge)",subtract_from_home:"Sottrai questo consumo dal totale Casa",invert_sign:"Inverti segno sensore",pv_name:"Solare — Titolo",pv_icon:"Solare — Icona",losses_name:"Perdite — Titolo",losses_icon:"Perdite — Icona",grid_name:"Rete — Titolo",grid_icon:"Rete — Icona",home_name:"Casa — Titolo",home_icon:"Casa — Icona",battery_name:"Batteria — Titolo (senza pillole)",battery_icon:"Batteria — Icona",grid_import_threshold:"Soglia prelievo Rete / PRELEVA (W)",min_flow_watts:"Soglia minima flusso animato (W)",invert_grid:"Inverti segno Rete (grid_import_sign = -1)",invert_battery:"Inverti segno Batteria (battery_charge_sign = -1)",power_format:"Formato potenza",power_decimals:"Decimali potenza",animate_dots:"Anima indicatori sui flussi",flow_speed:"Velocità animazione flussi",show_home_mix_bar:"Mostra barra mix fonti su Casa",show_battery_bar:"Mostra barra % su Batteria",show_status_pills:"Mostra badge stato (PRELEVA / CARICA)",title:"Titolo esterno card (opzionale)",theme:"Tema",language:"Lingua etichette card",card_radius:"Raggio angoli riquadri (px)",outer_radius:"Raggio angoli card esterna (px)",transparent_background:"Sfondo card esterna trasparente",demo_mode:"Modalità Demo (anteprima con dati simulati)"},ne={pv_power:"Solar Power Entity (PV)",grid_power:"Grid Power Entity",battery_soc:"Battery SOC Entity (%)",battery_power:"Battery Power Entity",battery_autonomy:"Battery Autonomy Entity (optional)",load_power:"Home Load Power Entity",inverter_losses:"Inverter Losses Entity (optional)",show_solar:"Show Solar Tile",show_losses:"Show Losses Tile",show_battery:"Show Battery Tile",battery_width:"Battery Tile Width",battery_capacity_kwh:"Battery Capacity (kWh, fallback estimate)",entity:"Load Power Entity",name:"Tile Title",icon:"MDI Icon",secondary_entity:"Secondary / Badge Entity (optional)",max_power:"Max Bar Power (W, 0 = solid accent)",threshold:"Flow Activation Threshold (W)",show_zero:"Show Tile at 0 W",show_home_percent:"Show % of Home Load (when no badge)",subtract_from_home:"Subtract Power from Home Total",invert_sign:"Invert Sensor Sign",pv_name:"Solar — Title",pv_icon:"Solar — Icon",losses_name:"Losses — Title",losses_icon:"Losses — Icon",grid_name:"Grid — Title",grid_icon:"Grid — Icon",home_name:"Home — Title",home_icon:"Home — Icon",battery_name:"Battery — Title (when pills hidden)",battery_icon:"Battery — Icon",grid_import_threshold:"Grid Import Threshold (W)",min_flow_watts:"Minimum Flow Threshold (W)",invert_grid:"Invert Grid Sign (grid_import_sign = -1)",invert_battery:"Invert Battery Sign (battery_charge_sign = -1)",power_format:"Power Format",power_decimals:"Power Decimals",animate_dots:"Animate Flow Pulses",flow_speed:"Animation Speed Multiplier",show_home_mix_bar:"Show Home Source-Mix Bar",show_battery_bar:"Show Battery SOC Bar",show_status_pills:"Show Status Pills (IMPORT / CHARGING)",title:"Outer Card Title (optional)",theme:"Theme",language:"Card Label Language",card_radius:"Inner Tile Corner Radius (px)",outer_radius:"Outer Card Corner Radius (px)",transparent_background:"Transparent Outer Card Background",demo_mode:"Demo Mode (simulated preview)"};let le=class extends dt{constructor(){super(...arguments),this._hasHaForm=!1,this._computeLabel=t=>{const e=t.name??"";return(this._isItalian()?se:ne)[e]??e}}connectedCallback(){super.connectedCallback(),this._ensureHaForm()}setConfig(t){this._config=t}async _ensureHaForm(){if(customElements.get("ha-form"))return void(this._hasHaForm=!0);const t=window.loadCardHelpers;if("function"==typeof t)try{await t()}catch{}customElements.get("ha-form")?this._hasHaForm=!0:customElements.whenDefined("ha-form").then(()=>{this._hasHaForm=!0})}_isItalian(){return!this.hass?.language||this.hass.language.toLowerCase().startsWith("it")}_emitConfig(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_cloneBaseConfig(){const t=this._config??{type:"custom:another-power-flow-card-ha"};return{...t,entities:{...t.entities??{}},individual:Array.isArray(t.individual)?t.individual.map(t=>({...t})):[],nodes:t.nodes?{pv:t.nodes.pv?{...t.nodes.pv}:void 0,losses:t.nodes.losses?{...t.nodes.losses}:void 0,grid:t.nodes.grid?{...t.nodes.grid}:void 0,home:t.nodes.home?{...t.nodes.home}:void 0,battery:t.nodes.battery?{...t.nodes.battery}:void 0}:void 0}}_renderColorControl(t,e,o,r,i){const a=Boolean(e),s=e||o,n=this._isItalian();return W`
      <div class="color-row">
        <div class="color-meta">
          <span class="color-label">${t}</span>
          <span class="color-hex ${a?"is-custom":""}">
            ${s} ${a?"· Custom":"(Default)"}
          </span>
        </div>
        <div class="color-actions">
          <input
            class="color-picker"
            type="color"
            .value=${s}
            aria-label=${t}
            @change=${t=>{const e=Ot(t.target.value);e&&(e===o.toUpperCase()?i():r(e))}}
          />
          <button
            type="button"
            class="btn-reset"
            ?disabled=${!a}
            title=${n?"Ripristina colore predefinito":"Reset to default color"}
            @click=${i}
          >
            ↺ Default
          </button>
        </div>
      </div>
    `}_mainEntitiesData(){const t=jt(this._config);return{pv_power:t.entities.pv_power||void 0,grid_power:t.entities.grid_power||void 0,battery_soc:t.entities.battery_soc||void 0,battery_power:t.entities.battery_power||void 0,battery_autonomy:t.entities.battery_autonomy||void 0,load_power:t.entities.load_power||void 0,inverter_losses:t.entities.inverter_losses||void 0,show_solar:t.show_solar,show_losses:t.show_losses,show_battery:t.show_battery,battery_width:String(t.battery_width),battery_capacity_kwh:t.battery_capacity_kwh}}_mainEntitiesSchema(){const t=this._isItalian(),e={entity:{domain:["sensor","input_number","number"]}};return[{name:"pv_power",selector:e},{name:"grid_power",selector:e},{name:"battery_soc",selector:e},{name:"battery_power",selector:e},{name:"battery_autonomy",selector:{entity:{domain:["sensor","input_number","number","input_text"]}}},{name:"load_power",selector:e},{name:"inverter_losses",selector:e},{type:"grid",name:"",schema:[{name:"show_solar",selector:{boolean:{}}},{name:"show_losses",selector:{boolean:{}}},{name:"show_battery",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"battery_width",selector:{select:{mode:"dropdown",options:[{value:"168",label:t?"Compatta (168px)":"Compact (168px)"},{value:"272",label:t?"Centrata (272px)":"Centered (272px)"},{value:"354",label:t?"Allineata SX (354px)":"Left-aligned (354px)"},{value:"452",label:t?"Piena (452px)":"Full width (452px)"}]}}},{name:"battery_capacity_kwh",selector:{number:{min:0,max:200,step:.5,mode:"box",unit_of_measurement:"kWh"}}}]}]}_onMainEntitiesChanged(t){const e=this._cloneBaseConfig(),o={},r=["pv_power","grid_power","battery_soc","battery_power","battery_autonomy","load_power","inverter_losses"];for(const e of r){const r=t[e];"string"==typeof r&&r.trim()&&(o[e]=r.trim())}e.entities=o,delete e.pv_power,delete e.grid_power,delete e.battery_soc,delete e.battery_power,delete e.battery_autonomy,delete e.load_power,delete e.inverter_losses,delete e.pv_power_entity,delete e.grid_power_entity,delete e.battery_soc_entity,delete e.battery_power_entity,delete e.battery_autonomy_entity,delete e.load_power_entity,delete e.inverter_losses_entity,!1===t.show_solar?e.show_solar=!1:delete e.show_solar,!1===t.show_losses?e.show_losses=!1:delete e.show_losses,!1===t.show_battery?e.show_battery=!1:delete e.show_battery;const i=Vt(t.battery_width);i!==yt?e.battery_width=i:delete e.battery_width,"number"==typeof t.battery_capacity_kwh&&Number.isFinite(t.battery_capacity_kwh)&&t.battery_capacity_kwh>0?e.battery_capacity_kwh=t.battery_capacity_kwh:delete e.battery_capacity_kwh,this._emitConfig(e)}_extraLoadData(t){const e=this._config?.individual?.[t],o=$t[t],r="it"===jt(this._config).language?o.name_it:o.name_en;return{entity:e?.entity||void 0,name:e?.name??r,icon:e?.icon??o.icon,secondary_entity:e?.secondary_entity||void 0,max_power:e?.max_power??0,threshold:e?.threshold??20,show_zero:!1!==e?.show_zero,show_home_percent:!1!==e?.show_home_percent,subtract_from_home:Boolean(e?.subtract_from_home),invert_sign:Boolean(e?.invert_sign)}}_extraLoadSchema(){return[{name:"entity",selector:{entity:{domain:["sensor","input_number","number"]}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"secondary_entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"max_power",selector:{number:{min:0,max:5e4,step:100,mode:"box",unit_of_measurement:"W"}}},{name:"threshold",selector:{number:{min:0,max:1e3,step:5,mode:"box",unit_of_measurement:"W"}}}]},{type:"grid",name:"",schema:[{name:"show_zero",selector:{boolean:{}}},{name:"show_home_percent",selector:{boolean:{}}},{name:"subtract_from_home",selector:{boolean:{}}},{name:"invert_sign",selector:{boolean:{}}}]}]}_commitExtraLoad(t,e){const o=this._cloneBaseConfig(),r=[...o.individual??[]];for(;r.length<=t;)r.push({});for(r[t]=e;r.length>0&&0===Object.keys(r[r.length-1]).length;)r.pop();r.length>0?o.individual=r:delete o.individual,this._emitConfig(o)}_onExtraLoadChanged(t,e){const o=this._config?.individual?.[t],r={};e.entity?.trim()&&(r.entity=e.entity.trim()),e.name?.trim()&&(r.name=e.name.trim()),e.icon?.trim()&&(r.icon=e.icon.trim());const i=Ot(o?.color);i&&(r.color=i),e.secondary_entity?.trim()&&(r.secondary_entity=e.secondary_entity.trim()),"number"==typeof e.max_power&&e.max_power>0&&(r.max_power=e.max_power),"number"==typeof e.threshold&&20!==e.threshold&&(r.threshold=e.threshold),!1===e.show_zero&&(r.show_zero=!1),!1===e.show_home_percent&&(r.show_home_percent=!1),e.subtract_from_home&&(r.subtract_from_home=!0),e.invert_sign&&(r.invert_sign=!0),this._commitExtraLoad(t,r)}_setExtraLoadColor(t,e){const o={...this._config?.individual?.[t]??{}};e?o.color=e:delete o.color,this._commitExtraLoad(t,o)}_clearExtraLoad(t){const e=this._cloneBaseConfig(),o=[...e.individual??[]];o.splice(t,1),o.length>0?e.individual=o:delete e.individual,this._emitConfig(e)}_nodesData(){const t=this._config?.nodes??{};return{pv_name:t.pv?.name??"",pv_icon:t.pv?.icon??"",losses_name:t.losses?.name??"",losses_icon:t.losses?.icon??"",grid_name:t.grid?.name??"",grid_icon:t.grid?.icon??"",home_name:t.home?.name??"",home_icon:t.home?.icon??"",battery_name:t.battery?.name??"",battery_icon:t.battery?.icon??""}}_nodesSchema(){return[{type:"grid",name:"",schema:[{name:"pv_name",selector:{text:{}}},{name:"pv_icon",selector:{icon:{}}},{name:"losses_name",selector:{text:{}}},{name:"losses_icon",selector:{icon:{}}},{name:"grid_name",selector:{text:{}}},{name:"grid_icon",selector:{icon:{}}},{name:"home_name",selector:{text:{}}},{name:"home_icon",selector:{icon:{}}},{name:"battery_name",selector:{text:{}}},{name:"battery_icon",selector:{icon:{}}}]}]}_cleanupNodesObject(t){const e={};for(const o of["pv","losses","grid","home","battery"]){const r=t[o];r&&Object.keys(r).length>0&&(e[o]=r)}return Object.keys(e).length>0?e:void 0}_onNodesChanged(t){const e=this._cloneBaseConfig(),o=e.nodes??{},r={},i=Ot(o.pv?.color);(t.pv_name?.trim()||t.pv_icon?.trim()||i)&&(r.pv={},t.pv_name?.trim()&&(r.pv.name=t.pv_name.trim()),t.pv_icon?.trim()&&(r.pv.icon=t.pv_icon.trim()),i&&(r.pv.color=i));const a=Ot(o.losses?.color);(t.losses_name?.trim()||t.losses_icon?.trim()||a)&&(r.losses={},t.losses_name?.trim()&&(r.losses.name=t.losses_name.trim()),t.losses_icon?.trim()&&(r.losses.icon=t.losses_icon.trim()),a&&(r.losses.color=a));const s=Ot(o.grid?.color),n=Ot(o.grid?.export_color);(t.grid_name?.trim()||t.grid_icon?.trim()||s||n)&&(r.grid={},t.grid_name?.trim()&&(r.grid.name=t.grid_name.trim()),t.grid_icon?.trim()&&(r.grid.icon=t.grid_icon.trim()),s&&(r.grid.color=s),n&&(r.grid.export_color=n));const l=Ot(o.home?.color);(t.home_name?.trim()||t.home_icon?.trim()||l)&&(r.home={},t.home_name?.trim()&&(r.home.name=t.home_name.trim()),t.home_icon?.trim()&&(r.home.icon=t.home_icon.trim()),l&&(r.home.color=l));const d=Ot(o.battery?.color),c=Ot(o.battery?.discharge_color);(t.battery_name?.trim()||t.battery_icon?.trim()||d||c)&&(r.battery={},t.battery_name?.trim()&&(r.battery.name=t.battery_name.trim()),t.battery_icon?.trim()&&(r.battery.icon=t.battery_icon.trim()),d&&(r.battery.color=d),c&&(r.battery.discharge_color=c));const h=this._cleanupNodesObject(r);h?e.nodes=h:delete e.nodes,this._emitConfig(e)}_setNodeColor(t,e,o){const r=this._cloneBaseConfig(),i={...r.nodes??{}},a={...i[t]??{}};o?a[e]=o:delete a[e],i[t]=a;const s=this._cleanupNodesObject(i);s?r.nodes=s:delete r.nodes,this._emitConfig(r)}_resetNodes(){const t=this._cloneBaseConfig();delete t.nodes,this._emitConfig(t)}_flowsData(){const t=jt(this._config);return{grid_import_threshold:t.grid_import_threshold,min_flow_watts:t.min_flow_watts,invert_grid:t.invert_grid,invert_battery:t.invert_battery,power_format:t.power_format,power_decimals:String(t.power_decimals),animate_dots:t.animate_dots,flow_speed:t.flow_speed,show_home_mix_bar:t.show_home_mix_bar,show_battery_bar:t.show_battery_bar,show_status_pills:t.show_status_pills}}_flowsSchema(){return[{type:"grid",name:"",schema:[{name:"grid_import_threshold",selector:{number:{min:0,max:1e3,step:5,mode:"box",unit_of_measurement:"W"}}},{name:"min_flow_watts",selector:{number:{min:0,max:500,step:5,mode:"box",unit_of_measurement:"W"}}},{name:"power_format",selector:{select:{mode:"dropdown",options:[{value:"watts",label:"Watt (%.0f W)"},{value:"auto_kw",label:"Auto kW (>= 1000 W)"},{value:"kw",label:this._isItalian()?"Sempre kW":"Always kW"}]}}},{name:"power_decimals",selector:{select:{mode:"dropdown",options:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"}]}}}]},{name:"flow_speed",selector:{number:{min:.25,max:3,step:.25,mode:"slider",unit_of_measurement:"x"}}},{type:"grid",name:"",schema:[{name:"invert_grid",selector:{boolean:{}}},{name:"invert_battery",selector:{boolean:{}}},{name:"animate_dots",selector:{boolean:{}}},{name:"show_home_mix_bar",selector:{boolean:{}}},{name:"show_battery_bar",selector:{boolean:{}}},{name:"show_status_pills",selector:{boolean:{}}}]}]}_onFlowsChanged(t){const e=this._cloneBaseConfig();"number"==typeof t.grid_import_threshold&&100!==t.grid_import_threshold?e.grid_import_threshold=t.grid_import_threshold:delete e.grid_import_threshold,"number"==typeof t.min_flow_watts&&20!==t.min_flow_watts?e.min_flow_watts=t.min_flow_watts:delete e.min_flow_watts,t.invert_grid?e.invert_grid=!0:delete e.invert_grid,delete e.grid_import_sign,t.invert_battery?e.invert_battery=!0:delete e.invert_battery,delete e.battery_charge_sign,t.power_format&&"watts"!==t.power_format?e.power_format=t.power_format:delete e.power_format;const o=Number(t.power_decimals);1===o||2===o?e.power_decimals=o:delete e.power_decimals,!1===t.animate_dots?e.animate_dots=!1:delete e.animate_dots,"number"==typeof t.flow_speed&&1!==t.flow_speed?e.flow_speed=t.flow_speed:delete e.flow_speed,!1===t.show_home_mix_bar?e.show_home_mix_bar=!1:delete e.show_home_mix_bar,!1===t.show_battery_bar?e.show_battery_bar=!1:delete e.show_battery_bar,!1===t.show_status_pills?e.show_status_pills=!1:delete e.show_status_pills,this._emitConfig(e)}_appearanceData(){const t=jt(this._config);return{title:t.title,theme:t.theme,language:t.language,card_radius:t.card_radius,outer_radius:t.outer_radius,transparent_background:t.transparent_background,demo_mode:t.demo_mode}}_appearanceSchema(){const t=this._isItalian();return[{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:t?"Automatico (Home Assistant)":"Auto (Home Assistant)"},{value:"dark",label:t?"Scuro (#1C1C1C)":"Dark (#1C1C1C)"},{value:"light",label:t?"Chiaro (#FFFFFF)":"Light (#FFFFFF)"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"it",label:"Italiano (SOLARE / RETE / CASA)"},{value:"en",label:"English (SOLAR / GRID / HOME)"}]}}},{name:"card_radius",selector:{number:{min:0,max:32,step:2,mode:"slider",unit_of_measurement:"px"}}},{name:"outer_radius",selector:{number:{min:0,max:32,step:2,mode:"slider",unit_of_measurement:"px"}}}]},{type:"grid",name:"",schema:[{name:"transparent_background",selector:{boolean:{}}},{name:"demo_mode",selector:{boolean:{}}}]}]}_onAppearanceChanged(t){const e=this._cloneBaseConfig();t.title?.trim()?e.title=t.title.trim():delete e.title,e.theme=t.theme??"auto",t.language&&"it"!==t.language?e.language=t.language:delete e.language,"number"==typeof t.card_radius&&20!==t.card_radius?e.card_radius=t.card_radius:delete e.card_radius,"number"==typeof t.outer_radius&&20!==t.outer_radius?e.outer_radius=t.outer_radius:delete e.outer_radius,t.transparent_background?e.transparent_background=!0:delete e.transparent_background,t.demo_mode?e.demo_mode=!0:delete e.demo_mode,this._emitConfig(e)}_setThemeColorField(t,e){const o=this._cloneBaseConfig();e?o[t]=e:delete o[t],this._emitConfig(o)}_resetAllThemeColors(){const t=this._cloneBaseConfig();delete t.background_color,delete t.card_background_color,delete t.border_color,delete t.background_color_dark,delete t.card_background_color_dark,delete t.border_color_dark,delete t.background_color_light,delete t.card_background_color_light,delete t.border_color_light,this._emitConfig(t)}_renderThemeColorsBlock(){const t=this._isItalian(),e=jt(this._config),o=Boolean(e.background_color||e.card_background_color||e.border_color),r=o||Boolean(e.background_color_dark||e.card_background_color_dark||e.border_color_dark||e.background_color_light||e.card_background_color_light||e.border_color_light);return W`
      <div class="color-group">
        <div class="color-group-title">
          ${t?"Colori Tema Scuro (Dark)":"Dark Theme Colors"}
        </div>
        ${this._renderColorControl(t?"Sfondo canvas (Scuro)":"Canvas Background (Dark)",e.background_color_dark,At.pageBg,t=>this._setThemeColorField("background_color_dark",t),()=>this._setThemeColorField("background_color_dark",void 0))}
        ${this._renderColorControl(t?"Sfondo riquadri (Scuro)":"Tile Background (Dark)",e.card_background_color_dark,At.cardBg,t=>this._setThemeColorField("card_background_color_dark",t),()=>this._setThemeColorField("card_background_color_dark",void 0))}
        ${this._renderColorControl(t?"Bordi inattivi (Scuro)":"Idle Borders (Dark)",e.border_color_dark,At.cardBorder,t=>this._setThemeColorField("border_color_dark",t),()=>this._setThemeColorField("border_color_dark",void 0))}
      </div>

      <div class="color-group">
        <div class="color-group-title">
          ${t?"Colori Tema Chiaro (Light)":"Light Theme Colors"}
        </div>
        ${this._renderColorControl(t?"Sfondo canvas (Chiaro)":"Canvas Background (Light)",e.background_color_light,Mt.pageBg,t=>this._setThemeColorField("background_color_light",t),()=>this._setThemeColorField("background_color_light",void 0))}
        ${this._renderColorControl(t?"Sfondo riquadri (Chiaro)":"Tile Background (Light)",e.card_background_color_light,Mt.cardBg,t=>this._setThemeColorField("card_background_color_light",t),()=>this._setThemeColorField("card_background_color_light",void 0))}
        ${this._renderColorControl(t?"Bordi inattivi (Chiaro)":"Idle Borders (Light)",e.border_color_light,Mt.cardBorder,t=>this._setThemeColorField("border_color_light",t),()=>this._setThemeColorField("border_color_light",void 0))}
      </div>

      ${o?W`
            <div class="color-group">
              <div class="color-group-title">
                ${t?"Override globali YAML (applicati a entrambi i temi)":"Global YAML Overrides (both themes)"}
              </div>
              ${e.background_color?this._renderColorControl(t?"Sfondo globale (background_color)":"Global Background",e.background_color,At.pageBg,t=>this._setThemeColorField("background_color",t),()=>this._setThemeColorField("background_color",void 0)):W``}
              ${e.card_background_color?this._renderColorControl(t?"Sfondo riquadri globale":"Global Tile Background",e.card_background_color,At.cardBg,t=>this._setThemeColorField("card_background_color",t),()=>this._setThemeColorField("card_background_color",void 0)):W``}
              ${e.border_color?this._renderColorControl(t?"Bordi globali":"Global Border",e.border_color,At.cardBorder,t=>this._setThemeColorField("border_color",t),()=>this._setThemeColorField("border_color",void 0)):W``}
            </div>
          `:W``}

      <div class="section-actions">
        <button
          type="button"
          class="btn-secondary"
          ?disabled=${!r}
          @click=${()=>this._resetAllThemeColors()}
        >
          ${t?"↺ Ripristina tutti gli sfondi/bordi default":"↺ Reset All Background & Border Colors"}
        </button>
      </div>
    `}_renderNodesColorsBlock(){const t=this._isItalian(),e=jt(this._config),o="light"===e.theme||"auto"===e.theme&&!1===this.hass?.themes?.darkMode?Mt:At;return W`
      <div class="color-group">
        <div class="color-group-title">
          ${t?"Colori nodi (con reset singolo)":"Node Colors (individual reset)"}
        </div>
        ${this._renderColorControl(t?"Solare":"Solar",e.nodes.pv.color,o.pv,t=>this._setNodeColor("pv","color",t),()=>this._setNodeColor("pv","color",void 0))}
        ${this._renderColorControl(t?"Perdite":"Losses",e.nodes.losses.color,o.losses,t=>this._setNodeColor("losses","color",t),()=>this._setNodeColor("losses","color",void 0))}
        ${this._renderColorControl(t?"Rete (Prelievo)":"Grid (Import)",e.nodes.grid.color,o.gridIn,t=>this._setNodeColor("grid","color",t),()=>this._setNodeColor("grid","color",void 0))}
        ${this._renderColorControl(t?"Rete (Immissione)":"Grid (Export)",e.nodes.grid.export_color,o.gridOut,t=>this._setNodeColor("grid","export_color",t),()=>this._setNodeColor("grid","export_color",void 0))}
        ${this._renderColorControl(t?"Casa":"Home",e.nodes.home.color,o.home,t=>this._setNodeColor("home","color",t),()=>this._setNodeColor("home","color",void 0))}
        ${this._renderColorControl(t?"Batteria (Carica)":"Battery (Charge)",e.nodes.battery.color,o.battChg,t=>this._setNodeColor("battery","color",t),()=>this._setNodeColor("battery","color",void 0))}
        ${this._renderColorControl(t?"Batteria (Scarica)":"Battery (Discharge)",e.nodes.battery.discharge_color,o.battDis,t=>this._setNodeColor("battery","discharge_color",t),()=>this._setNodeColor("battery","discharge_color",void 0))}
      </div>
    `}_renderHaSection(t,e,o){return W`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${e}
        .computeLabel=${this._computeLabel}
        @value-changed=${t=>{t.stopPropagation(),t.detail?.value&&o(t.detail.value)}}
      ></ha-form>
    `}_renderFallbackEditor(){const t=this._isItalian(),e=this._mainEntitiesData(),o=this._extraLoadData(0),r=this._extraLoadData(1),i=this._appearanceData();return W`
      <div class="sections">
        <details class="section" open>
          <summary>${t?"1. Entità principali":"1. Core Entities"}</summary>
          <div class="section-body fallback-form">
            ${["pv_power","grid_power","battery_soc","battery_power","battery_autonomy","load_power","inverter_losses"].map(t=>W`
                <label class="field">
                  <span>${this._computeLabel({name:t})}</span>
                  <input
                    type="text"
                    .value=${e[t]??""}
                    placeholder="sensor.example"
                    @change=${o=>this._onMainEntitiesChanged({...e,[t]:o.target.value})}
                  />
                </label>
              `)}
            <div class="row-2">
              <label class="field">
                <span>${this._computeLabel({name:"battery_width"})}</span>
                <select
                  .value=${e.battery_width??"168"}
                  @change=${t=>this._onMainEntitiesChanged({...e,battery_width:t.target.value})}
                >
                  <option value="168">${t?"Compatta (168px)":"Compact (168px)"}</option>
                  <option value="272">${t?"Centrata (272px)":"Centered (272px)"}</option>
                  <option value="354">${t?"Allineata SX (354px)":"Left-aligned (354px)"}</option>
                  <option value="452">${t?"Piena (452px)":"Full width (452px)"}</option>
                </select>
              </label>
              <label class="field">
                <span>${this._computeLabel({name:"battery_capacity_kwh"})}</span>
                <input
                  type="number"
                  min="0"
                  max="200"
                  step="0.5"
                  .value=${String(e.battery_capacity_kwh??0)}
                  @change=${t=>this._onMainEntitiesChanged({...e,battery_capacity_kwh:Number(t.target.value)||0})}
                />
              </label>
            </div>
          </div>
        </details>

        ${[0,1].map(e=>{const i=0===e?o:r,a=Ot(this._config?.individual?.[e]?.color);return W`
            <details class="section">
              <summary>
                ${t?`Carico Extra ${e+1}`:`Extra Load ${e+1}`}
                ${i.entity?W`<span class="summary-tag">${i.name}</span>`:W``}
              </summary>
              <div class="section-body fallback-form">
                <label class="field">
                  <span>${this._computeLabel({name:"entity"})}</span>
                  <input
                    type="text"
                    .value=${i.entity??""}
                    placeholder="sensor.wallbox_power"
                    @change=${t=>this._onExtraLoadChanged(e,{...i,entity:t.target.value})}
                  />
                </label>
                <div class="row-2">
                  <label class="field">
                    <span>${this._computeLabel({name:"name"})}</span>
                    <input
                      type="text"
                      .value=${i.name??""}
                      @change=${t=>this._onExtraLoadChanged(e,{...i,name:t.target.value})}
                    />
                  </label>
                  <label class="field">
                    <span>${this._computeLabel({name:"icon"})}</span>
                    <input
                      type="text"
                      .value=${i.icon??""}
                      placeholder="mdi:car-electric"
                      @change=${t=>this._onExtraLoadChanged(e,{...i,icon:t.target.value})}
                    />
                  </label>
                </div>
                ${this._renderColorControl(t?"Colore accento":"Accent Color",a,$t[e].color,t=>this._setExtraLoadColor(e,t),()=>this._setExtraLoadColor(e,void 0))}
              </div>
            </details>
          `})}

        <details class="section">
          <summary>${t?"Aspetto, Tema e Colori":"Appearance, Theme & Colors"}</summary>
          <div class="section-body fallback-form">
            <label class="field">
              <span>${this._computeLabel({name:"theme"})}</span>
              <select
                .value=${i.theme??"auto"}
                @change=${t=>this._onAppearanceChanged({...i,theme:t.target.value})}
              >
                <option value="auto">auto</option>
                <option value="dark">dark</option>
                <option value="light">light</option>
              </select>
            </label>
            <label class="field">
              <span>${this._computeLabel({name:"language"})}</span>
              <select
                .value=${i.language??"it"}
                @change=${t=>this._onAppearanceChanged({...i,language:t.target.value})}
              >
                <option value="it">Italiano</option>
                <option value="en">English</option>
              </select>
            </label>
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `}render(){if(!this._config)return W``;if(!this._hasHaForm||!this.hass)return this._renderFallbackEditor();const t=this._isItalian(),e=Boolean(this._config.individual?.[0]?.entity),o=Boolean(this._config.individual?.[1]?.entity);return W`
      <div class="sections">
        <details class="section" open>
          <summary>${t?"1. Entità principali e nodi attivi":"1. Core Entities & Nodes"}</summary>
          <div class="section-body">
            ${this._renderHaSection(this._mainEntitiesData(),this._mainEntitiesSchema(),t=>this._onMainEntitiesChanged(t))}
          </div>
        </details>

        ${[0,1].map(r=>{const i=0===r?e:o,a=Ot(this._config?.individual?.[r]?.color),s=$t[r].color;return W`
            <details class="section">
              <summary>
                ${0===r?t?"2. Carico Extra 1 (es. Auto / Wallbox)":"2. Extra Load 1 (e.g. EV Charger)":t?"3. Carico Extra 2 (es. Pompa di Calore)":"3. Extra Load 2 (e.g. Heat Pump)"}
                ${i?W`<span class="summary-tag">${this._config?.individual?.[r]?.name||"ON"}</span>`:W``}
              </summary>
              <div class="section-body">
                ${this._renderHaSection(this._extraLoadData(r),this._extraLoadSchema(),t=>this._onExtraLoadChanged(r,t))}
                ${this._renderColorControl(t?"Colore accento carico":"Load Accent Color",a,s,t=>this._setExtraLoadColor(r,t),()=>this._setExtraLoadColor(r,void 0))}
                ${this._config?.individual?.[r]?W`
                      <div class="section-actions">
                        <button
                          type="button"
                          class="btn-secondary"
                          @click=${()=>this._clearExtraLoad(r)}
                        >
                          ${t?`Rimuovi Carico Extra ${r+1}`:`Remove Extra Load ${r+1}`}
                        </button>
                      </div>
                    `:W``}
              </div>
            </details>
          `})}

        <details class="section">
          <summary>
            ${t?"4. Personalizzazione Nodi (Titoli, Icone, Colori)":"4. Node Customization (Titles, Icons, Colors)"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._nodesData(),this._nodesSchema(),t=>this._onNodesChanged(t))}
            ${this._renderNodesColorsBlock()}
            <div class="section-actions">
              <button
                type="button"
                class="btn-secondary"
                ?disabled=${!this._config.nodes}
                @click=${()=>this._resetNodes()}
              >
                ${t?"↺ Ripristina tutti i nodi predefiniti":"↺ Reset All Nodes to Default"}
              </button>
            </div>
          </div>
        </details>

        <details class="section">
          <summary>
            ${t?"5. Flussi, Soglie, Segni e Unità":"5. Flows, Thresholds & Units"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._flowsData(),this._flowsSchema(),t=>this._onFlowsChanged(t))}
          </div>
        </details>

        <details class="section">
          <summary>
            ${t?"6. Aspetto, Tema e Colori":"6. Appearance, Theme & Colors"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._appearanceData(),this._appearanceSchema(),t=>this._onAppearanceChanged(t))}
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `}};le.styles=s`
    :host {
      display: block;
    }

    .sections {
      display: grid;
      gap: 10px;
    }

    .section {
      border: 1px solid var(--divider-color, #334155);
      border-radius: 10px;
      overflow: hidden;
      background: var(--card-background-color, transparent);
    }

    .section summary {
      cursor: pointer;
      padding: 12px 14px;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      user-select: none;
      list-style: none;
    }

    .section summary::-webkit-details-marker {
      display: none;
    }

    .section summary::after {
      content: '▾';
      font-size: 12px;
      opacity: 0.7;
      transition: transform 120ms ease;
    }

    .section:not([open]) summary::after {
      transform: rotate(-90deg);
    }

    .summary-tag {
      margin-left: auto;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.16);
      color: var(--primary-color, #38bdf8);
    }

    .section-body {
      padding: 4px 14px 14px;
      display: grid;
      gap: 12px;
    }

    ha-form {
      display: block;
      width: 100%;
    }

    .color-group {
      border: 1px solid var(--divider-color, rgba(148, 163, 184, 0.24));
      border-radius: 8px;
      padding: 10px 12px;
      display: grid;
      gap: 8px;
    }

    .color-group-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color, #94a3b8);
      letter-spacing: 0.02em;
    }

    .color-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 4px 0;
    }

    .color-meta {
      display: grid;
      gap: 2px;
    }

    .color-label {
      font-size: 13px;
      font-weight: 500;
    }

    .color-hex {
      font-family: monospace;
      font-size: 11px;
      color: var(--secondary-text-color, #94a3b8);
    }

    .color-hex.is-custom {
      color: var(--primary-color, #38bdf8);
      font-weight: 600;
    }

    .color-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .color-picker {
      width: 40px;
      height: 28px;
      padding: 1px 2px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      cursor: pointer;
    }

    .btn-reset {
      padding: 4px 9px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-reset:hover:not(:disabled) {
      border-color: var(--primary-color, #38bdf8);
      color: var(--primary-color, #38bdf8);
    }

    .btn-reset:disabled {
      opacity: 0.38;
      cursor: default;
    }

    .section-actions {
      display: flex;
      justify-content: flex-end;
    }

    .btn-secondary {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }

    .btn-secondary:hover:not(:disabled) {
      border-color: var(--primary-color, #38bdf8);
    }

    .btn-secondary:disabled {
      opacity: 0.4;
      cursor: default;
    }

    .fallback-form {
      display: grid;
      gap: 10px;
    }

    .row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .field {
      display: grid;
      gap: 4px;
      font-size: 12px;
    }

    .field input,
    .field select {
      padding: 7px 9px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
    }
  `,t([pt({attribute:!1})],le.prototype,"hass",void 0),t([ut()],le.prototype,"_config",void 0),t([ut()],le.prototype,"_hasHaForm",void 0),le=t([ht(bt)],le);const de={"mdi:solar-power":"M4,2H6V5H4V2M1,7H3V9H1V7M9,7H7V9H9V7M4.5,6A2.5,2.5 0 0,0 2,8.5A2.5,2.5 0 0,0 4.5,11A2.5,2.5 0 0,0 7,8.5A2.5,2.5 0 0,0 4.5,6M1.5,13L3,11.5L1.6,10.1L0.2,11.6L1.5,13M7.4,13L8.8,11.6L7.4,10.2L6,11.6L7.4,13M10.7,4L9.3,2.6L7.9,4L9.3,5.4L10.7,4M2,13.5H13.1L15,17H0.1L2,13.5M14.1,12H22L19.4,22H16.6L14.1,12M15.4,18H20.6L21.1,20H14.9L15.4,18M14.7,14H21.3L21.7,16H14.3L14.7,14Z","mdi:sine-wave":"M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20,12.07 20,12H22C22,12.37 21.94,21 16.5,21Z","mdi:transmission-tower":"M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H9.38L8.08,15H4.1L2.82,17.55L4.61,18.44L5.34,17H7.55L6.25,22H8.31L8.55,21.11L12,18.21L15.45,21.1L15.69,22H17.75L16.45,17H18.67L19.4,18.45L21.18,17.56L19.9,15H15.92L14.62,10H17.38L18.11,11.45L19.89,10.56L18.62,8M10.17,10H13.83L14.23,11.5L12,13.57L9.77,11.5L10.17,10M9.33,13.34L11.2,15H8.9L9.33,13.34M12.8,15L14.67,13.34L15.1,15H12.8M11,17L9,18.68L9.45,17H11M14.55,17L15,18.68L13,17H14.55Z","mdi:home":"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z","mdi:battery-high":"M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4M15,16H9V19H15V16M15,7H9V10H15V7M15,11.5H9V14.5H15V11.5Z","mdi:arrow-right":"M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z","mdi:arrow-left":"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z","mdi:car-electric":"M18.92,6.01C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.29,5.42 5.08,6.01L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6.01M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M5,11L6.5,6.5H17.5L19,11H5M11.5,12L9,15.5H11.5V18L14,14.5H11.5V12Z","mdi:ev-station":"M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z","mdi:heat-pump":"M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M11.15,7.38C10.17,7.91 9.5,8.95 9.5,10.12C9.5,10.8 10.22,11.23 10.76,10.86C11.13,10.61 11.54,10.42 11.98,10.33C12.31,10.26 12.6,10.07 12.77,9.79C13.06,9.31 12.92,8.68 12.45,8.38C12.06,8.14 11.6,7.95 11.15,7.38M15.83,11.15C15.3,10.17 14.26,9.5 13.09,9.5C12.41,9.5 11.98,10.22 12.35,10.76C12.6,11.13 12.79,11.54 12.88,11.98C12.95,12.31 13.14,12.6 13.42,12.77C13.9,13.06 14.53,12.92 14.83,12.45C15.07,12.06 15.26,11.6 15.83,11.15M12.85,16.62C13.83,16.09 14.5,15.05 14.5,13.88C14.5,13.2 13.78,12.77 13.24,13.14C12.87,13.39 12.46,13.58 12.02,13.67C11.69,13.74 11.4,13.93 11.23,14.21C10.94,14.69 11.08,15.32 11.55,15.62C11.94,15.86 12.4,16.05 12.85,16.62M8.17,12.85C8.7,13.83 9.74,14.5 10.91,14.5C11.59,14.5 12.02,13.78 11.65,13.24C11.4,12.87 11.21,12.46 11.12,12.02C11.05,11.69 10.86,11.4 10.58,11.23C10.1,10.94 9.47,11.08 9.17,11.55C8.93,11.94 8.74,12.4 8.17,12.85Z","mdi:air-conditioner":"M6,10H18V12H6V10M20,3H4A2,2 0 0,0 2,5V13A2,2 0 0,0 4,15H20A2,2 0 0,0 22,13V5A2,2 0 0,0 20,3M20,13H4V5H20V13M12,17V21M8,17L6.5,20.5M16,17L17.5,20.5","mdi:water-boiler":"M8,2H16A3,3 0 0,1 19,5V17A3,3 0 0,1 16,20H14V22H12V20H10V22H8V20A3,3 0 0,1 5,17V5A3,3 0 0,1 8,2M8,4A1,1 0 0,0 7,5V17A1,1 0 0,0 8,18H16A1,1 0 0,0 17,17V5A1,1 0 0,0 16,4H8M12,7C13.66,9.5 14.5,11 14.5,12.5A2.5,2.5 0 0,1 12,15A2.5,2.5 0 0,1 9.5,12.5C9.5,11 10.34,9.5 12,7Z","mdi:flash":"M7,2V13H10V22L17,10H13L17,2H7Z","mdi:power-plug":"M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z","mdi:washing-machine":"M14.83,12.17A4,4 0 0,1 9.17,17.83L14.83,12.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,9A6,6 0 0,0 6,15A6,6 0 0,0 12,21A6,6 0 0,0 18,15A6,6 0 0,0 12,9Z","mdi:pool":"M2,15C3.67,15 4.5,16 5.5,16C6.5,16 7.33,15 9,15C10.67,15 11.5,16 12.5,16C13.5,16 14.33,15 16,15C17.67,15 18.5,16 19.5,16C20.5,16 21.33,15 23,15V17C21.33,17 20.5,18 19.5,18C18.5,18 17.67,17 16,17C14.33,17 13.5,18 12.5,18C11.5,18 10.67,17 9,17C7.33,17 6.5,18 5.5,18C4.5,18 3.67,17 2,17V15M2,19C3.67,19 4.5,20 5.5,20C6.5,20 7.33,19 9,19C10.67,19 11.5,20 12.5,20C13.5,20 14.33,19 16,19C17.67,19 18.5,20 19.5,20C20.5,20 21.33,19 23,19V21C21.33,21 20.5,22 19.5,22C18.5,22 17.67,21 16,21C14.33,21 13.5,22 12.5,22C11.5,22 10.67,21 9,21C7.33,21 6.5,22 5.5,22C4.5,22 3.67,21 2,21V19M8,13V5A3,3 0 0,1 11,2H13V4H11A1,1 0 0,0 10,5V6H14V8H10V10H14V12H10V13H8Z","mdi:radiator":"M6,6V18H8V6H6M10,6V18H12V6H10M14,6V18H16V6H14M18,6V18H20V6H18M4,4V20H2V4H4M22,4V20H20V19H21V5H20V4H22Z"};function ce(t,e,o,r,i){const a=de[t];if(a){return j`
      <g transform=${`translate(${e}, ${o}) scale(${(r/24).toFixed(4)})`} pointer-events="none">
        <path d=${a} fill=${i} />
      </g>
    `}if("undefined"!=typeof customElements&&"function"==typeof customElements.get&&customElements.get("ha-icon")&&t.includes(":"))return j`
      <foreignObject x=${e} y=${o} width=${r} height=${r} style="overflow:visible;pointer-events:none;">
        <ha-icon
          .icon=${t}
          style=${`display:flex;align-items:center;justify-content:center;width:${r}px;height:${r}px;--mdc-icon-size:${r}px;color:${i};`}
        ></ha-icon>
      </foreignObject>
    `;return j`
    <g transform=${`translate(${e}, ${o}) scale(${(r/24).toFixed(4)})`} pointer-events="none">
      <path d=${de["mdi:flash"]} fill=${i} />
    </g>
  `}var he;let _e=he=class extends dt{constructor(){super(...arguments),this._instanceId=he._nextInstanceId++,this._normalizedConfig=jt(void 0),this._prefersDark=!0,this._phases={pv_home:.65,pv_grid:.72,pv_batt:.5,grid_home:.3,grid_batt:.35,batt_home:.7,home_losses:.5,home_extra_0:.45,home_extra_1:.55},this._pillElements=new Map,this._latestFlow=oe(void 0,this._normalizedConfig,Qt(void 0,this._normalizedConfig,!0)),this._latestSegments=[],this._rafId=null,this._lastFrameMs=null,this._colorSchemeQuery=null,this._handleMediaChange=t=>{this._prefersDark=t.matches},this._handleVisibilityChange=()=>{document.hidden?this._stopAnimationLoop():(this._lastFrameMs=null,this._syncAnimationLoop())},this._onFrame=t=>{if(this._rafId=null,!this.isConnected||!this._normalizedConfig.animate_dots||document.hidden)return;const e=null===this._lastFrameMs?0:Math.min(.1,Math.max(0,(t-this._lastFrameMs)/1e3));this._lastFrameMs=t;let o=!1;const r=this._normalizedConfig.flow_speed;for(const t of this._latestSegments){const i=this._latestFlow.activeTracks[t.key],a=this._latestFlow.flows[t.key];this._phases[t.key]=ie(this._phases[t.key],i,a,t,e,r),i&&(o=!0)}this._applyPillsToDom(),o?this._rafId=requestAnimationFrame(this._onFrame):this._lastFrameMs=null}}static getConfigElement(){return document.createElement(bt)}static getStubConfig(){return{entities:{pv_power:"",grid_power:"",battery_soc:"",battery_power:"",battery_autonomy:"",load_power:"",inverter_losses:""},theme:"auto"}}setConfig(t){if(!t||"object"!=typeof t)throw new Error("Invalid card configuration");this._normalizedConfig=jt(t)}getCardSize(){return this._normalizedConfig.show_battery||0!==this._latestFlow.extraLoads.length?this._latestFlow.extraLoads.length>0&&this._normalizedConfig.show_battery?9:7:5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto",min_rows:this._latestFlow.extraLoads.length>0&&this._normalizedConfig.show_battery?6:4}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof window&&"function"==typeof window.matchMedia&&(this._colorSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this._prefersDark=this._colorSchemeQuery.matches,this._colorSchemeQuery.addEventListener("change",this._handleMediaChange)),"undefined"!=typeof document&&document.addEventListener("visibilitychange",this._handleVisibilityChange),this._syncAnimationLoop()}disconnectedCallback(){this._stopAnimationLoop(),this._colorSchemeQuery&&(this._colorSchemeQuery.removeEventListener("change",this._handleMediaChange),this._colorSchemeQuery=null),"undefined"!=typeof document&&document.removeEventListener("visibilitychange",this._handleVisibilityChange),super.disconnectedCallback()}updated(t){super.updated(t),this._cachePillElements(),this._applyPillsToDom(),this._syncAnimationLoop()}_cachePillElements(){this._pillElements.clear();for(const t of this._latestSegments){const e=this.renderRoot.querySelector(`[data-pill="${t.key}"]`);e&&this._pillElements.set(t.key,e)}}_hasActiveFlow(){return this._latestSegments.some(t=>this._latestFlow.activeTracks[t.key])}_syncAnimationLoop(){this.isConnected&&this._normalizedConfig.animate_dots&&this._hasActiveFlow()&&("undefined"==typeof document||!document.hidden)?null===this._rafId&&"function"==typeof requestAnimationFrame&&(this._lastFrameMs=null,this._rafId=requestAnimationFrame(this._onFrame)):this._stopAnimationLoop()}_stopAnimationLoop(){null!==this._rafId&&"function"==typeof cancelAnimationFrame&&cancelAnimationFrame(this._rafId),this._rafId=null,this._lastFrameMs=null}_applyPillsToDom(){for(const t of this._latestSegments){const e=this._pillElements.get(t.key);if(!e)continue;if(!this._latestFlow.activeTracks[t.key]){e.style.display="none";continue}const o=ae(t,this._phases[t.key]);e.style.display="",e.setAttribute("x",o.x.toFixed(2)),e.setAttribute("y",o.y.toFixed(2)),e.setAttribute("width",String(o.width)),e.setAttribute("height",String(o.height))}}_openMoreInfo(t,e){t&&(e?.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}})))}_handleNodeKeydown(t,e){t&&("Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._openMoreInfo(t,e)))}_nodeEntityId(t){const e=this._normalizedConfig.entities;switch(t){case"pv":return e.pv_power;case"losses":return e.inverter_losses;case"grid":return e.grid_power;case"home":return e.load_power;case"battery":return e.battery_power||e.battery_soc}}_valueFontSize(t,e=24){return t.length>=9?e-5:t.length>=8?e-3:t.length>=7?e-2:e}_titleFontSize(t,e){return t.length>14&&e<130||t.length>11&&e<100?10:11.5}_polylinePath(t){const e=t.points;if(e.length<=2||!t.rounded)return e.map((t,e)=>`${0===e?"M":"L"} ${t.x} ${t.y}`).join(" ");const o=[`M ${e[0].x} ${e[0].y}`];for(let t=1;t<e.length-1;t++){const r=e[t-1],i=e[t],a=e[t+1],s=Math.hypot(i.x-r.x,i.y-r.y),n=Math.hypot(a.x-i.x,a.y-i.y),l=Math.sign(i.x-r.x),d=Math.sign(i.y-r.y),c=Math.sign(a.x-i.x),h=Math.sign(a.y-i.y),_=Math.min(8,s/2,n/2);o.push(`L ${i.x-l*_} ${i.y-d*_}`),o.push(`Q ${i.x} ${i.y} ${i.x+c*_} ${i.y+h*_}`)}const r=e[e.length-1];return o.push(`L ${r.x} ${r.y}`),o.join(" ")}_renderPvCard(t,e){if(!this._normalizedConfig.show_solar)return j``;const o=wt,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("pv"),a=Boolean(i),s=e.pvActive,n=this._normalizedConfig.nodes.pv,l=n.name||("it"===this._normalizedConfig.language?"SOLARE":"SOLAR"),d=n.icon||"mdi:solar-power";return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${l}: ${e.solarLabel}`}
        @click=${a?t=>this._openMoreInfo(i,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(i,t):void 0}
      >
        <title>${`${l}: ${e.solarLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${t.cardBg}
          stroke=${s?t.pv:t.cardBorder}
          stroke-width=${s?2:1}
        />
        ${ce(d,o.x+14,o.y+12,20,s?t.pv:t.textMuted)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${t.textMuted}
          font-size=${this._titleFontSize(l,o.width-48)}
          dominant-baseline="central"
        >${l}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${o.y+56}
          fill=${s?t.textPrimary:t.textMuted}
          font-size=${this._valueFontSize(e.solarLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.solarLabel}</text>
        <rect
          x=${o.x+20}
          y=${o.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?t.pv:t.barTrack}
        />
      </g>
    `}_renderLossesCard(t,e){if(!this._normalizedConfig.show_losses)return j``;const o=xt,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("losses"),a=Boolean(i),s=e.lossesActive,n=this._normalizedConfig.nodes.losses,l=n.name||("it"===this._normalizedConfig.language?"PERDITE":"LOSSES"),d=n.icon||"mdi:sine-wave";return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${l}: ${e.lossesLabel}`}
        @click=${a?t=>this._openMoreInfo(i,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(i,t):void 0}
      >
        <title>${`${l}: ${e.lossesLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${t.cardBg}
          stroke=${t.cardBorder}
          stroke-width="1"
        />
        ${ce(d,o.x+14,o.y+12,20,t.losses)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${t.textMuted}
          font-size=${this._titleFontSize(l,o.width-48)}
          dominant-baseline="central"
        >${l}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${o.y+56}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.lossesLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.lossesLabel}</text>
        <rect
          x=${o.x+20}
          y=${o.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?t.losses:t.barTrack}
        />
      </g>
    `}_renderGridCard(t,e){const o=vt,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("grid"),a=Boolean(i),s=this._normalizedConfig.nodes.grid,n=s.name||("it"===this._normalizedConfig.language?"RETE":"GRID"),l=s.icon||"mdi:transmission-tower",d="import"===e.gridMode?t.gridIn:"export"===e.gridMode?t.gridOut:t.cardBorder,c="idle"===e.gridMode?1:2,h="export"===e.gridMode?t.gridOut:t.gridIn,_="import"===e.gridMode?t.pillInBg:"export"===e.gridMode?t.pillOutBg:t.pillIdleBg,m="import"===e.gridMode?t.gridIn:"export"===e.gridMode?t.gridOut:t.textMuted,p=o.x+(o.width-98)/2,u=o.y+74,g=this._normalizedConfig.show_status_pills;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${n}: ${e.gridLabel} (${e.gridPillLabel})`}
        @click=${a?t=>this._openMoreInfo(i,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(i,t):void 0}
      >
        <title>${`${n}: ${e.gridLabel} (${e.gridPillLabel})`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${t.cardBg}
          stroke=${d}
          stroke-width=${c}
        />
        ${ce(l,o.x+14,o.y+12,20,h)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${t.textMuted}
          font-size=${this._titleFontSize(n,o.width-48)}
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${g?o.y+52:o.y+58}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.gridLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.gridLabel}</text>
        ${g?j`
              <rect
                x=${p}
                y=${u}
                width=${98}
                height=${21}
                rx="10.5"
                fill=${_}
              />
              ${"import"===e.gridMode?ce("mdi:arrow-right",p+9,u+3.5,14,m):"export"===e.gridMode?ce("mdi:arrow-left",p+9,u+3.5,14,m):j``}
              <text
                class="pill-label"
                x=${"idle"===e.gridMode?p+49:p+57}
                y=${u+10.5+.5}
                fill=${m}
                font-size="10.5"
                text-anchor="middle"
                dominant-baseline="central"
              >${e.gridPillLabel}</text>
            `:j``}
      </g>
    `}_renderHomeCard(t,e){const o=Ct,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("home"),a=Boolean(i),s=this._normalizedConfig.nodes.home,n=s.name||("it"===this._normalizedConfig.language?"CASA":"HOME"),l=s.icon||"mdi:home",d=o.x+16,c=o.y+82,h=this._normalizedConfig.show_home_mix_bar;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${n}: ${e.homeLabel}`}
        @click=${a?t=>this._openMoreInfo(i,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(i,t):void 0}
      >
        <title>${`${n}: ${e.homeLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${t.cardBg}
          stroke=${t.home}
          stroke-width="2"
        />
        ${ce(l,o.x+14,o.y+12,20,t.home)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${t.textMuted}
          font-size=${this._titleFontSize(n,o.width-48)}
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${h?o.y+52:o.y+58}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.homeLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.homeLabel}</text>
        ${h?j`
              <rect
                x=${d}
                y=${c}
                width=${ft}
                height="8"
                rx="4"
                fill=${t.barTrack}
              />
              ${e.homeMixSegments.map(t=>j`
                  <rect
                    x=${d+t.x}
                    y=${c}
                    width=${t.width}
                    height="8"
                    rx="3"
                    fill=${t.color}
                  />
                `)}
            `:j``}
      </g>
    `}_forecastMainFontSize(t,e){return t.length>=11?e-5:t.length>=8?e-3:e}_compactBatteryFontSize(t,e){return t.length>=9?e-3:t.length>=8?e-1.5:e}_resolveBatteryVisuals(t,e){const o=this._normalizedConfig.nodes.battery,r="charge"===e.batteryMode,i="discharge"===e.batteryMode,a=i&&e.batteryLow&&!o.discharge_color;return r?{isCharge:r,borderColor:t.battChg,borderWidth:2,iconColor:t.battChg,pillBg:t.pillChgBg,pillFg:t.battChgText,powerColor:t.battChgPower,subColor:t.battChgText,barColor:t.battChg,battTop:o.color?t.battChg:t.isLight?"#10B981":"#34D399",battBot:o.color?Ut(t.battChg,"#000000",.35):t.isLight?"#047857":"#0F766E",battShell:o.color?t.battChg:t.isLight?"#10B981":"#2DD4BF"}:a?{isCharge:!1,borderColor:t.battLow,borderWidth:2,iconColor:t.battLow,pillBg:t.pillLowBg,pillFg:t.battLowText,powerColor:t.battLowText,subColor:t.battLowText,barColor:t.battLow,battTop:t.isLight?"#F59E0B":"#FFB300",battBot:"#B45309",battShell:t.battLow}:i?{isCharge:!1,borderColor:t.battDis,borderWidth:2,iconColor:t.battDis,pillBg:t.pillDisBg,pillFg:t.battDis,powerColor:t.battDis,subColor:t.battDis,barColor:t.battDis,battTop:o.discharge_color?t.battDis:t.isLight?"#06B6D4":"#49D3D1",battBot:o.discharge_color?Ut(t.battDis,"#000000",.35):t.isLight?"#0E7490":"#16788A",battShell:t.battDis}:{isCharge:!1,borderColor:t.cardBorder,borderWidth:1,iconColor:t.textMuted,pillBg:t.pillIdleBg,pillFg:t.textMuted,powerColor:t.textMuted,subColor:t.textMuted,barColor:t.battIdleBar,battTop:e.batteryLow?t.isLight?"#F59E0B":"#FFB300":t.isLight?"#0284C7":"#38BDF8",battBot:e.batteryLow?"#B45309":t.isLight?"#0369A1":"#164E63",battShell:t.isLight?"#94A3B8":"#4A5B6E"}}_renderBatteryCard(t,e){if(!this._normalizedConfig.show_battery)return j``;const o=this._normalizedConfig.battery_width,r=function(t=168,e=20){return{...kt[t]??kt[168],radius:Math.min(32,e+2)}}(o,this._normalizedConfig.card_radius),i=this._normalizedConfig.entities,a=i.battery_soc||i.battery_power,s=i.battery_power||i.battery_soc,n=i.battery_autonomy||s||a,l=s||a,d=Boolean(l),c=this._normalizedConfig.nodes.battery,h=this._resolveBatteryVisuals(t,e),_=this._normalizedConfig.show_status_pills,m=e.batterySocPercent??0;if(168===o){const o=c.icon||"mdi:battery-high",i=this._normalizedConfig.show_battery_bar,n=Math.max(54,7*e.batteryStateLabel.length+20),p=20,u=r.x+r.width-14-n,g=r.y+11,b=140,y=m>0?Math.max(8,Math.round(b*m/100)):0;return j`
        <g
          class=${d?"card-group clickable":"card-group"}
          role=${d?"button":"img"}
          tabindex=${d?"0":"-1"}
          aria-label=${`${c.name||"Battery"}: ${e.batterySocLabel}, ${e.batteryPowerLabel} (${e.batteryStateLabel})`}
          @click=${d?t=>this._openMoreInfo(l,t):void 0}
          @keydown=${d?t=>this._handleNodeKeydown(l,t):void 0}
        >
          <title>${`${c.name||"Battery"}: ${e.batterySocLabel} (${e.batteryPowerLabel})`}</title>
          <rect
            class="node-card"
            x=${r.x}
            y=${r.y}
            width=${r.width}
            height=${r.height}
            rx=${r.radius}
            fill=${t.cardBg}
            stroke=${h.borderColor}
            stroke-width=${h.borderWidth}
          />
          ${ce(o,r.x+14,r.y+11,20,h.iconColor)}
          ${c.name&&!_?j`
                <text
                  class="card-title"
                  x=${r.x+39}
                  y=${r.y+21}
                  fill=${t.textMuted}
                  font-size="11.5"
                  dominant-baseline="central"
                >${c.name}</text>
              `:j``}
          ${_?j`
                <rect
                  x=${u}
                  y=${g}
                  width=${n}
                  height=${p}
                  rx="10"
                  fill=${h.pillBg}
                />
                <text
                  class="pill-label"
                  x=${u+n/2}
                  y=${g+p/2+.5}
                  fill=${h.pillFg}
                  font-size="10"
                  text-anchor="middle"
                  dominant-baseline="central"
                >${e.batteryStateLabel}</text>
              `:j``}
          <text
            class=${a?"card-value clickable-text":"card-value"}
            x=${r.x+14}
            y=${i?r.y+56:r.y+62}
            fill=${t.textPrimary}
            font-size="25"
            text-anchor="start"
            dominant-baseline="central"
            @click=${a?t=>this._openMoreInfo(a,t):void 0}
          >${e.batterySocLabel}</text>
          <text
            class=${s?"card-value clickable-text":"card-value"}
            x=${r.x+r.width-14}
            y=${i?r.y+57:r.y+63}
            fill=${h.powerColor}
            font-size=${this._valueFontSize(e.batteryPowerLabel,18)}
            text-anchor="end"
            dominant-baseline="central"
            @click=${s?t=>this._openMoreInfo(s,t):void 0}
          >${e.batteryPowerLabel}</text>
          ${i?j`
                <rect
                  x=${r.x+14}
                  y=${r.y+84}
                  width=${b}
                  height="8"
                  rx="4"
                  fill=${t.barTrack}
                />
                ${y>0?j`
                      <rect
                        x=${r.x+14}
                        y=${r.y+84}
                        width=${y}
                        height="8"
                        rx="4"
                        fill=${h.barColor}
                      />
                    `:j``}
              `:j``}
        </g>
      `}const p=`apf-batt-clip-${this._instanceId}`,u=`apf-batt-grad-${this._instanceId}`,g=r.x+15,b=r.y+16,y=g+4,f=b+4,$=69,w=m>0?Math.max(6,Math.round($*m/100)):0,x=f+$-w,v=t.isLight?"#FFFFFF":"#0C1117",C=g+44+14,k=272===o?r.x+165:354===o?r.x+216:r.x+272,L=k+10,A=L+(r.x+r.width-12-L)/2,M="it"===this._normalizedConfig.language,S=(c.name||(M?"BATTERIA":"BATTERY")).toUpperCase(),B=272===o?(()=>{const o=Math.max(58,6.8*e.batteryStateLabel.length+18);return j`
              ${_?j`
                    <rect
                      x=${C}
                      y=${r.y+14}
                      width=${o}
                      height="19"
                      rx="9.5"
                      fill=${h.pillBg}
                    />
                    <text
                      class="pill-label"
                      x=${C+o/2}
                      y=${r.y+24}
                      fill=${h.pillFg}
                      font-size="9.5"
                      text-anchor="middle"
                      dominant-baseline="central"
                    >${e.batteryStateLabel}</text>
                  `:c.name?j`
                      <text
                        class="card-title"
                        x=${C}
                        y=${r.y+24}
                        fill=${t.textMuted}
                        font-size=${this._titleFontSize(S,k-C-8)}
                        dominant-baseline="central"
                      >${S}</text>
                    `:j``}
              <text
                class=${a?"card-value clickable-text":"card-value"}
                x=${C}
                y=${_||c.name?r.y+53:r.y+39}
                fill=${t.textPrimary}
                font-size="24"
                dominant-baseline="central"
                @click=${a?t=>this._openMoreInfo(a,t):void 0}
              >${e.batterySocLabel}</text>
              <text
                class=${s?"card-value clickable-text":"card-value"}
                x=${C}
                y=${_||c.name?r.y+81:r.y+71}
                fill=${h.powerColor}
                font-size=${this._compactBatteryFontSize(e.batteryPowerLabel,16)}
                dominant-baseline="central"
                @click=${s?t=>this._openMoreInfo(s,t):void 0}
              >${e.batteryPowerLabel}</text>
            `})():(()=>{const i=Math.max(62,6.8*e.batteryStateLabel.length+20),n=k-14-i,l=k-C-(_?i+20:14),d=354===o&&e.batterySocLabel.length>=4?25:27,c=354===o?this._compactBatteryFontSize(e.batteryPowerLabel,18):18;return j`
              <text
                class="card-title"
                x=${C}
                y=${r.y+23}
                fill=${t.textMuted}
                font-size=${this._titleFontSize(S,l)}
                dominant-baseline="central"
              >${S}</text>
              ${_?j`
                    <rect
                      x=${n}
                      y=${r.y+13}
                      width=${i}
                      height="20"
                      rx="10"
                      fill=${h.pillBg}
                    />
                    <text
                      class="pill-label"
                      x=${n+i/2}
                      y=${r.y+23.5}
                      fill=${h.pillFg}
                      font-size="10"
                      text-anchor="middle"
                      dominant-baseline="central"
                    >${e.batteryStateLabel}</text>
                  `:j``}
              <text
                class=${a?"card-value clickable-text":"card-value"}
                x=${C}
                y=${r.y+66}
                fill=${t.textPrimary}
                font-size=${d}
                dominant-baseline="central"
                @click=${a?t=>this._openMoreInfo(a,t):void 0}
              >${e.batterySocLabel}</text>
              <text
                class=${s?"card-value clickable-text":"card-value"}
                x=${k-14}
                y=${r.y+67}
                fill=${h.powerColor}
                font-size=${c}
                text-anchor="end"
                dominant-baseline="central"
                @click=${s?t=>this._openMoreInfo(s,t):void 0}
              >${e.batteryPowerLabel}</text>
            `})(),E=this._forecastMainFontSize(e.batteryForecastMain,272===o?19:21),F=272===o&&e.batteryForecastSub.length>=13?10.5:12;return j`
      <g
        class=${d?"card-group clickable":"card-group"}
        role=${d?"button":"img"}
        tabindex=${d?"0":"-1"}
        aria-label=${`${S}: ${e.batterySocLabel}, ${e.batteryPowerLabel}, ${e.batteryForecastTitle} ${e.batteryForecastMain}`}
        @click=${d?t=>this._openMoreInfo(l,t):void 0}
        @keydown=${d?t=>this._handleNodeKeydown(l,t):void 0}
      >
        <title>${`${S}: ${e.batterySocLabel} (${e.batteryPowerLabel}) — ${e.batteryForecastTitle}: ${e.batteryForecastMain}${e.batteryForecastSub?` (${e.batteryForecastSub})`:""}`}</title>
        <defs>
          <clipPath id=${p}>
            <rect x=${y} y=${f} width=${36} height=${$} rx="7" />
          </clipPath>
          <linearGradient id=${u} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color=${h.battTop} />
            <stop offset="100%" stop-color=${h.battBot} />
          </linearGradient>
        </defs>

        <rect
          class="node-card"
          x=${r.x}
          y=${r.y}
          width=${r.width}
          height=${r.height}
          rx=${r.radius}
          fill=${t.cardBg}
          stroke=${h.borderColor}
          stroke-width=${h.borderWidth}
        />

        <!-- Left: Stylized Vertical Battery with Ticks -->
        <rect x=${g+13} y=${b-3} width="18" height="4" rx="2" fill=${h.battShell} />
        <rect
          x=${g}
          y=${b}
          width=${44}
          height=${77}
          rx="10"
          fill=${t.wellBg}
          stroke=${h.battShell}
          stroke-width="2"
        />
        <g clip-path=${`url(#${p})`}>
          ${w>0?j`
                <rect
                  x=${y}
                  y=${x}
                  width=${36}
                  height=${w}
                  rx="5"
                  fill=${`url(#${u})`}
                />
              `:j``}
          <rect
            x=${y+3}
            y=${f+17.25}
            width=${30}
            height="1.5"
            fill=${v}
            opacity="0.45"
          />
          <rect
            x=${y+3}
            y=${f+34.5}
            width=${30}
            height="1.5"
            fill=${v}
            opacity="0.45"
          />
          <rect
            x=${y+3}
            y=${f+51.75}
            width=${30}
            height="1.5"
            fill=${v}
            opacity="0.45"
          />
          <rect
            x=${y+4}
            y=${f+6}
            width="3.5"
            height=${57}
            rx="1.75"
            fill="#FFFFFF"
            opacity=${t.isLight?"0.3":"0.15"}
          />
        </g>
        ${h.isCharge?j`
              <circle
                cx=${g+22}
                cy=${b+38.5}
                r="11"
                fill=${t.wellBg}
                fill-opacity="0.88"
                stroke=${h.battTop}
                stroke-width="1.4"
              />
              ${ce("mdi:flash",g+22-7,b+38.5-7,14,h.battTop)}
            `:j``}

        <!-- Middle: SOC + Power + Status -->
        ${B}

        <!-- Vertical Divider -->
        <rect x=${k} y=${r.y+16} width="1" height="74" fill=${t.cardBorder} />

        <!-- Right: Autonomy / Forecast -->
        <g
          class=${n?"clickable-text":""}
          @click=${n?t=>this._openMoreInfo(n,t):void 0}
        >
          <text
            class="card-title"
            x=${A}
            y=${r.y+24}
            fill=${t.textMuted}
            font-size="10"
            font-weight="700"
            letter-spacing="0.5"
            text-anchor="middle"
            dominant-baseline="central"
          >${e.batteryForecastTitle}</text>
          <text
            class="card-value"
            x=${A}
            y=${r.y+54}
            fill=${t.textPrimary}
            font-size=${E}
            text-anchor="middle"
            dominant-baseline="central"
          >${e.batteryForecastMain}</text>
          <text
            class="card-value"
            x=${A}
            y=${r.y+80}
            fill=${h.subColor}
            font-size=${F}
            font-weight="600"
            text-anchor="middle"
            dominant-baseline="central"
          >${e.batteryForecastSub}</text>
        </g>
      </g>
    `}_renderExtraCard(t,e,o){const r=t.config.entity,i=t.config.secondary_entity,a=Boolean(r),s=t.config.name.toUpperCase(),n=Boolean(t.badgeLabel),l=n?Math.min(76,Math.max(38,6.5*t.badgeLabel.length+14)):0,d=e.x+e.width-12-l,c=e.y+12,h=e.width-42-(n?l+8:12),_=e.width-32,m=e.x+16,p=e.y+85,u=null!==t.fillRatio&&t.fillRatio>0?Math.max(8,Math.round(_*t.fillRatio)):0;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${s}: ${t.valueLabel}`}
        @click=${a?t=>this._openMoreInfo(r,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(r,t):void 0}
      >
        <title>${`${s}: ${t.valueLabel}${n?` (${t.badgeLabel})`:""}`}</title>
        <rect
          class="node-card"
          x=${e.x}
          y=${e.y}
          width=${e.width}
          height=${e.height}
          rx=${e.radius}
          fill=${o.cardBg}
          stroke=${t.active?t.accentColor:o.cardBorder}
          stroke-width=${t.active?2:1}
        />
        ${ce(t.config.icon,e.x+14,e.y+12,20,t.active?t.accentColor:o.textMuted)}
        <text
          class="card-title"
          x=${e.x+39}
          y=${e.y+22.5}
          fill=${o.textMuted}
          font-size=${this._titleFontSize(s,h)}
          dominant-baseline="central"
        >${s}</text>
        ${n?j`
              <g
                class=${i?"clickable-text":""}
                @click=${i?t=>this._openMoreInfo(i,t):void 0}
              >
                <rect
                  x=${d}
                  y=${c}
                  width=${l}
                  height=${19}
                  rx="9.5"
                  fill=${t.active?t.pillBg:o.pillIdleBg}
                />
                <text
                  class="pill-label"
                  x=${d+l/2}
                  y=${c+9.5+.5}
                  fill=${t.active?t.pillText:o.textMuted}
                  font-size="10"
                  text-anchor="middle"
                  dominant-baseline="central"
                >${t.badgeLabel}</text>
              </g>
            `:j``}
        <text
          class="card-value"
          x=${e.x+e.width/2}
          y=${e.y+56}
          fill=${t.active?o.textPrimary:o.textMuted}
          font-size=${this._valueFontSize(t.valueLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${t.valueLabel}</text>
        <rect
          x=${m}
          y=${p}
          width=${_}
          height="5"
          rx="2.5"
          fill=${o.barTrack}
        />
        ${u>0?j`
              <rect
                x=${m}
                y=${p}
                width=${u}
                height="5"
                rx="2.5"
                fill=${t.accentColor}
              />
            `:j``}
      </g>
    `}_detectAutoDarkFallback(){if("undefined"!=typeof window&&"function"==typeof getComputedStyle&&this.isConnected){const t=getComputedStyle(this),e=t.getPropertyValue("--card-background-color").trim()||t.getPropertyValue("--primary-background-color").trim(),o=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);if(o){const t=Ot([Number(o[1]),Number(o[2]),Number(o[3])]);if(t)return Wt(t)<.35}else{const t=Ot(e);if(t)return Wt(t)<.35}}return this._prefersDark}render(){const t=this._normalizedConfig,e=Qt(this.hass,t,this._detectAutoDarkFallback()),o=oe(this.hass,t,e),r=function(t,e,o,r){const i=!t.nodes.battery.discharge_color&&"discharge"===r?.batteryMode&&Boolean(r.batteryLow),a={pv_home:{trackColor:e.pvTrack,pillColor:e.pv},pv_grid:{trackColor:e.gridOutTrack,pillColor:e.gridOut},pv_batt:{trackColor:e.battChgTrack,pillColor:e.battChg},grid_home:{trackColor:e.gridInTrack,pillColor:e.gridIn},grid_batt:{trackColor:e.gridBattTrack,pillColor:e.gridBattPill},batt_home:i?{trackColor:e.battLowTrack,pillColor:e.battLow}:{trackColor:e.battDisTrack,pillColor:e.battDis},home_losses:{trackColor:e.lossesTrack,pillColor:e.losses}},s=[],n=t=>{const e=Lt[t],o=a[t];s.push({...e,trackColor:o.trackColor,pillColor:o.pillColor})};t.show_solar&&(n("pv_home"),n("pv_grid")),t.show_solar&&t.show_battery&&n("pv_batt"),n("grid_home"),t.show_battery&&(n("grid_batt"),n("batt_home")),t.show_losses&&n("home_losses");const l=[],d=o.length;if(0===d)return{viewBoxHeight:t.show_battery?422:Ct.y+Ct.height+14,segments:s,extraBoxes:l};const c=t.show_battery?446:302,h=t.show_battery?566:422,_=Ct.y+Ct.height,m=t.show_battery&&452===t.battery_width;if(1===d){const e={x:156,y:c,width:168,height:106,radius:t.card_radius};l.push(e);const r=c-19,i=m?[{x:466,y:234},{x:474,y:234},{x:474,y:r},{x:240,y:r},{x:240,y:c}]:[{x:397,y:_},{x:397,y:r},{x:240,y:r},{x:240,y:c}];s.push({key:"home_extra_0",points:i,pillLong:18,pillShort:6,scale:700,initialPhase:.45,rounded:!0,trackColor:o[0].trackColor,pillColor:o[0].accentColor})}else{const e={x:14,y:c,width:216,height:106,radius:t.card_radius},r={x:250,y:c,width:216,height:106,radius:t.card_radius};l.push(e,r);const i=c-25,a=c-13;s.push({key:"home_extra_0",points:m?[{x:466,y:224},{x:473,y:224},{x:473,y:i},{x:122,y:i},{x:122,y:c}]:[{x:386,y:_},{x:386,y:i},{x:122,y:i},{x:122,y:c}],pillLong:18,pillShort:6,scale:700,initialPhase:.45,rounded:!0,trackColor:o[0].trackColor,pillColor:o[0].accentColor}),s.push({key:"home_extra_1",points:m?[{x:466,y:244},{x:476,y:244},{x:476,y:a},{x:358,y:a},{x:358,y:c}]:[{x:408,y:_},{x:408,y:a},{x:358,y:a},{x:358,y:c}],pillLong:18,pillShort:6,scale:700,initialPhase:.55,rounded:!0,trackColor:o[1].trackColor,pillColor:o[1].accentColor})}return{viewBoxHeight:h,segments:s,extraBoxes:l}}(t,e,o.extraLoads,o);this._latestFlow=o,this._latestSegments=r.segments;const i=function(t,e){if(t.transparent_background)return{background:"transparent",border:"none",divider:e.cardBorder,haCardBackgroundOverride:"transparent",haCardBorderOverride:"transparent"};const o=Boolean(e.isLight?t.background_color_light||t.background_color:t.background_color_dark||t.background_color),r=Boolean(e.isLight?t.border_color_light||t.border_color:t.border_color_dark||t.border_color),i="auto"===t.theme,a=i&&!o?`var(--ha-card-background, var(--card-background-color, ${e.pageBg}))`:e.pageBg,s=i&&!r?`var(--ha-card-border-color, var(--divider-color, ${e.cardBorder}))`:e.cardBorder;return{background:a,border:`1px solid ${s}`,divider:s,haCardBackgroundOverride:i&&!o?"":e.pageBg,haCardBorderOverride:i&&!r?"":e.cardBorder}}(t,e),a=[i.haCardBackgroundOverride?`--ha-card-background:${i.haCardBackgroundOverride}`:"",i.haCardBorderOverride?`--ha-card-border-color:${i.haCardBorderOverride}`:"",`--apf-bg:${i.background}`,`--apf-border:${i.border}`,`--apf-radius:${t.outer_radius}px`,`--apf-text:${e.textPrimary}`,`--apf-muted:${e.textMuted}`,`--apf-divider:${i.divider}`].filter(Boolean).join(";"),s=r.segments.filter(t=>!o.activeTracks[t.key]),n=r.segments.filter(t=>o.activeTracks[t.key]);return W`
      <ha-card
        style=${a}
        class=${t.transparent_background?"transparent":""}
      >
        ${t.title?W`<div class="card-header">${t.title}</div>`:W``}
        <div class="flow-container">
          ${o.isDemo?W`<span class="demo-badge">DEMO</span>`:W``}
          <svg
            class="flow-svg"
            viewBox=${`0 0 480 ${r.viewBoxHeight}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Solar Power Flow Graph"
          >
            <!-- Layer 1a: Inactive orthogonal tracks -->
            <g class="flow-tracks-idle" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${s.map(t=>j`
                  <path
                    d=${this._polylinePath(t)}
                    stroke=${e.trackIdle}
                    stroke-width="3"
                  />
                `)}
            </g>

            <!-- Layer 1b: Illuminated active tracks on top -->
            <g class="flow-tracks-active" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${n.map(t=>j`
                  <path
                    d=${this._polylinePath(t)}
                    stroke=${t.trackColor}
                    stroke-width="4"
                  />
                `)}
            </g>

            <!-- Layer 2: Moving flow pulse pills (6x18 / 18x6 / 6x16) -->
            <g class="flow-pills" pointer-events="none">
              ${r.segments.map(t=>{const e=o.activeTracks[t.key],r=ae(t,this._phases[t.key]);return j`
                  <rect
                    data-pill=${t.key}
                    x=${r.x.toFixed(2)}
                    y=${r.y.toFixed(2)}
                    width=${r.width}
                    height=${r.height}
                    rx="3"
                    fill=${t.pillColor}
                    style=${e?"":"display:none"}
                  />
                `})}
            </g>

            <!-- Layer 3: Rounded distance-readable node cards -->
            <g class="flow-cards">
              ${this._renderPvCard(e,o)}
              ${this._renderLossesCard(e,o)}
              ${this._renderGridCard(e,o)}
              ${this._renderHomeCard(e,o)}
              ${this._renderBatteryCard(e,o)}
              ${o.extraLoads.map((t,o)=>this._renderExtraCard(t,r.extraBoxes[o],e))}
            </g>
          </svg>
        </div>
      </ha-card>
    `}};_e._nextInstanceId=1,_e.styles=s`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      width: 100%;
      background: var(--apf-bg, #1c1c1c);
      border: var(--apf-border, 1px solid #363636);
      border-radius: var(--apf-radius, var(--ha-card-border-radius, 20px));
      overflow: hidden;
      color: var(--apf-text, #e1e1e1);
      position: relative;
      box-sizing: border-box;
    }

    ha-card.transparent {
      box-shadow: none;
    }

    .card-header {
      padding: 12px 16px 10px;
      font-size: 16px;
      font-weight: 600;
      color: var(--apf-text, #e1e1e1);
      border-bottom: 1px solid var(--apf-divider, #363636);
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      top: 12px;
      left: 14px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #9b9b9b);
      border: 1px solid var(--apf-divider, #363636);
      opacity: 0.85;
      pointer-events: none;
      z-index: 1;
    }

    .flow-svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: var(--ha-font-family-body, 'Roboto', system-ui, -apple-system, 'Segoe UI', sans-serif);
    }

    .card-title {
      font-weight: 600;
      letter-spacing: 0.04em;
      user-select: none;
      -webkit-user-select: none;
    }

    .card-value {
      font-weight: 700;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
    }

    .pill-label {
      font-weight: 700;
      letter-spacing: 0.03em;
      user-select: none;
      -webkit-user-select: none;
    }

    .card-group.clickable {
      cursor: pointer;
      outline: none;
    }

    .card-group.clickable .node-card {
      transition: filter 140ms ease;
    }

    .card-group.clickable:hover .node-card,
    .card-group.clickable:focus-visible .node-card {
      filter: drop-shadow(0 0 6px rgba(148, 163, 184, 0.32));
    }

    .clickable-text {
      cursor: pointer;
    }
  `,t([pt({attribute:!1})],_e.prototype,"hass",void 0),t([ut()],_e.prototype,"_normalizedConfig",void 0),t([ut()],_e.prototype,"_prefersDark",void 0),_e=he=t([ht(gt)],_e),"undefined"!=typeof window&&(window.customCards=window.customCards??[],window.customCards.some(t=>t.type===gt)||window.customCards.push({type:gt,name:"Another Power Flow Card",description:"Distance-readable ESP32-S3 LVGL rounded-card solar power flow diagram with customizable nodes and extra loads.",preview:!0,documentationURL:"https://github.com/emanuelebiondi/another-power-flow-card-ha"}),console.info("%c ANOTHER-POWER-FLOW-CARD-HA %c v2.2.0 ","color: #1C1C1C; background: #22D3EE; font-weight: 700; border-radius: 3px 0 0 3px;","color: #E1E1E1; background: #242424; font-weight: 600; border-radius: 0 3px 3px 0;"));export{_e as AnotherPowerFlowCardHa};
