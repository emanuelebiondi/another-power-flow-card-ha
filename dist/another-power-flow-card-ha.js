function e(e,t,o,r){var i,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,o,r);else for(var n=e.length-1;n>=0;n--)(i=e[n])&&(s=(a<3?i(s):a>3?i(t,o,s):i(t,o))||s);return a>3&&s&&Object.defineProperty(t,o,s),s}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,o=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap;let a=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(o&&void 0===e){const o=void 0!==t&&1===t.length;o&&(e=i.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&i.set(t,e))}return e}toString(){return this.cssText}};const s=(e,...t)=>{const o=1===e.length?e[0]:t.reduce((t,o,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[r+1],e[0]);return new a(o,e,r)},n=o?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const o of e.cssRules)t+=o.cssText;return(e=>new a("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:_,getPrototypeOf:m}=Object,p=globalThis,u=p.trustedTypes,g=u?u.emptyScript:"",b=p.reactiveElementPolyfillSupport,y=(e,t)=>e,f={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=null!==e;break;case Number:o=null===e?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch(e){o=null}}return o}},$=(e,t)=>!l(e,t),w={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(e,o,t);void 0!==r&&d(this.prototype,e,r)}}static getPropertyDescriptor(e,t,o){const{get:r,set:i}=c(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const e=m(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const e=this.properties,t=[...h(e),..._(e)];for(const o of t)this.createProperty(o,e[o])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,o]of t)this.elementProperties.set(e,o)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const o=this._$Eu(e,t);void 0!==o&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const e of o)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const o=t.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(o)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const o of r){const r=document.createElement("style"),i=t.litNonce;void 0!==i&&r.setAttribute("nonce",i),r.textContent=o.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){const o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(void 0!==r&&!0===o.reflect){const i=(void 0!==o.converter?.toAttribute?o.converter:f).toAttribute(t,o.type);this._$Em=e,null==i?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){const o=this.constructor,r=o._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=o.getPropertyOptions(r),i="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:f;this._$Em=r;const a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,o,r=!1,i){if(void 0!==e){const a=this.constructor;if(!1===r&&(i=this[e]),o??=a.getPropertyOptions(e),!((o.hasChanged??$)(i,t)||o.useDefault&&o.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,o))))return;this.C(e,t,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:r,wrapped:i},a){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||void 0!==a)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,o]of e){const{wrapped:e}=o,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,o,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[y("elementProperties")]=new Map,v[y("finalized")]=new Map,b?.({ReactiveElement:v}),(p.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,C=e=>e,k=x.trustedTypes,A=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,L="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+M,S=`<${E}>`,B=document,H=()=>B.createComment(""),T=e=>null===e||"object"!=typeof e&&"function"!=typeof e,F=Array.isArray,P="[ \t\n\f\r]",I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,z=/-->/g,V=/>/g,D=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),O=/'/g,N=/"/g,R=/^(?:script|style|textarea|title)$/i,U=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),W=U(1),j=U(2),G=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),Z=new WeakMap,K=B.createTreeWalker(B,129);function Q(e,t){if(!F(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(t):t}const Y=(e,t)=>{const o=e.length-1,r=[];let i,a=2===t?"<svg>":3===t?"<math>":"",s=I;for(let t=0;t<o;t++){const o=e[t];let n,l,d=-1,c=0;for(;c<o.length&&(s.lastIndex=c,l=s.exec(o),null!==l);)c=s.lastIndex,s===I?"!--"===l[1]?s=z:void 0!==l[1]?s=V:void 0!==l[2]?(R.test(l[2])&&(i=RegExp("</"+l[2],"g")),s=D):void 0!==l[3]&&(s=D):s===D?">"===l[0]?(s=i??I,d=-1):void 0===l[1]?d=-2:(d=s.lastIndex-l[2].length,n=l[1],s=void 0===l[3]?D:'"'===l[3]?N:O):s===N||s===O?s=D:s===z||s===V?s=I:(s=D,i=void 0);const h=s===D&&e[t+1].startsWith("/>")?" ":"";a+=s===I?o+S:d>=0?(r.push(n),o.slice(0,d)+L+o.slice(d)+M+h):o+M+(-2===d?t:h)}return[Q(e,a+(e[o]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class J{constructor({strings:e,_$litType$:t},o){let r;this.parts=[];let i=0,a=0;const s=e.length-1,n=this.parts,[l,d]=Y(e,t);if(this.el=J.createElement(l,o),K.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=K.nextNode())&&n.length<s;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(L)){const t=d[a++],o=r.getAttribute(e).split(M),s=/([.?@])?(.*)/.exec(t);n.push({type:1,index:i,name:s[2],strings:o,ctor:"."===s[1]?re:"?"===s[1]?ie:"@"===s[1]?ae:oe}),r.removeAttribute(e)}else e.startsWith(M)&&(n.push({type:6,index:i}),r.removeAttribute(e));if(R.test(r.tagName)){const e=r.textContent.split(M),t=e.length-1;if(t>0){r.textContent=k?k.emptyScript:"";for(let o=0;o<t;o++)r.append(e[o],H()),K.nextNode(),n.push({type:2,index:++i});r.append(e[t],H())}}}else if(8===r.nodeType)if(r.data===E)n.push({type:2,index:i});else{let e=-1;for(;-1!==(e=r.data.indexOf(M,e+1));)n.push({type:7,index:i}),e+=M.length-1}i++}}static createElement(e,t){const o=B.createElement("template");return o.innerHTML=e,o}}function X(e,t,o=e,r){if(t===G)return t;let i=void 0!==r?o._$Co?.[r]:o._$Cl;const a=T(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),void 0===a?i=void 0:(i=new a(e),i._$AT(e,o,r)),void 0!==r?(o._$Co??=[])[r]=i:o._$Cl=i),void 0!==i&&(t=X(e,i._$AS(e,t.values),i,r)),t}class ee{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:o}=this._$AD,r=(e?.creationScope??B).importNode(t,!0);K.currentNode=r;let i=K.nextNode(),a=0,s=0,n=o[0];for(;void 0!==n;){if(a===n.index){let t;2===n.type?t=new te(i,i.nextSibling,this,e):1===n.type?t=new n.ctor(i,n.name,n.strings,this,e):6===n.type&&(t=new se(i,this,e)),this._$AV.push(t),n=o[++s]}a!==n?.index&&(i=K.nextNode(),a++)}return K.currentNode=B,r}p(e){let t=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}}class te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,o,r){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=X(this,e,t),T(e)?e===q||null==e||""===e?(this._$AH!==q&&this._$AR(),this._$AH=q):e!==this._$AH&&e!==G&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>F(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==q&&T(this._$AH)?this._$AA.nextSibling.data=e:this.T(B.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:o}=e,r="number"==typeof o?this._$AC(e):(void 0===o.el&&(o.el=J.createElement(Q(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new ee(r,this),o=e.u(this.options);e.p(t),this.T(o),this._$AH=e}}_$AC(e){let t=Z.get(e.strings);return void 0===t&&Z.set(e.strings,t=new J(e)),t}k(e){F(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let o,r=0;for(const i of e)r===t.length?t.push(o=new te(this.O(H()),this.O(H()),this,this.options)):o=t[r],o._$AI(i),r++;r<t.length&&(this._$AR(o&&o._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=C(e).nextSibling;C(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class oe{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,r,i){this.type=1,this._$AH=q,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=q}_$AI(e,t=this,o,r){const i=this.strings;let a=!1;if(void 0===i)e=X(this,e,t,0),a=!T(e)||e!==this._$AH&&e!==G,a&&(this._$AH=e);else{const r=e;let s,n;for(e=i[0],s=0;s<i.length-1;s++)n=X(this,r[o+s],t,s),n===G&&(n=this._$AH[s]),a||=!T(n)||n!==this._$AH[s],n===q?e=q:e!==q&&(e+=(n??"")+i[s+1]),this._$AH[s]=n}a&&!r&&this.j(e)}j(e){e===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class re extends oe{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===q?void 0:e}}class ie extends oe{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==q)}}class ae extends oe{constructor(e,t,o,r,i){super(e,t,o,r,i),this.type=5}_$AI(e,t=this){if((e=X(this,e,t,0)??q)===G)return;const o=this._$AH,r=e===q&&o!==q||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,i=e!==q&&(o===q||r);r&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){X(this,e)}}const ne=x.litHtmlPolyfillSupport;ne?.(J,te),(x.litHtmlVersions??=[]).push("3.3.3");const le=globalThis;class de extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,o)=>{const r=o?.renderBefore??t;let i=r._$litPart$;if(void 0===i){const e=o?.renderBefore??null;r._$litPart$=i=new te(t.insertBefore(H(),e),e,void 0,o??{})}return i._$AI(e),i})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}}de._$litElement$=!0,de.finalized=!0,le.litElementHydrateSupport?.({LitElement:de});const ce=le.litElementPolyfillSupport;ce?.({LitElement:de}),(le.litElementVersions??=[]).push("4.2.2");const he=e=>(t,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},_e={attribute:!0,type:String,converter:f,reflect:!1,hasChanged:$},me=(e=_e,t,o)=>{const{kind:r,metadata:i}=o;let a=globalThis.litPropertyMetadata.get(i);if(void 0===a&&globalThis.litPropertyMetadata.set(i,a=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),a.set(o.name,e),"accessor"===r){const{name:r}=o;return{set(o){const i=t.get.call(this);t.set.call(this,o),this.requestUpdate(r,i,e,!0,o)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=o;return function(o){const i=this[r];t.call(this,o),this.requestUpdate(r,i,e,!0,o)}}throw Error("Unsupported decorator location: "+r)};function pe(e){return(t,o)=>"object"==typeof o?me(e,t,o):((e,t,o)=>{const r=t.hasOwnProperty(o);return t.constructor.createProperty(o,e),r?Object.getOwnPropertyDescriptor(t,o):void 0})(e,t,o)}function ue(e){return pe({...e,state:!0,attribute:!1})}const ge="another-power-flow-card-ha",be="another-power-flow-card-ha-editor",ye=106,fe=[{name_it:"AUTO EV",name_en:"EV CHARGER",icon:"mdi:car-electric",color:"#EC4899",demoWatts:1840},{name_it:"POMPA CAL.",name_en:"HEAT PUMP",icon:"mdi:heat-pump",color:"#F97316",demoWatts:620}],$e={x:171,y:14,width:138,height:106},we={x:328,y:14,width:138,height:106},ve={x:14,y:158,width:138,height:106},xe={x:328,y:158,width:138,height:106},Ce={x:156,y:302,width:168,height:106},ke=[{key:"pv_home",points:[{x:260,y:120},{x:260,y:189},{x:328,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.65,rounded:!0},{key:"pv_grid",points:[{x:220,y:120},{x:220,y:189},{x:152,y:189}],pillLong:18,pillShort:6,scale:700,initialPhase:.72,rounded:!0},{key:"pv_batt",points:[{x:240,y:120},{x:240,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.5,rounded:!1},{key:"grid_home",points:[{x:152,y:211},{x:328,y:211}],pillLong:18,pillShort:6,scale:700,initialPhase:.3,rounded:!1},{key:"grid_batt",points:[{x:152,y:233},{x:220,y:233},{x:220,y:302}],pillLong:18,pillShort:6,scale:700,initialPhase:.35,rounded:!0},{key:"batt_home",points:[{x:260,y:302},{x:260,y:233},{x:328,y:233}],pillLong:18,pillShort:6,scale:700,initialPhase:.7,rounded:!0},{key:"home_losses",points:[{x:397,y:158},{x:397,y:120}],pillLong:16,pillShort:6,scale:180,initialPhase:.5,rounded:!1}].reduce((e,t)=>(e[t.key]=t,e),{}),Ae={isLight:!1,pageBg:"#1C1C1C",cardBg:"#242424",cardBorder:"#363636",textPrimary:"#E1E1E1",textMuted:"#9B9B9B",trackIdle:"#2F2F2F",barTrack:"#2F2F2F",pv:"#F59E0B",pvTrack:"#5B3D0E",losses:"#A3E635",lossesTrack:"#3A4F14",home:"#10B981",gridIn:"#38BDF8",gridInTrack:"#103F5C",pillInBg:"#0E2E42",gridOut:"#A855F7",gridOutTrack:"#432066",pillOutBg:"#321B4B",gridBattPill:"#E1E1E1",gridBattTrack:"#454545",battChg:"#10B981",battChgText:"#34D399",battChgPower:"#34D399",battChgTrack:"#0E4B38",pillChgBg:"#0F3325",battDis:"#22D3EE",battDisTrack:"#0E4A5A",pillDisBg:"#103538",battIdleBar:"#38BDF8",pillIdleBg:"#2E2E2E"},Le={isLight:!0,pageBg:"#FFFFFF",cardBg:"#F8FAFC",cardBorder:"#CBD5E1",textPrimary:"#0F172A",textMuted:"#64748B",trackIdle:"#E2E8F0",barTrack:"#E2E8F0",pv:"#D97706",pvTrack:"#FCD34D",losses:"#65A30D",lossesTrack:"#BEF264",home:"#059669",gridIn:"#0284C7",gridInTrack:"#7DD3FC",pillInBg:"#E0F2FE",gridOut:"#7C3AED",gridOutTrack:"#C4B5FD",pillOutBg:"#EDE9FE",gridBattPill:"#475569",gridBattTrack:"#94A3B8",battChg:"#059669",battChgText:"#15803D",battChgPower:"#059669",battChgTrack:"#6EE7B7",pillChgBg:"#DCFCE7",battDis:"#0891B2",battDisTrack:"#67E8F9",pillDisBg:"#CFFAFE",battIdleBar:"#0284C7",pillIdleBg:"#E2E8F0"},Me=3420,Ee=55,Se=780,Be=-1340,He=1245,Te=82;function Fe(e,t,o){return Math.min(o,Math.max(t,e))}function Pe(e){if("number"==typeof e&&Number.isFinite(e))return e;if("string"==typeof e){const t=Number.parseFloat(e.trim());if(Number.isFinite(t))return t}return 1}function Ie(...e){for(const t of e)if("string"==typeof t&&t.trim().length>0)return t.trim();return""}function ze(e){return"auto"===e||"dark"===e||"light"===e}function Ve(e){return"watts"===e||"auto_kw"===e||"kw"===e}function De(e,t=""){if(Array.isArray(e)&&3===e.length){const t=e.map(e=>Fe(Math.round(Number(e)||0),0,255));return`#${t.map(e=>e.toString(16).padStart(2,"0")).join("").toUpperCase()}`}if("string"==typeof e){const t=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(t))return t.toUpperCase();if(/^#[0-9a-fA-F]{3}$/.test(t)){const e=t[1],o=t[2],r=t[3];return`#${e}${e}${o}${o}${r}${r}`.toUpperCase()}}return t}function Oe(e){const t=De(e,"#000000");return[Number.parseInt(t.slice(1,3),16),Number.parseInt(t.slice(3,5),16),Number.parseInt(t.slice(5,7),16)]}function Ne(e,t,o){const r=Fe(o,0,1),[i,a,s]=Oe(e),[n,l,d]=Oe(t);return`#${[Math.round(n+(i-n)*r),Math.round(l+(a-l)*r),Math.round(d+(s-d)*r)].map(e=>e.toString(16).padStart(2,"0")).join("").toUpperCase()}`}function Re(e){const[t,o,r]=Oe(e),i=e=>{const t=e/255;return t<=.03928?t/12.92:Math.pow((t+.055)/1.055,2.4)};return.2126*i(t)+.7152*i(o)+.0722*i(r)}function Ue(e){const t=e??{},o=t.entities??{},r="it"===(i=t.language)||"en"===i?t.language:"it";var i;const a={pv_power:Ie(o.pv_power,t.pv_power,t.pv_power_entity),grid_power:Ie(o.grid_power,t.grid_power,t.grid_power_entity),battery_soc:Ie(o.battery_soc,t.battery_soc,t.battery_soc_entity),battery_power:Ie(o.battery_power,t.battery_power,t.battery_power_entity),load_power:Ie(o.load_power,t.load_power,t.load_power_entity),inverter_losses:Ie(o.inverter_losses,t.inverter_losses,t.inverter_losses_entity)},s=(Array.isArray(t.individual)?t.individual.slice(0,2):[]).map((e,t)=>function(e,t,o){const r=fe[t],i=e??{},a="it"===o?r.name_it:r.name_en;return{index:t,entity:Ie(i.entity),name:Ie(i.name,a),icon:Ie(i.icon,r.icon),color:De(i.color,r.color),secondary_entity:Ie(i.secondary_entity),max_power:"number"==typeof i.max_power&&Number.isFinite(i.max_power)&&i.max_power>0?i.max_power:0,threshold:"number"==typeof i.threshold&&Number.isFinite(i.threshold)&&i.threshold>=0?i.threshold:20,show_zero:!1!==i.show_zero,show_home_percent:!1!==i.show_home_percent,subtract_from_home:Boolean(i.subtract_from_home),invert_sign:Boolean(i.invert_sign)}}(e,t,r)),n=t.nodes??{},l={pv:{name:Ie(n.pv?.name),icon:Ie(n.pv?.icon),color:De(n.pv?.color)},losses:{name:Ie(n.losses?.name),icon:Ie(n.losses?.icon),color:De(n.losses?.color)},grid:{name:Ie(n.grid?.name),icon:Ie(n.grid?.icon),color:De(n.grid?.color),export_color:De(n.grid?.export_color)},home:{name:Ie(n.home?.name),icon:Ie(n.home?.icon),color:De(n.home?.color)},battery:{name:Ie(n.battery?.name),icon:Ie(n.battery?.icon),color:De(n.battery?.color),discharge_color:De(n.battery?.discharge_color)}},d="number"==typeof t.min_flow_watts&&Number.isFinite(t.min_flow_watts)&&t.min_flow_watts>=0?t.min_flow_watts:20,c="number"==typeof t.grid_import_threshold&&Number.isFinite(t.grid_import_threshold)&&t.grid_import_threshold>=0?t.grid_import_threshold:100,h="number"==typeof t.flow_speed&&Number.isFinite(t.flow_speed)?Fe(t.flow_speed,.25,3):1,_=1===t.power_decimals||2===t.power_decimals?t.power_decimals:0,m="number"==typeof t.card_radius&&Number.isFinite(t.card_radius)?Fe(t.card_radius,0,32):20,p="number"==typeof t.outer_radius&&Number.isFinite(t.outer_radius)?Fe(t.outer_radius,0,32):20;return{title:"string"==typeof t.title?t.title.trim():"",entities:a,individual:s,nodes:l,show_solar:!1!==t.show_solar,show_losses:!1!==t.show_losses,show_battery:!1!==t.show_battery,show_home_mix_bar:!1!==t.show_home_mix_bar,show_battery_bar:!1!==t.show_battery_bar,show_status_pills:!1!==t.show_status_pills,theme:ze(t.theme)?t.theme:"auto",language:r,invert_grid:Boolean(t.invert_grid)||Pe(t.grid_import_sign)<0,invert_battery:Boolean(t.invert_battery)||Pe(t.battery_charge_sign)<0,grid_import_threshold:c,min_flow_watts:d,animate_dots:!1!==t.animate_dots,flow_speed:h,power_format:Ve(t.power_format)?t.power_format:"watts",power_decimals:_,card_radius:m,outer_radius:p,transparent_background:Boolean(t.transparent_background),background_color:De(t.background_color),card_background_color:De(t.card_background_color),border_color:De(t.border_color),background_color_dark:De(t.background_color_dark),card_background_color_dark:De(t.card_background_color_dark),border_color_dark:De(t.border_color_dark),background_color_light:De(t.background_color_light),card_background_color_light:De(t.card_background_color_light),border_color_light:De(t.border_color_light),demo_mode:Boolean(t.demo_mode)}}function We(e,t){if(!e||!t)return null;const o=e.states[t];if(!o)return null;const r=o.state?.trim();if(!r)return null;const i=r.toLowerCase();if("unavailable"===i||"unknown"===i||"none"===i||"nan"===i)return null;const a=r.replace(",","."),s=Number.parseFloat(a);return Number.isFinite(s)?s:null}function je(e,t){const o=We(e,t);if(null===o)return null;const r=e?.states[t]?.attributes?.unit_of_measurement;if("string"==typeof r){const e=r.trim().toLowerCase();if("kw"===e)return 1e3*o;if("mw"===e)return 1e6*o}return o}function Ge(e,t){if(!e||!t)return"";const o=e.states[t];if(!o)return"";const r=o.state?.trim();if(!r)return"";const i=r.toLowerCase();if("unavailable"===i||"unknown"===i||"none"===i)return"";const a="string"==typeof o.attributes?.unit_of_measurement?o.attributes.unit_of_measurement.trim():"";return a?`${r} ${a}`:r}function qe(e,t,o=0){if(null===e||!Number.isFinite(e))return"-- W";const r=Math.abs(e)<.05?0:e;if("kw"===t||"auto_kw"===t&&Math.abs(r)>=1e3){return`${(r/1e3).toFixed(0===o?2:o)} kW`}return`${r.toFixed(o)} W`}function Ze(e,t,o=0){if(null===e||!Number.isFinite(e))return"-- W";const r=Math.round(e);if(0===r)return"kw"===t?`${(0).toFixed(0===o?2:o)} kW`:"0 W";const i=qe(Math.abs(e),t,o);return r>0?`+${i}`:`-${i}`}function Ke(e,t,o=!0){let r;r="light"===t.theme||"dark"!==t.theme&&("boolean"==typeof e?.themes?.darkMode?!e.themes.darkMode:!o);const i=r?{...Le}:{...Ae},a=r?t.background_color_light||t.background_color:t.background_color_dark||t.background_color,s=r?t.card_background_color_light||t.card_background_color:t.card_background_color_dark||t.card_background_color,n=r?t.border_color_light||t.border_color:t.border_color_dark||t.border_color;if(a&&(i.pageBg=a),s){i.cardBg=s;const e=Re(s)>=.35;if(e!==r){const t=e?Le:Ae;i.textPrimary=t.textPrimary,i.textMuted=t.textMuted,i.barTrack=t.barTrack,i.pillIdleBg=t.pillIdleBg,i.trackIdle=t.trackIdle}}n&&(i.cardBorder=n);const l=r?.45:.32,d=r?.16:.22;return t.nodes.pv.color&&(i.pv=t.nodes.pv.color,i.pvTrack=Ne(i.pv,i.cardBg,l)),t.nodes.losses.color&&(i.losses=t.nodes.losses.color,i.lossesTrack=Ne(i.losses,i.cardBg,l)),t.nodes.home.color&&(i.home=t.nodes.home.color),t.nodes.grid.color&&(i.gridIn=t.nodes.grid.color,i.gridInTrack=Ne(i.gridIn,i.cardBg,l),i.pillInBg=Ne(i.gridIn,i.cardBg,d)),t.nodes.grid.export_color&&(i.gridOut=t.nodes.grid.export_color,i.gridOutTrack=Ne(i.gridOut,i.cardBg,l),i.pillOutBg=Ne(i.gridOut,i.cardBg,d)),t.nodes.battery.color&&(i.battChg=t.nodes.battery.color,i.battChgText=i.battChg,i.battChgPower=i.battChg,i.battChgTrack=Ne(i.battChg,i.cardBg,l),i.pillChgBg=Ne(i.battChg,i.cardBg,d)),t.nodes.battery.discharge_color&&(i.battDis=t.nodes.battery.discharge_color,i.battDisTrack=Ne(i.battDis,i.cardBg,l),i.pillDisBg=Ne(i.battDis,i.cardBg,d)),i}function Qe(e,t,o){const r=t.demo_mode||!function(e){const t=Object.values(e.entities).some(e=>e.length>0),o=e.individual.some(e=>e.entity.length>0);return t||o}(t),i="it"===t.language;let a,s,n,l,d,c;if(r)a=t.show_solar?Me:0,s=t.show_losses?Ee:0,n=Se,l=Be,d=t.show_battery?He:0,c=t.show_battery?Te:null;else{const o=t.show_solar?je(e,t.entities.pv_power):0,r=je(e,t.entities.grid_power),i=t.show_battery?je(e,t.entities.battery_power):0,h=je(e,t.entities.load_power),_=t.show_battery?function(e,t){const o=We(e,t);return null===o?null:Fe(o,0,100)}(e,t.entities.battery_soc):null,m=t.show_losses&&t.entities.inverter_losses?je(e,t.entities.inverter_losses):0;a=null!==o?Math.max(0,o):null,n=null!==h?Math.max(0,h):null,s=null!==m?Math.max(0,m):null,l=null!==r?r*(t.invert_grid?-1:1):null,d=null!==i?i*(t.invert_battery?-1:1):null,c=_}const h=[];let _=0;for(const i of t.individual){let a;if(r)a=fe[i.index].demoWatts;else if(i.entity){const t=je(e,i.entity);a=null!==t?Math.max(0,i.invert_sign?-t:t):null}else a=null;const s=a??0,l=s>i.threshold;if(!i.show_zero&&s<=i.threshold&&!r)continue;if(!r&&!i.entity)continue;i.subtract_from_home&&null!==a&&(_+=s);const d=0===h.length?"home_extra_0":"home_extra_1",c=Ne(i.color,o.cardBg,o.isLight?.45:.32),m=Ne(i.color,o.cardBg,o.isLight?.16:.22),p=i.secondary_entity?Ge(e,i.secondary_entity):"",u=n??0,g=!p&&i.show_home_percent&&u>20&&null!==a?`${Math.min(100,Math.round(s/u*100))}%`:"",b=i.max_power>0?Fe(s/i.max_power,0,1):l?1:0;h.push({index:i.index,segmentKey:d,config:i,watts:a,active:l,valueLabel:qe(a,t.power_format,t.power_decimals),badgeLabel:p||g,fillRatio:b,accentColor:i.color,trackColor:c,pillBg:m,pillText:i.color})}const m=null!==n?Math.max(0,n-_):null,p=a??0,u=n??0,g=l??0,b=d??0,y=s??0,f=g>0?g:0,$=g<0?-g:0,w=b>0?b:0,v=b<0?-b:0,x=Math.min(p,u),C=t.show_battery?Math.min(Math.max(0,p-x),w):0,k=Math.min(Math.max(0,p-x-C),$),A=t.show_battery?Math.min(Math.max(0,u-x),v):0,L=Math.min(Math.max(0,u-x-A),f),M=t.show_battery?Math.min(Math.max(0,w-C),Math.max(0,f-L)):0,E=t.show_losses?y:0,S={pv_home:x,pv_grid:k,pv_batt:C,grid_home:L,grid_batt:M,batt_home:A,home_losses:E,home_extra_0:h[0]?.watts??0,home_extra_1:h[1]?.watts??0},B=t.min_flow_watts,H=t.grid_import_threshold,T={pv_home:t.show_solar&&x>B,pv_grid:t.show_solar&&k>B,pv_batt:t.show_solar&&t.show_battery&&C>B,grid_home:L>H,grid_batt:t.show_battery&&M>H,batt_home:t.show_battery&&A>B,home_losses:t.show_losses&&E>5,home_extra_0:Boolean(h[0]?.active),home_extra_1:Boolean(h[1]?.active)},F=g>H?"import":g<-B?"export":"idle",P=b>B?"charge":b<-B?"discharge":"idle",I="import"===F?i?"PRELEVA":"IMPORT":"export"===F?i?"IMMETTE":"EXPORT":i?"NEUTRA":"IDLE",z="charge"===P?i?"CARICA":"CHARGING":"discharge"===P?i?"SCARICA":"DISCHARGE":"IDLE",V=null===d?"-- W":"charge"===P?Ze(Math.abs(b),t.power_format,t.power_decimals):"discharge"===P?Ze(-Math.abs(b),t.power_format,t.power_decimals):qe(0,t.power_format,t.power_decimals),D=function(e,t,o,r,i,a,s){if(e<=5)return[];let n=Math.round(t/e*ye),l=Math.round(o/e*ye),d=Math.round(r/e*ye);t<=15?n=0:n<6&&(n=6),o<=15?l=0:l<6&&(l=6),r<=a?d=0:d<6&&(d=6),t>i&&n<6&&(n=6),o>i&&l<6&&(l=6);const c=(n>0?1:0)+(l>0?1:0)+(d>0?1:0),h=ye-(c>1?2*(c-1):0),_=n+l+d;if(_>h&&_>0){n=n>0?Math.max(6,Math.floor(n*h/_)):0,l=l>0?Math.max(6,Math.floor(l*h/_)):0,d=d>0?Math.max(6,Math.floor(d*h/_)):0;const e=n+l+d-h;e>0&&(d>=n&&d>=l?d=Math.max(6,d-e):l>=n&&l>=d?l=Math.max(6,l-e):n=Math.max(6,n-e))}const m=n+l+d;if(m>0&&m<h){const e=h-m;n>=l&&n>=d&&n>0?n+=e:l>=n&&l>=d&&l>0?l+=e:d>0&&(d+=e)}const p=[];let u=0;const g=(e,t,o)=>{t<=0||(p.push({kind:e,x:u,width:t,color:o}),u+=t+2)};return g("pv",n,s.pv),g("batt",l,s.battDis),g("grid",d,s.gridIn),p}(u,x,A,L,B,H,o);return{isDemo:r,pvActive:t.show_solar&&p>B,lossesActive:t.show_losses&&y>5,gridMode:F,batteryMode:P,solarWatts:a,inverterWatts:s,homeWatts:m,gridSignedWatts:l,batterySignedWatts:d,batterySocPercent:c,solarLabel:qe(a,t.power_format,t.power_decimals),lossesLabel:qe(s,t.power_format,t.power_decimals),homeLabel:qe(m,t.power_format,t.power_decimals),gridLabel:null===l?"-- W":qe(Math.abs(l),t.power_format,t.power_decimals),gridPillLabel:I,batterySocLabel:(O=c,null!==O&&Number.isFinite(O)?`${Math.round(Fe(O,0,100))}%`:"--%"),batteryPowerLabel:V,batteryStateLabel:z,flows:S,activeTracks:T,homeMixSegments:D,extraLoads:h};var O}function Ye(e){let t=0;for(let o=1;o<e.length;o++)t+=Math.hypot(e[o].x-e[o-1].x,e[o].y-e[o-1].y);return t}function Je(e,t,o,r,i,a=1){if(!t||!Number.isFinite(o)||i<=0)return e;const s=Ye(r.points);if(s<=0)return e;let n=(e+Fe(o/r.scale,1,6)/.06*a*i/s)%1;return n<0&&(n+=1),n}function Xe(e,t){const o=e.points,r=Ye(o),i=Fe(t,0,1)*r;let a=0,s=o[0].x,n=o[0].y,l=!1;for(let e=1;e<o.length;e++){const t=o[e-1],r=o[e],d=r.x-t.x,c=r.y-t.y,h=Math.hypot(d,c);if(!(h<=0)){if(a+h>=i||e===o.length-1){const e=Fe((i-a)/h,0,1);s=t.x+d*e,n=t.y+c*e,l=Math.abs(c)>Math.abs(d);break}a+=h}}const d=l?e.pillShort:e.pillLong,c=l?e.pillLong:e.pillShort;return{x:s-d/2,y:n-c/2,width:d,height:c}}const et={pv_power:"Sensore Potenza Solare (PV)",grid_power:"Sensore Potenza Rete",battery_soc:"Sensore Batteria SOC (%)",battery_power:"Sensore Potenza Batteria",load_power:"Sensore Carico Casa",inverter_losses:"Sensore Perdite Inverter (opzionale)",show_solar:"Mostra riquadro Solare",show_losses:"Mostra riquadro Perdite",show_battery:"Mostra riquadro Batteria",entity:"Sensore potenza carico",name:"Titolo riquadro",icon:"Icona MDI",secondary_entity:"Entità secondaria / badge (opzionale)",max_power:"Potenza massima barra (W, 0 = barra fissa)",threshold:"Soglia attivazione flusso (W)",show_zero:"Mostra riquadro anche a 0 W",show_home_percent:"Mostra % sul carico Casa (se senza badge)",subtract_from_home:"Sottrai questo consumo dal totale Casa",invert_sign:"Inverti segno sensore",pv_name:"Solare — Titolo",pv_icon:"Solare — Icona",losses_name:"Perdite — Titolo",losses_icon:"Perdite — Icona",grid_name:"Rete — Titolo",grid_icon:"Rete — Icona",home_name:"Casa — Titolo",home_icon:"Casa — Icona",battery_name:"Batteria — Titolo (senza pillole)",battery_icon:"Batteria — Icona",grid_import_threshold:"Soglia prelievo Rete / PRELEVA (W)",min_flow_watts:"Soglia minima flusso animato (W)",invert_grid:"Inverti segno Rete (grid_import_sign = -1)",invert_battery:"Inverti segno Batteria (battery_charge_sign = -1)",power_format:"Formato potenza",power_decimals:"Decimali potenza",animate_dots:"Anima indicatori sui flussi",flow_speed:"Velocità animazione flussi",show_home_mix_bar:"Mostra barra mix fonti su Casa",show_battery_bar:"Mostra barra % su Batteria",show_status_pills:"Mostra badge stato (PRELEVA / CARICA)",title:"Titolo esterno card (opzionale)",theme:"Tema",language:"Lingua etichette card",card_radius:"Raggio angoli riquadri (px)",outer_radius:"Raggio angoli card esterna (px)",transparent_background:"Sfondo card esterna trasparente",demo_mode:"Modalità Demo (anteprima con dati simulati)"},tt={pv_power:"Solar Power Entity (PV)",grid_power:"Grid Power Entity",battery_soc:"Battery SOC Entity (%)",battery_power:"Battery Power Entity",load_power:"Home Load Power Entity",inverter_losses:"Inverter Losses Entity (optional)",show_solar:"Show Solar Tile",show_losses:"Show Losses Tile",show_battery:"Show Battery Tile",entity:"Load Power Entity",name:"Tile Title",icon:"MDI Icon",secondary_entity:"Secondary / Badge Entity (optional)",max_power:"Max Bar Power (W, 0 = solid accent)",threshold:"Flow Activation Threshold (W)",show_zero:"Show Tile at 0 W",show_home_percent:"Show % of Home Load (when no badge)",subtract_from_home:"Subtract Power from Home Total",invert_sign:"Invert Sensor Sign",pv_name:"Solar — Title",pv_icon:"Solar — Icon",losses_name:"Losses — Title",losses_icon:"Losses — Icon",grid_name:"Grid — Title",grid_icon:"Grid — Icon",home_name:"Home — Title",home_icon:"Home — Icon",battery_name:"Battery — Title (when pills hidden)",battery_icon:"Battery — Icon",grid_import_threshold:"Grid Import Threshold (W)",min_flow_watts:"Minimum Flow Threshold (W)",invert_grid:"Invert Grid Sign (grid_import_sign = -1)",invert_battery:"Invert Battery Sign (battery_charge_sign = -1)",power_format:"Power Format",power_decimals:"Power Decimals",animate_dots:"Animate Flow Pulses",flow_speed:"Animation Speed Multiplier",show_home_mix_bar:"Show Home Source-Mix Bar",show_battery_bar:"Show Battery SOC Bar",show_status_pills:"Show Status Pills (IMPORT / CHARGING)",title:"Outer Card Title (optional)",theme:"Theme",language:"Card Label Language",card_radius:"Inner Tile Corner Radius (px)",outer_radius:"Outer Card Corner Radius (px)",transparent_background:"Transparent Outer Card Background",demo_mode:"Demo Mode (simulated preview)"};let ot=class extends de{constructor(){super(...arguments),this._hasHaForm=!1,this._computeLabel=e=>{const t=e.name??"";return(this._isItalian()?et:tt)[t]??t}}connectedCallback(){super.connectedCallback(),this._ensureHaForm()}setConfig(e){this._config=e}async _ensureHaForm(){if(customElements.get("ha-form"))return void(this._hasHaForm=!0);const e=window.loadCardHelpers;if("function"==typeof e)try{await e()}catch{}customElements.get("ha-form")?this._hasHaForm=!0:customElements.whenDefined("ha-form").then(()=>{this._hasHaForm=!0})}_isItalian(){return!this.hass?.language||this.hass.language.toLowerCase().startsWith("it")}_emitConfig(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}_cloneBaseConfig(){const e=this._config??{type:"custom:another-power-flow-card-ha"};return{...e,entities:{...e.entities??{}},individual:Array.isArray(e.individual)?e.individual.map(e=>({...e})):[],nodes:e.nodes?{pv:e.nodes.pv?{...e.nodes.pv}:void 0,losses:e.nodes.losses?{...e.nodes.losses}:void 0,grid:e.nodes.grid?{...e.nodes.grid}:void 0,home:e.nodes.home?{...e.nodes.home}:void 0,battery:e.nodes.battery?{...e.nodes.battery}:void 0}:void 0}}_renderColorControl(e,t,o,r,i){const a=Boolean(t),s=t||o,n=this._isItalian();return W`
      <div class="color-row">
        <div class="color-meta">
          <span class="color-label">${e}</span>
          <span class="color-hex ${a?"is-custom":""}">
            ${s} ${a?"· Custom":"(Default)"}
          </span>
        </div>
        <div class="color-actions">
          <input
            class="color-picker"
            type="color"
            .value=${s}
            aria-label=${e}
            @change=${e=>{const t=De(e.target.value);t&&(t===o.toUpperCase()?i():r(t))}}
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
    `}_mainEntitiesData(){const e=Ue(this._config);return{pv_power:e.entities.pv_power||void 0,grid_power:e.entities.grid_power||void 0,battery_soc:e.entities.battery_soc||void 0,battery_power:e.entities.battery_power||void 0,load_power:e.entities.load_power||void 0,inverter_losses:e.entities.inverter_losses||void 0,show_solar:e.show_solar,show_losses:e.show_losses,show_battery:e.show_battery}}_mainEntitiesSchema(){const e={entity:{domain:["sensor","input_number","number"]}};return[{name:"pv_power",selector:e},{name:"grid_power",selector:e},{name:"battery_soc",selector:e},{name:"battery_power",selector:e},{name:"load_power",selector:e},{name:"inverter_losses",selector:e},{type:"grid",name:"",schema:[{name:"show_solar",selector:{boolean:{}}},{name:"show_losses",selector:{boolean:{}}},{name:"show_battery",selector:{boolean:{}}}]}]}_onMainEntitiesChanged(e){const t=this._cloneBaseConfig(),o={},r=["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"];for(const t of r){const r=e[t];"string"==typeof r&&r.trim()&&(o[t]=r.trim())}t.entities=o,delete t.pv_power,delete t.grid_power,delete t.battery_soc,delete t.battery_power,delete t.load_power,delete t.inverter_losses,delete t.pv_power_entity,delete t.grid_power_entity,delete t.battery_soc_entity,delete t.battery_power_entity,delete t.load_power_entity,delete t.inverter_losses_entity,!1===e.show_solar?t.show_solar=!1:delete t.show_solar,!1===e.show_losses?t.show_losses=!1:delete t.show_losses,!1===e.show_battery?t.show_battery=!1:delete t.show_battery,this._emitConfig(t)}_extraLoadData(e){const t=this._config?.individual?.[e],o=fe[e],r="it"===Ue(this._config).language?o.name_it:o.name_en;return{entity:t?.entity||void 0,name:t?.name??r,icon:t?.icon??o.icon,secondary_entity:t?.secondary_entity||void 0,max_power:t?.max_power??0,threshold:t?.threshold??20,show_zero:!1!==t?.show_zero,show_home_percent:!1!==t?.show_home_percent,subtract_from_home:Boolean(t?.subtract_from_home),invert_sign:Boolean(t?.invert_sign)}}_extraLoadSchema(){return[{name:"entity",selector:{entity:{domain:["sensor","input_number","number"]}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"secondary_entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"max_power",selector:{number:{min:0,max:5e4,step:100,mode:"box",unit_of_measurement:"W"}}},{name:"threshold",selector:{number:{min:0,max:1e3,step:5,mode:"box",unit_of_measurement:"W"}}}]},{type:"grid",name:"",schema:[{name:"show_zero",selector:{boolean:{}}},{name:"show_home_percent",selector:{boolean:{}}},{name:"subtract_from_home",selector:{boolean:{}}},{name:"invert_sign",selector:{boolean:{}}}]}]}_commitExtraLoad(e,t){const o=this._cloneBaseConfig(),r=[...o.individual??[]];for(;r.length<=e;)r.push({});for(r[e]=t;r.length>0&&0===Object.keys(r[r.length-1]).length;)r.pop();r.length>0?o.individual=r:delete o.individual,this._emitConfig(o)}_onExtraLoadChanged(e,t){const o=this._config?.individual?.[e],r={};t.entity?.trim()&&(r.entity=t.entity.trim()),t.name?.trim()&&(r.name=t.name.trim()),t.icon?.trim()&&(r.icon=t.icon.trim());const i=De(o?.color);i&&(r.color=i),t.secondary_entity?.trim()&&(r.secondary_entity=t.secondary_entity.trim()),"number"==typeof t.max_power&&t.max_power>0&&(r.max_power=t.max_power),"number"==typeof t.threshold&&20!==t.threshold&&(r.threshold=t.threshold),!1===t.show_zero&&(r.show_zero=!1),!1===t.show_home_percent&&(r.show_home_percent=!1),t.subtract_from_home&&(r.subtract_from_home=!0),t.invert_sign&&(r.invert_sign=!0),this._commitExtraLoad(e,r)}_setExtraLoadColor(e,t){const o={...this._config?.individual?.[e]??{}};t?o.color=t:delete o.color,this._commitExtraLoad(e,o)}_clearExtraLoad(e){const t=this._cloneBaseConfig(),o=[...t.individual??[]];o.splice(e,1),o.length>0?t.individual=o:delete t.individual,this._emitConfig(t)}_nodesData(){const e=this._config?.nodes??{};return{pv_name:e.pv?.name??"",pv_icon:e.pv?.icon??"",losses_name:e.losses?.name??"",losses_icon:e.losses?.icon??"",grid_name:e.grid?.name??"",grid_icon:e.grid?.icon??"",home_name:e.home?.name??"",home_icon:e.home?.icon??"",battery_name:e.battery?.name??"",battery_icon:e.battery?.icon??""}}_nodesSchema(){return[{type:"grid",name:"",schema:[{name:"pv_name",selector:{text:{}}},{name:"pv_icon",selector:{icon:{}}},{name:"losses_name",selector:{text:{}}},{name:"losses_icon",selector:{icon:{}}},{name:"grid_name",selector:{text:{}}},{name:"grid_icon",selector:{icon:{}}},{name:"home_name",selector:{text:{}}},{name:"home_icon",selector:{icon:{}}},{name:"battery_name",selector:{text:{}}},{name:"battery_icon",selector:{icon:{}}}]}]}_cleanupNodesObject(e){const t={};for(const o of["pv","losses","grid","home","battery"]){const r=e[o];r&&Object.keys(r).length>0&&(t[o]=r)}return Object.keys(t).length>0?t:void 0}_onNodesChanged(e){const t=this._cloneBaseConfig(),o=t.nodes??{},r={},i=De(o.pv?.color);(e.pv_name?.trim()||e.pv_icon?.trim()||i)&&(r.pv={},e.pv_name?.trim()&&(r.pv.name=e.pv_name.trim()),e.pv_icon?.trim()&&(r.pv.icon=e.pv_icon.trim()),i&&(r.pv.color=i));const a=De(o.losses?.color);(e.losses_name?.trim()||e.losses_icon?.trim()||a)&&(r.losses={},e.losses_name?.trim()&&(r.losses.name=e.losses_name.trim()),e.losses_icon?.trim()&&(r.losses.icon=e.losses_icon.trim()),a&&(r.losses.color=a));const s=De(o.grid?.color),n=De(o.grid?.export_color);(e.grid_name?.trim()||e.grid_icon?.trim()||s||n)&&(r.grid={},e.grid_name?.trim()&&(r.grid.name=e.grid_name.trim()),e.grid_icon?.trim()&&(r.grid.icon=e.grid_icon.trim()),s&&(r.grid.color=s),n&&(r.grid.export_color=n));const l=De(o.home?.color);(e.home_name?.trim()||e.home_icon?.trim()||l)&&(r.home={},e.home_name?.trim()&&(r.home.name=e.home_name.trim()),e.home_icon?.trim()&&(r.home.icon=e.home_icon.trim()),l&&(r.home.color=l));const d=De(o.battery?.color),c=De(o.battery?.discharge_color);(e.battery_name?.trim()||e.battery_icon?.trim()||d||c)&&(r.battery={},e.battery_name?.trim()&&(r.battery.name=e.battery_name.trim()),e.battery_icon?.trim()&&(r.battery.icon=e.battery_icon.trim()),d&&(r.battery.color=d),c&&(r.battery.discharge_color=c));const h=this._cleanupNodesObject(r);h?t.nodes=h:delete t.nodes,this._emitConfig(t)}_setNodeColor(e,t,o){const r=this._cloneBaseConfig(),i={...r.nodes??{}},a={...i[e]??{}};o?a[t]=o:delete a[t],i[e]=a;const s=this._cleanupNodesObject(i);s?r.nodes=s:delete r.nodes,this._emitConfig(r)}_resetNodes(){const e=this._cloneBaseConfig();delete e.nodes,this._emitConfig(e)}_flowsData(){const e=Ue(this._config);return{grid_import_threshold:e.grid_import_threshold,min_flow_watts:e.min_flow_watts,invert_grid:e.invert_grid,invert_battery:e.invert_battery,power_format:e.power_format,power_decimals:String(e.power_decimals),animate_dots:e.animate_dots,flow_speed:e.flow_speed,show_home_mix_bar:e.show_home_mix_bar,show_battery_bar:e.show_battery_bar,show_status_pills:e.show_status_pills}}_flowsSchema(){return[{type:"grid",name:"",schema:[{name:"grid_import_threshold",selector:{number:{min:0,max:1e3,step:5,mode:"box",unit_of_measurement:"W"}}},{name:"min_flow_watts",selector:{number:{min:0,max:500,step:5,mode:"box",unit_of_measurement:"W"}}},{name:"power_format",selector:{select:{mode:"dropdown",options:[{value:"watts",label:"Watt (%.0f W)"},{value:"auto_kw",label:"Auto kW (>= 1000 W)"},{value:"kw",label:this._isItalian()?"Sempre kW":"Always kW"}]}}},{name:"power_decimals",selector:{select:{mode:"dropdown",options:[{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"}]}}}]},{name:"flow_speed",selector:{number:{min:.25,max:3,step:.25,mode:"slider",unit_of_measurement:"x"}}},{type:"grid",name:"",schema:[{name:"invert_grid",selector:{boolean:{}}},{name:"invert_battery",selector:{boolean:{}}},{name:"animate_dots",selector:{boolean:{}}},{name:"show_home_mix_bar",selector:{boolean:{}}},{name:"show_battery_bar",selector:{boolean:{}}},{name:"show_status_pills",selector:{boolean:{}}}]}]}_onFlowsChanged(e){const t=this._cloneBaseConfig();"number"==typeof e.grid_import_threshold&&100!==e.grid_import_threshold?t.grid_import_threshold=e.grid_import_threshold:delete t.grid_import_threshold,"number"==typeof e.min_flow_watts&&20!==e.min_flow_watts?t.min_flow_watts=e.min_flow_watts:delete t.min_flow_watts,e.invert_grid?t.invert_grid=!0:delete t.invert_grid,delete t.grid_import_sign,e.invert_battery?t.invert_battery=!0:delete t.invert_battery,delete t.battery_charge_sign,e.power_format&&"watts"!==e.power_format?t.power_format=e.power_format:delete t.power_format;const o=Number(e.power_decimals);1===o||2===o?t.power_decimals=o:delete t.power_decimals,!1===e.animate_dots?t.animate_dots=!1:delete t.animate_dots,"number"==typeof e.flow_speed&&1!==e.flow_speed?t.flow_speed=e.flow_speed:delete t.flow_speed,!1===e.show_home_mix_bar?t.show_home_mix_bar=!1:delete t.show_home_mix_bar,!1===e.show_battery_bar?t.show_battery_bar=!1:delete t.show_battery_bar,!1===e.show_status_pills?t.show_status_pills=!1:delete t.show_status_pills,this._emitConfig(t)}_appearanceData(){const e=Ue(this._config);return{title:e.title,theme:e.theme,language:e.language,card_radius:e.card_radius,outer_radius:e.outer_radius,transparent_background:e.transparent_background,demo_mode:e.demo_mode}}_appearanceSchema(){const e=this._isItalian();return[{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:e?"Automatico (Home Assistant)":"Auto (Home Assistant)"},{value:"dark",label:e?"Scuro (#1C1C1C)":"Dark (#1C1C1C)"},{value:"light",label:e?"Chiaro (#FFFFFF)":"Light (#FFFFFF)"}]}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"it",label:"Italiano (SOLARE / RETE / CASA)"},{value:"en",label:"English (SOLAR / GRID / HOME)"}]}}},{name:"card_radius",selector:{number:{min:0,max:32,step:2,mode:"slider",unit_of_measurement:"px"}}},{name:"outer_radius",selector:{number:{min:0,max:32,step:2,mode:"slider",unit_of_measurement:"px"}}}]},{type:"grid",name:"",schema:[{name:"transparent_background",selector:{boolean:{}}},{name:"demo_mode",selector:{boolean:{}}}]}]}_onAppearanceChanged(e){const t=this._cloneBaseConfig();e.title?.trim()?t.title=e.title.trim():delete t.title,t.theme=e.theme??"auto",e.language&&"it"!==e.language?t.language=e.language:delete t.language,"number"==typeof e.card_radius&&20!==e.card_radius?t.card_radius=e.card_radius:delete t.card_radius,"number"==typeof e.outer_radius&&20!==e.outer_radius?t.outer_radius=e.outer_radius:delete t.outer_radius,e.transparent_background?t.transparent_background=!0:delete t.transparent_background,e.demo_mode?t.demo_mode=!0:delete t.demo_mode,this._emitConfig(t)}_setThemeColorField(e,t){const o=this._cloneBaseConfig();t?o[e]=t:delete o[e],this._emitConfig(o)}_resetAllThemeColors(){const e=this._cloneBaseConfig();delete e.background_color,delete e.card_background_color,delete e.border_color,delete e.background_color_dark,delete e.card_background_color_dark,delete e.border_color_dark,delete e.background_color_light,delete e.card_background_color_light,delete e.border_color_light,this._emitConfig(e)}_renderThemeColorsBlock(){const e=this._isItalian(),t=Ue(this._config),o=Boolean(t.background_color||t.card_background_color||t.border_color),r=o||Boolean(t.background_color_dark||t.card_background_color_dark||t.border_color_dark||t.background_color_light||t.card_background_color_light||t.border_color_light);return W`
      <div class="color-group">
        <div class="color-group-title">
          ${e?"Colori Tema Scuro (Dark)":"Dark Theme Colors"}
        </div>
        ${this._renderColorControl(e?"Sfondo canvas (Scuro)":"Canvas Background (Dark)",t.background_color_dark,Ae.pageBg,e=>this._setThemeColorField("background_color_dark",e),()=>this._setThemeColorField("background_color_dark",void 0))}
        ${this._renderColorControl(e?"Sfondo riquadri (Scuro)":"Tile Background (Dark)",t.card_background_color_dark,Ae.cardBg,e=>this._setThemeColorField("card_background_color_dark",e),()=>this._setThemeColorField("card_background_color_dark",void 0))}
        ${this._renderColorControl(e?"Bordi inattivi (Scuro)":"Idle Borders (Dark)",t.border_color_dark,Ae.cardBorder,e=>this._setThemeColorField("border_color_dark",e),()=>this._setThemeColorField("border_color_dark",void 0))}
      </div>

      <div class="color-group">
        <div class="color-group-title">
          ${e?"Colori Tema Chiaro (Light)":"Light Theme Colors"}
        </div>
        ${this._renderColorControl(e?"Sfondo canvas (Chiaro)":"Canvas Background (Light)",t.background_color_light,Le.pageBg,e=>this._setThemeColorField("background_color_light",e),()=>this._setThemeColorField("background_color_light",void 0))}
        ${this._renderColorControl(e?"Sfondo riquadri (Chiaro)":"Tile Background (Light)",t.card_background_color_light,Le.cardBg,e=>this._setThemeColorField("card_background_color_light",e),()=>this._setThemeColorField("card_background_color_light",void 0))}
        ${this._renderColorControl(e?"Bordi inattivi (Chiaro)":"Idle Borders (Light)",t.border_color_light,Le.cardBorder,e=>this._setThemeColorField("border_color_light",e),()=>this._setThemeColorField("border_color_light",void 0))}
      </div>

      ${o?W`
            <div class="color-group">
              <div class="color-group-title">
                ${e?"Override globali YAML (applicati a entrambi i temi)":"Global YAML Overrides (both themes)"}
              </div>
              ${t.background_color?this._renderColorControl(e?"Sfondo globale (background_color)":"Global Background",t.background_color,Ae.pageBg,e=>this._setThemeColorField("background_color",e),()=>this._setThemeColorField("background_color",void 0)):W``}
              ${t.card_background_color?this._renderColorControl(e?"Sfondo riquadri globale":"Global Tile Background",t.card_background_color,Ae.cardBg,e=>this._setThemeColorField("card_background_color",e),()=>this._setThemeColorField("card_background_color",void 0)):W``}
              ${t.border_color?this._renderColorControl(e?"Bordi globali":"Global Border",t.border_color,Ae.cardBorder,e=>this._setThemeColorField("border_color",e),()=>this._setThemeColorField("border_color",void 0)):W``}
            </div>
          `:W``}

      <div class="section-actions">
        <button
          type="button"
          class="btn-secondary"
          ?disabled=${!r}
          @click=${()=>this._resetAllThemeColors()}
        >
          ${e?"↺ Ripristina tutti gli sfondi/bordi default":"↺ Reset All Background & Border Colors"}
        </button>
      </div>
    `}_renderNodesColorsBlock(){const e=this._isItalian(),t=Ue(this._config),o="light"===t.theme||"auto"===t.theme&&!1===this.hass?.themes?.darkMode?Le:Ae;return W`
      <div class="color-group">
        <div class="color-group-title">
          ${e?"Colori nodi (con reset singolo)":"Node Colors (individual reset)"}
        </div>
        ${this._renderColorControl(e?"Solare":"Solar",t.nodes.pv.color,o.pv,e=>this._setNodeColor("pv","color",e),()=>this._setNodeColor("pv","color",void 0))}
        ${this._renderColorControl(e?"Perdite":"Losses",t.nodes.losses.color,o.losses,e=>this._setNodeColor("losses","color",e),()=>this._setNodeColor("losses","color",void 0))}
        ${this._renderColorControl(e?"Rete (Prelievo)":"Grid (Import)",t.nodes.grid.color,o.gridIn,e=>this._setNodeColor("grid","color",e),()=>this._setNodeColor("grid","color",void 0))}
        ${this._renderColorControl(e?"Rete (Immissione)":"Grid (Export)",t.nodes.grid.export_color,o.gridOut,e=>this._setNodeColor("grid","export_color",e),()=>this._setNodeColor("grid","export_color",void 0))}
        ${this._renderColorControl(e?"Casa":"Home",t.nodes.home.color,o.home,e=>this._setNodeColor("home","color",e),()=>this._setNodeColor("home","color",void 0))}
        ${this._renderColorControl(e?"Batteria (Carica)":"Battery (Charge)",t.nodes.battery.color,o.battChg,e=>this._setNodeColor("battery","color",e),()=>this._setNodeColor("battery","color",void 0))}
        ${this._renderColorControl(e?"Batteria (Scarica)":"Battery (Discharge)",t.nodes.battery.discharge_color,o.battDis,e=>this._setNodeColor("battery","discharge_color",e),()=>this._setNodeColor("battery","discharge_color",void 0))}
      </div>
    `}_renderHaSection(e,t,o){return W`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${t}
        .computeLabel=${this._computeLabel}
        @value-changed=${e=>{e.stopPropagation(),e.detail?.value&&o(e.detail.value)}}
      ></ha-form>
    `}_renderFallbackEditor(){const e=this._isItalian(),t=this._mainEntitiesData(),o=this._extraLoadData(0),r=this._extraLoadData(1),i=this._appearanceData();return W`
      <div class="sections">
        <details class="section" open>
          <summary>${e?"1. Entità principali":"1. Core Entities"}</summary>
          <div class="section-body fallback-form">
            ${["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"].map(e=>W`
                <label class="field">
                  <span>${this._computeLabel({name:e})}</span>
                  <input
                    type="text"
                    .value=${t[e]??""}
                    placeholder="sensor.example"
                    @change=${o=>this._onMainEntitiesChanged({...t,[e]:o.target.value})}
                  />
                </label>
              `)}
          </div>
        </details>

        ${[0,1].map(t=>{const i=0===t?o:r,a=De(this._config?.individual?.[t]?.color);return W`
            <details class="section">
              <summary>
                ${e?`Carico Extra ${t+1}`:`Extra Load ${t+1}`}
                ${i.entity?W`<span class="summary-tag">${i.name}</span>`:W``}
              </summary>
              <div class="section-body fallback-form">
                <label class="field">
                  <span>${this._computeLabel({name:"entity"})}</span>
                  <input
                    type="text"
                    .value=${i.entity??""}
                    placeholder="sensor.wallbox_power"
                    @change=${e=>this._onExtraLoadChanged(t,{...i,entity:e.target.value})}
                  />
                </label>
                <div class="row-2">
                  <label class="field">
                    <span>${this._computeLabel({name:"name"})}</span>
                    <input
                      type="text"
                      .value=${i.name??""}
                      @change=${e=>this._onExtraLoadChanged(t,{...i,name:e.target.value})}
                    />
                  </label>
                  <label class="field">
                    <span>${this._computeLabel({name:"icon"})}</span>
                    <input
                      type="text"
                      .value=${i.icon??""}
                      placeholder="mdi:car-electric"
                      @change=${e=>this._onExtraLoadChanged(t,{...i,icon:e.target.value})}
                    />
                  </label>
                </div>
                ${this._renderColorControl(e?"Colore accento":"Accent Color",a,fe[t].color,e=>this._setExtraLoadColor(t,e),()=>this._setExtraLoadColor(t,void 0))}
              </div>
            </details>
          `})}

        <details class="section">
          <summary>${e?"Aspetto, Tema e Colori":"Appearance, Theme & Colors"}</summary>
          <div class="section-body fallback-form">
            <label class="field">
              <span>${this._computeLabel({name:"theme"})}</span>
              <select
                .value=${i.theme??"auto"}
                @change=${e=>this._onAppearanceChanged({...i,theme:e.target.value})}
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
                @change=${e=>this._onAppearanceChanged({...i,language:e.target.value})}
              >
                <option value="it">Italiano</option>
                <option value="en">English</option>
              </select>
            </label>
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `}render(){if(!this._config)return W``;if(!this._hasHaForm||!this.hass)return this._renderFallbackEditor();const e=this._isItalian(),t=Boolean(this._config.individual?.[0]?.entity),o=Boolean(this._config.individual?.[1]?.entity);return W`
      <div class="sections">
        <details class="section" open>
          <summary>${e?"1. Entità principali e nodi attivi":"1. Core Entities & Nodes"}</summary>
          <div class="section-body">
            ${this._renderHaSection(this._mainEntitiesData(),this._mainEntitiesSchema(),e=>this._onMainEntitiesChanged(e))}
          </div>
        </details>

        ${[0,1].map(r=>{const i=0===r?t:o,a=De(this._config?.individual?.[r]?.color),s=fe[r].color;return W`
            <details class="section">
              <summary>
                ${0===r?e?"2. Carico Extra 1 (es. Auto / Wallbox)":"2. Extra Load 1 (e.g. EV Charger)":e?"3. Carico Extra 2 (es. Pompa di Calore)":"3. Extra Load 2 (e.g. Heat Pump)"}
                ${i?W`<span class="summary-tag">${this._config?.individual?.[r]?.name||"ON"}</span>`:W``}
              </summary>
              <div class="section-body">
                ${this._renderHaSection(this._extraLoadData(r),this._extraLoadSchema(),e=>this._onExtraLoadChanged(r,e))}
                ${this._renderColorControl(e?"Colore accento carico":"Load Accent Color",a,s,e=>this._setExtraLoadColor(r,e),()=>this._setExtraLoadColor(r,void 0))}
                ${this._config?.individual?.[r]?W`
                      <div class="section-actions">
                        <button
                          type="button"
                          class="btn-secondary"
                          @click=${()=>this._clearExtraLoad(r)}
                        >
                          ${e?`Rimuovi Carico Extra ${r+1}`:`Remove Extra Load ${r+1}`}
                        </button>
                      </div>
                    `:W``}
              </div>
            </details>
          `})}

        <details class="section">
          <summary>
            ${e?"4. Personalizzazione Nodi (Titoli, Icone, Colori)":"4. Node Customization (Titles, Icons, Colors)"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._nodesData(),this._nodesSchema(),e=>this._onNodesChanged(e))}
            ${this._renderNodesColorsBlock()}
            <div class="section-actions">
              <button
                type="button"
                class="btn-secondary"
                ?disabled=${!this._config.nodes}
                @click=${()=>this._resetNodes()}
              >
                ${e?"↺ Ripristina tutti i nodi predefiniti":"↺ Reset All Nodes to Default"}
              </button>
            </div>
          </div>
        </details>

        <details class="section">
          <summary>
            ${e?"5. Flussi, Soglie, Segni e Unità":"5. Flows, Thresholds & Units"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._flowsData(),this._flowsSchema(),e=>this._onFlowsChanged(e))}
          </div>
        </details>

        <details class="section">
          <summary>
            ${e?"6. Aspetto, Tema e Colori":"6. Appearance, Theme & Colors"}
          </summary>
          <div class="section-body">
            ${this._renderHaSection(this._appearanceData(),this._appearanceSchema(),e=>this._onAppearanceChanged(e))}
            ${this._renderThemeColorsBlock()}
          </div>
        </details>
      </div>
    `}};ot.styles=s`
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
  `,e([pe({attribute:!1})],ot.prototype,"hass",void 0),e([ue()],ot.prototype,"_config",void 0),e([ue()],ot.prototype,"_hasHaForm",void 0),ot=e([he(be)],ot);const rt={"mdi:solar-power":"M4,2H6V5H4V2M1,7H3V9H1V7M9,7H7V9H9V7M4.5,6A2.5,2.5 0 0,0 2,8.5A2.5,2.5 0 0,0 4.5,11A2.5,2.5 0 0,0 7,8.5A2.5,2.5 0 0,0 4.5,6M1.5,13L3,11.5L1.6,10.1L0.2,11.6L1.5,13M7.4,13L8.8,11.6L7.4,10.2L6,11.6L7.4,13M10.7,4L9.3,2.6L7.9,4L9.3,5.4L10.7,4M2,13.5H13.1L15,17H0.1L2,13.5M14.1,12H22L19.4,22H16.6L14.1,12M15.4,18H20.6L21.1,20H14.9L15.4,18M14.7,14H21.3L21.7,16H14.3L14.7,14Z","mdi:sine-wave":"M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20,12.07 20,12H22C22,12.37 21.94,21 16.5,21Z","mdi:transmission-tower":"M8.28,5.45L6.5,4.55L7.76,2H16.23L17.5,4.55L15.72,5.44L15,4H9L8.28,5.45M18.62,8H14.09L13.3,5H10.7L9.91,8H5.38L4.1,10.55L5.89,11.44L6.62,10H9.38L8.08,15H4.1L2.82,17.55L4.61,18.44L5.34,17H7.55L6.25,22H8.31L8.55,21.11L12,18.21L15.45,21.1L15.69,22H17.75L16.45,17H18.67L19.4,18.45L21.18,17.56L19.9,15H15.92L14.62,10H17.38L18.11,11.45L19.89,10.56L18.62,8M10.17,10H13.83L14.23,11.5L12,13.57L9.77,11.5L10.17,10M9.33,13.34L11.2,15H8.9L9.33,13.34M12.8,15L14.67,13.34L15.1,15H12.8M11,17L9,18.68L9.45,17H11M14.55,17L15,18.68L13,17H14.55Z","mdi:home":"M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z","mdi:battery-high":"M16,20H8V6H16M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.67C6,21.4 6.6,22 7.33,22H16.67A1.33,1.33 0 0,0 18,20.67V5.33C18,4.6 17.4,4 16.67,4M15,16H9V19H15V16M15,7H9V10H15V7M15,11.5H9V14.5H15V11.5Z","mdi:arrow-right":"M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z","mdi:arrow-left":"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z","mdi:car-electric":"M18.92,6.01C18.72,5.42 18.16,5 17.5,5H6.5C5.84,5 5.29,5.42 5.08,6.01L3,12V20A1,1 0 0,0 4,21H5A1,1 0 0,0 6,20V19H18V20A1,1 0 0,0 19,21H20A1,1 0 0,0 21,20V12L18.92,6.01M6.5,16A1.5,1.5 0 0,1 5,14.5A1.5,1.5 0 0,1 6.5,13A1.5,1.5 0 0,1 8,14.5A1.5,1.5 0 0,1 6.5,16M17.5,16A1.5,1.5 0 0,1 16,14.5A1.5,1.5 0 0,1 17.5,13A1.5,1.5 0 0,1 19,14.5A1.5,1.5 0 0,1 17.5,16M5,11L6.5,6.5H17.5L19,11H5M11.5,12L9,15.5H11.5V18L14,14.5H11.5V12Z","mdi:ev-station":"M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z","mdi:heat-pump":"M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6A6,6 0 0,1 18,12A6,6 0 0,1 12,18M11.15,7.38C10.17,7.91 9.5,8.95 9.5,10.12C9.5,10.8 10.22,11.23 10.76,10.86C11.13,10.61 11.54,10.42 11.98,10.33C12.31,10.26 12.6,10.07 12.77,9.79C13.06,9.31 12.92,8.68 12.45,8.38C12.06,8.14 11.6,7.95 11.15,7.38M15.83,11.15C15.3,10.17 14.26,9.5 13.09,9.5C12.41,9.5 11.98,10.22 12.35,10.76C12.6,11.13 12.79,11.54 12.88,11.98C12.95,12.31 13.14,12.6 13.42,12.77C13.9,13.06 14.53,12.92 14.83,12.45C15.07,12.06 15.26,11.6 15.83,11.15M12.85,16.62C13.83,16.09 14.5,15.05 14.5,13.88C14.5,13.2 13.78,12.77 13.24,13.14C12.87,13.39 12.46,13.58 12.02,13.67C11.69,13.74 11.4,13.93 11.23,14.21C10.94,14.69 11.08,15.32 11.55,15.62C11.94,15.86 12.4,16.05 12.85,16.62M8.17,12.85C8.7,13.83 9.74,14.5 10.91,14.5C11.59,14.5 12.02,13.78 11.65,13.24C11.4,12.87 11.21,12.46 11.12,12.02C11.05,11.69 10.86,11.4 10.58,11.23C10.1,10.94 9.47,11.08 9.17,11.55C8.93,11.94 8.74,12.4 8.17,12.85Z","mdi:air-conditioner":"M6,10H18V12H6V10M20,3H4A2,2 0 0,0 2,5V13A2,2 0 0,0 4,15H20A2,2 0 0,0 22,13V5A2,2 0 0,0 20,3M20,13H4V5H20V13M12,17V21M8,17L6.5,20.5M16,17L17.5,20.5","mdi:water-boiler":"M8,2H16A3,3 0 0,1 19,5V17A3,3 0 0,1 16,20H14V22H12V20H10V22H8V20A3,3 0 0,1 5,17V5A3,3 0 0,1 8,2M8,4A1,1 0 0,0 7,5V17A1,1 0 0,0 8,18H16A1,1 0 0,0 17,17V5A1,1 0 0,0 16,4H8M12,7C13.66,9.5 14.5,11 14.5,12.5A2.5,2.5 0 0,1 12,15A2.5,2.5 0 0,1 9.5,12.5C9.5,11 10.34,9.5 12,7Z","mdi:flash":"M7,2V13H10V22L17,10H13L17,2H7Z","mdi:power-plug":"M16,7V3H14V7H10V3H8V7H8C7,7 6,8 6,9V14.5L9.5,18V21H14.5V18L18,14.5V9C18,8 17,7 16,7Z","mdi:washing-machine":"M14.83,12.17A4,4 0 0,1 9.17,17.83L14.83,12.17M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M7,4A1,1 0 0,0 6,5A1,1 0 0,0 7,6A1,1 0 0,0 8,5A1,1 0 0,0 7,4M10,4A1,1 0 0,0 9,5A1,1 0 0,0 10,6A1,1 0 0,0 11,5A1,1 0 0,0 10,4M12,9A6,6 0 0,0 6,15A6,6 0 0,0 12,21A6,6 0 0,0 18,15A6,6 0 0,0 12,9Z","mdi:pool":"M2,15C3.67,15 4.5,16 5.5,16C6.5,16 7.33,15 9,15C10.67,15 11.5,16 12.5,16C13.5,16 14.33,15 16,15C17.67,15 18.5,16 19.5,16C20.5,16 21.33,15 23,15V17C21.33,17 20.5,18 19.5,18C18.5,18 17.67,17 16,17C14.33,17 13.5,18 12.5,18C11.5,18 10.67,17 9,17C7.33,17 6.5,18 5.5,18C4.5,18 3.67,17 2,17V15M2,19C3.67,19 4.5,20 5.5,20C6.5,20 7.33,19 9,19C10.67,19 11.5,20 12.5,20C13.5,20 14.33,19 16,19C17.67,19 18.5,20 19.5,20C20.5,20 21.33,19 23,19V21C21.33,21 20.5,22 19.5,22C18.5,22 17.67,21 16,21C14.33,21 13.5,22 12.5,22C11.5,22 10.67,21 9,21C7.33,21 6.5,22 5.5,22C4.5,22 3.67,21 2,21V19M8,13V5A3,3 0 0,1 11,2H13V4H11A1,1 0 0,0 10,5V6H14V8H10V10H14V12H10V13H8Z","mdi:radiator":"M6,6V18H8V6H6M10,6V18H12V6H10M14,6V18H16V6H14M18,6V18H20V6H18M4,4V20H2V4H4M22,4V20H20V19H21V5H20V4H22Z"};function it(e,t,o,r,i){const a=rt[e];if(a){return j`
      <g transform=${`translate(${t}, ${o}) scale(${(r/24).toFixed(4)})`} pointer-events="none">
        <path d=${a} fill=${i} />
      </g>
    `}if("undefined"!=typeof customElements&&"function"==typeof customElements.get&&customElements.get("ha-icon")&&e.includes(":"))return j`
      <foreignObject x=${t} y=${o} width=${r} height=${r} style="overflow:visible;pointer-events:none;">
        <ha-icon
          .icon=${e}
          style=${`display:flex;align-items:center;justify-content:center;width:${r}px;height:${r}px;--mdc-icon-size:${r}px;color:${i};`}
        ></ha-icon>
      </foreignObject>
    `;return j`
    <g transform=${`translate(${t}, ${o}) scale(${(r/24).toFixed(4)})`} pointer-events="none">
      <path d=${rt["mdi:flash"]} fill=${i} />
    </g>
  `}let at=class extends de{constructor(){super(...arguments),this._normalizedConfig=Ue(void 0),this._prefersDark=!0,this._phases={pv_home:.65,pv_grid:.72,pv_batt:.5,grid_home:.3,grid_batt:.35,batt_home:.7,home_losses:.5,home_extra_0:.45,home_extra_1:.55},this._pillElements=new Map,this._latestFlow=Qe(void 0,this._normalizedConfig,Ke(void 0,this._normalizedConfig,!0)),this._latestSegments=[],this._rafId=null,this._lastFrameMs=null,this._colorSchemeQuery=null,this._handleMediaChange=e=>{this._prefersDark=e.matches},this._handleVisibilityChange=()=>{document.hidden?this._stopAnimationLoop():(this._lastFrameMs=null,this._syncAnimationLoop())},this._onFrame=e=>{if(this._rafId=null,!this.isConnected||!this._normalizedConfig.animate_dots||document.hidden)return;const t=null===this._lastFrameMs?0:Math.min(.1,Math.max(0,(e-this._lastFrameMs)/1e3));this._lastFrameMs=e;let o=!1;const r=this._normalizedConfig.flow_speed;for(const e of this._latestSegments){const i=this._latestFlow.activeTracks[e.key],a=this._latestFlow.flows[e.key];this._phases[e.key]=Je(this._phases[e.key],i,a,e,t,r),i&&(o=!0)}this._applyPillsToDom(),o?this._rafId=requestAnimationFrame(this._onFrame):this._lastFrameMs=null}}static getConfigElement(){return document.createElement(be)}static getStubConfig(){return{entities:{pv_power:"",grid_power:"",battery_soc:"",battery_power:"",load_power:"",inverter_losses:""},theme:"auto"}}setConfig(e){if(!e||"object"!=typeof e)throw new Error("Invalid card configuration");this._normalizedConfig=Ue(e)}getCardSize(){return this._normalizedConfig.show_battery||0!==this._latestFlow.extraLoads.length?this._latestFlow.extraLoads.length>0&&this._normalizedConfig.show_battery?9:7:5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto",min_rows:this._latestFlow.extraLoads.length>0&&this._normalizedConfig.show_battery?6:4}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof window&&"function"==typeof window.matchMedia&&(this._colorSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this._prefersDark=this._colorSchemeQuery.matches,this._colorSchemeQuery.addEventListener("change",this._handleMediaChange)),"undefined"!=typeof document&&document.addEventListener("visibilitychange",this._handleVisibilityChange),this._syncAnimationLoop()}disconnectedCallback(){this._stopAnimationLoop(),this._colorSchemeQuery&&(this._colorSchemeQuery.removeEventListener("change",this._handleMediaChange),this._colorSchemeQuery=null),"undefined"!=typeof document&&document.removeEventListener("visibilitychange",this._handleVisibilityChange),super.disconnectedCallback()}updated(e){super.updated(e),this._cachePillElements(),this._applyPillsToDom(),this._syncAnimationLoop()}_cachePillElements(){this._pillElements.clear();for(const e of this._latestSegments){const t=this.renderRoot.querySelector(`[data-pill="${e.key}"]`);t&&this._pillElements.set(e.key,t)}}_hasActiveFlow(){return this._latestSegments.some(e=>this._latestFlow.activeTracks[e.key])}_syncAnimationLoop(){this.isConnected&&this._normalizedConfig.animate_dots&&this._hasActiveFlow()&&("undefined"==typeof document||!document.hidden)?null===this._rafId&&"function"==typeof requestAnimationFrame&&(this._lastFrameMs=null,this._rafId=requestAnimationFrame(this._onFrame)):this._stopAnimationLoop()}_stopAnimationLoop(){null!==this._rafId&&"function"==typeof cancelAnimationFrame&&cancelAnimationFrame(this._rafId),this._rafId=null,this._lastFrameMs=null}_applyPillsToDom(){for(const e of this._latestSegments){const t=this._pillElements.get(e.key);if(!t)continue;if(!this._latestFlow.activeTracks[e.key]){t.style.display="none";continue}const o=Xe(e,this._phases[e.key]);t.style.display="",t.setAttribute("x",o.x.toFixed(2)),t.setAttribute("y",o.y.toFixed(2)),t.setAttribute("width",String(o.width)),t.setAttribute("height",String(o.height))}}_openMoreInfo(e,t){e&&(t?.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}})))}_handleNodeKeydown(e,t){e&&("Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this._openMoreInfo(e,t)))}_nodeEntityId(e){const t=this._normalizedConfig.entities;switch(e){case"pv":return t.pv_power;case"losses":return t.inverter_losses;case"grid":return t.grid_power;case"home":return t.load_power;case"battery":return t.battery_power||t.battery_soc}}_valueFontSize(e,t=24){return e.length>=9?t-5:e.length>=8?t-3:e.length>=7?t-2:t}_titleFontSize(e,t){return e.length>14&&t<130||e.length>11&&t<100?10:11.5}_polylinePath(e){const t=e.points;if(t.length<=2||!e.rounded)return t.map((e,t)=>`${0===t?"M":"L"} ${e.x} ${e.y}`).join(" ");const o=[`M ${t[0].x} ${t[0].y}`];for(let e=1;e<t.length-1;e++){const r=t[e-1],i=t[e],a=t[e+1],s=Math.hypot(i.x-r.x,i.y-r.y),n=Math.hypot(a.x-i.x,a.y-i.y),l=Math.sign(i.x-r.x),d=Math.sign(i.y-r.y),c=Math.sign(a.x-i.x),h=Math.sign(a.y-i.y),_=Math.min(8,s/2,n/2);o.push(`L ${i.x-l*_} ${i.y-d*_}`),o.push(`Q ${i.x} ${i.y} ${i.x+c*_} ${i.y+h*_}`)}const r=t[t.length-1];return o.push(`L ${r.x} ${r.y}`),o.join(" ")}_renderPvCard(e,t){if(!this._normalizedConfig.show_solar)return j``;const o=$e,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("pv"),a=Boolean(i),s=t.pvActive,n=this._normalizedConfig.nodes.pv,l=n.name||("it"===this._normalizedConfig.language?"SOLARE":"SOLAR"),d=n.icon||"mdi:solar-power";return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${l}: ${t.solarLabel}`}
        @click=${a?e=>this._openMoreInfo(i,e):void 0}
        @keydown=${a?e=>this._handleNodeKeydown(i,e):void 0}
      >
        <title>${`${l}: ${t.solarLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${e.cardBg}
          stroke=${s?e.pv:e.cardBorder}
          stroke-width=${s?2:1}
        />
        ${it(d,o.x+14,o.y+12,20,s?e.pv:e.textMuted)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${e.textMuted}
          font-size=${this._titleFontSize(l,o.width-48)}
          dominant-baseline="central"
        >${l}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${o.y+56}
          fill=${s?e.textPrimary:e.textMuted}
          font-size=${this._valueFontSize(t.solarLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${t.solarLabel}</text>
        <rect
          x=${o.x+20}
          y=${o.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?e.pv:e.barTrack}
        />
      </g>
    `}_renderLossesCard(e,t){if(!this._normalizedConfig.show_losses)return j``;const o=we,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("losses"),a=Boolean(i),s=t.lossesActive,n=this._normalizedConfig.nodes.losses,l=n.name||("it"===this._normalizedConfig.language?"PERDITE":"LOSSES"),d=n.icon||"mdi:sine-wave";return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${l}: ${t.lossesLabel}`}
        @click=${a?e=>this._openMoreInfo(i,e):void 0}
        @keydown=${a?e=>this._handleNodeKeydown(i,e):void 0}
      >
        <title>${`${l}: ${t.lossesLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${e.cardBg}
          stroke=${e.cardBorder}
          stroke-width="1"
        />
        ${it(d,o.x+14,o.y+12,20,e.losses)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${e.textMuted}
          font-size=${this._titleFontSize(l,o.width-48)}
          dominant-baseline="central"
        >${l}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${o.y+56}
          fill=${e.textPrimary}
          font-size=${this._valueFontSize(t.lossesLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${t.lossesLabel}</text>
        <rect
          x=${o.x+20}
          y=${o.y+88}
          width="98"
          height="4"
          rx="2"
          fill=${s?e.losses:e.barTrack}
        />
      </g>
    `}_renderGridCard(e,t){const o=ve,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("grid"),a=Boolean(i),s=this._normalizedConfig.nodes.grid,n=s.name||("it"===this._normalizedConfig.language?"RETE":"GRID"),l=s.icon||"mdi:transmission-tower",d="import"===t.gridMode?e.gridIn:"export"===t.gridMode?e.gridOut:e.cardBorder,c="idle"===t.gridMode?1:2,h="export"===t.gridMode?e.gridOut:e.gridIn,_="import"===t.gridMode?e.pillInBg:"export"===t.gridMode?e.pillOutBg:e.pillIdleBg,m="import"===t.gridMode?e.gridIn:"export"===t.gridMode?e.gridOut:e.textMuted,p=o.x+(o.width-98)/2,u=o.y+74,g=this._normalizedConfig.show_status_pills;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${n}: ${t.gridLabel} (${t.gridPillLabel})`}
        @click=${a?e=>this._openMoreInfo(i,e):void 0}
        @keydown=${a?e=>this._handleNodeKeydown(i,e):void 0}
      >
        <title>${`${n}: ${t.gridLabel} (${t.gridPillLabel})`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${e.cardBg}
          stroke=${d}
          stroke-width=${c}
        />
        ${it(l,o.x+14,o.y+12,20,h)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${e.textMuted}
          font-size=${this._titleFontSize(n,o.width-48)}
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${g?o.y+52:o.y+58}
          fill=${e.textPrimary}
          font-size=${this._valueFontSize(t.gridLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${t.gridLabel}</text>
        ${g?j`
              <rect
                x=${p}
                y=${u}
                width=${98}
                height=${21}
                rx="10.5"
                fill=${_}
              />
              ${"import"===t.gridMode?it("mdi:arrow-right",p+9,u+3.5,14,m):"export"===t.gridMode?it("mdi:arrow-left",p+9,u+3.5,14,m):j``}
              <text
                class="pill-label"
                x=${"idle"===t.gridMode?p+49:p+57}
                y=${u+10.5+.5}
                fill=${m}
                font-size="10.5"
                text-anchor="middle"
                dominant-baseline="central"
              >${t.gridPillLabel}</text>
            `:j``}
      </g>
    `}_renderHomeCard(e,t){const o=xe,r=this._normalizedConfig.card_radius,i=this._nodeEntityId("home"),a=Boolean(i),s=this._normalizedConfig.nodes.home,n=s.name||("it"===this._normalizedConfig.language?"CASA":"HOME"),l=s.icon||"mdi:home",d=o.x+16,c=o.y+82,h=this._normalizedConfig.show_home_mix_bar;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${n}: ${t.homeLabel}`}
        @click=${a?e=>this._openMoreInfo(i,e):void 0}
        @keydown=${a?e=>this._handleNodeKeydown(i,e):void 0}
      >
        <title>${`${n}: ${t.homeLabel}`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${e.cardBg}
          stroke=${e.home}
          stroke-width="2"
        />
        ${it(l,o.x+14,o.y+12,20,e.home)}
        <text
          class="card-title"
          x=${o.x+39}
          y=${o.y+23}
          fill=${e.textMuted}
          font-size=${this._titleFontSize(n,o.width-48)}
          dominant-baseline="central"
        >${n}</text>
        <text
          class="card-value"
          x=${o.x+o.width/2}
          y=${h?o.y+52:o.y+58}
          fill=${e.textPrimary}
          font-size=${this._valueFontSize(t.homeLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${t.homeLabel}</text>
        ${h?j`
              <rect
                x=${d}
                y=${c}
                width=${ye}
                height="8"
                rx="4"
                fill=${e.barTrack}
              />
              ${t.homeMixSegments.map(e=>j`
                  <rect
                    x=${d+e.x}
                    y=${c}
                    width=${e.width}
                    height="8"
                    rx="3"
                    fill=${e.color}
                  />
                `)}
            `:j``}
      </g>
    `}_renderBatteryCard(e,t){if(!this._normalizedConfig.show_battery)return j``;const o=Ce,r=Math.min(32,this._normalizedConfig.card_radius+2),i=this._normalizedConfig.entities,a=i.battery_soc||i.battery_power,s=i.battery_power||i.battery_soc,n=s||a,l=Boolean(n),d=this._normalizedConfig.nodes.battery,c=d.icon||"mdi:battery-high",h="charge"===t.batteryMode,_="discharge"===t.batteryMode,m=h?e.battChg:_?e.battDis:e.cardBorder,p="idle"===t.batteryMode?1:2,u=h?e.battChg:_?e.battDis:e.textMuted,g=h?e.pillChgBg:_?e.pillDisBg:e.pillIdleBg,b=h?e.battChgText:_?e.battDis:e.textMuted,y=h?e.battChgPower:_?e.battDis:e.textMuted,f=h?e.battChg:_?e.battDis:e.battIdleBar,$=this._normalizedConfig.show_status_pills,w=this._normalizedConfig.show_battery_bar,v=Math.max(54,7*t.batteryStateLabel.length+20),x=o.x+o.width-14-v,C=o.y+11,k=t.batterySocPercent??0,A=k>0?Math.max(8,Math.round(140*k/100)):0;return j`
      <g
        class=${l?"card-group clickable":"card-group"}
        role=${l?"button":"img"}
        tabindex=${l?"0":"-1"}
        aria-label=${`${d.name||"Battery"}: ${t.batterySocLabel}, ${t.batteryPowerLabel} (${t.batteryStateLabel})`}
        @click=${l?e=>this._openMoreInfo(n,e):void 0}
        @keydown=${l?e=>this._handleNodeKeydown(n,e):void 0}
      >
        <title>${`${d.name||"Battery"}: ${t.batterySocLabel} (${t.batteryPowerLabel})`}</title>
        <rect
          class="node-card"
          x=${o.x}
          y=${o.y}
          width=${o.width}
          height=${o.height}
          rx=${r}
          fill=${e.cardBg}
          stroke=${m}
          stroke-width=${p}
        />
        ${it(c,o.x+14,o.y+11,20,u)}
        ${d.name&&!$?j`
              <text
                class="card-title"
                x=${o.x+39}
                y=${o.y+21}
                fill=${e.textMuted}
                font-size="11.5"
                dominant-baseline="central"
              >${d.name}</text>
            `:j``}
        ${$?j`
              <rect
                x=${x}
                y=${C}
                width=${v}
                height=${20}
                rx="10"
                fill=${g}
              />
              <text
                class="pill-label"
                x=${x+v/2}
                y=${C+10+.5}
                fill=${b}
                font-size="10"
                text-anchor="middle"
                dominant-baseline="central"
              >${t.batteryStateLabel}</text>
            `:j``}
        <text
          class=${a?"card-value clickable-text":"card-value"}
          x=${o.x+14}
          y=${w?o.y+56:o.y+62}
          fill=${e.textPrimary}
          font-size="25"
          text-anchor="start"
          dominant-baseline="central"
          @click=${a?e=>this._openMoreInfo(a,e):void 0}
        >${t.batterySocLabel}</text>
        <text
          class=${s?"card-value clickable-text":"card-value"}
          x=${o.x+o.width-14}
          y=${w?o.y+57:o.y+63}
          fill=${y}
          font-size=${this._valueFontSize(t.batteryPowerLabel,18)}
          text-anchor="end"
          dominant-baseline="central"
          @click=${s?e=>this._openMoreInfo(s,e):void 0}
        >${t.batteryPowerLabel}</text>
        ${w?j`
              <rect
                x=${o.x+14}
                y=${o.y+84}
                width=${140}
                height="8"
                rx="4"
                fill=${e.barTrack}
              />
              ${A>0?j`
                    <rect
                      x=${o.x+14}
                      y=${o.y+84}
                      width=${A}
                      height="8"
                      rx="4"
                      fill=${f}
                    />
                  `:j``}
            `:j``}
      </g>
    `}_renderExtraCard(e,t,o){const r=e.config.entity,i=e.config.secondary_entity,a=Boolean(r),s=e.config.name.toUpperCase(),n=Boolean(e.badgeLabel),l=n?Math.min(76,Math.max(38,6.5*e.badgeLabel.length+14)):0,d=t.x+t.width-12-l,c=t.y+12,h=t.width-42-(n?l+8:12),_=t.width-32,m=t.x+16,p=t.y+85,u=null!==e.fillRatio&&e.fillRatio>0?Math.max(8,Math.round(_*e.fillRatio)):0;return j`
      <g
        class=${a?"card-group clickable":"card-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${s}: ${e.valueLabel}`}
        @click=${a?e=>this._openMoreInfo(r,e):void 0}
        @keydown=${a?e=>this._handleNodeKeydown(r,e):void 0}
      >
        <title>${`${s}: ${e.valueLabel}${n?` (${e.badgeLabel})`:""}`}</title>
        <rect
          class="node-card"
          x=${t.x}
          y=${t.y}
          width=${t.width}
          height=${t.height}
          rx=${t.radius}
          fill=${o.cardBg}
          stroke=${e.active?e.accentColor:o.cardBorder}
          stroke-width=${e.active?2:1}
        />
        ${it(e.config.icon,t.x+14,t.y+12,20,e.active?e.accentColor:o.textMuted)}
        <text
          class="card-title"
          x=${t.x+39}
          y=${t.y+22.5}
          fill=${o.textMuted}
          font-size=${this._titleFontSize(s,h)}
          dominant-baseline="central"
        >${s}</text>
        ${n?j`
              <g
                class=${i?"clickable-text":""}
                @click=${i?e=>this._openMoreInfo(i,e):void 0}
              >
                <rect
                  x=${d}
                  y=${c}
                  width=${l}
                  height=${19}
                  rx="9.5"
                  fill=${e.active?e.pillBg:o.pillIdleBg}
                />
                <text
                  class="pill-label"
                  x=${d+l/2}
                  y=${c+9.5+.5}
                  fill=${e.active?e.pillText:o.textMuted}
                  font-size="10"
                  text-anchor="middle"
                  dominant-baseline="central"
                >${e.badgeLabel}</text>
              </g>
            `:j``}
        <text
          class="card-value"
          x=${t.x+t.width/2}
          y=${t.y+56}
          fill=${e.active?o.textPrimary:o.textMuted}
          font-size=${this._valueFontSize(e.valueLabel,24)}
          text-anchor="middle"
          dominant-baseline="central"
        >${e.valueLabel}</text>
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
                fill=${e.accentColor}
              />
            `:j``}
      </g>
    `}_detectAutoDarkFallback(){if("undefined"!=typeof window&&"function"==typeof getComputedStyle&&this.isConnected){const e=getComputedStyle(this),t=e.getPropertyValue("--card-background-color").trim()||e.getPropertyValue("--primary-background-color").trim(),o=t.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);if(o){const e=De([Number(o[1]),Number(o[2]),Number(o[3])]);if(e)return Re(e)<.35}else{const e=De(t);if(e)return Re(e)<.35}}return this._prefersDark}render(){const e=this._normalizedConfig,t=Ke(this.hass,e,this._detectAutoDarkFallback()),o=Qe(this.hass,e,t),r=function(e,t,o){const r={pv_home:{trackColor:t.pvTrack,pillColor:t.pv},pv_grid:{trackColor:t.gridOutTrack,pillColor:t.gridOut},pv_batt:{trackColor:t.battChgTrack,pillColor:t.battChg},grid_home:{trackColor:t.gridInTrack,pillColor:t.gridIn},grid_batt:{trackColor:t.gridBattTrack,pillColor:t.gridBattPill},batt_home:{trackColor:t.battDisTrack,pillColor:t.battDis},home_losses:{trackColor:t.lossesTrack,pillColor:t.losses}},i=[],a=e=>{const t=ke[e],o=r[e];i.push({...t,trackColor:o.trackColor,pillColor:o.pillColor})};e.show_solar&&(a("pv_home"),a("pv_grid")),e.show_solar&&e.show_battery&&a("pv_batt"),a("grid_home"),e.show_battery&&(a("grid_batt"),a("batt_home")),e.show_losses&&a("home_losses");const s=[],n=o.length;if(0===n)return{viewBoxHeight:e.show_battery?422:xe.y+xe.height+14,segments:i,extraBoxes:s};const l=e.show_battery?446:302,d=e.show_battery?566:422,c=xe.y+xe.height;if(1===n){const t={x:156,y:l,width:168,height:106,radius:e.card_radius};s.push(t);const r=l-19;i.push({key:"home_extra_0",points:[{x:397,y:c},{x:397,y:r},{x:240,y:r},{x:240,y:l}],pillLong:18,pillShort:6,scale:700,initialPhase:.45,rounded:!0,trackColor:o[0].trackColor,pillColor:o[0].accentColor})}else{const t={x:14,y:l,width:216,height:106,radius:e.card_radius},r={x:250,y:l,width:216,height:106,radius:e.card_radius};s.push(t,r);const a=l-25,n=l-13;i.push({key:"home_extra_0",points:[{x:386,y:c},{x:386,y:a},{x:122,y:a},{x:122,y:l}],pillLong:18,pillShort:6,scale:700,initialPhase:.45,rounded:!0,trackColor:o[0].trackColor,pillColor:o[0].accentColor}),i.push({key:"home_extra_1",points:[{x:408,y:c},{x:408,y:n},{x:358,y:n},{x:358,y:l}],pillLong:18,pillShort:6,scale:700,initialPhase:.55,rounded:!0,trackColor:o[1].trackColor,pillColor:o[1].accentColor})}return{viewBoxHeight:d,segments:i,extraBoxes:s}}(e,t,o.extraLoads);this._latestFlow=o,this._latestSegments=r.segments;const i=function(e,t){if(e.transparent_background)return{background:"transparent",border:"none",divider:t.cardBorder,haCardBackgroundOverride:"transparent",haCardBorderOverride:"transparent"};const o=Boolean(t.isLight?e.background_color_light||e.background_color:e.background_color_dark||e.background_color),r=Boolean(t.isLight?e.border_color_light||e.border_color:e.border_color_dark||e.border_color),i="auto"===e.theme,a=i&&!o?`var(--ha-card-background, var(--card-background-color, ${t.pageBg}))`:t.pageBg,s=i&&!r?`var(--ha-card-border-color, var(--divider-color, ${t.cardBorder}))`:t.cardBorder;return{background:a,border:`1px solid ${s}`,divider:s,haCardBackgroundOverride:i&&!o?"":t.pageBg,haCardBorderOverride:i&&!r?"":t.cardBorder}}(e,t),a=[i.haCardBackgroundOverride?`--ha-card-background:${i.haCardBackgroundOverride}`:"",i.haCardBorderOverride?`--ha-card-border-color:${i.haCardBorderOverride}`:"",`--apf-bg:${i.background}`,`--apf-border:${i.border}`,`--apf-radius:${e.outer_radius}px`,`--apf-text:${t.textPrimary}`,`--apf-muted:${t.textMuted}`,`--apf-divider:${i.divider}`].filter(Boolean).join(";"),s=r.segments.filter(e=>!o.activeTracks[e.key]),n=r.segments.filter(e=>o.activeTracks[e.key]);return W`
      <ha-card
        style=${a}
        class=${e.transparent_background?"transparent":""}
      >
        ${e.title?W`<div class="card-header">${e.title}</div>`:W``}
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
              ${s.map(e=>j`
                  <path
                    d=${this._polylinePath(e)}
                    stroke=${t.trackIdle}
                    stroke-width="3"
                  />
                `)}
            </g>

            <!-- Layer 1b: Illuminated active tracks on top -->
            <g class="flow-tracks-active" fill="none" stroke-linecap="round" stroke-linejoin="round">
              ${n.map(e=>j`
                  <path
                    d=${this._polylinePath(e)}
                    stroke=${e.trackColor}
                    stroke-width="4"
                  />
                `)}
            </g>

            <!-- Layer 2: Moving flow pulse pills (6x18 / 18x6 / 6x16) -->
            <g class="flow-pills" pointer-events="none">
              ${r.segments.map(e=>{const t=o.activeTracks[e.key],r=Xe(e,this._phases[e.key]);return j`
                  <rect
                    data-pill=${e.key}
                    x=${r.x.toFixed(2)}
                    y=${r.y.toFixed(2)}
                    width=${r.width}
                    height=${r.height}
                    rx="3"
                    fill=${e.pillColor}
                    style=${t?"":"display:none"}
                  />
                `})}
            </g>

            <!-- Layer 3: Rounded distance-readable node cards -->
            <g class="flow-cards">
              ${this._renderPvCard(t,o)}
              ${this._renderLossesCard(t,o)}
              ${this._renderGridCard(t,o)}
              ${this._renderHomeCard(t,o)}
              ${this._renderBatteryCard(t,o)}
              ${o.extraLoads.map((e,o)=>this._renderExtraCard(e,r.extraBoxes[o],t))}
            </g>
          </svg>
        </div>
      </ha-card>
    `}};at.styles=s`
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
  `,e([pe({attribute:!1})],at.prototype,"hass",void 0),e([ue()],at.prototype,"_normalizedConfig",void 0),e([ue()],at.prototype,"_prefersDark",void 0),at=e([he(ge)],at),"undefined"!=typeof window&&(window.customCards=window.customCards??[],window.customCards.some(e=>e.type===ge)||window.customCards.push({type:ge,name:"Another Power Flow Card",description:"Distance-readable ESP32-S3 LVGL rounded-card solar power flow diagram with customizable nodes and extra loads.",preview:!0,documentationURL:"https://github.com/emanuelebiondi/another-power-flow-card-ha"}),console.info("%c ANOTHER-POWER-FLOW-CARD-HA %c v2.1.0 ","color: #1C1C1C; background: #22D3EE; font-weight: 700; border-radius: 3px 0 0 3px;","color: #E1E1E1; background: #242424; font-weight: 600; border-radius: 0 3px 3px 0;"));export{at as AnotherPowerFlowCardHa};
