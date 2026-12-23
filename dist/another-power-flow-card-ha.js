function t(t,e,i,r){var o,s=arguments.length,n=s<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,r);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(n=(s<3?o(n):s>3?o(e,i,n):o(e,i))||n);return s>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),o=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new s(i,t,r)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:c,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,_=globalThis,m=_.trustedTypes,g=m?m.emptyScript:"",f=_.reactiveElementPolyfillSupport,$=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!l(t,e),w={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);void 0!==r&&d(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const s=r?.call(this);o?.call(this,e),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...c(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,r)=>{if(i)t.adoptedStyleSheets=r.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of r){const r=document.createElement("style"),o=e.litNonce;void 0!==o&&r.setAttribute("nonce",o),r.textContent=i.cssText,t.appendChild(r)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,i);if(void 0!==r&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,r=i._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=i.getPropertyOptions(r),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=r;const s=o.fromAttribute(e,t.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(t,e,i,r=!1,o){if(void 0!==t){const s=this.constructor;if(!1===r&&(o=this[t]),i??=s.getPropertyOptions(t),!((i.hasChanged??b)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:o},s){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==o||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,i,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[$("elementProperties")]=new Map,v[$("finalized")]=new Map,f?.({ReactiveElement:v}),(_.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,k=t=>t,A=x.trustedTypes,C=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,L="?"+E,S=`<${L}>`,P=document,F=()=>P.createComment(""),H=t=>null===t||"object"!=typeof t&&"function"!=typeof t,B=Array.isArray,T="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,I=/-->/g,O=/>/g,z=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,N=/"/g,U=/^(?:script|style|textarea|title)$/i,V=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=V(1),j=V(2),G=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),Z=new WeakMap,K=P.createTreeWalker(P,129);function Q(t,e){if(!B(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,r=[];let o,s=2===e?"<svg>":3===e?"<math>":"",n=D;for(let e=0;e<i;e++){const i=t[e];let a,l,d=-1,h=0;for(;h<i.length&&(n.lastIndex=h,l=n.exec(i),null!==l);)h=n.lastIndex,n===D?"!--"===l[1]?n=I:void 0!==l[1]?n=O:void 0!==l[2]?(U.test(l[2])&&(o=RegExp("</"+l[2],"g")),n=z):void 0!==l[3]&&(n=z):n===z?">"===l[0]?(n=o??D,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?z:'"'===l[3]?N:R):n===N||n===R?n=z:n===I||n===O?n=D:(n=z,o=void 0);const c=n===z&&t[e+1].startsWith("/>")?" ":"";s+=n===D?i+S:d>=0?(r.push(a),i.slice(0,d)+M+i.slice(d)+E+c):i+E+(-2===d?e:c)}return[Q(t,s+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class X{constructor({strings:t,_$litType$:e},i){let r;this.parts=[];let o=0,s=0;const n=t.length-1,a=this.parts,[l,d]=J(t,e);if(this.el=X.createElement(l,i),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=K.nextNode())&&a.length<n;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(M)){const e=d[s++],i=r.getAttribute(t).split(E),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:i,ctor:"."===n[1]?rt:"?"===n[1]?ot:"@"===n[1]?st:it}),r.removeAttribute(t)}else t.startsWith(E)&&(a.push({type:6,index:o}),r.removeAttribute(t));if(U.test(r.tagName)){const t=r.textContent.split(E),e=t.length-1;if(e>0){r.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)r.append(t[i],F()),K.nextNode(),a.push({type:2,index:++o});r.append(t[e],F())}}}else if(8===r.nodeType)if(r.data===L)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=r.data.indexOf(E,t+1));)a.push({type:7,index:o}),t+=E.length-1}o++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function Y(t,e,i=t,r){if(e===G)return e;let o=void 0!==r?i._$Co?.[r]:i._$Cl;const s=H(e)?void 0:e._$litDirective$;return o?.constructor!==s&&(o?._$AO?.(!1),void 0===s?o=void 0:(o=new s(t),o._$AT(t,i,r)),void 0!==r?(i._$Co??=[])[r]=o:i._$Cl=o),void 0!==o&&(e=Y(t,o._$AS(t,e.values),o,r)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,r=(t?.creationScope??P).importNode(e,!0);K.currentNode=r;let o=K.nextNode(),s=0,n=0,a=i[0];for(;void 0!==a;){if(s===a.index){let e;2===a.type?e=new et(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new nt(o,this,t)),this._$AV.push(e),a=i[++n]}s!==a?.index&&(o=K.nextNode(),s++)}return K.currentNode=P,r}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),H(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==G&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>B(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&H(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,r="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(Q(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new tt(r,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new X(t)),e}k(t){B(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,r=0;for(const o of t)r===e.length?e.push(i=new et(this.O(F()),this.O(F()),this,this.options)):i=e[r],i._$AI(o),r++;r<e.length&&(this._$AR(i&&i._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,r,o){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,r){const o=this.strings;let s=!1;if(void 0===o)t=Y(this,t,e,0),s=!H(t)||t!==this._$AH&&t!==G,s&&(this._$AH=t);else{const r=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Y(this,r[i+n],e,n),a===G&&(a=this._$AH[n]),s||=!H(a)||a!==this._$AH[n],a===q?t=q:t!==q&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}s&&!r&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class ot extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends it{constructor(t,e,i,r,o){super(t,e,i,r,o),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??q)===G)return;const i=this._$AH,r=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==q&&(i===q||r);r&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const at=x.litHtmlPolyfillSupport;at?.(X,et),(x.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;class dt extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const r=i?.renderBefore??e;let o=r._$litPart$;if(void 0===o){const t=i?.renderBefore??null;r._$litPart$=o=new et(e.insertBefore(F(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ht=lt.litElementPolyfillSupport;ht?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const ct=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:b},ut=(t=pt,e,i)=>{const{kind:r,metadata:o}=i;let s=globalThis.litPropertyMetadata.get(o);if(void 0===s&&globalThis.litPropertyMetadata.set(o,s=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),s.set(i.name,t),"accessor"===r){const{name:r}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(r,o,t,!0,i)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=i;return function(i){const o=this[r];e.call(this,i),this.requestUpdate(r,o,t,!0,i)}}throw Error("Unsupported decorator location: "+r)};function _t(t){return(e,i)=>"object"==typeof i?ut(t,e,i):((t,e,i)=>{const r=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),r?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function mt(t){return _t({...t,state:!0,attribute:!1})}const gt="another-power-flow-card-ha",ft="another-power-flow-card-ha-editor",$t=106,yt={x:14,y:14,width:138,height:106,radius:20},bt={x:171,y:14,width:138,height:106,radius:20},wt={x:328,y:14,width:138,height:106,radius:20},vt={x:14,y:158,width:138,height:106,radius:20},xt={x:328,y:158,width:138,height:106,radius:20},kt={x:156,y:302,width:168,height:106,radius:22},At=[{key:"pv_home",points:[{x:260,y:120},{x:260,y:189},{x:328,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.65,rounded:!0},{key:"pv_grid",points:[{x:220,y:120},{x:220,y:189},{x:152,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.72,rounded:!0},{key:"pv_batt",points:[{x:240,y:120},{x:240,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.5,rounded:!1},{key:"grid_home",points:[{x:152,y:211},{x:328,y:211}],pillLong:18,pillShort:6,scale:700,initialPhase:.3,rounded:!1},{key:"grid_batt",points:[{x:152,y:233},{x:220,y:233},{x:220,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.35,rounded:!0},{key:"batt_home",points:[{x:260,y:302},{x:260,y:233},{x:328,y:233}],pillLong:18,pillShort:6,scale:700,initialPhase:.7,rounded:!0},{key:"home_losses",points:[{x:397,y:158},{x:397,y:120}],pillLong:16,pillShort:6,scale:180,initialPhase:.5,rounded:!1}];At.reduce((t,e)=>(t[e.key]=e,t),{});const Ct={isLight:!1,pageBg:"#0B0F17",cardBg:"#131924",cardBorder:"#263144",textPrimary:"#F8FAFC",textMuted:"#8E9BAE",trackIdle:"#222B3B",barTrack:"#1E293B",haOk:"#22C55E",haOff:"#64748B",pv:"#F59E0B",pvTrack:"#5B3D0E",losses:"#A3E635",lossesTrack:"#3A4F14",home:"#10B981",gridIn:"#38BDF8",gridInTrack:"#103F5C",pillInBg:"#0E2E42",gridOut:"#A855F7",gridOutTrack:"#432066",pillOutBg:"#321B4B",gridBattPill:"#E2E8F0",gridBattTrack:"#334155",battChg:"#10B981",battChgText:"#34D399",battChgPower:"#34D399",battChgTrack:"#0E4B38",pillChgBg:"#0F3325",battDis:"#22D3EE",battDisTrack:"#0E4A5A",pillDisBg:"#103538",battIdleBar:"#38BDF8",pillIdleBg:"#1E293B"},Mt={isLight:!0,pageBg:"#ECF1F7",cardBg:"#FFFFFF",cardBorder:"#CBD5E1",textPrimary:"#0F172A",textMuted:"#64748B",trackIdle:"#D3DCE8",barTrack:"#E2E8F0",haOk:"#16A34A",haOff:"#94A3B8",pv:"#D97706",pvTrack:"#FCD34D",losses:"#65A30D",lossesTrack:"#BEF264",home:"#059669",gridIn:"#0284C7",gridInTrack:"#7DD3FC",pillInBg:"#E0F2FE",gridOut:"#7C3AED",gridOutTrack:"#C4B5FD",pillOutBg:"#EDE9FE",gridBattPill:"#475569",gridBattTrack:"#94A3B8",battChg:"#059669",battChgText:"#15803D",battChgPower:"#059669",battChgTrack:"#6EE7B7",pillChgBg:"#DCFCE7",battDis:"#0891B2",battDisTrack:"#67E8F9",pillDisBg:"#CFFAFE",battIdleBar:"#0284C7",pillIdleBg:"#E2E8F0"},Et=3420,Lt=55,St=780,Pt=-1340,Ft=1245,Ht=82;function Bt(t,e,i){return Math.min(i,Math.max(e,t))}function Tt(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t){const e=Number.parseFloat(t.trim());if(Number.isFinite(e))return e}return 1}function Dt(...t){for(const e of t)if("string"==typeof e&&e.trim().length>0)return e.trim();return""}function It(t){return"watts"===t||"auto_kw"===t}function Ot(t){return"it"===t||"en"===t}function zt(t){const e=t??{},i=e.entities??{},r={pv_power:Dt(i.pv_power,e.pv_power,e.pv_power_entity),grid_power:Dt(i.grid_power,e.grid_power,e.grid_power_entity),battery_soc:Dt(i.battery_soc,e.battery_soc,e.battery_soc_entity),battery_power:Dt(i.battery_power,e.battery_power,e.battery_power_entity),load_power:Dt(i.load_power,e.load_power,e.load_power_entity),inverter_losses:Dt(i.inverter_losses,e.inverter_losses,e.inverter_losses_entity)},o="number"==typeof e.min_flow_watts&&Number.isFinite(e.min_flow_watts)&&e.min_flow_watts>=0?e.min_flow_watts:20,s="number"==typeof e.grid_import_threshold&&Number.isFinite(e.grid_import_threshold)&&e.grid_import_threshold>=0?e.grid_import_threshold:100;return{title:"string"==typeof e.title?e.title.trim():"",entities:r,theme:(n=e.theme,"auto"===n||"dark"===n||"light"===n?e.theme:"auto"),language:Ot(e.language)?e.language:"it",show_clock:!1!==e.show_clock,invert_grid:Boolean(e.invert_grid)||Tt(e.grid_import_sign)<0,invert_battery:Boolean(e.invert_battery)||Tt(e.battery_charge_sign)<0,grid_import_threshold:s,min_flow_watts:o,animate_dots:!1!==e.animate_dots,power_format:It(e.power_format)?e.power_format:"watts",demo_mode:Boolean(e.demo_mode),transparent_background:Boolean(e.transparent_background)};var n}function Rt(t,e){if(!t||!e)return null;const i=t.states[e];if(!i)return null;const r=i.state?.trim();if(!r)return null;const o=r.toLowerCase();if("unavailable"===o||"unknown"===o||"none"===o||"nan"===o)return null;const s=r.replace(",","."),n=Number.parseFloat(s);return Number.isFinite(n)?n:null}function Nt(t,e){const i=Rt(t,e);if(null===i)return null;const r=t?.states[e]?.attributes?.unit_of_measurement;if("string"==typeof r){const t=r.trim().toLowerCase();if("kw"===t)return 1e3*i;if("mw"===t)return 1e6*i}return i}function Ut(t,e){if(null===t||!Number.isFinite(t))return"-- W";const i=Math.abs(t)<.5?0:t;return"auto_kw"===e&&Math.abs(i)>=1e3?`${(i/1e3).toFixed(2)} kW`:`${Math.round(i)} W`}function Vt(t,e){if(null===t||!Number.isFinite(t))return"-- W";const i=Math.round(t);if(0===i)return"0 W";const r=Ut(Math.abs(t),e);return i>0?`+${r}`:`-${r}`}function Wt(t,e,i=!0){let r;return r="light"===e.theme||"dark"!==e.theme&&("boolean"==typeof t?.themes?.darkMode?!t.themes.darkMode:!i),r?Mt:Ct}function jt(t,e,i){const r=e.demo_mode||!function(t){return Object.values(t.entities).some(t=>t.length>0)}(e),o=Boolean(t&&Object.keys(t.states).length>0)||r,s="it"===e.language;let n,a,l,d,h,c;if(r)n=Et,a=Lt,l=St,d=Pt,h=Ft,c=Ht;else{const i=Nt(t,e.entities.pv_power),r=Nt(t,e.entities.grid_power),o=Nt(t,e.entities.battery_power),s=Nt(t,e.entities.load_power),p=function(t,e){const i=Rt(t,e);return null===i?null:Bt(i,0,100)}(t,e.entities.battery_soc),u=e.entities.inverter_losses?Nt(t,e.entities.inverter_losses):0;n=null!==i?Math.max(0,i):null,l=null!==s?Math.max(0,s):null,a=null!==u?Math.max(0,u):null,d=null!==r?r*(e.invert_grid?-1:1):null,h=null!==o?o*(e.invert_battery?-1:1):null,c=p}const p=n??0,u=l??0,_=d??0,m=h??0,g=a??0,f=_>0?_:0,$=_<0?-_:0,y=m>0?m:0,b=m<0?-m:0,w=Math.min(p,u),v=Math.min(Math.max(0,p-w),y),x=Math.min(Math.max(0,p-w-v),$),k=Math.min(Math.max(0,u-w),b),A=Math.min(Math.max(0,u-w-k),f),C=Math.min(Math.max(0,y-v),Math.max(0,f-A)),M=g,E={pv_home:w,pv_grid:x,pv_batt:v,grid_home:A,grid_batt:C,batt_home:k,home_losses:M},L=e.min_flow_watts,S=e.grid_import_threshold,P={pv_home:w>L,pv_grid:x>L,pv_batt:v>L,grid_home:A>S,grid_batt:C>S,batt_home:k>L,home_losses:M>5},F=_>S?"import":_<-L?"export":"idle",H=m>L?"charge":m<-L?"discharge":"idle",B="import"===F?s?"PRELEVA":"IMPORT":"export"===F?s?"IMMETTE":"EXPORT":s?"NEUTRA":"IDLE",T="charge"===H?s?"CARICA":"CHARGING":"discharge"===H?s?"SCARICA":"DISCHARGE":"IDLE",D=null===h?"-- W":"charge"===H?Vt(Math.abs(m),e.power_format):"discharge"===H?Vt(-Math.abs(m),e.power_format):"0 W",I=function(t,e,i,r,o,s,n){if(t<=5)return[];let a=Math.round(e/t*$t),l=Math.round(i/t*$t),d=Math.round(r/t*$t);e<=15?a=0:a<6&&(a=6),i<=15?l=0:l<6&&(l=6),r<=s?d=0:d<6&&(d=6),e>o&&a<6&&(a=6),i>o&&l<6&&(l=6);const h=(a>0?1:0)+(l>0?1:0)+(d>0?1:0),c=$t-(h>1?2*(h-1):0),p=a+l+d;if(p>c&&p>0){a=a>0?Math.max(6,Math.floor(a*c/p)):0,l=l>0?Math.max(6,Math.floor(l*c/p)):0,d=d>0?Math.max(6,Math.floor(d*c/p)):0;const t=a+l+d-c;t>0&&(d>=a&&d>=l?d=Math.max(6,d-t):l>=a&&l>=d?l=Math.max(6,l-t):a=Math.max(6,a-t))}const u=a+l+d;if(u>0&&u<c){const t=c-u;a>=l&&a>=d&&a>0?a+=t:l>=a&&l>=d&&l>0?l+=t:d>0&&(d+=t)}const _=[];let m=0;const g=(t,e,i)=>{e<=0||(_.push({kind:t,x:m,width:e,color:i}),m+=e+2)};return g("pv",a,n.pv),g("batt",l,n.battDis),g("grid",d,n.gridIn),_}(u,w,k,A,L,S,i);return{isDemo:r,haConnected:o,pvActive:p>L,lossesActive:g>5,gridMode:F,batteryMode:H,solarWatts:n,inverterWatts:a,homeWatts:l,gridSignedWatts:d,batterySignedWatts:h,batterySocPercent:c,solarLabel:Ut(n,e.power_format),lossesLabel:Ut(a,e.power_format),homeLabel:Ut(l,e.power_format),gridLabel:null===d?"-- W":Ut(Math.abs(d),e.power_format),gridPillLabel:B,batterySocLabel:(O=c,null!==O&&Number.isFinite(O)?`${Math.round(Bt(O,0,100))}%`:"--%"),batteryPowerLabel:D,batteryStateLabel:T,flows:E,activeTracks:P,homeMixSegments:I};var O}function Gt(t){let e=0;for(let i=1;i<t.length;i++)e+=Math.hypot(t[i].x-t[i-1].x,t[i].y-t[i-1].y);return e}function qt(t,e,i,r,o){if(!e||!Number.isFinite(i)||o<=0)return t;const s=Gt(r.points);if(s<=0)return t;let n=(t+Bt(i/r.scale,1,6)/.06*o/s)%1;return n<0&&(n+=1),n}function Zt(t,e){const i=t.points,r=Gt(i),o=Bt(e,0,1)*r;let s=0,n=i[0].x,a=i[0].y,l=!1;for(let t=1;t<i.length;t++){const e=i[t-1],r=i[t],d=r.x-e.x,h=r.y-e.y,c=Math.hypot(d,h);if(!(c<=0)){if(s+c>=o||t===i.length-1){const t=Bt((o-s)/c,0,1);n=e.x+d*t,a=e.y+h*t,l=Math.abs(h)>Math.abs(d);break}s+=c}}const d=l?t.pillShort:t.pillLong,h=l?t.pillLong:t.pillShort;return{x:n-d/2,y:a-h/2,width:d,height:h}}const Kt={pv_power:"Sensore Potenza Solare (PV)",grid_power:"Sensore Potenza Rete",battery_soc:"Sensore Batteria SOC (%)",battery_power:"Sensore Potenza Batteria",load_power:"Sensore Carico Casa",inverter_losses:"Sensore Perdite Inverter (opzionale)",title:"Titolo Card (opzionale)",theme:"Tema",language:"Lingua etichette card",power_format:"Formato potenza",grid_import_threshold:"Soglia prelievo Rete / PRELEVA (W)",min_flow_watts:"Soglia minima flusso animato (W)",show_clock:"Mostra riquadro Ora e Data",invert_grid:"Inverti segno Rete (grid_import_sign = -1)",invert_battery:"Inverti segno Batteria (battery_charge_sign = -1)",animate_dots:"Anima indicatori sui flussi",transparent_background:"Sfondo card trasparente",demo_mode:"Modalità Demo"},Qt={pv_power:"Solar Power Entity (PV)",grid_power:"Grid Power Entity",battery_soc:"Battery SOC Entity (%)",battery_power:"Battery Power Entity",load_power:"Home Load Power Entity",inverter_losses:"Inverter Losses Entity (optional)",title:"Card Title (optional)",theme:"Theme",language:"Card Label Language",power_format:"Power Format",grid_import_threshold:"Grid Import Threshold (W)",min_flow_watts:"Minimum Flow Threshold (W)",show_clock:"Show Date & Time Card",invert_grid:"Invert Grid Sign (grid_import_sign = -1)",invert_battery:"Invert Battery Sign (battery_charge_sign = -1)",animate_dots:"Animate Flow Pulses",transparent_background:"Transparent Card Background",demo_mode:"Demo Mode"};let Jt=class extends dt{constructor(){super(...arguments),this._hasHaForm=!1,this._computeLabel=t=>{const e=t.name??"";return(this._isItalian()?Kt:Qt)[e]??e}}connectedCallback(){super.connectedCallback(),this._ensureHaForm()}setConfig(t){this._config=t}async _ensureHaForm(){if(customElements.get("ha-form"))return void(this._hasHaForm=!0);const t=window.loadCardHelpers;if("function"==typeof t)try{await t()}catch{}customElements.get("ha-form")?this._hasHaForm=!0:customElements.whenDefined("ha-form").then(()=>{this._hasHaForm=!0})}_isItalian(){return Boolean(this.hass?.language?.toLowerCase().startsWith("it")??!0)}_toFormData(){const t=zt(this._config);return{pv_power:t.entities.pv_power||void 0,grid_power:t.entities.grid_power||void 0,battery_soc:t.entities.battery_soc||void 0,battery_power:t.entities.battery_power||void 0,load_power:t.entities.load_power||void 0,inverter_losses:t.entities.inverter_losses||void 0,title:t.title,theme:t.theme,language:t.language,power_format:t.power_format,grid_import_threshold:t.grid_import_threshold,min_flow_watts:t.min_flow_watts,show_clock:t.show_clock,invert_grid:t.invert_grid,invert_battery:t.invert_battery,animate_dots:t.animate_dots,transparent_background:t.transparent_background,demo_mode:t.demo_mode}}_buildSchema(){const t=this._isItalian();return[{name:"pv_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"grid_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"battery_soc",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"battery_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"load_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"inverter_losses",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:t?"Automatico (Home Assistant)":"Auto (Home Assistant)"},{value:"dark",label:t?"Scuro (#0B0F17)":"Dark (#0B0F17)"},{value:"light",label:t?"Chiaro (#ECF1F7)":"Light (#ECF1F7)"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"it",label:"Italiano (SOLARE / RETE / CASA)"},{value:"en",label:"English (SOLAR / GRID / HOME)"}]}}},{name:"power_format",selector:{select:{mode:"dropdown",options:[{value:"watts",label:"Watt (%.0f W)"},{value:"auto_kw",label:"Auto kW (>= 1000 W)"}]}}},{name:"grid_import_threshold",selector:{number:{min:0,max:500,step:5,mode:"box",unit_of_measurement:"W"}}},{name:"min_flow_watts",selector:{number:{min:0,max:500,step:5,mode:"box",unit_of_measurement:"W"}}}]},{name:"show_clock",selector:{boolean:{}}},{name:"invert_grid",selector:{boolean:{}}},{name:"invert_battery",selector:{boolean:{}}},{name:"animate_dots",selector:{boolean:{}}},{name:"transparent_background",selector:{boolean:{}}},{name:"demo_mode",selector:{boolean:{}}}]}_emitFormData(t){const e={},i=["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"];for(const r of i){const i=t[r];"string"==typeof i&&i.trim().length>0&&(e[r]=i.trim())}const r={type:this._config?.type??"custom:another-power-flow-card-ha",entities:e,theme:t.theme??"auto"},o=t.title?.trim();o&&(r.title=o),t.language&&"it"!==t.language&&(r.language=t.language),!1===t.show_clock&&(r.show_clock=!1),t.invert_grid&&(r.invert_grid=!0),t.invert_battery&&(r.invert_battery=!0),t.power_format&&"watts"!==t.power_format&&(r.power_format=t.power_format),"number"==typeof t.grid_import_threshold&&Number.isFinite(t.grid_import_threshold)&&100!==t.grid_import_threshold&&(r.grid_import_threshold=t.grid_import_threshold),"number"==typeof t.min_flow_watts&&Number.isFinite(t.min_flow_watts)&&20!==t.min_flow_watts&&(r.min_flow_watts=t.min_flow_watts),!1===t.animate_dots&&(r.animate_dots=!1),t.transparent_background&&(r.transparent_background=!0),t.demo_mode&&(r.demo_mode=!0),this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}_handleHaFormChanged(t){t.stopPropagation(),t.detail?.value&&this._emitFormData(t.detail.value)}_handleFallbackInput(t,e){const i=this._toFormData();this._emitFormData({...i,[t]:e})}render(){if(!this._config)return W``;const t=this._toFormData();if(this._hasHaForm&&this.hass)return W`
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${this._buildSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._handleHaFormChanged}
        ></ha-form>
      `;const e=this._isItalian()?Kt:Qt;return W`
      <div class="fallback-form">
        ${["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"].map(i=>W`
            <label class="field">
              <span>${e[i]}</span>
              <input
                type="text"
                .value=${t[i]??""}
                placeholder="sensor.example"
                @change=${t=>this._handleFallbackInput(i,t.target.value)}
              />
            </label>
          `)}
        <label class="field">
          <span>${e.theme}</span>
          <select
            .value=${t.theme??"auto"}
            @change=${t=>this._handleFallbackInput("theme",t.target.value)}
          >
            <option value="auto">auto</option>
            <option value="dark">dark</option>
            <option value="light">light</option>
          </select>
        </label>
      </div>
    `}};Jt.styles=n`
    :host {
      display: block;
    }
    ha-form {
      display: block;
      width: 100%;
    }
    .fallback-form {
      display: grid;
      gap: 12px;
    }
    .field {
      display: grid;
      gap: 4px;
      font-size: 13px;
    }
    .field input,
    .field select {
      padding: 8px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #475569);
      background: transparent;
      color: inherit;
      font: inherit;
    }
  `,t([_t({attribute:!1})],Jt.prototype,"hass",void 0),t([mt()],Jt.prototype,"_config",void 0),t([mt()],Jt.prototype,"_hasHaForm",void 0),Jt=t([ct(ft)],Jt);const Xt={pv:"M4,2H6V5H4V2M1,7H3V9H1V7M9,7H7V9H9V7M4.5,6A2.5,2.5 0 0,0 2,8.5A2.5,2.5 0 0,0 4.5,11A2.5,2.5 0 0,0 7,8.5A2.5,2.5 0 0,0 4.5,6M1.5,13L3,11.5L1.6,10.1L0.2,11.6L1.5,13M7.4,13L8.8,11.6L7.4,10.2L6,11.6L7.4,13M10.7,4L9.3,2.6L7.9,4L9.3,5.4L10.7,4M2,13.5H13.1L15,17H0.1L2,13.5M14.1,12H22L19.4,22H16.6L14.1,12M15.4,18H20.6L21.1,20H14.9L15.4,18M14.7,14H21.3L21.7,16H14.3L14.7,14Z",losses:"M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20,12.07 20,12H22C22,12.37 21.94,21 16.5,21Z",grid:"M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H9.38L8.08,15H4.1L2.82,17.55L4.61,18.44L5.34,17H7.55L6.25,22H8.31L8.55,21.11L12,18.21L15.45,21.1L15.69,22H17.75L16.45,17H18.67L19.4,18.45L21.18,17.56L19.9,15H15.92L14.62,10H17.38L18.11,11.45L19.89,10.56L18.62,8M10.17,10H13.83L14.23,11.5L12,13.57L9.77,11.5L10.17,10M9.33,13.34L11.2,15H8.9L9.33,13.34M12.8,15L14.67,13.34L15.1,15H12.8M11,17L9,18.68L9.45,17H11M14.55,17L15,18.68L13,17H14.55Z",home:"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",battery:"M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4M15,16H9V19H15V16M15,7H9V10H15V7M15,11.5H9V14.5H15V11.5Z",arrow_right:"M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z",arrow_left:"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"};function Yt(t,e,i,r,o){return j`
    <g transform=${`translate(${e}, ${i}) scale(${(r/24).toFixed(4)})`} pointer-events="none">
      <path d=${Xt[t]} fill=${o} />
    </g>
  `}let te=class extends dt{constructor(){super(...arguments),this._normalizedConfig=zt(void 0),this._prefersDark=!0,this._now=new Date,this._phases=At.reduce((t,e)=>(t[e.key]=e.initialPhase,t),{}),this._pillElements=new Map,this._latestFlow=jt(void 0,this._normalizedConfig,Wt(void 0,this._normalizedConfig,!0)),this._rafId=null,this._lastFrameMs=null,this._clockTimer=null,this._colorSchemeQuery=null,this._handleMediaChange=t=>{this._prefersDark=t.matches},this._handleVisibilityChange=()=>{document.hidden?this._stopAnimationLoop():(this._now=new Date,this._lastFrameMs=null,this._syncAnimationLoop())},this._onFrame=t=>{if(this._rafId=null,!this.isConnected||!this._normalizedConfig.animate_dots||document.hidden)return;const e=null===this._lastFrameMs?0:Math.min(.1,Math.max(0,(t-this._lastFrameMs)/1e3));this._lastFrameMs=t;let i=!1;for(const t of At){const r=this._latestFlow.activeTracks[t.key],o=this._latestFlow.flows[t.key];this._phases[t.key]=qt(this._phases[t.key],r,o,t,e),r&&(i=!0)}this._applyPillsToDom(),i?this._rafId=requestAnimationFrame(this._onFrame):this._lastFrameMs=null}}static getConfigElement(){return document.createElement(ft)}static getStubConfig(){return{entities:{pv_power:"",grid_power:"",battery_soc:"",battery_power:"",load_power:"",inverter_losses:""},theme:"auto"}}setConfig(t){if(!t||"object"!=typeof t)throw new Error("Invalid card configuration");this._normalizedConfig=zt(t)}getCardSize(){return 7}getGridOptions(){return{columns:12,min_columns:6,rows:7,min_rows:5}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof window&&"function"==typeof window.matchMedia&&(this._colorSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this._prefersDark=this._colorSchemeQuery.matches,this._colorSchemeQuery.addEventListener("change",this._handleMediaChange)),"undefined"!=typeof document&&document.addEventListener("visibilitychange",this._handleVisibilityChange),this._startClockTimer(),this._syncAnimationLoop()}disconnectedCallback(){this._stopAnimationLoop(),this._stopClockTimer(),this._colorSchemeQuery&&(this._colorSchemeQuery.removeEventListener("change",this._handleMediaChange),this._colorSchemeQuery=null),"undefined"!=typeof document&&document.removeEventListener("visibilitychange",this._handleVisibilityChange),super.disconnectedCallback()}updated(t){super.updated(t),this._cachePillElements(),this._applyPillsToDom(),this._syncAnimationLoop()}_startClockTimer(){this._stopClockTimer(),"undefined"!=typeof window&&(this._now=new Date,this._clockTimer=window.setInterval(()=>{if(!this._normalizedConfig.show_clock)return;const t=new Date;t.getMinutes()===this._now.getMinutes()&&t.getHours()===this._now.getHours()||(this._now=t)},1e3))}_stopClockTimer(){null!==this._clockTimer&&"undefined"!=typeof window&&window.clearInterval(this._clockTimer),this._clockTimer=null}_cachePillElements(){this._pillElements.clear();for(const t of At){const e=this.renderRoot.querySelector(`[data-pill="${t.key}"]`);e&&this._pillElements.set(t.key,e)}}_hasActiveFlow(){return At.some(t=>this._latestFlow.activeTracks[t.key])}_syncAnimationLoop(){this.isConnected&&this._normalizedConfig.animate_dots&&this._hasActiveFlow()&&("undefined"==typeof document||!document.hidden)?null===this._rafId&&"function"==typeof requestAnimationFrame&&(this._lastFrameMs=null,this._rafId=requestAnimationFrame(this._onFrame)):this._stopAnimationLoop()}_stopAnimationLoop(){null!==this._rafId&&"function"==typeof cancelAnimationFrame&&cancelAnimationFrame(this._rafId),this._rafId=null,this._lastFrameMs=null}_applyPillsToDom(){for(const t of At){const e=this._pillElements.get(t.key);if(!e)continue;if(!this._latestFlow.activeTracks[t.key]){e.style.display="none";continue}const i=Zt(t,this._phases[t.key]);e.style.display="",e.setAttribute("x",i.x.toFixed(2)),e.setAttribute("y",i.y.toFixed(2)),e.setAttribute("width",String(i.width)),e.setAttribute("height",String(i.height))}}_openMoreInfo(t,e){t&&(e?.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}})))}_handleNodeKeydown(t,e){t&&("Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._openMoreInfo(t,e)))}_nodeEntityId(t){const e=this._normalizedConfig.entities;switch(t){case"pv":return e.pv_power;case"losses":return e.inverter_losses;case"grid":return e.grid_power;case"home":return e.load_power;case"battery":return e.battery_power||e.battery_soc}}_valueFontSize(t,e=24){return t.length>=9?e-5:t.length>=8?e-3:t.length>=7?e-2:e}_trackColor(t,e,i){if(!e)return i.trackIdle;switch(t){case"pv_home":return i.pvTrack;case"pv_grid":return i.gridOutTrack;case"pv_batt":return i.battChgTrack;case"grid_home":return i.gridInTrack;case"grid_batt":return i.gridBattTrack;case"batt_home":return i.battDisTrack;case"home_losses":return i.lossesTrack}}_pillColor(t,e){switch(t){case"pv_home":return e.pv;case"pv_grid":return e.gridOut;case"pv_batt":return e.battChg;case"grid_home":return e.gridIn;case"grid_batt":return e.gridBattPill;case"batt_home":return e.battDis;case"home_losses":return e.losses}}_polylinePath(t){const e=t.points;if(2===e.length||!t.rounded)return e.map((t,e)=>`${0===e?"M":"L"} ${t.x} ${t.y}`).join(" ");const i=e[0],r=e[1],o=e[2],s=Math.sign(r.x-i.x),n=Math.sign(r.y-i.y),a=Math.sign(o.x-r.x),l=Math.sign(o.y-r.y);return`M ${i.x} ${i.y} L ${r.x-8*s} ${r.y-8*n} Q ${r.x} ${r.y} ${r.x+8*a} ${r.y+8*l} L ${o.x} ${o.y}`}_renderClockCard(t,e){if(!this._normalizedConfig.show_clock)return j``;const i=yt,r=function(t,e){const i=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0"),s=String(t.getMonth()+1).padStart(2,"0");return{time:`${i}:${r}`,date:`${("it"===e?["Dom","Lun","Mar","Mer","Gio","Ven","Sab"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"])[t.getDay()]} ${o}/${s}`}}(this._now,this._normalizedConfig.language);return j`
      <g class="card-group" pointer-events="none">
        <rect
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${t.cardBorder}
          stroke-width="1"
        />
        <circle
          cx=${i.x+122}
          cy=${i.y+14}
          r="4"
          fill=${e.haConnected?t.haOk:t.haOff}
        />
        <text
          class="card-value"
          x=${i.x+i.width/2}
          y=${i.y+42}
          fill=${t.textPrimary}
          font-size="29"
          text-anchor="middle"
          dominant-baseline="central"
        >${r.time}</text>
        <text
          class="card-subtitle"
          x=${i.x+i.width/2}
          y=${i.y+76}
          fill=${t.textMuted}
          font-size="13.5"
          text-anchor="middle"
          dominant-baseline="central"
        >${r.date}</text>
      </g>
    `}_renderPvCard(t,e){const i=bt,r=this._nodeEntityId("pv"),o=Boolean(r),s=e.pvActive,n="it"===this._normalizedConfig.language?"SOLARE":"SOLAR";return j`
      <g
        class=${o?"card-group clickable":"card-group"}
        role=${o?"button":"img"}
        tabindex=${o?"0":"-1"}
        aria-label=${`${n}: ${e.solarLabel}`}
        @click=${o?t=>this._openMoreInfo(r,t):void 0}
        @keydown=${o?t=>this._handleNodeKeydown(r,t):void 0}
      >
        <title>${`${n}: ${e.solarLabel}`}</title>
        <rect
          class="node-card"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${s?t.pv:t.cardBorder}
          stroke-width=${s?2:1}
        />
        ${Yt("pv",i.x+14,i.y+12,20,s?t.pv:t.textMuted)}
        <text
          class="card-title"
          x=${i.x+39}
          y=${i.y+23}
          fill=${t.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${i.x+i.width/2}
          y=${i.y+56}
          fill=${s?t.textPrimary:t.textMuted}
          font-size=${this._valueFontSize(e.solarLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.solarLabel}</text>
        <rect
          x=${i.x+20}
          y=${i.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?t.pv:t.barTrack}
        />
      </g>
    `}_renderLossesCard(t,e){const i=wt,r=this._nodeEntityId("losses"),o=Boolean(r),s=e.lossesActive,n="it"===this._normalizedConfig.language?"PERDITE":"LOSSES";return j`
      <g
        class=${o?"card-group clickable":"card-group"}
        role=${o?"button":"img"}
        tabindex=${o?"0":"-1"}
        aria-label=${`${n}: ${e.lossesLabel}`}
        @click=${o?t=>this._openMoreInfo(r,t):void 0}
        @keydown=${o?t=>this._handleNodeKeydown(r,t):void 0}
      >
        <title>${`${n}: ${e.lossesLabel}`}</title>
        <rect
          class="node-card"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${t.cardBorder}
          stroke-width="1"
        />
        ${Yt("losses",i.x+14,i.y+12,20,t.losses)}
        <text
          class="card-title"
          x=${i.x+39}
          y=${i.y+23}
          fill=${t.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${i.x+i.width/2}
          y=${i.y+56}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.lossesLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.lossesLabel}</text>
        <rect
          x=${i.x+20}
          y=${i.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?t.losses:t.barTrack}
        />
      </g>
    `}_renderGridCard(t,e){const i=vt,r=this._nodeEntityId("grid"),o=Boolean(r),s="it"===this._normalizedConfig.language?"RETE":"GRID",n="import"===e.gridMode?t.gridIn:"export"===e.gridMode?t.gridOut:t.cardBorder,a="idle"===e.gridMode?1:2,l="export"===e.gridMode?t.gridOut:t.gridIn,d="import"===e.gridMode?t.pillInBg:"export"===e.gridMode?t.pillOutBg:t.pillIdleBg,h="import"===e.gridMode?t.gridIn:"export"===e.gridMode?t.gridOut:t.textMuted,c=i.x+(i.width-98)/2,p=i.y+74;return j`
      <g
        class=${o?"card-group clickable":"card-group"}
        role=${o?"button":"img"}
        tabindex=${o?"0":"-1"}
        aria-label=${`${s}: ${e.gridLabel} (${e.gridPillLabel})`}
        @click=${o?t=>this._openMoreInfo(r,t):void 0}
        @keydown=${o?t=>this._handleNodeKeydown(r,t):void 0}
      >
        <title>${`${s}: ${e.gridLabel} (${e.gridPillLabel})`}</title>
        <rect
          class="node-card"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${n}
          stroke-width=${a}
        />
        ${Yt("grid",i.x+14,i.y+12,20,l)}
        <text
          class="card-title"
          x=${i.x+39}
          y=${i.y+23}
          fill=${t.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${s}</text>
        <text
          class="card-value"
          x=${i.x+i.width/2}
          y=${i.y+52}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.gridLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.gridLabel}</text>
        <rect
          x=${c}
          y=${p}
          width=${98}
          height=${21}
          rx="10.5"
          fill=${d}
        />
        ${"import"===e.gridMode?Yt("arrow_right",c+9,p+3.5,14,h):"export"===e.gridMode?Yt("arrow_left",c+9,p+3.5,14,h):j``}
        <text
          class="pill-label"
          x=${"idle"===e.gridMode?c+49:c+57}
          y=${p+10.5+.5}
          fill=${h}
          font-size="10.5"
          text-anchor="middle"
          dominant-baseline="central"
        >${e.gridPillLabel}</text>
      </g>
    `}_renderHomeCard(t,e){const i=xt,r=this._nodeEntityId("home"),o=Boolean(r),s="it"===this._normalizedConfig.language?"CASA":"HOME",n=i.x+16,a=i.y+82;return j`
      <g
        class=${o?"card-group clickable":"card-group"}
        role=${o?"button":"img"}
        tabindex=${o?"0":"-1"}
        aria-label=${`${s}: ${e.homeLabel}`}
        @click=${o?t=>this._openMoreInfo(r,t):void 0}
        @keydown=${o?t=>this._handleNodeKeydown(r,t):void 0}
      >
        <title>${`${s}: ${e.homeLabel}`}</title>
        <rect
          class="node-card"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${t.home}
          stroke-width="2"
        />
        ${Yt("home",i.x+14,i.y+12,20,t.home)}
        <text
          class="card-title"
          x=${i.x+39}
          y=${i.y+23}
          fill=${t.textMuted}
          font-size="11.5"
          dominant-baseline="central"
        >${s}</text>
        <text
          class="card-value"
          x=${i.x+i.width/2}
          y=${i.y+52}
          fill=${t.textPrimary}
          font-size=${this._valueFontSize(e.homeLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.homeLabel}</text>
        <rect
          x=${n}
          y=${a}
          width=${$t}
          height="8"
          rx="4"
          fill=${t.barTrack}
        />
        ${e.homeMixSegments.map(t=>j`
            <rect
              x=${n+t.x}
              y=${a}
              width=${t.width}
              height="8"
              rx="3"
              fill=${t.color}
            />
          `)}
      </g>
    `}_renderBatteryCard(t,e){const i=kt,r=this._normalizedConfig.entities,o=r.battery_soc||r.battery_power,s=r.battery_power||r.battery_soc,n=s||o,a=Boolean(n),l="charge"===e.batteryMode,d="discharge"===e.batteryMode,h=l?t.battChg:d?t.battDis:t.cardBorder,c="idle"===e.batteryMode?1:2,p=l?t.battChg:d?t.battDis:t.textMuted,u=l?t.pillChgBg:d?t.pillDisBg:t.pillIdleBg,_=l?t.battChgText:d?t.battDis:t.textMuted,m=l?t.battChgPower:d?t.battDis:t.textMuted,g=l?t.battChg:d?t.battDis:t.battIdleBar,f=Math.max(54,7*e.batteryStateLabel.length+20),$=i.x+i.width-14-f,y=i.y+11,b=e.batterySocPercent??0,w=b>0?Math.max(8,Math.round(140*b/100)):0;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`Battery: ${e.batterySocLabel}, ${e.batteryPowerLabel} (${e.batteryStateLabel})`}
        @click=${a?t=>this._openMoreInfo(n,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(n,t):void 0}
      >
        <title>${`Battery: ${e.batterySocLabel} (${e.batteryPowerLabel})`}</title>
        <rect
          class="node-card"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx=${i.radius}
          fill=${t.cardBg}
          stroke=${h}
          stroke-width=${c}
        />
        ${Yt("battery",i.x+14,i.y+11,20,p)}
        <rect
          x=${$}
          y=${y}
          width=${f}
          height=${20}
          rx="10"
          fill=${u}
        />
        <text
          class="pill-label"
          x=${$+f/2}
          y=${y+10+.5}
          fill=${_}
          font-size="10"
          text-anchor="middle"
          dominant-baseline="central"
        >${e.batteryStateLabel}</text>
        <text
          class=${o?"card-value clickable-text":"card-value"}
          x=${i.x+14}
          y=${i.y+56}
          fill=${t.textPrimary}
          font-size="25"
          text-anchor="start"
          dominant-baseline="central"
          @click=${o?t=>this._openMoreInfo(o,t):void 0}
        >${e.batterySocLabel}</text>
        <text
          class=${s?"card-value clickable-text":"card-value"}
          x=${i.x+i.width-14}
          y=${i.y+57}
          fill=${m}
          font-size=${this._valueFontSize(e.batteryPowerLabel,18)}
          text-anchor="end"
          dominant-baseline="central"
          @click=${s?t=>this._openMoreInfo(s,t):void 0}
        >${e.batteryPowerLabel}</text>
        <rect
          x=${i.x+14}
          y=${i.y+84}
          width=${140}
          height="8"
          rx="4"
          fill=${t.barTrack}
        />
        ${w>0?j`
              <rect
                x=${i.x+14}
                y=${i.y+84}
                width=${w}
                height="8"
                rx="4"
                fill=${g}
              />
            `:j``}
      </g>
    `}render(){const t=this._normalizedConfig,e=Wt(this.hass,t,this._prefersDark),i=jt(this.hass,t,e);this._latestFlow=i;const r=t.transparent_background?"transparent":e.pageBg,o=t.transparent_background?"none":`1px solid ${e.cardBorder}`,s=At.filter(t=>!i.activeTracks[t.key]),n=At.filter(t=>i.activeTracks[t.key]);return W`
      <ha-card
        style=${`--apf-bg:${r};--apf-border:${o};--apf-text:${e.textPrimary};--apf-muted:${e.textMuted};--apf-divider:${e.cardBorder};`}
        class=${t.transparent_background?"transparent":""}
      >
        ${t.title?W`<div class="card-header">${t.title}</div>`:W``}
        <div class="flow-container">
          ${i.isDemo?W`<span class="demo-badge">DEMO</span>`:W``}
          <svg
            class="flow-svg"
            viewBox=${"0 0 480 422"}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Solar Power Flow Graph"
          >
            <!-- Layer 1a: Inactive orthogonal tracks -->
            <g class="flow-tracks-idle" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${s.map(t=>j`
                  <path
                    d=${this._polylinePath(t)}
                    stroke=${this._trackColor(t.key,!1,e)}
                    stroke-width="3"
                  />
                `)}
            </g>

            <!-- Layer 1b: Illuminated active tracks on top -->
            <g class="flow-tracks-active" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${n.map(t=>j`
                  <path
                    d=${this._polylinePath(t)}
                    stroke=${this._trackColor(t.key,!0,e)}
                    stroke-width="4"
                  />
                `)}
            </g>

            <!-- Layer 2: Moving flow pulse pills (6x18 / 18x6 / 6x16) -->
            <g class="flow-pills" pointer-events="none">
              ${At.map(t=>{const r=i.activeTracks[t.key],o=Zt(t,this._phases[t.key]);return j`
                  <rect
                    data-pill=${t.key}
                    x=${o.x.toFixed(2)}
                    y=${o.y.toFixed(2)}
                    width=${o.width}
                    height=${o.height}
                    rx="3"
                    fill=${this._pillColor(t.key,e)}
                    style=${r?"":"display:none"}
                  />
                `})}
            </g>

            <!-- Layer 3: Rounded distance-readable node cards -->
            <g class="flow-cards">
              ${this._renderClockCard(e,i)}
              ${this._renderPvCard(e,i)}
              ${this._renderLossesCard(e,i)}
              ${this._renderGridCard(e,i)}
              ${this._renderHomeCard(e,i)}
              ${this._renderBatteryCard(e,i)}
            </g>
          </svg>
        </div>
      </ha-card>
    `}};te.styles=n`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      width: 100%;
      background: var(--apf-bg, #0b0f17);
      border: var(--apf-border, 1px solid #263144);
      border-radius: var(--ha-card-border-radius, 20px);
      overflow: hidden;
      color: var(--apf-text, #f8fafc);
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
      color: var(--apf-text, #f8fafc);
      border-bottom: 1px solid var(--apf-divider, #263144);
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      bottom: 12px;
      right: 14px;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #8e9bae);
      border: 1px solid var(--apf-divider, #263144);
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

    .card-subtitle {
      font-weight: 500;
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
  `,t([_t({attribute:!1})],te.prototype,"hass",void 0),t([mt()],te.prototype,"_normalizedConfig",void 0),t([mt()],te.prototype,"_prefersDark",void 0),t([mt()],te.prototype,"_now",void 0),te=t([ct(gt)],te),"undefined"!=typeof window&&(window.customCards=window.customCards??[],window.customCards.some(t=>t.type===gt)||window.customCards.push({type:gt,name:"Another Power Flow Card",description:"Distance-readable ESP32-S3 LVGL rounded-card solar power flow diagram for Home Assistant.",preview:!0,documentationURL:"https://github.com/emanuelebiondi/another-power-flow-card-ha"}),console.info("%c ANOTHER-POWER-FLOW-CARD-HA %c v2.0.0 ","color: #0B0F17; background: #22D3EE; font-weight: 700; border-radius: 3px 0 0 3px;","color: #F8FAFC; background: #131924; font-weight: 600; border-radius: 0 3px 3px 0;"));export{te as AnotherPowerFlowCardHa};
