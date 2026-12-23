function t(t,e,o,r){var i,s=arguments.length,n=s<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,o):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,o,r);else for(var a=t.length-1;a>=0;a--)(i=t[a])&&(n=(s<3?i(n):s>3?i(e,o,n):i(e,o))||n);return s>3&&n&&Object.defineProperty(e,o,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,o=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap;let s=class{constructor(t,e,o){if(this._$cssResult$=!0,o!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(o&&void 0===t){const o=void 0!==e&&1===e.length;o&&(t=i.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&i.set(e,t))}return t}toString(){return this.cssText}};const n=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,o,r)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+t[r+1],t[0]);return new s(o,t,r)},a=o?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const o of t.cssRules)e+=o.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,r))(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,_=globalThis,m=_.trustedTypes,f=m?m.emptyScript:"",y=_.reactiveElementPolyfillSupport,g=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=null!==t;break;case Number:o=null===t?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch(t){o=null}}return o}},w=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:w};Symbol.metadata??=Symbol("metadata"),_.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(t,o,e);void 0!==r&&d(this.prototype,t,r)}}static getPropertyDescriptor(t,e,o){const{get:r,set:i}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:r,set(e){const s=r?.call(this);i?.call(this,e),this.requestUpdate(t,s,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const o of e)this.createProperty(o,t[o])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const o=this._$Eu(t,e);void 0!==o&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const t of o)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const o=e.attribute;return!1===o?void 0:"string"==typeof o?o:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const o of e.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,r)=>{if(o)t.adoptedStyleSheets=r.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const o of r){const r=document.createElement("style"),i=e.litNonce;void 0!==i&&r.setAttribute("nonce",i),r.textContent=o.cssText,t.appendChild(r)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,o){this._$AK(t,o)}_$ET(t,e){const o=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,o);if(void 0!==r&&!0===o.reflect){const i=(void 0!==o.converter?.toAttribute?o.converter:b).toAttribute(e,o.type);this._$Em=t,null==i?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,e){const o=this.constructor,r=o._$Eh.get(t);if(void 0!==r&&this._$Em!==r){const t=o.getPropertyOptions(r),i="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=r;const s=i.fromAttribute(e,t.type);this[r]=s??this._$Ej?.get(r)??s,this._$Em=null}}requestUpdate(t,e,o,r=!1,i){if(void 0!==t){const s=this.constructor;if(!1===r&&(i=this[t]),o??=s.getPropertyOptions(t),!((o.hasChanged??w)(i,e)||o.useDefault&&o.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,o))))return;this.C(t,e,o)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:o,reflect:r,wrapped:i},s){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??e??this[t]),!0!==i||void 0!==s)||(this._$AL.has(t)||(this.hasUpdated||o||(e=void 0),this._$AL.set(t,e)),!0===r&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,o]of t){const{wrapped:t}=o,r=this[e];!0!==t||this._$AL.has(e)||void 0===r||this.C(e,void 0,o,r)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[g("elementProperties")]=new Map,v[g("finalized")]=new Map,y?.({ReactiveElement:v}),(_.reactiveElementVersions??=[]).push("2.1.2");const A=globalThis,x=t=>t,k=A.trustedTypes,E=k?k.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,F="?"+C,P=`<${F}>`,M=document,L=()=>M.createComment(""),I=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,D="[ \t\n\f\r]",H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,O=/>/g,B=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),R=/'/g,U=/"/g,z=/^(?:script|style|textarea|title)$/i,W=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),Y=W(1),X=W(2),j=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),q=new WeakMap,G=M.createTreeWalker(M,129);function Q(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const K=(t,e)=>{const o=t.length-1,r=[];let i,s=2===e?"<svg>":3===e?"<math>":"",n=H;for(let e=0;e<o;e++){const o=t[e];let a,l,d=-1,c=0;for(;c<o.length&&(n.lastIndex=c,l=n.exec(o),null!==l);)c=n.lastIndex,n===H?"!--"===l[1]?n=N:void 0!==l[1]?n=O:void 0!==l[2]?(z.test(l[2])&&(i=RegExp("</"+l[2],"g")),n=B):void 0!==l[3]&&(n=B):n===B?">"===l[0]?(n=i??H,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?B:'"'===l[3]?U:R):n===U||n===R?n=B:n===N||n===O?n=H:(n=B,i=void 0);const h=n===B&&t[e+1].startsWith("/>")?" ":"";s+=n===H?o+P:d>=0?(r.push(a),o.slice(0,d)+S+o.slice(d)+C+h):o+C+(-2===d?e:h)}return[Q(t,s+(t[o]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),r]};class Z{constructor({strings:t,_$litType$:e},o){let r;this.parts=[];let i=0,s=0;const n=t.length-1,a=this.parts,[l,d]=K(t,e);if(this.el=Z.createElement(l,o),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(r=G.nextNode())&&a.length<n;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(S)){const e=d[s++],o=r.getAttribute(t).split(C),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:i,name:n[2],strings:o,ctor:"."===n[1]?rt:"?"===n[1]?it:"@"===n[1]?st:ot}),r.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:i}),r.removeAttribute(t));if(z.test(r.tagName)){const t=r.textContent.split(C),e=t.length-1;if(e>0){r.textContent=k?k.emptyScript:"";for(let o=0;o<e;o++)r.append(t[o],L()),G.nextNode(),a.push({type:2,index:++i});r.append(t[e],L())}}}else if(8===r.nodeType)if(r.data===F)a.push({type:2,index:i});else{let t=-1;for(;-1!==(t=r.data.indexOf(C,t+1));)a.push({type:7,index:i}),t+=C.length-1}i++}}static createElement(t,e){const o=M.createElement("template");return o.innerHTML=t,o}}function J(t,e,o=t,r){if(e===j)return e;let i=void 0!==r?o._$Co?.[r]:o._$Cl;const s=I(e)?void 0:e._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),void 0===s?i=void 0:(i=new s(t),i._$AT(t,o,r)),void 0!==r?(o._$Co??=[])[r]=i:o._$Cl=i),void 0!==i&&(e=J(t,i._$AS(t,e.values),i,r)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:o}=this._$AD,r=(t?.creationScope??M).importNode(e,!0);G.currentNode=r;let i=G.nextNode(),s=0,n=0,a=o[0];for(;void 0!==a;){if(s===a.index){let e;2===a.type?e=new et(i,i.nextSibling,this,t):1===a.type?e=new a.ctor(i,a.name,a.strings,this,t):6===a.type&&(e=new nt(i,this,t)),this._$AV.push(e),a=o[++n]}s!==a?.index&&(i=G.nextNode(),s++)}return G.currentNode=M,r}p(t){let e=0;for(const o of this._$AV)void 0!==o&&(void 0!==o.strings?(o._$AI(t,o,e),e+=o.strings.length-2):o._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,o,r){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=o,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=J(this,t,e),I(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&I(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:o}=t,r="number"==typeof o?this._$AC(t):(void 0===o.el&&(o.el=Z.createElement(Q(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===r)this._$AH.p(e);else{const t=new tt(r,this),o=t.u(this.options);t.p(e),this.T(o),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new Z(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let o,r=0;for(const i of t)r===e.length?e.push(o=new et(this.O(L()),this.O(L()),this,this.options)):o=e[r],o._$AI(i),r++;r<e.length&&(this._$AR(o&&o._$AB.nextSibling,r),e.length=r)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,o,r,i){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=r,this.options=i,o.length>2||""!==o[0]||""!==o[1]?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=V}_$AI(t,e=this,o,r){const i=this.strings;let s=!1;if(void 0===i)t=J(this,t,e,0),s=!I(t)||t!==this._$AH&&t!==j,s&&(this._$AH=t);else{const r=t;let n,a;for(t=i[0],n=0;n<i.length-1;n++)a=J(this,r[o+n],e,n),a===j&&(a=this._$AH[n]),s||=!I(a)||a!==this._$AH[n],a===V?t=V:t!==V&&(t+=(a??"")+i[n+1]),this._$AH[n]=a}s&&!r&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class rt extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class it extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class st extends ot{constructor(t,e,o,r,i){super(t,e,o,r,i),this.type=5}_$AI(t,e=this){if((t=J(this,t,e,0)??V)===j)return;const o=this._$AH,r=t===V&&o!==V||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,i=t!==V&&(o===V||r);r&&this.element.removeEventListener(this.name,this,o),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){J(this,t)}}const at=A.litHtmlPolyfillSupport;at?.(Z,et),(A.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;class dt extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,o)=>{const r=o?.renderBefore??e;let i=r._$litPart$;if(void 0===i){const t=o?.renderBefore??null;r._$litPart$=i=new et(e.insertBefore(L(),t),t,void 0,o??{})}return i._$AI(t),i})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}}dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ct=lt.litElementPolyfillSupport;ct?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const ht=t=>(e,o)=>{void 0!==o?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},pt={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:w},ut=(t=pt,e,o)=>{const{kind:r,metadata:i}=o;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===r&&((t=Object.create(t)).wrapped=!0),s.set(o.name,t),"accessor"===r){const{name:r}=o;return{set(o){const i=e.get.call(this);e.set.call(this,o),this.requestUpdate(r,i,t,!0,o)},init(e){return void 0!==e&&this.C(r,void 0,t,e),e}}}if("setter"===r){const{name:r}=o;return function(o){const i=this[r];e.call(this,o),this.requestUpdate(r,i,t,!0,o)}}throw Error("Unsupported decorator location: "+r)};function _t(t){return(e,o)=>"object"==typeof o?ut(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}function mt(t){return _t({...t,state:!0,attribute:!1})}const ft="another-power-flow-card-ha",yt="another-power-flow-card-ha-editor",gt={solar:{key:"solar",cx:240,cy:66,r:36.5,strokeWidth:3,strokeColor:"#FFA000"},inverter:{key:"inverter",cx:386,cy:66,r:36.5,strokeWidth:3,strokeColor:"#C7CC58"},grid:{key:"grid",cx:70,cy:190,r:40.5,strokeWidth:3,strokeColor:"#4AA3FF"},home:{key:"home",cx:387,cy:185,r:37,strokeWidth:4,strokeColor:"#FFA000"},battery:{key:"battery",cx:240,cy:310,r:40.5,strokeWidth:3,strokeColor:"#49D3D1"}},bt=[{key:"solar_grid",lineX1:104,lineY1:165,lineX2:209,lineY2:88,dotStartX:209,dotStartY:88,dotEndX:104,dotEndY:165,color:"#9B7BF0",dotRadius:5,scale:3200,initialPhase:.06},{key:"grid_home",lineX1:112,lineY1:188,lineX2:348,lineY2:188,dotStartX:112,dotStartY:188,dotEndX:348,dotEndY:188,color:"#4AA3FF",dotRadius:5,scale:3200,initialPhase:.1},{key:"solar_battery",lineX1:240,lineY1:104,lineX2:240,lineY2:272,dotStartX:240,dotStartY:104,dotEndX:240,dotEndY:272,color:"#A23D67",dotRadius:5,scale:2400,initialPhase:.08},{key:"solar_home",lineX1:270,lineY1:90,lineX2:357,lineY2:161,dotStartX:270,dotStartY:90,dotEndX:357,dotEndY:161,color:"#FFA000",dotRadius:5,scale:3200,initialPhase:.12},{key:"battery_home",lineX1:270,lineY1:286,lineX2:357,lineY2:215,dotStartX:270,dotStartY:286,dotEndX:357,dotEndY:215,color:"#49D3D1",dotRadius:5,scale:2400,initialPhase:.1},{key:"home_inverter",lineX1:386,lineY1:104,lineX2:386,lineY2:146,dotStartX:386,dotStartY:146,dotEndX:386,dotEndY:104,color:"#C7CC58",dotRadius:4,scale:450,initialPhase:.25}];bt.reduce((t,e)=>(t[e.key]=e,t),{});const wt={isLight:!1,screenBg:"#101418",cardBorder:"#263240",circleBg:"#1A1A1A",primaryText:"#F1F5F9",mutedText:"#8B98A8",gridTextAndIcon:"#4AA3FF",batteryTextAndIcon:"#49D3D1",homeIcon:"#FF8A4C",inverterIcon:"#C7CC58",solarIcon:"#FFA000"},$t={isLight:!0,screenBg:"#F1F5F9",cardBorder:"#DCE3EC",circleBg:"#FFFFFF",primaryText:"#0F172A",mutedText:"#64748B",gridTextAndIcon:"#2563EB",batteryTextAndIcon:"#0891B2",homeIcon:"#EA580C",inverterIcon:"#848A18",solarIcon:"#FFA000"},vt=1850,At=78,xt=620,kt=-840,Et=312,St=68;function Ct(t,e,o){return Math.min(o,Math.max(e,t))}function Ft(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t){const e=Number.parseFloat(t.trim());if(Number.isFinite(e))return e}return 1}function Pt(...t){for(const e of t)if("string"==typeof e&&e.trim().length>0)return e.trim();return""}function Mt(t){return"ascii"===t||"unicode"===t}function Lt(t){return"watts"===t||"auto_kw"===t}function It(t){const e=t??{},o=e.entities??{},r={pv_power:Pt(o.pv_power,e.pv_power,e.pv_power_entity),grid_power:Pt(o.grid_power,e.grid_power,e.grid_power_entity),battery_soc:Pt(o.battery_soc,e.battery_soc,e.battery_soc_entity),battery_power:Pt(o.battery_power,e.battery_power,e.battery_power_entity),load_power:Pt(o.load_power,e.load_power,e.load_power_entity),inverter_losses:Pt(o.inverter_losses,e.inverter_losses,e.inverter_losses_entity)},i="number"==typeof e.min_flow_watts&&Number.isFinite(e.min_flow_watts)&&e.min_flow_watts>=0?e.min_flow_watts:20;return{title:"string"==typeof e.title?e.title.trim():"",entities:r,theme:(s=e.theme,"auto"===s||"dark"===s||"light"===s?e.theme:"auto"),invert_grid:Boolean(e.invert_grid)||Ft(e.grid_import_sign)<0,invert_battery:Boolean(e.invert_battery)||Ft(e.battery_charge_sign)<0,min_flow_watts:i,animate_dots:!1!==e.animate_dots,arrow_style:Mt(e.arrow_style)?e.arrow_style:"ascii",power_format:Lt(e.power_format)?e.power_format:"watts",demo_mode:Boolean(e.demo_mode),transparent_background:Boolean(e.transparent_background)};var s}function Tt(t,e){if(!t||!e)return null;const o=t.states[e];if(!o)return null;const r=o.state?.trim();if(!r)return null;const i=r.toLowerCase();if("unavailable"===i||"unknown"===i||"none"===i||"nan"===i)return null;const s=r.replace(",","."),n=Number.parseFloat(s);return Number.isFinite(n)?n:null}function Dt(t,e){const o=Tt(t,e);if(null===o)return null;const r=t?.states[e]?.attributes?.unit_of_measurement;if("string"==typeof r){const t=r.trim().toLowerCase();if("kw"===t)return 1e3*o;if("mw"===t)return 1e6*o}return o}function Ht(t,e){if(null===t||!Number.isFinite(t))return"-- W";const o=Math.abs(t)<.5?0:t;return"auto_kw"===e&&Math.abs(o)>=1e3?`${(o/1e3).toFixed(2)} kW`:`${Math.round(o)} W`}function Nt(t,e,o,r){if(null===t||!Number.isFinite(t))return"-- W";const i=t>=0;return`${"grid"===e?"unicode"===o?i?"→":"←":i?"->":"<-":"unicode"===o?i?"↓":"↑":i?"v":"^"} ${Ht(Math.abs(t),r)}`}function Ot(t,e){const o=e.demo_mode||!function(t){return Object.values(t.entities).some(t=>t.length>0)}(e);let r,i,s,n,a,l;if(o)r=vt,i=At,s=xt,n=kt,a=Et,l=St;else{const o=Dt(t,e.entities.pv_power),d=Dt(t,e.entities.grid_power),c=Dt(t,e.entities.battery_power),h=Dt(t,e.entities.load_power),p=function(t,e){const o=Tt(t,e);return null===o?null:Ct(o,0,100)}(t,e.entities.battery_soc),u=e.entities.inverter_losses?Dt(t,e.entities.inverter_losses):0;r=null!==o?Math.max(0,o):null,s=null!==h?Math.max(0,h):null,i=null!==u?Math.max(0,u):null,n=null!==d?d*(e.invert_grid?-1:1):null,a=null!==c?c*(e.invert_battery?-1:1):null,l=p}const d=n??0,c=a??0,h=i??0,p=d<-15?-d:0,u=c>15?c:0,_=c<-15?-c:0,m={solar_grid:p,grid_home:d>15?d:0,solar_battery:u,solar_home:Ct((r??0)-p-u,0,s??0),battery_home:_,home_inverter:h>5?h:0};return{isDemo:o,solarWatts:r,inverterWatts:i,homeWatts:s,gridSignedWatts:n,batterySignedWatts:a,batterySocPercent:l,solarLabel:Ht(r,e.power_format),inverterLabel:Ht(i,e.power_format),homeLabel:Ht(s,e.power_format),gridLabel:Nt(n,"grid",e.arrow_style,e.power_format),batterySocLabel:(f=l,null!==f&&Number.isFinite(f)?`${Math.round(Ct(f,0,100))} %`:"-- %"),batteryPowerLabel:Nt(a,"battery",e.arrow_style,e.power_format),flows:m};var f}function Bt(t,e,o,r,i=20){if(!Number.isFinite(e)||e<i)return{active:!1,phase:t};let s=(t+Ct(e/o,.035,.18)*(Math.max(0,r)/.22))%1;return s<0&&(s+=1),{active:!0,phase:s}}function Rt(t,e){const o=Ct(e,0,1);return{x:t.dotStartX+(t.dotEndX-t.dotStartX)*o,y:t.dotStartY+(t.dotEndY-t.dotStartY)*o}}const Ut={pv_power:"Sensore Potenza Solare (PV)",grid_power:"Sensore Potenza Rete",battery_soc:"Sensore Batteria SOC (%)",battery_power:"Sensore Potenza Batteria",load_power:"Sensore Carico Casa",inverter_losses:"Sensore Perdite Inverter (opzionale)",title:"Titolo Card (opzionale)",theme:"Tema",invert_grid:"Inverti segno Rete (grid_import_sign = -1)",invert_battery:"Inverti segno Batteria (battery_charge_sign = -1)",arrow_style:"Stile frecce Rete/Batteria",power_format:"Formato potenza",min_flow_watts:"Soglia minima flusso animato (W)",animate_dots:"Anima pallini sui flussi",transparent_background:"Sfondo card trasparente",demo_mode:"Modalità Demo"},zt={pv_power:"Solar Power Entity (PV)",grid_power:"Grid Power Entity",battery_soc:"Battery SOC Entity (%)",battery_power:"Battery Power Entity",load_power:"Home Load Power Entity",inverter_losses:"Inverter Losses Entity (optional)",title:"Card Title (optional)",theme:"Theme",invert_grid:"Invert Grid Sign (grid_import_sign = -1)",invert_battery:"Invert Battery Sign (battery_charge_sign = -1)",arrow_style:"Grid/Battery Arrow Style",power_format:"Power Format",min_flow_watts:"Minimum Flow Threshold (W)",animate_dots:"Animate Flow Dots",transparent_background:"Transparent Card Background",demo_mode:"Demo Mode"};let Wt=class extends dt{constructor(){super(...arguments),this._hasHaForm=!1,this._computeLabel=t=>{const e=t.name??"";return(this._isItalian()?Ut:zt)[e]??e}}connectedCallback(){super.connectedCallback(),this._ensureHaForm()}setConfig(t){this._config=t}async _ensureHaForm(){if(customElements.get("ha-form"))return void(this._hasHaForm=!0);const t=window.loadCardHelpers;if("function"==typeof t)try{await t()}catch{}customElements.get("ha-form")?this._hasHaForm=!0:customElements.whenDefined("ha-form").then(()=>{this._hasHaForm=!0})}_isItalian(){return Boolean(this.hass?.language?.toLowerCase().startsWith("it"))}_toFormData(){const t=It(this._config);return{pv_power:t.entities.pv_power||void 0,grid_power:t.entities.grid_power||void 0,battery_soc:t.entities.battery_soc||void 0,battery_power:t.entities.battery_power||void 0,load_power:t.entities.load_power||void 0,inverter_losses:t.entities.inverter_losses||void 0,title:t.title,theme:t.theme,invert_grid:t.invert_grid,invert_battery:t.invert_battery,arrow_style:t.arrow_style,power_format:t.power_format,min_flow_watts:t.min_flow_watts,animate_dots:t.animate_dots,transparent_background:t.transparent_background,demo_mode:t.demo_mode}}_buildSchema(){const t=this._isItalian();return[{name:"pv_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"grid_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"battery_soc",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"battery_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"load_power",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"inverter_losses",selector:{entity:{domain:["sensor","input_number","number"]}}},{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"theme",selector:{select:{mode:"dropdown",options:[{value:"auto",label:t?"Automatico (Home Assistant)":"Auto (Home Assistant)"},{value:"dark",label:t?"Scuro (ESP32 #101418)":"Dark (ESP32 #101418)"},{value:"light",label:t?"Chiaro (ESP32 #F1F5F9)":"Light (ESP32 #F1F5F9)"}]}}},{name:"arrow_style",selector:{select:{mode:"dropdown",options:[{value:"ascii",label:"ESP32 (-> / <- / v / ^)"},{value:"unicode",label:"Unicode (→ / ← / ↓ / ↑)"}]}}},{name:"power_format",selector:{select:{mode:"dropdown",options:[{value:"watts",label:t?"Watt (ESP32 %.0f W)":"Watts (ESP32 %.0f W)"},{value:"auto_kw",label:"Auto kW (>= 1000 W)"}]}}},{name:"min_flow_watts",selector:{number:{min:0,max:500,step:1,mode:"box",unit_of_measurement:"W"}}}]},{name:"invert_grid",selector:{boolean:{}}},{name:"invert_battery",selector:{boolean:{}}},{name:"animate_dots",selector:{boolean:{}}},{name:"transparent_background",selector:{boolean:{}}},{name:"demo_mode",selector:{boolean:{}}}]}_emitFormData(t){const e={},o=["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"];for(const r of o){const o=t[r];"string"==typeof o&&o.trim().length>0&&(e[r]=o.trim())}const r={type:this._config?.type??"custom:another-power-flow-card-ha",entities:e,theme:t.theme??"auto"},i=t.title?.trim();i&&(r.title=i),t.invert_grid&&(r.invert_grid=!0),t.invert_battery&&(r.invert_battery=!0),t.arrow_style&&"ascii"!==t.arrow_style&&(r.arrow_style=t.arrow_style),t.power_format&&"watts"!==t.power_format&&(r.power_format=t.power_format),"number"==typeof t.min_flow_watts&&Number.isFinite(t.min_flow_watts)&&20!==t.min_flow_watts&&(r.min_flow_watts=t.min_flow_watts),!1===t.animate_dots&&(r.animate_dots=!1),t.transparent_background&&(r.transparent_background=!0),t.demo_mode&&(r.demo_mode=!0),this._config=r,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:r},bubbles:!0,composed:!0}))}_handleHaFormChanged(t){t.stopPropagation(),t.detail?.value&&this._emitFormData(t.detail.value)}_handleFallbackInput(t,e){const o=this._toFormData();this._emitFormData({...o,[t]:e})}render(){if(!this._config)return Y``;const t=this._toFormData();if(this._hasHaForm&&this.hass)return Y`
        <ha-form
          .hass=${this.hass}
          .data=${t}
          .schema=${this._buildSchema()}
          .computeLabel=${this._computeLabel}
          @value-changed=${this._handleHaFormChanged}
        ></ha-form>
      `;const e=this._isItalian()?Ut:zt;return Y`
      <div class="fallback-form">
        ${["pv_power","grid_power","battery_soc","battery_power","load_power","inverter_losses"].map(o=>Y`
            <label class="field">
              <span>${e[o]}</span>
              <input
                type="text"
                .value=${t[o]??""}
                placeholder="sensor.example"
                @change=${t=>this._handleFallbackInput(o,t.target.value)}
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
    `}};Wt.styles=n`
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
  `,t([_t({attribute:!1})],Wt.prototype,"hass",void 0),t([mt()],Wt.prototype,"_config",void 0),t([mt()],Wt.prototype,"_hasHaForm",void 0),Wt=t([ht(yt)],Wt);let Yt=class extends dt{constructor(){super(...arguments),this._normalizedConfig=It(void 0),this._prefersDark=!0,this._phases=bt.reduce((t,e)=>(t[e.key]=e.initialPhase,t),{}),this._dotElements=new Map,this._latestFlow=Ot(void 0,this._normalizedConfig),this._rafId=null,this._lastFrameMs=null,this._colorSchemeQuery=null,this._handleMediaChange=t=>{this._prefersDark=t.matches},this._handleVisibilityChange=()=>{document.hidden?this._stopAnimationLoop():(this._lastFrameMs=null,this._syncAnimationLoop())},this._onFrame=t=>{if(this._rafId=null,!this.isConnected||!this._normalizedConfig.animate_dots||document.hidden)return;const e=null===this._lastFrameMs?0:Math.min(.1,Math.max(0,(t-this._lastFrameMs)/1e3));this._lastFrameMs=t;let o=!1;const r=this._normalizedConfig.min_flow_watts;for(const t of bt){const i=this._latestFlow.flows[t.key],s=Bt(this._phases[t.key],i,t.scale,e,r);this._phases[t.key]=s.phase,s.active&&(o=!0)}this._applyDotsToDom(),o?this._rafId=requestAnimationFrame(this._onFrame):this._lastFrameMs=null}}static getConfigElement(){return document.createElement(yt)}static getStubConfig(){return{entities:{pv_power:"",grid_power:"",battery_soc:"",battery_power:"",load_power:"",inverter_losses:""},theme:"auto"}}setConfig(t){if(!t||"object"!=typeof t)throw new Error("Invalid card configuration");this._normalizedConfig=It(t)}getCardSize(){return 6}getGridOptions(){return{columns:12,min_columns:6,rows:6,min_rows:4}}connectedCallback(){super.connectedCallback(),"undefined"!=typeof window&&"function"==typeof window.matchMedia&&(this._colorSchemeQuery=window.matchMedia("(prefers-color-scheme: dark)"),this._prefersDark=this._colorSchemeQuery.matches,this._colorSchemeQuery.addEventListener("change",this._handleMediaChange)),"undefined"!=typeof document&&document.addEventListener("visibilitychange",this._handleVisibilityChange),this._syncAnimationLoop()}disconnectedCallback(){this._stopAnimationLoop(),this._colorSchemeQuery&&(this._colorSchemeQuery.removeEventListener("change",this._handleMediaChange),this._colorSchemeQuery=null),"undefined"!=typeof document&&document.removeEventListener("visibilitychange",this._handleVisibilityChange),super.disconnectedCallback()}updated(t){super.updated(t),this._cacheDotElements(),this._applyDotsToDom(),this._syncAnimationLoop()}_cacheDotElements(){this._dotElements.clear();for(const t of bt){const e=this.renderRoot.querySelector(`[data-dot="${t.key}"]`);e&&this._dotElements.set(t.key,e)}}_hasActiveFlow(){const t=this._normalizedConfig.min_flow_watts;return bt.some(e=>this._latestFlow.flows[e.key]>=t)}_syncAnimationLoop(){this.isConnected&&this._normalizedConfig.animate_dots&&this._hasActiveFlow()&&("undefined"==typeof document||!document.hidden)?null===this._rafId&&"function"==typeof requestAnimationFrame&&(this._lastFrameMs=null,this._rafId=requestAnimationFrame(this._onFrame)):this._stopAnimationLoop()}_stopAnimationLoop(){null!==this._rafId&&"function"==typeof cancelAnimationFrame&&cancelAnimationFrame(this._rafId),this._rafId=null,this._lastFrameMs=null}_applyDotsToDom(){const t=this._normalizedConfig.min_flow_watts;for(const e of bt){const o=this._dotElements.get(e.key);if(!o)continue;if(!(this._latestFlow.flows[e.key]>=t)){o.style.display="none";continue}const r=Rt(e,this._phases[e.key]);o.style.display="",o.setAttribute("cx",r.x.toFixed(2)),o.setAttribute("cy",r.y.toFixed(2))}}_openMoreInfo(t,e){t&&(e?.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:t}})))}_handleNodeKeydown(t,e){t&&("Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._openMoreInfo(t,e)))}_nodeEntityId(t){const e=this._normalizedConfig.entities;switch(t){case"solar":return e.pv_power;case"inverter":return e.inverter_losses;case"grid":return e.grid_power;case"home":return e.load_power;case"battery":return e.battery_power||e.battery_soc}}_fontSizeForLabel(t,e){return t.length>=9?Math.max(11.5,e-3.5):t.length>=8?Math.max(12.5,e-2.5):t.length>=7?Math.max(13.5,e-1.5):e}_renderNodeCircle(t,e,o,r,i){const s=gt[t],n=this._nodeEntityId(t),a=Boolean(n),l=this._fontSizeForLabel(o,15.5);return X`
      <g
        class=${a?"node-group clickable":"node-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`${r}: ${o}`}
        @click=${a?t=>this._openMoreInfo(n,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(n,t):void 0}
      >
        <title>${`${r}: ${o}`}</title>
        <circle
          class="node-circle"
          cx=${s.cx}
          cy=${s.cy}
          r=${s.r}
          fill=${e.circleBg}
          stroke=${s.strokeColor}
          stroke-width=${s.strokeWidth}
        />
        <text
          class="node-value"
          x=${s.cx}
          y=${s.cy}
          fill=${i}
          font-size=${l}
          text-anchor="middle"
          dominant-baseline="central"
        >${o}</text>
      </g>
    `}_renderBatteryNode(t,e){const o=gt.battery,r=this._normalizedConfig.entities,i=r.battery_soc||r.battery_power,s=r.battery_power||r.battery_soc,n=s||i,a=Boolean(n);return X`
      <g
        class=${a?"node-group clickable":"node-group"}
        role=${a?"button":"img"}
        tabindex=${a?"0":"-1"}
        aria-label=${`Battery: ${e.batterySocLabel}, ${e.batteryPowerLabel}`}
        @click=${a?t=>this._openMoreInfo(n,t):void 0}
        @keydown=${a?t=>this._handleNodeKeydown(n,t):void 0}
      >
        <title>${`Battery: ${e.batterySocLabel} (${e.batteryPowerLabel})`}</title>
        <circle
          class="node-circle"
          cx=${o.cx}
          cy=${o.cy}
          r=${o.r}
          fill=${t.circleBg}
          stroke=${o.strokeColor}
          stroke-width=${o.strokeWidth}
        />
        <text
          class=${i?"node-value clickable-text":"node-value"}
          x=${o.cx}
          y=${o.cy-11}
          fill=${t.primaryText}
          font-size="15.5"
          text-anchor="middle"
          dominant-baseline="central"
          @click=${i?t=>this._openMoreInfo(i,t):void 0}
        >${e.batterySocLabel}</text>
        <text
          class=${s?"node-value clickable-text":"node-value"}
          x=${o.cx}
          y=${o.cy+12}
          fill=${t.batteryTextAndIcon}
          font-size=${this._fontSizeForLabel(e.batteryPowerLabel,14)}
          text-anchor="middle"
          dominant-baseline="central"
          @click=${s?t=>this._openMoreInfo(s,t):void 0}
        >${e.batteryPowerLabel}</text>
      </g>
    `}render(){const t=this._normalizedConfig,e=function(t,e,o=!0){let r;return r="light"===e.theme||"dark"!==e.theme&&("boolean"==typeof t?.themes?.darkMode?!t.themes.darkMode:!o),r?$t:wt}(this.hass,t,this._prefersDark),o=Ot(this.hass,t);this._latestFlow=o;const r=t.transparent_background?"transparent":e.screenBg,i=t.transparent_background?"none":`1px solid ${e.cardBorder}`;return Y`
      <ha-card
        style=${`--apf-bg:${r};--apf-border:${i};--apf-text:${e.primaryText};--apf-muted:${e.mutedText};--apf-divider:${e.cardBorder};`}
        class=${t.transparent_background?"transparent":""}
      >
        ${t.title?Y`<div class="card-header">${t.title}</div>`:Y``}
        <div class="flow-container">
          ${o.isDemo?Y`<span class="demo-badge">DEMO</span>`:Y``}
          <svg
            class="flow-svg"
            viewBox=${"0 -10 480 376"}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Solar Power Flow Graph"
          >
            <!-- Layer 1: 6 connecting lines (exact page_solar.yaml coordinates) -->
            <g class="flow-lines">
              ${bt.map(t=>X`
                  <line
                    x1=${t.lineX1}
                    y1=${t.lineY1}
                    x2=${t.lineX2}
                    y2=${t.lineY2}
                    stroke=${t.color}
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                `)}
            </g>

            <!-- Layer 2: 6 animated flow dots -->
            <g class="flow-dots" pointer-events="none">
              ${bt.map(e=>{const r=o.flows[e.key]>=t.min_flow_watts,i=Rt(e,this._phases[e.key]);return X`
                  <circle
                    data-dot=${e.key}
                    cx=${i.x.toFixed(2)}
                    cy=${i.y.toFixed(2)}
                    r=${e.dotRadius}
                    fill=${e.color}
                    style=${r?"":"display:none"}
                  />
                `})}
            </g>

            <!-- Layer 3: 5 node circles & inside labels -->
            <g class="flow-nodes">
              ${this._renderNodeCircle("solar",e,o.solarLabel,"Solar PV",e.primaryText)}
              ${this._renderNodeCircle("inverter",e,o.inverterLabel,"Inverter Losses",e.primaryText)}
              ${this._renderNodeCircle("grid",e,o.gridLabel,"Grid",e.gridTextAndIcon)}
              ${this._renderNodeCircle("home",e,o.homeLabel,"Home Load",e.primaryText)}
              ${this._renderBatteryNode(e,o)}
            </g>

            <!-- Layer 4: 5 outer icons -->
            ${function(t){return X`
    <g class="flow-outer-icons" pointer-events="none">
      <!-- Solar minimal sun icon (page_solar.yaml x:228 y:2 w:24 h:24) -->
      <g>
        <circle cx="240" cy="14" r="5" fill=${t.solarIcon} />
        <line x1="240" y1="4" x2="240" y2="7" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="240" y1="21" x2="240" y2="24" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="230" y1="14" x2="233" y2="14" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="247" y1="14" x2="250" y2="14" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="232" y1="6" x2="234" y2="8" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="246" y1="8" x2="248" y2="6" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="232" y1="22" x2="234" y2="20" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="246" y1="20" x2="248" y2="22" stroke=${t.solarIcon} stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Inverter conversion icon (page_solar.yaml x:377 y:4 \uF021 montserrat_18) -->
      <g transform="translate(377, 4) scale(0.75)">
        <path
          d="M 4.8 10.2 A 7.5 7.5 0 0 1 17.8 7.4"
          fill="none"
          stroke=${t.inverterIcon}
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <polygon points="19.8,4.0 19.8,9.8 14.0,9.8" fill=${t.inverterIcon} />
        <path
          d="M 19.2 13.8 A 7.5 7.5 0 0 1 6.2 16.6"
          fill="none"
          stroke=${t.inverterIcon}
          stroke-width="2.5"
          stroke-linecap="round"
        />
        <polygon points="4.2,20.0 4.2,14.2 10.0,14.2" fill=${t.inverterIcon} />
      </g>

      <!-- Grid minimal pylon icon (page_solar.yaml x:59 y:238 w:22 h:22) -->
      <g>
        <line x1="70" y1="239" x2="64" y2="258" stroke=${t.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="70" y1="239" x2="76" y2="258" stroke=${t.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="62" y1="245" x2="78" y2="245" stroke=${t.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
        <line x1="64" y1="251" x2="76" y2="251" stroke=${t.gridTextAndIcon} stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Home icon (page_solar.yaml x:377 y:230 \uF015 montserrat_20) -->
      <g transform="translate(377, 230) scale(0.833333)">
        <path
          fill=${t.homeIcon}
          fill-rule="evenodd"
          d="M 12 2.2 L 1.6 11.2 L 4.3 11.2 L 4.3 21.0 L 19.7 21.0 L 19.7 11.2 L 22.4 11.2 L 18.2 7.55 L 18.2 3.8 L 15.6 3.8 L 15.6 5.3 Z M 9.7 21.0 L 9.7 14.3 L 14.3 14.3 L 14.3 21.0 Z"
        />
      </g>

      <!-- Battery icon (page_solar.yaml x:164 y:300 \uF240 montserrat_20) -->
      <g transform="translate(164, 300)">
        <rect
          x="1"
          y="3"
          width="20"
          height="14"
          rx="2.5"
          fill="none"
          stroke=${t.batteryTextAndIcon}
          stroke-width="2"
        />
        <rect x="21.5" y="7" width="2.5" height="6" rx="1" fill=${t.batteryTextAndIcon} />
        <rect x="4" y="6" width="14" height="8" rx="1.5" fill=${t.batteryTextAndIcon} />
      </g>
    </g>
  `}(e)}
          </svg>
        </div>
      </ha-card>
    `}};Yt.styles=n`
    :host {
      display: block;
    }

    ha-card {
      display: block;
      width: 100%;
      background: var(--apf-bg, #101418);
      border: var(--apf-border, 1px solid #263240);
      border-radius: var(--ha-card-border-radius, 18px);
      overflow: hidden;
      color: var(--apf-text, #f1f5f9);
      position: relative;
      box-sizing: border-box;
    }

    ha-card.transparent {
      box-shadow: none;
    }

    .card-header {
      padding: 12px 16px 10px;
      font-size: 18px;
      font-weight: 600;
      color: var(--apf-text, #f1f5f9);
      border-bottom: 1px solid var(--apf-divider, #263240);
      letter-spacing: 0.01em;
    }

    .flow-container {
      position: relative;
      width: 100%;
    }

    .demo-badge {
      position: absolute;
      top: 10px;
      left: 12px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 7px;
      border-radius: 999px;
      color: var(--apf-muted, #8b98a8);
      border: 1px solid var(--apf-divider, #263240);
      opacity: 0.85;
      pointer-events: none;
      z-index: 1;
    }

    .flow-svg {
      display: block;
      width: 100%;
      height: auto;
      font-family: 'Montserrat', var(--ha-font-family-body, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif);
    }

    .node-value {
      font-weight: 500;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
      user-select: none;
      -webkit-user-select: none;
    }

    .node-group.clickable {
      cursor: pointer;
      outline: none;
    }

    .node-group.clickable .node-circle {
      transition: filter 140ms ease;
    }

    .node-group.clickable:hover .node-circle,
    .node-group.clickable:focus-visible .node-circle {
      filter: drop-shadow(0 0 5px rgba(148, 163, 184, 0.4));
    }

    .clickable-text {
      cursor: pointer;
    }
  `,t([_t({attribute:!1})],Yt.prototype,"hass",void 0),t([mt()],Yt.prototype,"_normalizedConfig",void 0),t([mt()],Yt.prototype,"_prefersDark",void 0),Yt=t([ht(ft)],Yt),"undefined"!=typeof window&&(window.customCards=window.customCards??[],window.customCards.some(t=>t.type===ft)||window.customCards.push({type:ft,name:"Another Power Flow Card",description:"ESP32-S3 LVGL solar power flow graph reproduced 1:1 for Home Assistant.",preview:!0,documentationURL:"https://github.com/emanuelebiondi/another-power-flow-card-ha"}),console.info("%c ANOTHER-POWER-FLOW-CARD-HA %c v1.0.0 ","color: #101418; background: #49D3D1; font-weight: 700; border-radius: 3px 0 0 3px;","color: #F1F5F9; background: #161E26; font-weight: 600; border-radius: 0 3px 3px 0;"));export{Yt as AnotherPowerFlowCardHa};
