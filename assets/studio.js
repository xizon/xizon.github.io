var e,t,n,r,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(n,r,i,a,o){var s={type:n,props:r,key:i,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:o||++t,__i:-1,__u:0};return!o&&e.vnode&&e.vnode(s),s}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t==null)return e.__&&x(e.__,e.__i+1);for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;return typeof e.type!=`function`||e.props.__P?null:x(e)}function S(t){var n,r=t.__v,i=r.__e,a=[],o=[],s=t.__P;s&&((n=g({constructor:u},r)).__v=r.__v+1,e.vnode&&e.vnode(n),N(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i||x(r),32&r.__u,o),n.__v=r.__v,n.__.__k[n.__i]=n,ne(a,n,o),r.__=r.__e=null,n.__e!=i&&C(n))}function C(e){if((e=e.__)&&e.__c&&!e.props.__P)return e.__e=null,e.__k.some(function(t){return t&&(e.__e=t.__e)}),C(e)}function w(t){(8&t.__g||(t.__g|=8,n.push(t),i++))&&r==e.debounceRendering||((r=e.debounceRendering)||queueMicrotask)(T)}function T(){try{for(var e,t=1;n.length;)n.length>t&&n.sort(a),e=n.shift(),t=n.length,8&e.__g&&S(e)}finally{(i=n.length)&&(r||queueMicrotask)(T)}}function E(e,t,n,r,i,a,o,s,c,l,u){var p,m,h,g,_,v,y=r.__k||f,b=t.length;for(c=D(n,t,y,c,b),p=0;p<b;p++)(h=n.__k[p])!=null&&(m=~h.__i&&y[h.__i]||d,h.__i=p,v=N(e,h,m,i,a,o,s,c,l,u),g=h.__e,(m.ref!=h.ref||8&m.__u)&&(m.ref&&F(m.ref,null,h,m),h.ref&&u.push(h.ref,h.__c||g,h)),_||=g,4&h.__u?(c=O(h,c,e,!m.__v),m.__e&&(m.__e=null)):typeof h.type==`function`&&v!==void 0?c=v:g&&(c=g.nextSibling),h.__u&=-21);return n.__e=_,c}function D(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=k(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),re(s,s));return r}function O(e,t,n,r){var i,a,o,s;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)i[a]&&(i[a].__=e,t=O(i[a],t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),o=e.__e,s=t;s&&s.nodeType==8;)s=s.nextSibling;for(o!=s&&(!r&&n.moveBefore&&o.parentNode?n.moveBefore(o,t):n.insertBefore(o,t||null)),t=o;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function k(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function A(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function j(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||A(e.style,t);if(n)for(t in n)r&&n[t]==r[t]||A(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),typeof r!=`function`&&(r=null),(e.__e||={})[t]=n,n&&r||(o=l[t]||(l[t]=M(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function M(t){return function(n){var r=this.__e;if(r){if(r=r[t],n[o]==null)n[o]=c++;else if(n[o]<this.__a[t])return;return r(e.event?e.event(n):n)}}}function N(t,n,r,i,a,o,s,c,l,d){var p,h,v,S,C,w,T,D,O,k,A,j,M,N,ne,F,ie,ae,L=n.type;if(n.constructor!==u)return null;128&r.__u&&(l=32&r.__u,p=r.__c.__z)&&(n.__u|=l,h=o=[],p.nodeType==8?c=ee(p,o):o.push(p),c=o[0]||c),(p=e.__b)&&p(n);n:if(typeof L==`function`){v=s.length;try{if(D=n.props,O=(p=L.prototype)&&p.render,k=(p=L.contextType)&&i[p.__c],A=p?k?k.props.value:p.__:i,(S=r.__c)?(n.__c=S,2&S.__g&&(S.__g|=1)):(O?n.__c=S=new L(D,A):(n.__c=S=new b(D,A),S.constructor=L,S.render=I),k&&k.sub(S),S.state||(S.state={}),S.__n=i,S.__g|=8,S.__h=[],S.__k=[]),O&&(S.__s||(S.__s=S.state),L.getDerivedStateFromProps&&(S.__s==S.state&&(S.__s=g({},S.__s)),g(S.__s,L.getDerivedStateFromProps(D,S.__s)))),C=S.props,w=S.state,S.__v=n,r.__c){if(D!==C&&O&&!L.getDerivedStateFromProps&&S.componentWillReceiveProps&&S.componentWillReceiveProps(D,A),n.__v==r.__v&&!(8&S.__g)||!(4&S.__g)&&S.shouldComponentUpdate&&!1===S.shouldComponentUpdate(D,S.__s,A)){n.__v!=r.__v&&(S.props=D,S.state=S.__s,S.__g&=-9),n.__e=r.__e,n.__k=r.__k,n.__k.some(function(e){e&&(e.__=n)}),f.push.apply(S.__h,S.__k),S.__k=[],S.__h.length&&s.push(S),c=x(r);break n}S.componentWillUpdate&&S.componentWillUpdate(D,S.__s,A),O&&S.componentDidUpdate&&S.__h.push(function(){S.componentDidUpdate(C,w,T)})}else O&&!L.getDerivedStateFromProps&&S.componentWillMount&&S.componentWillMount(),O&&S.componentDidMount&&S.__h.push(S.componentDidMount);S.context=A,S.props=D,S.__P=t,S.__g&=-5,j=e.__r,M=O?25:0;do S.__g&=-9,j&&j(n),p=S.render(S.props,S.state=S.__s,S.context);while(8&S.__g&&++M<25);O&&(f.push.apply(S.__h,S.__k),S.__k=[]),S.state=S.__s,S.getChildContext&&(i=g({},i,S.getChildContext())),O&&r.__c&&S.getSnapshotBeforeUpdate&&(T=S.getSnapshotBeforeUpdate(C,w)),N=p&&p.type===y&&p.key==null?p.props.children:p,D.__P&&(p=c,a=(t=D.__P).namespaceURI,l=o=null,r.props&&r.props.__P!=t&&(r.__k.some(function(e){e&&re(e,e)}),r.__k=null),c=r.__k?x(r,0):null),c=E(t,m(N)?N:[N],n,r,i,a,o,s,c,l,d),D.__P&&(n.__e=null,c=p),n.__u&=-161,h&&h.some(_),S.__h.length&&s.push(S),1&S.__g&&(S.__g&=-4)}catch(t){if(s.length=v,n.__v=null,l||o){if(t&&t.then){if(n.__u|=128|l,o){for(~(ie=o.indexOf(c||void 0))||(ie=o.length);(ae=o[ie-1])&&ae.nodeType==8;)ie--;for(;ie<o.length;ie++)if(ae=o[ie]){if(o[ie]=null,ne){if(ae==F)break}else{if(ae.nodeType!=8)break;ae.data.startsWith(`$s`)&&(F=ee(ne=ae))}}}if(!ne){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;ne=c}(p=ee(ne=n.__c.__z||(n.__c.__z=ne)))?(n.__e=ne,c=p):n.__e=c,c&&=c.nextSibling}else o&&o.some(_)}else n.__e=r.__e;n.__k||=r.__k||[],t&&t.then||te(n),e.__e(t,n,r)}}else c=n.__e=P(r.__e,n,r,i,a,o,s,l,d,t);return(p=e.diffed)&&p(n),c}function ee(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function te(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(te))}function ne(t,n,r){for(var i=0;i<r.length;)F(r[i++],r[i++],r[i++]);e.__c&&e.__c(n,t),t.some(function(n){try{t=n.__h,n.__h=[],t.some(function(e){e.call(n)})}catch(t){e.__e(t,n.__v)}})}function P(t,n,r,i,a,o,s,c,l,u){var f,g,v,y,b,S,C,w,T=r.props||d,D=n.props,O=n.type;if(O==`svg`?a=`http://www.w3.org/2000/svg`:O==`math`?a=`http://www.w3.org/1998/Math/MathML`:a||=`http://www.w3.org/1999/xhtml`,o){for(f=0;f<o.length;f++)if((b=o[f])&&(O?b.localName==O:b.nodeType==3)){t=b,o[f]=null;break}}if(!t){if(w=u.ownerDocument||document,!O)return w.createTextNode(D);t=w.createElementNS(a,O,D.is?D:u),c&&=(e.__m&&e.__m(n,o),!1),o=null}if(O){if(u=O==`template`&&t.content||t,o=O==`textarea`&&D.defaultValue!=null?null:o&&h.call(u.childNodes),!c&&o)for(T={},f=0;f<t.attributes.length;f++)T[(b=t.attributes[f]).name]=b.value;for(f in T)b=T[f],f==`dangerouslySetInnerHTML`?v=b:f==`children`||f in D||f==`value`&&`defaultValue`in D||f==`checked`&&`defaultChecked`in D||j(t,f,null,b,a);for(f in D)b=D[f],f==`children`?y=b:f==`dangerouslySetInnerHTML`?g=b:f==`value`?S=b:f==`checked`?C=b:c&&typeof b!=`function`||T[f]===b||j(t,f,b,T[f],a);g?(c||v&&(g.__html==v.__html||g.__html==t.innerHTML)||(t.innerHTML=g.__html),n.__k=[]):(v&&(t.textContent=``),(O==`foreignObject`||a==`http://www.w3.org/1998/Math/MathML`&&p.test(O))&&(a=`http://www.w3.org/1999/xhtml`),E(u,m(y)?y:[y],n,r,i,a,o,s,o?o[0]:r.__k&&x(r,0),c,l),o&&o.some(_)),c&&O!=`textarea`||(f=`value`,O==`progress`&&S==null?t.removeAttribute(f):S==null||S===t[f]&&(O!=`progress`||S)||j(t,f,S,T[f],a),f=`checked`,C!=null&&C!=t[f]&&j(t,f,C,T[f],a))}else T===D||c&&t.data==D||(t.data=D);return t}function F(t,n,r,i){try{typeof t==`function`?n?n.__x=t(n)||1:(i&&=i.__c||i.__e)&&(n=i.__x)&&(i.__x=null,typeof n==`function`?n():t(null)):t.current=n}catch(t){e.__e(t,r)}}function re(t,n,r){var i,a,o,s;if(e.unmount&&e.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||F(i,null,n,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(t){e.__e(t,n)}i.__P=i.__n=null}if(i=t.__k)for(s=0;s<i.length;s++)i[s]&&re(i[s],n,typeof t.type!=`function`||r&&!t.props.__P);!r&&(i=t.__c)&&(i=i.__z)&&(a=ee(i,o=[]))&&(i==t.__e&&o.some(_),_(a),_(i)),r||_(t.__e),t.__e=t.__c=t.__=null}function I(e,t,n){return this.constructor(e,n)}e={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},t=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),w(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),w(this))},b.prototype.render=y,n=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var ie=Symbol.for(`pv`),ae=0;Array.isArray;function L(t,n,r,i,a,o){n||={};var s,c,l=n;if(`ref`in l&&typeof t!=`function`)for(c in l={},n)c==`ref`?s=n[c]:l[c]=n[c];var u={type:t,props:l,key:r,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ie,__v:--ae,__i:-1,__u:0};return(a||o)&&(u.__source=a,u.__self=o),e.vnode&&e.vnode(u),u}function oe(){return L(`main`,{"data-component":`studio-scene`,children:[L(`div`,{id:`top-right-controls`,children:[L(`nav`,{id:`top-quick-nav`,"aria-label":`Quick Navigation`,children:[L(`button`,{className:`top-nav-btn`,"data-zone":`about`,children:`ABOUT`}),L(`button`,{className:`top-nav-btn`,"data-zone":`works`,children:`WORKS`}),L(`button`,{className:`top-nav-btn`,"data-zone":`contact`,children:`CONTACT`}),L(`button`,{className:`top-nav-btn`,"data-zone":`warp-gate`,children:[L(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,width:`19`,height:`19`,fill:`#FFFFFF`,children:L(`path`,{d:`M17.5 6H6.5C3.46 6 1 8.46 1 11.5v5.25C1 18.54 2.46 20 4.25 20c1.08 0 2.09-.54 2.7-1.44l1.55-2.31c.33-.49.88-.75 1.47-.75h4.06c.59 0 1.14.26 1.47.75l1.55 2.31c.61.9 1.62 1.44 2.7 1.44 1.79 0 3.25-1.46 3.25-3.25V11.5C23 8.46 20.54 6 17.5 6zM9 12.75H7.75V14c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-1.25H5c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h1.25V10c0-.41.34-.75.75-.75s.75.34.75.75v1.25H9c.41 0 .75.34.75.75s-.34.75-.75.75zm6.5.25c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm2.5-2c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z`})}),`Warp Gate`]}),L(`button`,{className:`top-nav-btn`,"data-zone":`blog`,children:[L(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,width:`17`,height:`17`,fill:`#FFFFFF`,children:L(`path`,{d:`M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-4.29 8.71-4.88 4.88c-.13.13-.3.21-.49.24l-1.84.31c-.3.05-.56-.21-.51-.51l.31-1.84c.03-.19.11-.36.24-.49l4.88-4.88 1.78 1.78zm1.13-1.13-1.78-1.78.88-.88c.2-.2.51-.2.71 0l1.07 1.07c.2.2.2.51 0 .71l-.88.88z`})}),`BLOG`]})]}),L(`div`,{id:`sound-control`,children:L(`button`,{className:`sound-toggle`,id:`sfx-btn`,"aria-label":`Toggle Sound`,title:`Sound Effects`,children:[L(`svg`,{className:`icon-sfx-on`,width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,children:[L(`polygon`,{points:`11 5 6 9 2 9 2 15 6 15 11 19 11 5`}),L(`path`,{d:`M15.54 8.46a5 5 0 0 1 0 7.07`}),L(`path`,{d:`M19.07 4.93a10 10 0 0 1 0 14.14`})]}),L(`svg`,{className:`icon-sfx-off`,width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,style:`display: none;`,children:[L(`polygon`,{points:`11 5 6 9 2 9 2 15 6 15 11 19 11 5`}),L(`line`,{x1:`23`,y1:`9`,x2:`17`,y2:`15`}),L(`line`,{x1:`17`,y1:`9`,x2:`23`,y2:`15`})]})]})})]}),L(`div`,{id:`about-source`,children:[L(`p`,{children:`Creating free and premium tools and`}),L(`p`,{children:`custom solutions to build real-world`}),L(`p`,{children:`digital products. Exploring small`}),L(`p`,{children:`improvements that make a big difference.`}),L(`p`,{children:`Exploring small improvements that make`}),L(`p`,{children:`a big difference.`})]}),L(`div`,{id:`loader-screen`,children:[L(`div`,{className:`loader-title`,children:`UIUX LAB`}),L(`div`,{className:`energy-bar-frame`,id:`energy-bar`}),L(`div`,{className:`loader-sub`,id:`loader-text`,children:`Loading... 0%`})]}),L(`canvas`,{id:`webgl-canvas`}),L(`div`,{className:`crt-overlay`}),L(`div`,{id:`hud`,children:L(`div`,{className:`hud-top`,children:L(`div`,{className:`stage-badge has-svg`,children:L(`div`,{id:`hud-sector`,children:[L(`span`,{id:`hud-logo`,children:L(`svg`,{height:`46`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 940 878`,style:`display: block;`,children:[L(`path`,{"fill-rule":`evenodd`,stroke:`none`,fill:`rgb(245, 248, 255)`,d:`M77.000,257.000 L393.1000,40.000 C393.1000,40.000 518.641,-49.639 632.1000,41.1000 C646.918,53.440 882.1000,274.1000 882.1000,274.1000 C882.1000,274.1000 982.317,382.598 827.1000,477.000 C810.401,489.461 515.000,693.1000 515.000,693.1000 C515.000,693.1000 405.860,762.922 303.1000,673.1000 C295.995,667.918 48.1000,434.1000 48.1000,434.1000 C48.1000,434.1000 -31.976,336.317 77.000,257.000 ZM117.1000,293.1000 L434.000,78.1000 C434.000,78.1000 540.464,16.408 618.000,97.000 C624.266,104.486 824.000,294.1000 824.000,294.1000 C824.000,294.1000 886.042,367.465 788.1000,429.1000 C778.978,438.019 488.000,638.1000 488.000,638.1000 C488.000,638.1000 392.853,697.524 314.1000,601.000 C302.303,591.362 112.000,412.000 112.000,412.000 C112.000,412.000 57.020,353.719 117.1000,293.1000 Z`}),L(`path`,{"fill-rule":`evenodd`,stroke:`none`,fill:`rgb(70, 62, 243)`,d:`M588.1000,368.000 C621.585,368.000 647.1000,389.043 647.1000,414.1000 C647.1000,440.957 621.585,461.1000 588.1000,461.1000 C556.415,461.1000 530.000,440.957 530.000,414.1000 C530.000,389.043 556.415,368.000 588.1000,368.000 Z`})]})}),L(`span`,{className:`hud-sector-text`,id:`hud-sector-text`})]})})})}),L(`div`,{id:`context-hint`}),L(`div`,{id:`intro-cta`,children:[L(`button`,{className:`pixel-btn`,id:`explore-btn`,children:`▶ EXPLORE`}),L(`div`,{className:`intro-hint`,children:`SCROLL TO DIVE IN`}),L(`div`,{id:`kb-hint`,className:`kb-hint`,children:[L(`div`,{className:`kb-hint__pad`,children:[L(`div`,{className:`kb-hint__key`,"data-k":`up`,children:`↑`}),L(`div`,{className:`kb-hint__key`,"data-k":`left`,children:`←`}),L(`div`,{className:`kb-hint__key`,"data-k":`right`,children:`→`})]}),L(`div`,{className:`kb-hint__key kb-hint__space`,"data-k":`jump`,children:`SPACE`})]})]}),L(`div`,{id:`works-hud`,children:[L(`div`,{className:`works-tag`,id:`work-index`,children:`ARCHIVE [01 / 04]`}),L(`div`,{id:`work-title`,children:`Makelier`}),L(`div`,{id:`work-desc`}),L(`div`,{className:`works-actions`,children:[L(`div`,{className:`carousel-arrows`,children:[L(`button`,{className:`arrow-btn`,id:`prev-work`,children:`◀`}),L(`button`,{className:`arrow-btn`,id:`next-work`,children:`▶`})]}),L(`a`,{className:`launch-link`,id:`work-link`,href:`#`,target:`_blank`,rel:`noopener`,children:`LAUNCH ↗`})]})]}),L(`div`,{id:`contact-hud`,children:[L(`div`,{id:`contact-intro-text`}),L(`div`,{className:`contact-pills`,id:`contact-pills`})]}),L(`nav`,{id:`stage-nav`,children:[L(`button`,{className:`nav-btn active`,"data-zone":`about`,children:[L(`span`,{className:`dot`}),`ABOUT`]}),L(`button`,{className:`nav-btn`,"data-zone":`works`,children:[L(`span`,{className:`dot`}),`WORKS`]}),L(`button`,{className:`nav-btn`,"data-zone":`contact`,children:[L(`span`,{className:`dot`}),`CONTACT`]}),L(`button`,{className:`nav-btn back-btn`,"data-zone":`exterior`,children:`BACK ▶`})]}),L(`button`,{id:`large-island-back-btn`,className:`large-island-back-btn`,type:`button`,children:`EXIT`}),L(`button`,{id:`blog-castle-back-btn`,className:`blog-castle-back-btn`,type:`button`,children:`EXIT`}),L(`div`,{id:`far-arpg-hud`,className:`arpg-hud`,children:[L(`div`,{className:`arpg-hud__score`,children:[L(`div`,{className:`arpg-hud__score-row`,children:[L(`span`,{children:`SCORE`}),L(`strong`,{id:`far-arpg-score-val`,children:`0`})]}),L(`div`,{className:`arpg-hud__hp`,children:[L(`div`,{className:`arpg-hud__hp-label`,children:[L(`span`,{children:`HP`}),L(`span`,{id:`far-arpg-hp-text`,children:`100 / 100`})]}),L(`div`,{className:`arpg-hud__hp-track`,children:L(`div`,{id:`far-arpg-hp-fill`,className:`arpg-hud__hp-fill`})})]})]}),L(`div`,{id:`far-arpg-gameover`,className:`arpg-hud__gameover`,children:`GAME OVER`}),L(`div`,{className:`arpg-hud__dpad`,children:[L(`div`,{className:`arpg-hud__key arpg-hud__key--empty`}),L(`div`,{className:`arpg-hud__key arpg-hud__key--up`,"data-key":`forward`,children:[L(`svg`,{className:`arpg-hud__arrow-svg`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:L(`polygon`,{points:`12,3 21,13 15.5,13 15.5,21 8.5,21 8.5,13 3,13`})}),L(`span`,{className:`arpg-hud__letter`,children:`W`})]}),L(`div`,{className:`arpg-hud__key arpg-hud__key--empty`}),L(`div`,{className:`arpg-hud__key arpg-hud__key--left`,"data-key":`left`,children:[L(`svg`,{className:`arpg-hud__arrow-svg`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:L(`polygon`,{points:`3,12 13,3 13,8.5 21,8.5 21,15.5 13,15.5 13,21`})}),L(`span`,{className:`arpg-hud__letter`,children:`A`})]}),L(`div`,{className:`arpg-hud__key arpg-hud__key--down`,"data-key":`backward`,children:[L(`svg`,{className:`arpg-hud__arrow-svg`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:L(`polygon`,{points:`12,21 21,11 15.5,11 15.5,3 8.5,3 8.5,11 3,11`})}),L(`span`,{className:`arpg-hud__letter`,children:`S`})]}),L(`div`,{className:`arpg-hud__key arpg-hud__key--right`,"data-key":`right`,children:[L(`svg`,{className:`arpg-hud__arrow-svg`,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:L(`polygon`,{points:`21,12 11,3 11,8.5 3,8.5 3,15.5 11,15.5 11,21`})}),L(`span`,{className:`arpg-hud__letter`,children:`D`})]})]}),L(`div`,{className:`arpg-hud__actions`,children:[L(`div`,{className:`arpg-hud__circle`,"data-key":`jump`,children:[L(`span`,{children:`SPACE`}),L(`span`,{children:`JUMP`})]}),L(`div`,{className:`arpg-hud__circle`,"data-key":`z`,children:[L(`span`,{children:`Z/J`}),L(`span`,{children:`ATTACK`})]})]})]}),L(`div`,{id:`mobile-exterior-controls`,className:`mobile-exterior-controls`,children:[L(`button`,{type:`button`,className:`mobile-exterior-controls__btn`,"data-control":`zoom-in`,"aria-label":`Zoom In`,children:`▲`}),L(`div`,{className:`mobile-exterior-controls__yaw`,children:[L(`button`,{type:`button`,className:`mobile-exterior-controls__btn`,"data-control":`rotate-left`,"aria-label":`Rotate Left`,children:`◀`}),L(`button`,{type:`button`,className:`mobile-exterior-controls__btn`,"data-control":`zoom-out`,"aria-label":`Zoom Out`,children:`▼`}),L(`button`,{type:`button`,className:`mobile-exterior-controls__btn`,"data-control":`rotate-right`,"aria-label":`Rotate Right`,children:`▶`})]})]}),L(`div`,{id:`blog-archive`,children:[L(`section`,{className:`archive-plane archive-list-plane`,"aria-label":`Blog archive`,children:L(`div`,{className:`archive-panel`,children:[L(`p`,{className:`archive-kicker`,children:`Posts`}),L(`div`,{className:`archive-list`,"data-archive-list":!0,children:L(`p`,{className:`archive-status`,children:`Opening the archive...`})})]})}),L(`section`,{className:`archive-plane archive-article-plane`,"aria-label":`Article`,children:L(`article`,{className:`archive-panel archive-article-panel`,children:[L(`header`,{className:`archive-article-header`,children:[L(`div`,{className:`archive-article-heading-group`,children:L(`h2`,{className:`archive-heading`,"data-article-title":!0})}),L(`button`,{className:`archive-close`,type:`button`,"data-archive-back":!0,"aria-label":`Return to archive`,children:`×`})]}),L(`div`,{className:`archive-article-scroll`,"data-article-content":!0}),L(`footer`,{className:`archive-footer`,children:[L(`span`,{"data-article-date":!0}),L(`span`,{children:[`By `,L(`span`,{"data-article-author":!0}),`| Category: `,L(`span`,{"data-article-cat":!0})]})]})]})})]}),L(`div`,{id:`far-boss-hud`,children:[L(`div`,{className:`far-boss-name`,children:`Boss`}),L(`div`,{className:`far-boss-track`,children:L(`div`,{className:`far-boss-fill`})}),L(`div`,{className:`far-boss-value`,children:`1000 / 1000`})]}),L(`div`,{id:`far-victory`,children:`Congratulations!`})]})}function se(...e){}var ce=new Map,le=new Map,ue=new WeakMap,R=()=>{};function de(e,t,n){return ce.set(e,n),le.set(e,t),n=>t({...n,"data-component":e})}function fe(e){let t=ue.get(e);if(t){ue.delete(e);try{t()}catch(t){console.error(`[register] Cleanup failed`,t,e)}}}function pe(e){if(typeof document>`u`)return R;let t=e??document,n=[];return ce.forEach((e,r)=>{let i=`[data-component="${CSS.escape(r)}"]`,a=Array.from(t.querySelectorAll(i));`${r}`,a.length,t instanceof HTMLElement&&t.matches(i)&&a.unshift(t);for(let t of a)if(!ue.has(t))try{let r=e(t);ue.set(t,typeof r==`function`?r:R),n.push(t)}catch(e){console.error(`[register] Failed to mount component "${r}"`,e,t)}}),()=>{n.reverse().forEach(fe),n.length=0}}typeof window<`u`&&(window.__MAKELIER_RUNTIME__={version:1,ready:!1,getTemplate:e=>le.get(e),mountComponents:pe,unmountElement:fe});var z={name:`studio-scene`,slug:`studio-scene`,version:`1.0.0`,type:`component`,description:`UIUX Lab immersive 3D floating-island studio (Three.js + GSAP).`,dependencies:{three:`^0.170.0`,gsap:`^3.15.1`},assets:[`./assets/models/cave-webgl.v2.glb`,`./assets/images/uiux-logo.svg`,`./assets/textures/main.jpeg`,`./assets/fonts/Dutch801_Bold.json`]},me=1e3,B=1001,he=1002,ge=1003,_e=1004,ve=1005,ye=1006,be=1007,xe=1008,Se=1009,Ce=1010,we=1011,Te=1012,Ee=1013,De=1014,V=1015,Oe=1016,ke=1017,Ae=1018,je=1020,Me=35902,Ne=1021,Pe=1022,Fe=1023,Ie=1026,Le=1027,Re=1028,ze=1029,Be=1030,Ve=1031,He=1033,Ue=33776,We=33777,Ge=33778,Ke=33779,qe=35840,Je=35841,Ye=35842,Xe=35843,Ze=36196,Qe=37492,$e=37496,et=37808,tt=37809,nt=37810,rt=37811,it=37812,at=37813,ot=37814,st=37815,ct=37816,lt=37817,ut=37818,dt=37819,ft=37820,pt=37821,mt=36492,ht=36494,gt=36495,_t=36283,vt=36284,yt=36285,bt=36286,xt=2300,St=2301,Ct=2302,wt=2400,Tt=2401,Et=2402,Dt=3200,Ot=3201,kt=`srgb`,At=`srgb-linear`,jt=`linear`,Mt=`srgb`,Nt=7680,Pt=35044,Ft=35048,It=2e3,Lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),zt=1234567,Bt=Math.PI/180,Vt=180/Math.PI;function Ht(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Rt[e&255]+Rt[e>>8&255]+Rt[e>>16&255]+Rt[e>>24&255]+`-`+Rt[t&255]+Rt[t>>8&255]+`-`+Rt[t>>16&15|64]+Rt[t>>24&255]+`-`+Rt[n&63|128]+Rt[n>>8&255]+`-`+Rt[n>>16&255]+Rt[n>>24&255]+Rt[r&255]+Rt[r>>8&255]+Rt[r>>16&255]+Rt[r>>24&255]).toLowerCase()}function Ut(e,t,n){return Math.max(t,Math.min(n,e))}function Wt(e,t){return(e%t+t)%t}function Gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Kt(e,t,n){return e===t?0:(n-e)/(t-e)}function qt(e,t,n){return(1-n)*e+n*t}function Jt(e,t,n,r){return qt(e,t,1-Math.exp(-n*r))}function Yt(e,t=1){return t-Math.abs(Wt(e,t*2)-t)}function Xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Zt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Qt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function $t(e,t){return e+Math.random()*(t-e)}function en(e){return e*(.5-Math.random())}function tn(e){e!==void 0&&(zt=e);let t=zt+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nn(e){return e*Bt}function rn(e){return e*Vt}function an(e){return!(e&e-1)&&e!==0}function on(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function sn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function cn(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ln(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function un(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var dn={DEG2RAD:Bt,RAD2DEG:Vt,generateUUID:Ht,clamp:Ut,euclideanModulo:Wt,mapLinear:Gt,inverseLerp:Kt,lerp:qt,damp:Jt,pingpong:Yt,smoothstep:Xt,smootherstep:Zt,randInt:Qt,randFloat:$t,randFloatSpread:en,seededRandom:tn,degToRad:nn,radToDeg:rn,isPowerOfTwo:an,ceilPowerOfTwo:on,floorPowerOfTwo:sn,setQuaternionFromProperEuler:cn,normalize:un,denormalize:ln},H=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new U,mn=new fn,hn=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gn.makeScale(e,t)),this}rotate(e){return this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new hn;function _n(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yn(){let e=vn(`canvas`);return e.style.display=`block`,e}var bn={};function xn(e){e in bn||(bn[e]=!0,console.warn(e))}function Sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function Cn(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wn(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Tn=new hn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W=new hn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function En(){let e={enabled:!0,workingColorSpace:At,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dn(e.r),e.g=Dn(e.g),e.b=Dn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=On(e.r),e.g=On(e.g),e.b=On(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?jt:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return xn(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return xn(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[At]:{primaries:t,whitePoint:r,transfer:jt,toXYZ:Tn,fromXYZ:W,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:t,whitePoint:r,transfer:Mt,toXYZ:Tn,fromXYZ:W,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),e}var G=En();function Dn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function On(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kn,An=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kn===void 0&&(kn=vn(`canvas`)),kn.width=e.width,kn.height=e.height;let t=kn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dn(t[e]/255)*255):t[e]=Dn(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jn=0,Mn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jn++}),this.uuid=Ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nn(r[t].image)):e.push(Nn(r[t]))}else e=Nn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?An.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Pn=0,Fn=new U,In=class e extends Lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=B,i=B,a=ye,o=xe,s=Fe,c=Se,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pn++}),this.uuid=Ht(),this.name=``,this.source=new Mn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new hn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fn).x}get height(){return this.source.getSize(Fn).y}get depth(){return this.source.getSize(Fn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case me:e.x-=Math.floor(e.x);break;case B:e.x=e.x<0?0:1;break;case he:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case me:e.y-=Math.floor(e.y);break;case B:e.y=e.y<0?0:1;break;case he:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=300,In.DEFAULT_ANISOTROPY=1;var Ln=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ut(this.x,e.x,t.x),this.y=Ut(this.y,e.y,t.y),this.z=Ut(this.z,e.z,t.z),this.w=Ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ut(this.x,e,t),this.y=Ut(this.y,e,t),this.z=Ut(this.z,e,t),this.w=Ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rn=class extends Lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ln(0,0,e,t),this.scissorTest=!1,this.viewport=new Ln(0,0,e,t);let r=new In({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mn(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},zn=class extends Rn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ge,this.minFilter=ge,this.wrapR=B,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vn=class extends In{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ge,this.minFilter=ge,this.wrapR=B,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Wn):Wn.fromBufferAttribute(r,t),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Gn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Gn.copy(e.boundingBox)),Gn.applyMatrix4(e.matrixWorld),this.union(Gn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qn),$n.subVectors(this.max,Qn),Kn.subVectors(e.a,Qn),qn.subVectors(e.b,Qn),Jn.subVectors(e.c,Qn),Yn.subVectors(qn,Kn),Xn.subVectors(Jn,qn),Zn.subVectors(Kn,Jn);let t=[0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,0,-Zn.z,Zn.y,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,Zn.z,0,-Zn.x,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0,-Zn.y,Zn.x,0];return!nr(t,Kn,qn,Jn,$n)||(t=[1,0,0,0,1,0,0,0,1],!nr(t,Kn,qn,Jn,$n))?!1:(er.crossVectors(Yn,Xn),t=[er.x,er.y,er.z],nr(t,Kn,qn,Jn,$n))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Un=[new U,new U,new U,new U,new U,new U,new U,new U],Wn=new U,Gn=new Hn,Kn=new U,qn=new U,Jn=new U,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U;function nr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tr.fromArray(e,a);let o=i.x*Math.abs(tr.x)+i.y*Math.abs(tr.y)+i.z*Math.abs(tr.z),s=t.dot(tr),c=n.dot(tr),l=r.dot(tr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var rr=new Hn,ir=new U,ar=new U,or=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ar)),this.expandByPoint(ir.copy(e.center).sub(ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new U,cr=new U,lr=new U,ur=new U,dr=new U,fr=new U,pr=new U,mr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cr.copy(e).add(t).multiplyScalar(.5),lr.copy(t).sub(e).normalize(),ur.copy(this.origin).sub(cr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lr),o=ur.dot(this.direction),s=-ur.dot(lr),c=ur.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cr).addScaledVector(lr,d),f}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,i){dr.subVectors(t,e),fr.subVectors(n,e),pr.crossVectors(dr,fr);let a=this.direction.dot(pr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ur.subVectors(this.origin,e);let s=o*this.direction.dot(fr.crossVectors(ur,fr));if(s<0)return null;let c=o*this.direction.dot(dr.cross(ur));if(c<0||s+c>a)return null;let l=-o*ur.dot(pr);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=gr.set(r[0],r[1],r[2]).length(),a=gr.set(r[4],r[5],r[6]).length(),o=gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],_r.copy(this);let s=1/i,c=1/a,l=1/o;return _r.elements[0]*=s,_r.elements[1]*=s,_r.elements[2]*=s,_r.elements[4]*=c,_r.elements[5]*=c,_r.elements[6]*=c,_r.elements[8]*=l,_r.elements[9]*=l,_r.elements[10]*=l,t.setFromRotationMatrix(_r),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=It){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=It){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new U,_r=new hr,vr=new U(0,0,0),yr=new U(1,1,1),br=new U,xr=new U,Sr=new U,Cr=new hr,wr=new fn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Dr=0,Or=new U,kr=new fn,Ar=new hr,jr=new U,Mr=new U,Nr=new U,Pr=new fn,Fr=new U(1,0,0),K=new U(0,1,0),Ir=new U(0,0,1),Lr={type:`added`},Rr={type:`removed`},zr={type:`childadded`,child:null},Br={type:`childremoved`,child:null},Vr=class e extends Lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=Ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Tr,r=new fn,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new hr},normalMatrix:{value:new hn}}),this.matrix=new hr,this.matrixWorld=new hr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Fr,e)}rotateY(e){return this.rotateOnAxis(K,e)}rotateZ(e){return this.rotateOnAxis(Ir,e)}translateOnAxis(e,t){return Or.copy(e).applyQuaternion(this.quaternion),this.position.add(Or.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fr,e)}translateY(e){return this.translateOnAxis(K,e)}translateZ(e){return this.translateOnAxis(Ir,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ar.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ar.lookAt(Mr,jr,this.up):Ar.lookAt(jr,Mr,this.up),this.quaternion.setFromRotationMatrix(Ar),r&&(Ar.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(Ar),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lr),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rr),Br.child=e,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lr),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Nr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Pr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Vr.DEFAULT_UP=new U(0,1,0),Vr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hr=new U,Ur=new U,Wr=new U,Gr=new U,Kr=new U,qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new Ln,$r=new Ln,ei=new Ln,ti=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hr.subVectors(e,t),r.cross(Hr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hr.subVectors(r,t),Ur.subVectors(n,t),Wr.subVectors(e,t);let a=Hr.dot(Hr),o=Hr.dot(Ur),s=Hr.dot(Wr),c=Ur.dot(Ur),l=Ur.dot(Wr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gr)!==null&&Gr.x>=0&&Gr.y>=0&&Gr.x+Gr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gr.x),s.addScaledVector(a,Gr.y),s.addScaledVector(o,Gr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qr.setScalar(0),$r.setScalar(0),ei.setScalar(0),Qr.fromBufferAttribute(e,t),$r.fromBufferAttribute(e,n),ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qr,i.x),a.addScaledVector($r,i.y),a.addScaledVector(ei,i.z),a}static isFrontFacing(e,t,n,r){return Hr.subVectors(n,t),Ur.subVectors(e,t),Hr.cross(Ur).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hr.subVectors(this.c,this.b),Ur.subVectors(this.a,this.b),Hr.cross(Ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kr.subVectors(r,n),qr.subVectors(i,n),Yr.subVectors(e,n);let s=Kr.dot(Yr),c=qr.dot(Yr);if(s<=0&&c<=0)return t.copy(n);Xr.subVectors(e,r);let l=Kr.dot(Xr),u=qr.dot(Xr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Kr,a);Zr.subVectors(e,i);let f=Kr.dot(Zr),p=qr.dot(Zr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kr,a).addScaledVector(qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ni={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ii={h:0,s:0,l:0};function ai(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=Wt(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ai(i,r,e+1/3),this.g=ai(i,r,e),this.b=ai(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=kt){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=ni[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return G.workingToColorSpace(oi.copy(this),e),Math.round(Ut(oi.r*255,0,255))*65536+Math.round(Ut(oi.g*255,0,255))*256+Math.round(Ut(oi.b*255,0,255))}getHexString(e=kt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(oi.copy(this),t);let n=oi.r,r=oi.g,i=oi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=kt){G.workingToColorSpace(oi.copy(this),e);let t=oi.r,n=oi.g,r=oi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(ii);let n=qt(ri.h,ii.h,t),r=qt(ri.s,ii.s,t),i=qt(ri.l,ii.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new q;q.NAMES=ni;var si=0,ci=class extends Lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:si++}),this.uuid=Ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nt,this.stencilZFail=Nt,this.stencilZPass=Nt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},J=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},li=new U,ui=new H,di=0,fi=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:di++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Pt,this.updateRanges=[],this.gpuType=V,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix3(e),this.setXY(t,ui.x,ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},pi=class extends fi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mi=class extends fi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hi=class extends fi{constructor(e,t,n){super(new Float32Array(e),t,n)}},gi=0,_i=new hr,vi=new Vr,yi=new U,bi=new Hn,xi=new Hn,Si=new U,Ci=class e extends Lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gi++}),this.uuid=Ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_n(e)?mi:pi)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new hn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return vi.lookAt(e),vi.updateMatrix(),this.applyMatrix4(vi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hi(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bi.setFromBufferAttribute(n),this.morphTargetsRelative?(Si.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Si)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xi.setFromBufferAttribute(n),this.morphTargetsRelative?(Si.addVectors(bi.min,xi.min),bi.expandByPoint(Si),Si.addVectors(bi.max,xi.max),bi.expandByPoint(Si)):(bi.expandByPoint(xi.min),bi.expandByPoint(xi.max))}bi.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Si.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Si));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Si.fromBufferAttribute(a,t),o&&(yi.fromBufferAttribute(e,t),Si.add(yi)),r=Math.max(r,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new fi(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new H,f=new H,p=new H,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new fi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fi(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},wi=new hr,Ti=new mr,Ei=new or,Di=new U,Oi=new U,ki=new U,Ai=new U,ji=new U,Mi=new U,Ni=new U,Pi=new U,Y=class extends Vr{constructor(e=new Ci,t=new J){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Mi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ji.fromBufferAttribute(s,e),a?Mi.addScaledVector(ji,r):Mi.addScaledVector(ji.sub(t),r))}t.add(Mi)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(i),Ti.copy(e.ray).recast(e.near),Ei.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ei,Di)===null||Ti.origin.distanceToSquared(Di)>(e.far-e.near)**2)||(wi.copy(i).invert(),Ti.copy(e.ray).applyMatrix4(wi),(n.boundingBox===null||Ti.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ii(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ii(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ii(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ii(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Fi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Pi.copy(s),Pi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Pi);return l<n.near||l>n.far?null:{distance:l,point:Pi.clone(),object:e}}function Ii(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Oi),e.getVertexPosition(c,ki),e.getVertexPosition(l,Ai);let u=Fi(e,t,n,r,Oi,ki,Ai,Ni);if(u){let e=new U;ti.getBarycoord(Ni,Oi,ki,Ai,e),i&&(u.uv=ti.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=ti.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=ti.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};ti.getNormal(Oi,ki,Ai,t.normal),u.face=t,u.barycoord=e}return u}var X=class e extends Ci{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hi(c,3)),this.setAttribute(`normal`,new hi(l,3)),this.setAttribute(`uv`,new hi(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Li(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Ri(e){let t={};for(let n=0;n<e.length;n++){let r=Li(e[n]);for(let e in r)t[e]=r[e]}return t}function zi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Bi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var Vi={clone:Li,merge:Ri},Hi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ui=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hi,this.fragmentShader=Ui,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=zi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gi=class extends Vr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new hr,this.projectionMatrix=new hr,this.projectionMatrixInverse=new hr,this.coordinateSystem=It}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new U,qi=new H,Ji=new H,Yi=class extends Gi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vt*2*Math.atan(Math.tan(Bt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,qi,Ji),t.subVectors(Ji,qi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xi=-90,Zi=1,Qi=class extends Vr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yi(Xi,Zi,e,t);r.layers=this.layers,this.add(r);let i=new Yi(Xi,Zi,e,t);i.layers=this.layers,this.add(i);let a=new Yi(Xi,Zi,e,t);a.layers=this.layers,this.add(a);let o=new Yi(Xi,Zi,e,t);o.layers=this.layers,this.add(o);let s=new Yi(Xi,Zi,e,t);s.layers=this.layers,this.add(s);let c=new Yi(Xi,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$i=class extends In{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ea=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new $i(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new X(5,5,5),i=new Wi({name:`CubemapFromEquirect`,uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ye),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Z=class extends Vr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ta={type:`move`},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Z,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Z,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Z,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ta)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Z;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ra=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},ia=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},aa=class extends Vr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Pt,this.updateRanges=[],this.version=0,this.uuid=Ht()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ht()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ht()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sa=new U,ca=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix4(e),this.setXYZ(t,sa.x,sa.y,sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyNormalMatrix(e),this.setXYZ(t,sa.x,sa.y,sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.transformDirection(e),this.setXYZ(t,sa.x,sa.y,sa.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=un(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=un(t,this.array),n=un(n,this.array),r=un(r,this.array),i=un(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},la=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua,da=new U,fa=new U,pa=new U,ma=new H,ha=new H,ga=new hr,_a=new U,va=new U,ya=new U,ba=new H,xa=new H,Sa=new H,Ca=class extends Vr{constructor(e=new la){if(super(),this.isSprite=!0,this.type=`Sprite`,ua===void 0){ua=new Ci;let e=new oa(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute(`position`,new ca(e,3,0,!1)),ua.setAttribute(`uv`,new ca(e,2,3,!1))}this.geometry=ua,this.material=e,this.center=new H(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),fa.setFromMatrixScale(this.matrixWorld),ga.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fa.multiplyScalar(-pa.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;wa(_a.set(-.5,-.5,0),pa,a,fa,r,i),wa(va.set(.5,-.5,0),pa,a,fa,r,i),wa(ya.set(.5,.5,0),pa,a,fa,r,i),ba.set(0,0),xa.set(1,0),Sa.set(1,1);let o=e.ray.intersectTriangle(_a,va,ya,!1,da);if(o===null&&(wa(va.set(-.5,.5,0),pa,a,fa,r,i),xa.set(0,1),o=e.ray.intersectTriangle(_a,ya,va,!1,da),o===null))return;let s=e.ray.origin.distanceTo(da);s<e.near||s>e.far||t.push({distance:s,point:da.clone(),uv:ti.getInterpolation(da,_a,va,ya,ba,xa,Sa,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wa(e,t,n,r,i,a){ma.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ha.copy(ma):(ha.x=a*ma.x-i*ma.y,ha.y=i*ma.x+a*ma.y),e.copy(t),e.x+=ha.x,e.y+=ha.y,e.applyMatrix4(ga)}var Ta=class extends In{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ge,l=ge,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ea=class extends fi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Da=new hr,Oa=new hr,ka=[],Aa=new Hn,ja=new hr,Ma=new Y,Na=new or,Pa=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ja)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),Aa.copy(e.boundingBox).applyMatrix4(Da),this.boundingBox.union(Aa)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new or),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Da),Na.copy(e.boundingSphere).applyMatrix4(Da),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Da),Oa.multiplyMatrices(n,Da),Ma.matrixWorld=Oa,Ma.raycast(e,ka);for(let e=0,n=ka.length;e<n;e++){let n=ka[e];n.instanceId=i,n.object=this,t.push(n)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(r*this.count),r,this.count,Re,V));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fa=new U,Ia=new U,La=new hn,Ra=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fa.subVectors(n,t).cross(Ia.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||La.getNormalMatrix(e),r=this.coplanarPoint(Fa).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},za=new or,Ba=new U,Va=class{constructor(e=new Ra,t=new Ra,n=new Ra,r=new Ra,i=new Ra,a=new Ra){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=It){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),za.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(za)}intersectsSprite(e){return za.center.set(0,0,0),za.radius=.7071067811865476,za.applyMatrix4(e.matrixWorld),this.intersectsSphere(za)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ha=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ua=new hr,Wa=new mr,Ga=new or,Ka=new U,qa=class extends Vr{constructor(e=new Ci,t=new Ha){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=i,e.ray.intersectsSphere(Ga)===!1)return;Ua.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(Ua);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ka.fromBufferAttribute(l,n),Ja(Ka,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ka.fromBufferAttribute(l,a),Ja(Ka,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ja(e,t,n,r,i,a,o){let s=Wa.distanceSqToPoint(e);if(s<n){let n=new U;Wa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ya=class extends In{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xa=class extends In{constructor(e,t,n=De,r,i,a,o=ge,s=ge,c,l=Ie,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Za=class e extends Ci{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hi(a,3)),this.setAttribute(`normal`,new hi(o,3)),this.setAttribute(`uv`,new hi(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qa=class e extends Ci{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new hi(u,3)),this.setAttribute(`normal`,new hi(d,3)),this.setAttribute(`uv`,new hi(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class e extends Qa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class e extends Ci{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new hi(i,3)),this.setAttribute(`normal`,new hi(i.slice(),3)),this.setAttribute(`uv`,new hi(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},to=class e extends eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},no=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn(`THREE.Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new hr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ut(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ut(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ro=class extends no{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},io=class extends ro{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ao(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var oo=new U,so=new ao,co=new ao,lo=new ao,uo=class extends no{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(oo.subVectors(r[0],r[1]).add(r[0]),c=oo);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(oo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=oo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),so.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),co.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),lo.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(so.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),co.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),lo.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(so.calc(s),co.calc(s),lo.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fo(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function po(e,t){let n=1-e;return n*n*t}function mo(e,t){return 2*(1-e)*e*t}function ho(e,t){return e*e*t}function go(e,t,n,r){return po(e,t)+mo(e,n)+ho(e,r)}function _o(e,t){let n=1-e;return n*n*n*t}function vo(e,t){let n=1-e;return 3*n*n*e*t}function yo(e,t){return 3*(1-e)*e*e*t}function bo(e,t){return e*e*e*t}function xo(e,t,n,r,i){return _o(e,t)+vo(e,n)+yo(e,r)+bo(e,i)}var So=class extends no{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,r.x,i.x,a.x,o.x),xo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends no{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(xo(e,r.x,i.x,a.x,o.x),xo(e,r.y,i.y,a.y,o.y),xo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends no{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends no{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends no{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(go(e,r.x,i.x,a.x),go(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends no{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(go(e,r.x,i.x,a.x),go(e,r.y,i.y,a.y),go(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends no{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(fo(o,s.x,c.x,l.x,u.x),fo(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:uo,CubicBezierCurve:So,CubicBezierCurve3:Co,EllipseCurve:ro,LineCurve:wo,LineCurve3:To,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Do,SplineCurve:Oo}),Ao=class extends no{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ko[n.type]().fromJSON(n))}return this}},jo=class extends Ao{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wo(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Eo(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new So(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Oo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ro(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mo=class extends jo{constructor(e){super(e),this.uuid=Ht(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new jo().fromJSON(n))}return this}};function No(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Po(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Vo(e,t,a,n)),e.length>80*n){s=1/0,c=1/0;let t=-1/0,r=-1/0;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Io(a,o,n,s,c,l,0),o}function Po(e,t,n,r,i){let a;if(i===ds(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=cs(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=cs(i/r|0,e[i],e[i+1],a);return a&&es(a,a.next)&&(ls(a),a=a.next),a}function Fo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(es(n,n.next)||$o(n.prev,n,n.next)===0)){if(ls(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Io(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ko(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ro(e,r,i,a):Lo(e))t.push(c.i,e.i,l.i),ls(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=zo(Fo(e),t),Io(e,t,n,r,i,a,2)):o===2&&Bo(e,t,n,r,i,a):Io(Fo(e),t,n,r,i,a,1);break}}}function Lo(e){let t=e.prev,n=e,r=e.next;if($o(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Zo(i,s,a,c,o,l,m.x,m.y)&&$o(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ro(e,t,n,r){let i=e.prev,a=e,o=e.next;if($o(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Jo(p,m,t,n,r),v=Jo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Zo(s,u,c,d,l,f,y.x,y.y)&&$o(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Zo(s,u,c,d,l,f,b.x,b.y)&&$o(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Zo(s,u,c,d,l,f,y.x,y.y)&&$o(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Zo(s,u,c,d,l,f,b.x,b.y)&&$o(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function zo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!es(r,i)&&ts(r,n,n.next,i)&&as(r,i)&&as(i,r)&&(t.push(r.i,n.i,i.i),ls(n),ls(n.next),n=e=i),n=n.next}while(n!==e);return Fo(n)}function Bo(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Qo(o,e)){let s=ss(o,e);o=Fo(o,o.next),s=Fo(s,s.next),Io(o,t,n,r,i,a,0),Io(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Vo(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Po(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Yo(o))}i.sort(Ho);for(let e=0;e<i.length;e++)n=Uo(i[e],n);return n}function Ho(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Uo(e,t){let n=Wo(e,t);if(!n)return t;let r=ss(n,e);return Fo(r,r.next),Fo(n,n.next)}function Wo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(es(e,n))return n;do{if(es(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Xo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);as(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Go(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Go(e,t){return $o(e.prev,e,t.prev)<0&&$o(t.next,e,e.next)<0}function Ko(e,t,n,r){let i=e;do i.z===0&&(i.z=Jo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,qo(i)}function qo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Jo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Yo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Xo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Zo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Xo(e,t,n,r,i,a,o,s)}function Qo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!is(e,t)&&(as(e,t)&&as(t,e)&&os(e,t)&&($o(e.prev,e,t.prev)||$o(e,t.prev,t))||es(e,t)&&$o(e.prev,e,e.next)>0&&$o(t.prev,t,t.next)>0)}function $o(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function es(e,t){return e.x===t.x&&e.y===t.y}function ts(e,t,n,r){let i=rs($o(e,t,n)),a=rs($o(e,t,r)),o=rs($o(n,r,e)),s=rs($o(n,r,t));return!!(i!==a&&o!==s||i===0&&ns(e,n,t)||a===0&&ns(e,r,t)||o===0&&ns(n,e,r)||s===0&&ns(n,t,r))}function ns(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rs(e){return e>0?1:e<0?-1:0}function is(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ts(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function as(e,t){return $o(e.prev,e,e.next)<0?$o(e,t,e.next)>=0&&$o(e,e.prev,t)>=0:$o(e,t,e.prev)<0||$o(e,e.next,t)<0}function os(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ss(e,t){let n=us(e.i,e.x,e.y),r=us(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function cs(e,t,n,r){let i=us(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ls(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function us(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ds(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var fs=class{static triangulate(e,t,n=2){return No(e,t,n)}},ps=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ms(e),hs(n,e);let a=e.length;t.forEach(ms);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,hs(n,t[e]);let o=fs.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ms(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function hs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var gs=class e extends Ci{constructor(e=new Mo([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new hi(r,3)),this.setAttribute(`uv`,new hi(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?_s:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new U,b=new U,x=new U),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ps.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ps.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=ps.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=ps.triangulateShape(e,t)}let ne=te.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}F(),re();function F(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];ae(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);L(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function L(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vs(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ko[i.type]().fromJSON(i)),new e(r,t.options)}},_s={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function vs(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ys=class e extends eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},bs=class e extends Ci{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ut(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new hi(a,3)),this.setAttribute(`uv`,new hi(o,2)),this.setAttribute(`normal`,new hi(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xs=class e extends eo{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ss=class e extends Ci{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hi(p,3)),this.setAttribute(`normal`,new hi(m,3)),this.setAttribute(`uv`,new hi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cs=class e extends Ci{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new hi(s,3)),this.setAttribute(`normal`,new hi(c,3)),this.setAttribute(`uv`,new hi(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ws=class e extends Ci{constructor(e=new Mo([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new hi(r,3)),this.setAttribute(`normal`,new hi(i,3)),this.setAttribute(`uv`,new hi(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ps.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ps.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ps.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ts(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Ts(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Es=class e extends Ci{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hi(p,3)),this.setAttribute(`normal`,new hi(m,3)),this.setAttribute(`uv`,new hi(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ds=class e extends eo{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Os=class e extends Ci{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new U,u=new U,d=new U;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new hi(o,3)),this.setAttribute(`normal`,new hi(s,3)),this.setAttribute(`uv`,new hi(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},ks=class e extends Ci{constructor(e=new Do(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new hi(u,3)),this.setAttribute(`normal`,new hi(d,3)),this.setAttribute(`uv`,new hi(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Q=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},As=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},js=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ms=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ps(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Fs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Is=class extends Fs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wt,endingEnd:wt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tt:i=e,o=2*t-n;break;case Et:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Tt:a=e,s=2*n-t;break;case Et:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ls=class extends Fs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Rs=class extends Fs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ls(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Is(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xt:t=this.InterpolantFactoryMethodDiscrete;break;case St:t=this.InterpolantFactoryMethodLinear;break;case Ct:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xt;case this.InterpolantFactoryMethodLinear:return St;case this.InterpolantFactoryMethodSmooth:return Ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ps(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zs.prototype.ValueTypeName=``,zs.prototype.TimeBufferType=Float32Array,zs.prototype.ValueBufferType=Float32Array,zs.prototype.DefaultInterpolation=St;var Bs=class extends zs{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName=`bool`,Bs.prototype.ValueBufferType=Array,Bs.prototype.DefaultInterpolation=xt,Bs.prototype.InterpolantFactoryMethodLinear=void 0,Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}};Vs.prototype.ValueTypeName=`color`;var Hs=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}};Hs.prototype.ValueTypeName=`number`;var Us=class extends Fs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ws=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Us(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName=`quaternion`,Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends zs{constructor(e,t,n){super(e,t,n)}};Gs.prototype.ValueTypeName=`string`,Gs.prototype.ValueBufferType=Array,Gs.prototype.DefaultInterpolation=xt,Gs.prototype.InterpolantFactoryMethodLinear=void 0,Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends zs{constructor(e,t,n,r){super(e,t,n,r)}};Ks.prototype.ValueTypeName=`vector`;var qs=class extends Vr{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Js=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Vr.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ys=new hr,Xs=new U,Zs=new U,Qs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=Se,this.map=null,this.mapPass=null,this.matrix=new hr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xs),Zs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zs),t.updateMatrixWorld(),Ys.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ys),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ys)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$s=new hr,ec=new U,tc=new U,nc=class extends Qs{constructor(){super(new Yi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new H(4,2),this._viewportCount=6,this._viewports=[new Ln(2,1,1,1),new Ln(0,1,1,1),new Ln(3,1,1,1),new Ln(1,1,1,1),new Ln(3,0,1,1),new Ln(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),ec.setFromMatrixPosition(e.matrixWorld),n.position.copy(ec),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),r.makeTranslation(-ec.x,-ec.y,-ec.z),$s.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($s)}},rc=class extends qs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ic=class extends Gi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends Qs{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Vr.DEFAULT_UP),this.updateMatrix(),this.target=new Vr,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sc=class extends qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},cc=class extends Yi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},lc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=uc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function uc(){return performance.now()}var dc=`\\[\\]\\.:\\/`,fc=RegExp(`[\\[\\]\\.:\\/]`,`g`),pc=`[^\\[\\]\\.:\\/]`,mc=`[^`+dc.replace(`\\.`,``)+`]`,hc=`((?:WC+[\\/:])*)`.replace(`WC`,pc),gc=`(WCOD+)?`.replace(`WCOD`,mc),_c=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,pc),vc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,pc),yc=RegExp(`^`+hc+gc+_c+vc+`$`),bc=[`material`,`materials`,`bones`,`map`],xc=class{constructor(e,t,n){let r=n||Sc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(fc,``)}static parseTrackName(e){let t=yc.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);bc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sc.Composite=xc,Sc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sc.prototype.GetterByBindingType=[Sc.prototype._getValue_direct,Sc.prototype._getValue_array,Sc.prototype._getValue_arrayElement,Sc.prototype._getValue_toArray],Sc.prototype.SetterByBindingTypeAndVersioning=[[Sc.prototype._setValue_direct,Sc.prototype._setValue_direct_setNeedsUpdate,Sc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sc.prototype._setValue_array,Sc.prototype._setValue_array_setNeedsUpdate,Sc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sc.prototype._setValue_arrayElement,Sc.prototype._setValue_arrayElement_setNeedsUpdate,Sc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sc.prototype._setValue_fromArray,Sc.prototype._setValue_fromArray_setNeedsUpdate,Sc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cc=new hr,wc=class{constructor(e,t,n=0,r=1/0){this.ray=new mr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Cc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cc),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(Tc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ec(e[r],this,n,t);return n.sort(Tc),n}};function Tc(e,t){return e.distance-t.distance}function Ec(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ec(r[e],t,n,!0)}}function Dc(e,t,n,r){let i=Oc(r);switch(n){case Ne:return e*t;case Re:return e*t/i.components*i.byteLength;case ze:return e*t/i.components*i.byteLength;case Be:return e*t*2/i.components*i.byteLength;case Ve:return e*t*2/i.components*i.byteLength;case Pe:return e*t*3/i.components*i.byteLength;case Fe:return e*t*4/i.components*i.byteLength;case He:return e*t*4/i.components*i.byteLength;case Ue:case We:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ge:case Ke:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Je:case Xe:return Math.max(e,16)*Math.max(t,8)/4;case qe:case Ye:return Math.max(e,8)*Math.max(t,8)/2;case Ze:case Qe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case tt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case nt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case at:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ct:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mt:case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Oc(e){switch(e){case Se:case Ce:return{byteLength:1,components:1};case Te:case we:case Oe:return{byteLength:2,components:1};case ke:case Ae:return{byteLength:2,components:4};case De:case Ee:case V:return{byteLength:4,components:1};case Me:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`177`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`177`);function kc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ac(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var jc={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new hn}},envmap:{envMap:{value:null},envMapRotation:{value:new hn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new hn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new hn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new hn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new hn},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new hn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new hn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new hn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new hn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0},uvTransform:{value:new hn}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new hn},alphaMap:{value:null},alphaMapTransform:{value:new hn},alphaTest:{value:0}}},Mc={basic:{uniforms:Ri([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:jc.meshbasic_vert,fragmentShader:jc.meshbasic_frag},lambert:{uniforms:Ri([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new q(0)}}]),vertexShader:jc.meshlambert_vert,fragmentShader:jc.meshlambert_frag},phong:{uniforms:Ri([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:jc.meshphong_vert,fragmentShader:jc.meshphong_frag},standard:{uniforms:Ri([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jc.meshphysical_vert,fragmentShader:jc.meshphysical_frag},toon:{uniforms:Ri([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new q(0)}}]),vertexShader:jc.meshtoon_vert,fragmentShader:jc.meshtoon_frag},matcap:{uniforms:Ri([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:jc.meshmatcap_vert,fragmentShader:jc.meshmatcap_frag},points:{uniforms:Ri([$.points,$.fog]),vertexShader:jc.points_vert,fragmentShader:jc.points_frag},dashed:{uniforms:Ri([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jc.linedashed_vert,fragmentShader:jc.linedashed_frag},depth:{uniforms:Ri([$.common,$.displacementmap]),vertexShader:jc.depth_vert,fragmentShader:jc.depth_frag},normal:{uniforms:Ri([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:jc.meshnormal_vert,fragmentShader:jc.meshnormal_frag},sprite:{uniforms:Ri([$.sprite,$.fog]),vertexShader:jc.sprite_vert,fragmentShader:jc.sprite_frag},background:{uniforms:{uvTransform:{value:new hn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jc.background_vert,fragmentShader:jc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new hn}},vertexShader:jc.backgroundCube_vert,fragmentShader:jc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jc.cube_vert,fragmentShader:jc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jc.equirect_vert,fragmentShader:jc.equirect_frag},distanceRGBA:{uniforms:Ri([$.common,$.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jc.distanceRGBA_vert,fragmentShader:jc.distanceRGBA_frag},shadow:{uniforms:Ri([$.lights,$.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:jc.shadow_vert,fragmentShader:jc.shadow_frag}};Mc.physical={uniforms:Ri([Mc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new hn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new hn},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new hn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new hn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new hn},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new hn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new hn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new hn},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new hn},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new hn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new hn},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new hn}}]),vertexShader:jc.meshphysical_vert,fragmentShader:jc.meshphysical_frag};var Nc={r:0,b:0,g:0},Pc=new Tr,Fc=new hr;function Ic(e,t,n,r,i,a,o){let s=new q(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Y(new X(1,1,1),new Wi({name:`BackgroundCubeMaterial`,uniforms:Li(Mc.backgroundCube.uniforms),vertexShader:Mc.backgroundCube.vertexShader,fragmentShader:Mc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pc.copy(n.backgroundRotation),Pc.x*=-1,Pc.y*=-1,Pc.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(Pc.y*=-1,Pc.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fc.makeRotationFromEuler(Pc)),u.material.toneMapped=G.getTransfer(r.colorSpace)!==Mt,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Y(new Ss(2,2),new Wi({name:`BackgroundMaterial`,uniforms:Li(Mc.background.uniforms),vertexShader:Mc.background.vertexShader,fragmentShader:Mc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=G.getTransfer(r.colorSpace)!==Mt,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(Nc,Bi(e)),r.buffers.color.setClear(Nc.r,Nc.g,Nc.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Lc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Rc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function zc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function Bc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ra,s=new hn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function Vc(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}{let a=r.image;if(a&&a.height>0){let o=new ea(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Hc=4,Uc=[.125,.215,.35,.446,.526,.582],Wc=20,Gc=new ic,Kc=new q,qc=null,Jc=0,Yc=0,Xc=!1,Zc=(1+Math.sqrt(5))/2,Qc=1/Zc,$c=[new U(-Zc,Qc,0),new U(Zc,Qc,0),new U(-Qc,0,Zc),new U(Qc,0,Zc),new U(0,Zc,-Qc),new U(0,Zc,Qc),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],el=new U,tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=el}=i;qc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Jc,Yc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,il(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:Oe,format:Fe,colorSpace:At,depthBuffer:!1},r=rl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nl(r)),this._blurMaterial=al(r,e,t)}return r}_compileMaterial(e){let t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,Gc)}_sceneToCubeUV(e,t,n,r,i){let a=new Yi(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Kc),c.toneMapping=0,c.autoClear=!1;let d=new J({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Y(new X,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Kc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;il(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;il(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=$c[(r-t-1)%$c.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Y(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Wc;m>Wc&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wc}`);let h=[],g=0;for(let e=0;e<Wc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];il(t,3*v*(r>_-Hc?r-_+Hc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Gc)}};function nl(e){let t=[],n=[],r=[],i=e,a=e-Hc+1+Uc.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Hc?s=Uc[o-e+Hc-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Ci;h.setAttribute(`position`,new fi(f,3)),h.setAttribute(`uv`,new fi(p,2)),h.setAttribute(`faceIndex`,new fi(m,1)),t.push(h),i>Hc&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function rl(e,t,n){let r=new zn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function il(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function al(e,t,n){let r=new Float32Array(Wc),i=new U(0,1,0);return new Wi({name:`SphericalGaussianBlur`,defines:{n:Wc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ol(){return new Wi({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function sl(){return new Wi({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ll(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new tl(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new tl(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function ul(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function dl(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(_n(n)?mi:pi)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function fl(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function pl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ml(e,t,n){let r=new WeakMap,i=new Ln;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Bn(h,p,m,u);g.type=V,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function hl(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var gl=new In,_l=new Xa(1,1),vl=new Bn,yl=new Vn,bl=new $i,xl=[],Sl=[],Cl=new Float32Array(16),wl=new Float32Array(9),Tl=new Float32Array(4);function El(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xl[i];if(a===void 0&&(a=new Float32Array(i),xl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ol(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kl(e,t){let n=Sl[t];n===void 0&&(n=new Int32Array(t),Sl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Al(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2fv(this.addr,t),Ol(n,t)}}function Ml(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dl(n,t))return;e.uniform3fv(this.addr,t),Ol(n,t)}}function Nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4fv(this.addr,t),Ol(n,t)}}function Pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;Tl.set(r),e.uniformMatrix2fv(this.addr,!1,Tl),Ol(n,r)}}function Fl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;wl.set(r),e.uniformMatrix3fv(this.addr,!1,wl),Ol(n,r)}}function Il(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ol(n,t)}else{if(Dl(n,r))return;Cl.set(r),e.uniformMatrix4fv(this.addr,!1,Cl),Ol(n,r)}}function Ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2iv(this.addr,t),Ol(n,t)}}function zl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dl(n,t))return;e.uniform3iv(this.addr,t),Ol(n,t)}}function Bl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4iv(this.addr,t),Ol(n,t)}}function Vl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dl(n,t))return;e.uniform2uiv(this.addr,t),Ol(n,t)}}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dl(n,t))return;e.uniform3uiv(this.addr,t),Ol(n,t)}}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dl(n,t))return;e.uniform4uiv(this.addr,t),Ol(n,t)}}function Gl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(_l.compareFunction=515,a=_l):a=gl,n.setTexture2D(t||a,i)}function Kl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yl,i)}function ql(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||bl,i)}function Jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vl,i)}function Yl(e){switch(e){case 5126:return Al;case 35664:return jl;case 35665:return Ml;case 35666:return Nl;case 35674:return Pl;case 35675:return Fl;case 35676:return Il;case 5124:case 35670:return Ll;case 35667:case 35671:return Rl;case 35668:case 35672:return zl;case 35669:case 35673:return Bl;case 5125:return Vl;case 36294:return Hl;case 36295:return Ul;case 36296:return Wl;case 35678:case 36198:case 36298:case 36306:case 35682:return Gl;case 35679:case 36299:case 36307:return Kl;case 35680:case 36300:case 36308:case 36293:return ql;case 36289:case 36303:case 36311:case 36292:return Jl}}function Xl(e,t){e.uniform1fv(this.addr,t)}function Zl(e,t){let n=El(t,this.size,2);e.uniform2fv(this.addr,n)}function Ql(e,t){let n=El(t,this.size,3);e.uniform3fv(this.addr,n)}function $l(e,t){let n=El(t,this.size,4);e.uniform4fv(this.addr,n)}function eu(e,t){let n=El(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tu(e,t){let n=El(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nu(e,t){let n=El(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ru(e,t){e.uniform1iv(this.addr,t)}function iu(e,t){e.uniform2iv(this.addr,t)}function au(e,t){e.uniform3iv(this.addr,t)}function ou(e,t){e.uniform4iv(this.addr,t)}function su(e,t){e.uniform1uiv(this.addr,t)}function cu(e,t){e.uniform2uiv(this.addr,t)}function lu(e,t){e.uniform3uiv(this.addr,t)}function uu(e,t){e.uniform4uiv(this.addr,t)}function du(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||gl,a[e])}function fu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yl,a[e])}function pu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||bl,a[e])}function mu(e,t,n){let r=this.cache,i=t.length,a=kl(n,i);Dl(r,a)||(e.uniform1iv(this.addr,a),Ol(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vl,a[e])}function hu(e){switch(e){case 5126:return Xl;case 35664:return Zl;case 35665:return Ql;case 35666:return $l;case 35674:return eu;case 35675:return tu;case 35676:return nu;case 5124:case 35670:return ru;case 35667:case 35671:return iu;case 35668:case 35672:return au;case 35669:case 35673:return ou;case 5125:return su;case 36294:return cu;case 36295:return lu;case 36296:return uu;case 35678:case 36198:case 36298:case 36306:case 35682:return du;case 35679:case 36299:case 36307:return fu;case 35680:case 36300:case 36308:case 36293:return pu;case 36289:case 36303:case 36311:case 36292:return mu}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yl(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hu(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function bu(e,t){e.seq.push(t),e.map[t.id]=t}function xu(e,t,n){let r=e.name,i=r.length;for(yu.lastIndex=0;;){let a=yu.exec(r),o=yu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bu(n,l===void 0?new gu(s,e,t):new _u(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vu(s),bu(n,e)),n=e}}}var Su=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xu(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wu=37297,Tu=0;function Eu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Du=new hn;function Ou(e){G._getMatrix(Du,G.workingColorSpace,e);let t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case jt:return[t,`LinearTransferOETF`];case Mt:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ku(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Eu(e.getShaderSource(t),r)}return i}function Au(e,t){let n=Ou(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function ju(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Mu=new U;function Nu(){return G.getLuminanceCoefficients(Mu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Mu.x.toFixed(4)}, ${Mu.y.toFixed(4)}, ${Mu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Pu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Lu).join(`
`)}function Fu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Iu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lu(e){return e!==``}function Ru(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vu(e){return e.replace(Bu,Uu)}var Hu=new Map;function Uu(e,t){let n=jc[t];if(n===void 0){let e=Hu.get(t);if(e!==void 0)n=jc[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Vu(n)}var Wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(e){return e.replace(Wu,Ku)}function Ku(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Ju(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Yu(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function Xu(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Zu(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Qu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function $u(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ju(n),l=Yu(n),u=Xu(n),d=Zu(n),f=Qu(n),p=Pu(n),m=Fu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lu).join(`
`),_.length>0&&(_+=`
`)):(g=[qu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Lu).join(`
`),_=[qu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:jc.tonemapping_pars_fragment,n.toneMapping===0?``:ju(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,jc.colorspace_pars_fragment,Au(`linearToOutputTexel`,n.outputColorSpace),Nu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Lu).join(`
`)),o=Vu(o),o=Ru(o,n),o=zu(o,n),s=Vu(s),s=Ru(s,n),s=zu(s,n),o=Gu(o),s=Gu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Cu(i,i.VERTEX_SHADER,y),S=Cu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=ku(i,x,`vertex`),r=ku(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Su(i,h),T=Iu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,wu)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ed=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nd(e),t.set(e,n)),n}},nd=class{constructor(e){this.id=ed++,this.code=e,this.usedTimes=0}};function rd(e,t,n,r,i,a,o){let s=new Er,c=new td,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Mc[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=_.isInstancedMesh===!0,ee=_.isBatchedMesh===!0,te=!!a.map,ne=!!a.matcap,P=!!x,F=!!a.aoMap,re=!!a.lightMap,I=!!a.bumpMap,ie=!!a.normalMap,ae=!!a.displacementMap,L=!!a.emissiveMap,oe=!!a.metalnessMap,se=!!a.roughnessMap,ce=a.anisotropy>0,le=a.clearcoat>0,ue=a.dispersion>0,R=a.iridescence>0,de=a.sheen>0,fe=a.transmission>0,pe=ce&&!!a.anisotropyMap,z=le&&!!a.clearcoatMap,me=le&&!!a.clearcoatNormalMap,B=le&&!!a.clearcoatRoughnessMap,he=R&&!!a.iridescenceMap,ge=R&&!!a.iridescenceThicknessMap,_e=de&&!!a.sheenColorMap,ve=de&&!!a.sheenRoughnessMap,ye=!!a.specularMap,be=!!a.specularColorMap,xe=!!a.specularIntensityMap,Se=fe&&!!a.transmissionMap,Ce=fe&&!!a.thicknessMap,we=!!a.gradientMap,Te=!!a.alphaMap,Ee=a.alphaTest>0,De=!!a.alphaHash,V=!!a.extensions,Oe=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:ee,batchingColor:ee&&_._colorsTexture!==null,instancing:N,instancingColor:N&&_.instanceColor!==null,instancingMorph:N&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:At,alphaToCoverage:!!a.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapCubeUVHeight:S,aoMap:F,lightMap:re,bumpMap:I,normalMap:ie,displacementMap:f&&ae,emissiveMap:L,normalMapObjectSpace:ie&&a.normalMapType===1,normalMapTangentSpace:ie&&a.normalMapType===0,metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:pe,clearcoat:le,clearcoatMap:z,clearcoatNormalMap:me,clearcoatRoughnessMap:B,dispersion:ue,iridescence:R,iridescenceMap:he,iridescenceThicknessMap:ge,sheen:de,sheenColorMap:_e,sheenRoughnessMap:ve,specularMap:ye,specularColorMap:be,specularIntensityMap:xe,transmission:fe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:De,combine:a.combine,mapUv:te&&h(a.map.channel),aoMapUv:F&&h(a.aoMap.channel),lightMapUv:re&&h(a.lightMap.channel),bumpMapUv:I&&h(a.bumpMap.channel),normalMapUv:ie&&h(a.normalMap.channel),displacementMapUv:ae&&h(a.displacementMap.channel),emissiveMapUv:L&&h(a.emissiveMap.channel),metalnessMapUv:oe&&h(a.metalnessMap.channel),roughnessMapUv:se&&h(a.roughnessMap.channel),anisotropyMapUv:pe&&h(a.anisotropyMap.channel),clearcoatMapUv:z&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:me&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ve&&h(a.sheenRoughnessMap.channel),specularMapUv:ye&&h(a.specularMap.channel),specularColorMapUv:be&&h(a.specularColorMap.channel),specularIntensityMapUv:xe&&h(a.specularIntensityMap.channel),transmissionMapUv:Se&&h(a.transmissionMap.channel),thicknessMapUv:Ce&&h(a.thicknessMap.channel),alphaMapUv:Te&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ie||ce),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(te||Te),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:M,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:te&&a.map.isVideoTexture===!0&&G.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&a.emissiveMap.isVideoTexture===!0&&G.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:V&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(V&&a.extensions.multiDraw===!0||ee)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Mc[t];n=Vi.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new $u(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function id(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ad(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function od(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||ad),r.length>1&&r.sort(t||od),i.length>1&&i.sort(t||od)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function cd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new sd,e.set(t,[i])):n>=r.length?(i=new sd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ld(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function ud(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var dd=0;function fd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pd(e){let t=new ld,n=ud(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new hr,o=new hr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(fd);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=dd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function md(e){let t=new pd(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function hd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new md(e),t.set(n,[a])):r>=i.length?(a=new md(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var gd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_d=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vd(e,t,n){let r=new Va,i=new H,a=new H,o=new Ln,s=new js({depthPacking:Ot}),c=new Ms,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:gd,fragmentShader:_d}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ci;m.setAttribute(`position`,new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:ge,magFilter:ge};d.map!==null&&d.map.dispose(),d.map=new zn(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new zn(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var yd={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function bd(e,t){function n(){let t=!1,n=new Ln,r=null,i=new Ln(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yd[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new q(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(ee)[1]),M=N>=1);let te=null,ne={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),re=new Ln().fromArray(P),I=new Ln().fromArray(F);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),pe(!1),z(1),L(e.CULL_FACE),de(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return m!==t&&(e.useProgram(t),m=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(oe(e.BLEND),h=!1);else if(h===!1&&(L(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(ue[n],ue[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function fe(t,n){t.side===2?oe(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),B(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function z(t){t===0?oe(e.CULL_FACE):(L(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function me(t){t!==O&&(M&&e.lineWidth(t),O=t)}function B(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(e.polygonOffset(n,r),k=n,A=r)):oe(e.POLYGON_OFFSET_FILL)}function he(t){t?L(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function ge(t){t===void 0&&(t=e.TEXTURE0+j-1),te!==t&&(e.activeTexture(t),te=t)}function _e(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+j-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)}function ve(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function ke(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function je(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},te=null,ne={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new q(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,re.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:z,setLineWidth:me,setPolygonOffset:B,setScissorTest:he,activeTexture:ge,bindTexture:_e,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:De,texImage3D:V,updateUBOMapping:Ae,uniformBlockBinding:je,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:xe,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:Oe,viewport:ke,reset:Me}}function xd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):vn(`canvas`)}function h(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?jt:G.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(){D=0}function k(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e}function A(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(t,i){let a=r.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function M(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[me]:e.REPEAT,[B]:e.CLAMP_TO_EDGE,[he]:e.MIRRORED_REPEAT},ne={[ge]:e.NEAREST,[_e]:e.NEAREST_MIPMAP_NEAREST,[ve]:e.NEAREST_MIPMAP_LINEAR,[ye]:e.LINEAR,[be]:e.LINEAR_MIPMAP_NEAREST,[xe]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=A(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=Te(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);F(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===Le,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&ie(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=Dc(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=Dc(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=Ee(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=Ee(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function L(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);F(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=Se(n);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=Se(n);r&&Ce(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),j(i.depthTexture,0);let o=a.__webglTexture,c=Se(i);if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?ce(i.__webglFramebuffer[0],t):ce(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)}function R(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a);n.bindTexture(e.TEXTURE_2D,o.__webglTexture),F(e.TEXTURE_2D,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,e.TEXTURE_2D,0),g(a)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&le(t)}function de(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}}let fe=[],pe=[];function z(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,pe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(fe.push(l),pe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,pe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=M,this.setTexture3D=N,this.setTextureCube=ee,this.rebindTextures=ue,this.setupRenderTarget=R,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ce}function Sd(e,t){function n(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Cd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new In,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wi({vertexShader:Cd,fragmentShader:wd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=new Td,h=t.getContextAttributes(),g=null,_=null,v=[],y=[],b=new H,x=null,S=new Yi;S.viewport=new Ln;let C=new Yi;C.viewport=new Ln;let w=[S,C],T=new cc,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=v[e];return t===void 0&&(t=new na,v[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=v[e];return t===void 0&&(t=new na,v[e]=t),t.getGripSpace()},this.getHand=function(e){let t=v[e];return t===void 0&&(t=new na,v[e]=t),t.getHandSpace()};function O(e){let t=y.indexOf(e.inputSource);if(t===-1)return;let n=v[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function k(){r.removeEventListener(`select`,O),r.removeEventListener(`selectstart`,O),r.removeEventListener(`selectend`,O),r.removeEventListener(`squeeze`,O),r.removeEventListener(`squeezestart`,O),r.removeEventListener(`squeezeend`,O),r.removeEventListener(`end`,k),r.removeEventListener(`inputsourceschange`,A);for(let e=0;e<v.length;e++){let t=y[e];t!==null&&(y[e]=null,v[e].disconnect(t))}E=null,D=null,m.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,_=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(g=e.getRenderTarget(),r.addEventListener(`select`,O),r.addEventListener(`selectstart`,O),r.addEventListener(`selectend`,O),r.addEventListener(`squeeze`,O),r.addEventListener(`squeezestart`,O),r.addEventListener(`squeezeend`,O),r.addEventListener(`end`,k),r.addEventListener(`inputsourceschange`,A),h.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(b),typeof XRWebGLBinding<`u`&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;h.depth&&(o=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=h.stencil?Le:Ie,a=h.stencil?je:De);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new zn(d.textureWidth,d.textureHeight,{format:Fe,type:Se,depthTexture:new Xa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zn(f.framebufferWidth,f.framebufferHeight,{format:Fe,type:Se,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function A(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=y.indexOf(n);r>=0&&(y[r]=null,v[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=y.indexOf(n);if(r===-1){for(let e=0;e<v.length;e++)if(e>=y.length){y.push(n),r=e;break}else if(y[e]===null){y[e]=n,r=e;break}if(r===-1)break}let i=v[r];i&&i.connect(n)}}let j=new U,M=new U;function N(e,t,n){j.setFromMatrixPosition(t.matrixWorld),M.setFromMatrixPosition(n.matrixWorld);let r=j.distanceTo(M),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;m.texture!==null&&(m.depthNear>0&&(t=m.depthNear),m.depthFar>0&&(n=m.depthFar)),T.near=C.near=S.near=t,T.far=C.far=S.far=n,(E!==T.near||D!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),E=T.near,D=T.far),S.layers.mask=e.layers.mask|2,C.layers.mask=e.layers.mask|4,T.layers.mask=S.layers.mask|C.layers.mask;let i=e.parent,a=T.cameras;ee(T,i);for(let e=0;e<a.length;e++)ee(a[e],i);a.length===2?N(T,S,C):T.projectionMatrix.copy(S.projectionMatrix),te(e,T,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Vt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)};let ne=null;function P(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let n=!1;t.length!==T.cameras.length&&(T.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(_,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(_))}let o=w[r];o===void 0&&(o=new Yi,o.layers.enable(r),o.viewport=new Ln,w[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(T.matrix.copy(o.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),n===!0&&T.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&u){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&m.init(e,n,r.renderState)}}for(let e=0;e<v.length;e++){let t=y[e],n=v[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let F=new kc;F.setAnimationLoop(P),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},Dd=new Tr,Od=new hr;function kd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Bi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Dd.copy(o),Dd.x*=-1,Dd.y*=-1,Dd.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Dd.y*=-1,Dd.z*=-1),e.envMapRotation.value.setFromMatrix4(Od.makeRotationFromEuler(Dd)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ad(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var jd=class{constructor(e={}){let{canvas:t=yn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=kt;let x=0,S=0,C=null,w=-1,T=null,E=new Ln,D=new Ln,O=null,k=new q(0),A=0,j=t.width,M=t.height,N=1,ee=null,te=null,ne=new Ln(0,0,j,M),P=new Ln(0,0,j,M),F=!1,re=new Va,I=!1,ie=!1,ae=new hr,L=new hr,oe=new U,se=new Ln,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ue(){return C===null?N:1}let R=n;function de(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r177`),t.addEventListener(`webglcontextlost`,Re,!1),t.addEventListener(`webglcontextrestored`,ze,!1),t.addEventListener(`webglcontextcreationerror`,Be,!1),R===null){let t=`webgl2`;if(R=de(t,e),R===null)throw de(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let fe,pe,z,me,B,he,ge,_e,ve,ye,be,Ce,we,Te,Ee,De,V,ke,Ae,je,Me,Ne,Pe,Fe;function Ie(){fe=new ul(R),fe.init(),Ne=new Sd(R,fe),pe=new zc(R,fe,e,Ne),z=new bd(R,fe),pe.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),me=new pl(R),B=new id,he=new xd(R,fe,z,B,pe,Ne,me),ge=new Vc(y),_e=new ll(y),ve=new Ac(R),Pe=new Lc(R,ve),ye=new dl(R,ve,me,Pe),be=new hl(R,ye,ve,me),Ae=new ml(R,pe,he),De=new Bc(B),Ce=new rd(y,ge,_e,fe,pe,Pe,De),we=new kd(y,B),Te=new cd,Ee=new hd(fe),ke=new Ic(y,ge,_e,z,be,f,s),V=new vd(y,be,pe),Fe=new Ad(R,me,pe,z),je=new Rc(R,fe,me),Me=new fl(R,fe,me),me.programs=Ce.programs,y.capabilities=pe,y.extensions=fe,y.properties=B,y.renderLists=Te,y.shadowMap=V,y.state=z,y.info=me}Ie();let Le=new Ed(y,R);this.xr=Le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(e){e!==void 0&&(N=e,this.setSize(j,M,!1))},this.getSize=function(e){return e.set(j,M)},this.setSize=function(e,n,r=!0){Le.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(j=e,M=n,t.width=Math.floor(e*N),t.height=Math.floor(n*N),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(j*N,M*N).floor()},this.setDrawingBufferSize=function(e,n,r){j=e,M=n,N=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(ne)},this.setViewport=function(e,t,n,r){e.isVector4?ne.set(e.x,e.y,e.z,e.w):ne.set(e,t,n,r),z.viewport(E.copy(ne).multiplyScalar(N).round())},this.getScissor=function(e){return e.copy(P)},this.setScissor=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),z.scissor(D.copy(P).multiplyScalar(N).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(e){z.setScissorTest(F=e)},this.setOpaqueSort=function(e){ee=e},this.setTransparentSort=function(e){te=e},this.getClearColor=function(e){return e.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=ke.getClearColor(),r=ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,R.clearBufferuiv(R.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,R.clearBufferiv(R.COLOR,0,m))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Re,!1),t.removeEventListener(`webglcontextrestored`,ze,!1),t.removeEventListener(`webglcontextcreationerror`,Be,!1),ke.dispose(),Te.dispose(),Ee.dispose(),B.dispose(),ge.dispose(),_e.dispose(),be.dispose(),Pe.dispose(),Fe.dispose(),Ce.dispose(),Le.dispose(),Le.removeEventListener(`sessionstart`,qe),Le.removeEventListener(`sessionend`,Je),Ye.stop()};function Re(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function ze(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=me.autoReset,t=V.enabled,n=V.autoUpdate,r=V.needsUpdate,i=V.type;Ie(),me.autoReset=e,V.enabled=t,V.autoUpdate=n,V.needsUpdate=r,V.type=i}function Be(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ve(e){let t=e.target;t.removeEventListener(`dispose`,Ve),He(t)}function He(e){Ue(e),B.remove(e)}function Ue(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ce.releaseProgram(e)}),e.isShaderMaterial&&Ce.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ce);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=it(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ye.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Pe.setup(i,r,s,n,c);let h,g=je;if(c!==null&&(h=ve.get(c),g=Me,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ue()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ue()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)xn(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ve.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function We(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tt(e,t,n),e.side=0,e.needsUpdate=!0,tt(e,t,n),e.side=2):tt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=Ee.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];We(a,n,e),r.add(a)}else We(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){B.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ge=null;function Ke(e){Ge&&Ge(e)}function qe(){Ye.stop()}function Je(){Ye.start()}let Ye=new kc;Ye.setAnimationLoop(Ke),typeof self<`u`&&Ye.setContext(self),this.setAnimationLoop=function(e){Ge=e,Le.setAnimationLoop(e),e===null?Ye.stop():Ye.start()},Le.addEventListener(`sessionstart`,qe),Le.addEventListener(`sessionend`,Je),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(t),t=Le.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=Ee.get(e,v.length),g.init(t),v.push(g),L.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),re.setFromProjectionMatrix(L),ie=this.localClippingEnabled,I=De.init(this.clippingPlanes,ie),h=Te.get(e,_.length),h.init(),_.push(h),Le.enabled===!0&&Le.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&Xe(e,t,-1/0,y.sortObjects)}Xe(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(ee,te),le=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,le&&ke.addToRenderList(h,e),this.info.render.frame++,I===!0&&De.beginShadows();let n=g.state.shadowsArray;V.render(n,e,t),I===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];Qe(r,i,e,a)}le&&ke.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];Ze(h,e,r,r.viewport)}}else i.length>0&&Qe(r,i,e,t),le&&ke.render(e),Ze(h,e,t);C!==null&&S===0&&(he.updateMultisampleRenderTarget(C),he.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),Pe.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],I===!0&&De.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function Xe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||re.intersectsSprite(e)){r&&se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(L);let t=be.update(e),i=e.material;i.visible&&h.push(e,t,i,n,se.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||re.intersectsObject(e))){let t=be.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),se.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),se.copy(e.boundingSphere.center)),se.applyMatrix4(e.matrixWorld).applyMatrix4(L)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,se.z,o)}}else i.visible&&h.push(e,t,i,n,se.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Xe(i[e],t,n,r)}function Ze(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),I===!0&&De.setGlobalState(y.clippingPlanes,n),r&&z.viewport(E.copy(r)),i.length>0&&$e(i,t,n),a.length>0&&$e(a,t,n),o.length>0&&$e(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Qe(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new zn(1,1,{generateMipmaps:!0,type:fe.has(`EXT_color_buffer_half_float`)||fe.has(`EXT_color_buffer_float`)?Oe:Se,minFilter:xe,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:G.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget();y.setRenderTarget(a),y.getClearColor(k),A=y.getClearAlpha(),A<1&&y.setClearColor(16777215,.5),y.clear(),le&&ke.render(n);let c=y.toneMapping;y.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),I===!0&&De.setGlobalState(y.clippingPlanes,r),$e(e,n,r),he.updateMultisampleRenderTarget(a),he.updateRenderTargetMipmap(a),fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,et(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(he.updateMultisampleRenderTarget(a),he.updateRenderTargetMipmap(a))}y.setRenderTarget(s),y.setClearColor(k,A),l!==void 0&&(r.viewport=l),y.toneMapping=c}function $e(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&et(o,t,n,s,l,c)}}function et(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function tt(e,t,n){t.isScene!==!0&&(t=ce);let r=B.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=Ce.getParameters(e,i.state,a,t,n),c=Ce.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?_e:ge).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ve),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return rt(e,s),u}else s.uniforms=Ce.getUniforms(e),e.onBeforeCompile(s,y),u=Ce.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=De.uniform),rt(e,s),r.needsLights=ot(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Su.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function it(e,t,n,r,i){t.isScene!==!0&&(t=ce),he.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:At,c=(r.isMeshStandardMaterial?_e:ge).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=B.get(r),b=g.state.lights;if(I===!0&&(ie===!0||e!==T)){let t=e===T&&r.id===w;De.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==De.numPlanes||v.numIntersection!==De.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=tt(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(z.useProgram(S.program)&&(E=!0,D=!0,O=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){z.buffers.depth.getReversed()?(ae.copy(e.projectionMatrix),Cn(ae),wn(ae),k.setValue(R,`projectionMatrix`,ae)):k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,oe.setFromMatrixPosition(e.matrixWorld)),pe.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,D=!0,O=!0)}if(i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,he))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,he),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,he),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,he));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ae.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(R,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&at(A,O),a&&r.fog===!0&&we.refreshFogUniforms(A,a),we.refreshMaterialUniforms(A,r,N,M,g.state.transmissionRenderTarget[e.id]),Su.upload(R,nt(v),A,he)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Su.upload(R,nt(v),A,he),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Fe.update(n,S),Fe.bind(n,S)}}return S}function at(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let st=R.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=B.get(e);if(s.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(R.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)he.setupRenderTarget(e);else if(s.__hasExternalTextures)he.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);he.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&he.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(ne).multiplyScalar(N).floor(),D.copy(P).multiplyScalar(N).floor(),O=F;if(n!==0&&(i=st),z.bindFramebuffer(R.FRAMEBUFFER,i)&&r&&z.drawBuffers(e,i),z.viewport(E),z.scissor(D),z.setScissorTest(O),a){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=B.get(e.texture),i=t;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,n,i)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!pe.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!pe.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),R.readPixels(t,n,r,i,Ne.convert(c),Ne.convert(l),a))}finally{let e=C===null?null:B.get(C).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!pe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!pe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s),R.readPixels(t,n,r,i,Ne.convert(l),Ne.convert(u),0);let f=C===null?null:B.get(C).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,f);let p=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Sn(R,p,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,d),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.deleteBuffer(d),R.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;he.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()};let ct=R.createFramebuffer(),lt=R.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(xn(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ne.convert(t.format),_=Ne.convert(t.type),v;t.isData3DTexture?(he.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(he.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(he.setTexture2D(t,0),v=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(R.UNPACK_ROW_LENGTH),b=R.getParameter(R.UNPACK_IMAGE_HEIGHT),x=R.getParameter(R.UNPACK_SKIP_PIXELS),S=R.getParameter(R.UNPACK_SKIP_ROWS),C=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,l),R.pixelStorei(R.UNPACK_SKIP_ROWS,u),R.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ct),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,lt);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(R.UNPACK_ROW_LENGTH,y),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(R.UNPACK_SKIP_PIXELS,x),R.pixelStorei(R.UNPACK_SKIP_ROWS,S),R.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return xn(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&he.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?he.setTextureCube(e,0):e.isData3DTexture?he.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?he.setTexture2DArray(e,0):he.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,z.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return It}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},Md=class extends aa{constructor(){super();let e=new X;e.deleteAttribute(`uv`);let t=new Q({side:1}),n=new Q,r=new rc(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Pa(e,n,6),o=new Vr;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,Nd(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,Nd(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,Nd(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,Nd(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,Nd(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,Nd(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nd(e){let t=new J;return t.color.setScalar(e),t}function Pd(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function Fd(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var Id={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},Ld={duration:.5,overwrite:!1,delay:0},Rd,zd,Bd,Vd=1e8,Hd=1/Vd,Ud=Math.PI*2,Wd=Ud/4,Gd=0,Kd=Math.sqrt,qd=Math.cos,Jd=Math.sin,Yd=function(e){return typeof e==`string`},Xd=function(e){return typeof e==`function`},Zd=function(e){return typeof e==`number`},Qd=function(e){return e===void 0},$d=function(e){return typeof e==`object`},ef=function(e){return e!==!1},tf=function(){return typeof window<`u`},nf=function(e){return Xd(e)||Yd(e)},rf=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},af=Array.isArray,of=/random\([^)]+\)/g,sf=/,\s*/g,cf=/(?:-?\.?\d|\.)+/gi,lf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,uf=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,df=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ff=/[+-]=-?[.\d]+/,pf=/[^,'"\[\]\s]+/gi,mf=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,hf,gf,_f,vf,yf={},bf={},xf,Sf=function(e){return(bf=ep(e,yf))&&yh},Cf=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},wf=function(e,t){return!t&&console.warn(e)},Tf=function(e,t){return e&&(yf[e]=t)&&bf&&(bf[e]=t)||yf},Ef=function(){return 0},Df={suppressEvents:!0,isStart:!0,kill:!1},Of={suppressEvents:!0,kill:!1},kf={suppressEvents:!0},Af={},jf=[],Mf={},Nf,Pf={},Ff={},If=30,Lf=[],Rf=``,zf=function(e){var t=e[0],n,r;if($d(t)||Xd(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Lf.length;r--&&!Lf[r].targetTest(t););n=Lf[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new km(e[r],n)))||e.splice(r,1);return e},Bf=function(e){return e._gsap||zf(Lp(e))[0]._gsap},Vf=function(e,t,n){return(n=e[t])&&Xd(n)?e[t]():Qd(n)&&e.getAttribute&&e.getAttribute(t)||n},Hf=function(e,t){return(e=e.split(`,`)).forEach(t)||e},Uf=function(e){return Math.round(e*1e5)/1e5||0},Wf=function(e){return Math.round(e*1e7)/1e7||0},Gf=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},Kf=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},qf=function(){var e=jf.length,t=jf.slice(0),n,r;for(Mf={},jf.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Jf=function(e){return!!(e._initted||e._startAt||e.add)},Yf=function(e,t,n,r){jf.length&&!zd&&qf(),e.render(t,n,r||!!(zd&&t<0&&Jf(e))),jf.length&&!zd&&qf()},Xf=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(pf).length<2?t:Yd(e)?e.trim():e},Zf=function(e){return e},Qf=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$f=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},ep=function(e,t){for(var n in t)e[n]=t[n];return e},tp=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=$d(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},np=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},rp=function(e){var t=e.parent||hf,n=e.keyframes?$f(af(e.keyframes)):Qf;if(ef(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ip=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},ap=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},op=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},sp=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},cp=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},lp=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},up=function(e,t,n,r){return e._startAt&&(zd?e._startAt.revert(Of):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},dp=function e(t){return!t||t._ts&&e(t.parent)},fp=function(e){return e._repeat?pp(e._tTime,e=e.duration()+e._rDelay)*e:0},pp=function(e,t){var n=Math.floor(e=Wf(e/t));return e&&n===e?n-1:n},mp=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},hp=function(e){return e._end=Wf(e._start+(e._tDur/Math.abs(e._ts||e._rts||Hd)||0))},gp=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Wf(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),hp(e),n._dirty||cp(n,e)),e},_p=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=mp(e.rawTime(),t),(!t._dur||jp(0,t.totalDuration(),n)-t._tTime>Hd)&&t.render(n,!0)),cp(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Hd}},vp=function(e,t,n,r){return t.parent&&sp(t),t._start=Wf((Zd(n)?n:!n&&Sp(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==hf?Op(e,n,t):e._time)+t._delay),t._end=Wf(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ap(e,t,`_first`,`_last`,e._sort?`_start`:0),Sp(t)||(e._recent=t),r||_p(e,t),e._ts<0&&gp(e,e._tTime),e},yp=function(e,t){return(yf.ScrollTrigger||Cf(`scrollTrigger`,t))&&yf.ScrollTrigger.create(t,e)},bp=function(e,t,n,r,i){if(Rm(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!zd&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Nf!==hm.frame)return jf.push(e),e._lazy=[i,r],1},xp=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Sp=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},Cp=function(e,t,n,r){var i=e.ratio,a=t<0||!t&&(!e._start&&xp(e)&&(e._initted||!Sp(e))||(e._ts<0||e._dp._ts<0)&&!Sp(e))?0:1,o=e._rDelay,s=0,c,l,u;if(o&&e._repeat&&(s=jp(0,e._tDur,t),l=pp(s,o),e._yoyo&&l&1&&(a=1-a),l!==pp(e._tTime,o)&&(i=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==i||zd||r||e._zTime===Hd||!t&&e._zTime){if(!e._initted&&bp(e,t,r,n,s))return;for(u=e._zTime,e._zTime=t||(n?Hd:0),n||=t&&!u,e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=s,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&up(e,t,n,!0),e._onUpdate&&!n&&em(e,`onUpdate`),s&&e._repeat&&!n&&e.parent&&em(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&sp(e,1),!n&&!zd&&(em(e,a?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},wp=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Tp=function(e,t,n,r){var i=e._repeat,a=Wf(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:Wf(a*(i+1)+e._rDelay*i):a,o>0&&!r&&gp(e,e._tTime=e._tDur*o),e.parent&&hp(e),n||cp(e.parent,e),e},Ep=function(e){return e instanceof jm?cp(e):Tp(e,e._dur)},Dp={_start:0,endTime:Ef,totalDuration:Ef},Op=function e(t,n,r){var i=t.labels,a=t._recent||Dp,o=t.duration()>=Vd?a.endTime(!1):t._dur,s,c,l;return Yd(n)&&(isNaN(n)||n in i)?(c=n.charAt(0),l=n.substr(-1)===`%`,s=n.indexOf(`=`),c===`<`||c===`>`?(s>=0&&(n=n.replace(/=/,``)),(c===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(l?(s<0?a:r).totalDuration()/100:1)):s<0?(n in i||(i[n]=o),i[n]):(c=parseFloat(n.charAt(s-1)+n.substr(s+1)),l&&r&&(c=c/100*(af(r)?r[0]:r).totalDuration()),s>1?e(t,n.substr(0,s-1),r)+c:o+c)):n==null?o:+n},kp=function(e,t,n){var r=Zd(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=ef(s.vars.inherit)&&s.parent;a.immediateRender=ef(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new Gm(t[0],a,t[i+1])},Ap=function(e,t){return e||e===0?t(e):t},jp=function(e,t,n){return n<e?e:n>t?t:n},Mp=function(e,t){return!Yd(e)||!(t=mf.exec(e))?``:t[1]},Np=function(e,t,n){return Ap(n,function(n){return jp(e,t,n)})},Pp=[].slice,Fp=function(e,t){return e&&$d(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&$d(e[0]))&&!e.nodeType&&e!==gf},Ip=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return Yd(e)&&!t||Fp(e,1)?(r=n).push.apply(r,Lp(e)):n.push(e)})||n},Lp=function(e,t,n){return Bd&&!t&&Bd.selector?Bd.selector(e):Yd(e)&&!n&&(_f||!gm())?Pp.call((t||vf).querySelectorAll(e),0):af(e)?Ip(e,n):Fp(e)?Pp.call(e,0):e?[e]:[]},Rp=function(e){return e=Lp(e)[0]||wf(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return Lp(t,n.querySelectorAll?n:n===e?wf(`Invalid scope`)||vf.createElement(`div`):e)}},zp=function(e){return e.sort(function(){return .5-Math.random()})},Bp=function(e){if(Xd(e))return e;var t=$d(e)?e:{each:e},n=wm(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,s=isNaN(r)||o,c=t.axis,l=r,u=r;return Yd(r)?l=u={center:.5,edges:.5,end:1}[r]||0:!o&&s&&(l=r[0],u=r[1]),function(e,o,d){var f=(d||t).length,p=a[f],m,h,g,_,v,y,b,x,S;if(!p){if(S=t.grid===`auto`?0:(t.grid||[1,Vd])[1],!S){for(b=-Vd;b<(b=d[S++].getBoundingClientRect().left)&&S<f;);S<f&&S--}for(p=a[f]=[],m=s?Math.min(S,f)*l-.5:r%S,h=S===Vd?0:s?f*u/S-.5:r/S|0,b=0,x=Vd,y=0;y<f;y++)g=y%S-m,_=h-(y/S|0),p[y]=v=c?Math.abs(c===`y`?_:g):Kd(g*g+_*_),v>b&&(b=v),v<x&&(x=v);r===`random`&&zp(p),p.max=b-x,p.min=x,p.v=f=(parseFloat(t.amount)||parseFloat(t.each)*(S>f?f-1:c?c===`y`?f/S:S:Math.max(S,f/S))||0)*(r===`edges`?-1:1),p.b=f<0?i-f:i,p.u=Mp(t.amount||t.each)||0,n=n&&f<0?Cm(n):n}return f=(p[e]-p.min)/p.max||0,Wf(p.b+(n?n(f):f)*p.v)+p.u}},Vp=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=Wf(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Zd(n)?0:Mp(n))}},Hp=function(e,t){var n=af(e),r,i;return!n&&$d(e)&&(r=n=e.radius||Vd,e.values?(e=Lp(e.values),(i=!Zd(e[0]))&&(r*=r)):e=Vp(e.increment)),Ap(t,n?Xd(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=Vd,s=0,c=e.length,l,u;c--;)i?(l=e[c].x-n,u=e[c].y-a,l=l*l+u*u):l=Math.abs(e[c]-n),l<o&&(o=l,s=c);return s=!r||o<=r?e[s]:t,i||s===t||Zd(t)?s:s+Mp(t)}:Vp(e))},Up=function(e,t,n,r){return Ap(af(e)?!t:n===!0?!!(n=0):!r,function(){return af(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Wp=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},Gp=function(e,t){return function(n){return e(parseFloat(n))+(t||Mp(n))}},Kp=function(e,t,n){return Zp(e,t,0,1,n)},qp=function(e,t,n){return Ap(n,function(n){return e[~~t(n)]})},Jp=function e(t,n,r){var i=n-t;return af(t)?qp(t,e(0,t.length),n):Ap(r,function(e){return(i+(e-t)%i)%i+t})},Yp=function e(t,n,r){var i=n-t,a=i*2;return af(t)?qp(t,e(0,t.length-1),n):Ap(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Xp=function(e){return e.replace(of,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(sf);return Up(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},Zp=function(e,t,n,r,i){var a=t-e,o=r-n;return Ap(i,function(t){return n+((t-e)/a*o||0)})},Qp=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=Yd(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(af(t)&&!af(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=ep(af(t)?[]:{},t));if(!u){for(c in n)Nm.call(s,t,c,`get`,n[c]);a=function(e){return eh(e,s)||(o?t.p:t)}}}return Ap(r,a)},$p=function(e,t,n){var r=e.labels,i=Vd,a,o,s;for(a in r)o=r[a]-t,o<0==!!n&&o&&i>(o=Math.abs(o))&&(s=a,i=o);return s},em=function(e,t,n){var r=e.vars,i=r[t],a=Bd,o=e._ctx,s,c,l;if(i)return s=r[t+`Params`],c=r.callbackScope||e,n&&jf.length&&qf(),o&&(Bd=o),l=s?i.apply(c,s):i.call(c),Bd=a,l},tm=function(e){return sp(e),e.scrollTrigger&&e.scrollTrigger.kill(!!zd),e.progress()<1&&em(e,`onInterrupt`),e},nm,rm=[],im=function(e){if(e){if(e=!e.name&&e.default||e,tf()||e.headless){var t=e.name,n=Xd(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:Ef,render:eh,add:Nm,kill:nh,modifier:th,rawVars:0},a={targetTest:0,get:0,getSetter:Xm,aliases:{},register:0};if(gm(),e!==r){if(Pf[t])return;Qf(r,Qf(np(e,i),a)),ep(r.prototype,ep(i,np(e,a))),Pf[r.prop=t]=r,e.targetTest&&(Lf.push(r),Af[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}Tf(t,r),e.register&&e.register(yh,r,ah)}else rm.push(e)}},am=255,om={aqua:[0,am,am],lime:[0,am,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,am],navy:[0,0,128],white:[am,am,am],olive:[128,128,0],yellow:[am,am,0],orange:[am,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[am,0,0],pink:[am,192,203],cyan:[0,am,am],transparent:[am,am,am,0]},sm=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*am+.5|0},cm=function(e,t,n){var r=e?Zd(e)?[e>>16,e>>8&am,e&am]:0:om.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),om[e])r=om[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&am,r&am,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&am,e&am]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(cf),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=sm(s+1/3,i,a),r[1]=sm(s,i,a),r[2]=sm(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(lf),n&&r.length<4&&(r[3]=1),r}else r=e.match(cf)||om.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/am,a=r[1]/am,o=r[2]/am,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},lm=function(e){var t=[],n=[],r=-1;return e.split(dm).forEach(function(e){var i=e.match(uf)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},um=function(e,t,n){var r=``,i=(e+r).match(dm),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=cm(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=lm(e),s=n.c,s.join(r)!==l.c.join(r)))for(c=e.replace(dm,`1`).split(uf),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(dm),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},dm=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in om)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),fm=/hsl[a]?\(/,pm=function(e){var t=e.join(` `),n;if(dm.lastIndex=0,dm.test(t))return n=fm.test(t),e[1]=um(e[1],n),e[0]=um(e[0],n,lm(e[1])),!0},mm,hm=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,_=y-o,(_>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){xf&&(!_f&&tf()&&(gf=_f=window,vf=gf.document||{},yf.gsap=yh,(gf.gsapVersions||(gf.gsapVersions=[])).push(yh.version),Sf(bf||gf.GreenSockGlobals||!gf.gsap&&gf||{}),rm.forEach(im)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},mm=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),mm=0,l=Ef},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),gm(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s},d}(),gm=function(){return!mm&&hm.wake()},_m={},vm=/^[\d.\-M][\d.\-,\s]/,ym=/["']/g,bm=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(ym,``).trim():+c,r=s.substr(o+1).trim();return t},xm=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},Sm=function(e){var t=(e+``).split(`(`),n=_m[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[bm(t[1])]:xm(e).split(`,`).map(Xf)):_m._CE&&vm.test(e)?_m._CE(``,e):n},Cm=function(e){return function(t){return 1-e(1-t)}},wm=function(e,t){return e&&(Xd(e)?e:_m[e]||Sm(e))||t},Tm=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return Hf(e,function(e){for(var t in _m[e]=yf[e]=i,_m[a=e.toLowerCase()]=n,i)_m[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=_m[e+`.`+t]=i[t]}),i},Em=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Dm=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/Ud*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*Jd((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:Em(s);return a=Ud/a,c.config=function(n,r){return e(t,n,r)},c},Om=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:Em(r);return i.config=function(n){return e(t,n)},i};Hf(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;Tm(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),_m.Linear.easeNone=_m.none=_m.Linear.easeIn,Tm(`Elastic`,Dm(`in`),Dm(`out`),Dm()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};Tm(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),Tm(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Tm(`Circ`,function(e){return-(Kd(1-e*e)-1)}),Tm(`Sine`,function(e){return e===1?1:-qd(e*Wd)+1}),Tm(`Back`,Om(`in`),Om(`out`),Om()),_m.SteppedEase=_m.steps=yf.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-Hd;return function(e){return((r*jp(0,a,e)|0)+i)*n}}},Ld.ease=_m[`quad.out`],Hf(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return Rf+=e+`,`+e+`Params,`});var km=function(e,t){this.id=Gd++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Vf,this.set=t?t.getSetter:Xm},Am=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Tp(this,+e.duration,1,1),this.data=e.data,Bd&&(this._ctx=Bd,Bd.data.push(this)),mm||hm.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Tp(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(gm(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(gp(this,e),!n._dp||n.parent||_p(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&vp(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===Hd||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Yf(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+fp(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+fp(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?pp(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-Hd?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?mp(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-Hd?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(jp(-Math.abs(this._delay),i,n),t!==!1),hp(this),lp(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{gm(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==Hd,r;if(n)for(this._tTime-=Hd,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+Hd){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=Wf(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&vp(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(ef(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?mp(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=kf);var t=zd;return zd=e,Jf(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),zd=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Ep(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,Ep(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(Op(this,e),ef(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,ef(t)),this._dur||(this._zTime=-Hd),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-Hd:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Hd,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-Hd)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=Xd(e)?e:Zf,a=function(){var e=t.then;t.then=null,n&&n(),Xd(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){tm(this)},e}();Qf(Am.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Hd,_prom:0,_ps:!1,_rts:1});var jm=function(e){Fd(t,e);function t(t,n){var r;return t===void 0&&(t={}),r=e.call(this,t)||this,r.labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=ef(t.sortChildren),hf&&vp(t.parent||hf,Pd(r),n),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&yp(Pd(r),t.scrollTrigger),r}var n=t.prototype;return n.to=function(e,t,n){return kp(0,arguments,this),this},n.from=function(e,t,n){return kp(1,arguments,this),this},n.fromTo=function(e,t,n,r){return kp(2,arguments,this),this},n.set=function(e,t,n){return t.duration=0,t.parent=this,rp(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new Gm(e,t,Op(this,n),1),this},n.call=function(e,t,n){return vp(this,Gm.delayedCall(0,e,t),n)},n.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new Gm(e,n,Op(this,i)),this},n.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,rp(n).immediateRender=ef(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},n.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,rp(r).immediateRender=ef(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},n.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,a=this._dur,o=e<=0?0:Wf(e),s=this._zTime<0!=e<0&&(this._initted||!a),c,l,u,d,f,p,m,h,g,_,v,y;if(this!==hf&&o>i&&e>=0&&(o=i),o!==this._tTime||n||s){if(r!==this._time&&a&&(o+=this._time-r,e+=this._time-r),c=o,g=this._start,h=this._ts,p=!h,s&&(a||(r=this._zTime),(e||!t)&&(this._zTime=e)),this._repeat){if(v=this._yoyo,f=a+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(f*100+e,t,n);if(c=Wf(o%f),o===i?(d=this._repeat,c=a):(_=Wf(o/f),d=~~_,d&&d===_&&(c=a,d--),c>a&&(c=a)),_=pp(this._tTime,f),!r&&this._tTime&&_!==d&&this._tTime-_*f-this._dur<=0&&(_=d),v&&d&1&&(c=a-c,y=1),d!==_&&!this._lock){var b=v&&_&1,x=b===(v&&d&1);if(d<_&&(b=!b),r=b?0:o%a?a:o,this._lock=1,this.render(r||(y?0:Wf(d*f)),t,!a)._lock=0,this._tTime=o,!t&&this.parent&&em(this,`onRepeat`),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,_=d),r&&r!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(a=this._dur,i=this._tDur,x&&(this._lock=2,r=b?a:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!p))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=wp(this,Wf(r),Wf(c)),m&&(o-=c-(c=m._start))),this._tTime=o,this._time=c,this._act=!!h,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&o&&a&&!t&&!_&&(em(this,`onStart`),this._tTime!==o))return this;if(c>=r&&e>=0)for(l=this._first;l;){if(u=l._next,(l._act||c>=l._start)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(c-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(c-l._start)*l._ts,t,n),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=-Hd);break}}l=u}else{l=this._last;for(var S=e<0?e:c;l;){if(u=l._prev,(l._act||S<=l._end)&&l._ts&&m!==l){if(l.parent!==this)return this.render(e,t,n);if(l.render(l._ts>0?(S-l._start)*l._ts:(l._dirty?l.totalDuration():l._tDur)+(S-l._start)*l._ts,t,n||zd&&Jf(l)),c!==this._time||!this._ts&&!p){m=0,u&&(o+=this._zTime=S?-Hd:Hd);break}}l=u}}if(m&&!t&&(this.pause(),m.render(c>=r?0:-Hd)._zTime=c>=r?1:-1,this._ts))return this._start=g,hp(this),this.render(e,t,n);this._onUpdate&&!t&&em(this,`onUpdate`,!0),(o===i&&this._tTime>=this.totalDuration()||!o&&r)&&(g!==this._start&&Math.abs(h)===Math.abs(this._ts)||this._lock||((e||!a)&&(o===i&&this._ts>0||!o&&this._ts<0)&&sp(this,1),t||e<0&&!r||!o&&!r&&i||(em(this,o===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(o<i&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(e,t){var n=this;if(Zd(t)||(t=Op(this,t,e)),!(e instanceof Am)){if(af(e))return e.forEach(function(e){return n.add(e,t)}),this;if(Yd(e))return this.addLabel(e,t);if(Xd(e))e=Gm.delayedCall(0,e);else return this}return this===e?this:vp(this,e,t)},n.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-Vd);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof Gm?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},n.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},n.remove=function(e){return Yd(e)?this.removeLabel(e):Xd(e)?this.killTweensOf(e):(e.parent===this&&op(this,e),e===this._recent&&(this._recent=this._last),cp(this))},n.totalTime=function(t,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Wf(hm.time-(this._ts>0?t/this._ts:(this.totalDuration()-t)/-this._ts))),e.prototype.totalTime.call(this,t,n),this._forcing=0,this):this._tTime},n.addLabel=function(e,t){return this.labels[e]=Op(this,t),this},n.removeLabel=function(e){return delete this.labels[e],this},n.addPause=function(e,t,n){var r=Gm.delayedCall(0,t||Ef,n);return r.data=`isPause`,this._hasPause=1,vp(this,r,Op(this,e))},n.removePause=function(e){var t=this._first;for(e=Op(this,e);t;)t._start===e&&t.data===`isPause`&&sp(t),t=t._next},n.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)Im!==r[i]&&r[i].kill(e,t);return this},n.getTweensOf=function(e,t){for(var n=[],r=Lp(e),i=this._first,a=Zd(t),o;i;)i instanceof Gm?Kf(i._targets,r)&&(a?(!Im||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},n.tweenTo=function(e,t){t||={};var n=this,r=Op(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,c=i.immediateRender,l,u=Gm.to(n,Qf({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||Hd,onStart:function(){if(n.pause(),!l){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());u._dur!==e&&Tp(u,e,0,1).render(u._time,!0,!0),l=1}o&&o.apply(u,s||[])}},t));return c?u.render(0):u},n.tweenFromTo=function(e,t,n){return this.tweenTo(t,Qf({startAt:{time:Op(this,e)}},n))},n.recent=function(){return this._recent},n.nextLabel=function(e){return e===void 0&&(e=this._time),$p(this,Op(this,e))},n.previousLabel=function(e){return e===void 0&&(e=this._time),$p(this,Op(this,e),1)},n.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+Hd)},n.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=Wf(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return cp(this)},n.invalidate=function(t){var n=this._first;for(this._lock=0;n;)n.invalidate(t),n=n._next;return e.prototype.invalidate.call(this,t)},n.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),cp(this)},n.totalDuration=function(e){var t=0,n=this,r=n._last,i=Vd,a,o,s;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(s=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),o=r._start,o>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,vp(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!s&&!n._dp||s&&s.smoothChildTiming)&&(n._start+=Wf(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Tp(n,n===hf&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(e){if(hf._ts&&(Yf(hf,mp(e,hf)),Nf=hm.frame),hm.frame>=If){If+=Id.autoSleep||120;var t=hf._first;if((!t||!t._ts)&&Id.autoSleep&&hm._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||hm.sleep()}}},t}(Am);Qf(jm.prototype,{_lock:0,_hasPause:0,_forcing:0});var Mm=function(e,t,n,r,i,a,o){var s=new ah(this._pt,e,t,0,1,$m,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Xp(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(df)||[];u=df.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?Gf(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=df.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(ff.test(r)||g)&&(s.e=0),this._pt=s,s},Nm=function(e,t,n,r,i,a,o,s,c,l){Xd(r)&&(r=r(i||0,e,a));var u=e[t],d=n===`get`?Xd(u)?c?e[t.indexOf(`set`)||!Xd(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](c):e[t]():u:n,f=Xd(u)?c?Jm:qm:Km,p;if(Yd(r)&&(~r.indexOf(`random(`)&&(r=Xp(r)),r.charAt(1)===`=`&&(p=Gf(d,r)+(Mp(d)||0),(p||p===0)&&(r=p))),!l||d!==r||Lm)return!isNaN(d*r)&&r!==``?(p=new ah(this._pt,e,t,+d||0,r-(d||0),typeof u==`boolean`?Qm:Zm,0,f),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!u&&!(t in e)&&Cf(t,r),Mm.call(this,e,t,d,r,f,s||Id.stringFilter,c))},Pm=function(e,t,n,r,i){if(Xd(e)&&(e=Hm(e,i,t,n,r)),!$d(e)||e.style&&e.nodeType||af(e)||rf(e))return Yd(e)?Hm(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=Hm(e[o],i,t,n,r);return a},Fm=function(e,t,n,r,i,a){var o,s,c,l;if(Pf[e]&&(o=new Pf[e]).init(i,o.rawVars?t[e]:Pm(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new ah(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==nm))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},Im,Lm,Rm=function e(t,n,r){var i=t.vars,a=i.ease,o=i.startAt,s=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,p=i.autoRevert,m=t._dur,h=t._startAt,g=t._targets,_=t.parent,v=_&&_.data===`nested`?_.vars.targets:g,y=t._overwrite===`auto`&&!Rd,b=t.timeline,x=i.easeReverse||d,S,C,w,T,E,D,O,k,A,j,M,N,ee;if(!b||f&&a||(a=`none`),t._ease=wm(a,Ld.ease),t._rEase=x&&(wm(x)||t._ease),t._from=!b&&!!i.runBackwards,t._from&&(t.ratio=1),!b||f&&!i.stagger){if(k=g[0]?Bf(g[0]).harness:0,N=k&&i[k.prop],S=np(i,Af),h&&(h._zTime<0&&h.progress(1),n<0&&u&&s&&!p?h.render(-1,!0):h.revert(u&&m?Of:Df),h._lazy=0),o){if(sp(t._startAt=Gm.set(g,Qf({data:`isStart`,overwrite:!1,parent:_,immediateRender:!0,lazy:!h&&ef(c),startAt:null,delay:0,onUpdate:l&&function(){return em(t,`onUpdate`)},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(zd||!s&&!p)&&t._startAt.revert(Of),s&&m&&n<=0&&r<=0){n&&(t._zTime=n);return}}else if(u&&m&&!h){if(n&&(s=!1),w=Qf({overwrite:!1,data:`isFromStart`,lazy:s&&!h&&ef(c),immediateRender:s,stagger:0,parent:_},S),N&&(w[k.prop]=N),sp(t._startAt=Gm.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(zd?t._startAt.revert(Of):t._startAt.render(-1,!0)),t._zTime=n,!s)e(t._startAt,Hd,Hd);else if(!n)return}for(t._pt=t._ptCache=0,c=m&&ef(c)||c&&!m,C=0;C<g.length;C++){if(E=g[C],O=E._gsap||zf(g)[C]._gsap,t._ptLookup[C]=j={},Mf[O.id]&&jf.length&&qf(),M=v===g?C:v.indexOf(E),k&&(A=new k).init(E,N||S,t,M,v)!==!1&&(t._pt=T=new ah(t._pt,E,A.name,0,1,A.render,A,0,A.priority),A._props.forEach(function(e){j[e]=T}),A.priority&&(D=1)),!k||N)for(w in S)Pf[w]&&(A=Fm(w,S,t,M,E,v))?A.priority&&(D=1):j[w]=T=Nm.call(t,E,w,`get`,S[w],M,v,0,i.stringFilter);t._op&&t._op[C]&&t.kill(E,t._op[C]),y&&t._pt&&(Im=t,hf.killTweensOf(E,j,t.globalTime(n)),ee=!t.parent,Im=0),t._pt&&c&&(Mf[O.id]=1)}D&&ih(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!ee,f&&n<=0&&b.render(Vd,!0,!0)},zm=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(l=d[f][t],l&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return Lm=1,e.vars[t]=`+=0`,Rm(e,o),Lm=0,s?wf(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=Uf(n)+Mp(u.e)),u.b&&(u.b=l.s+Mp(u.b))},Bm=function(e,t){var n=e[0]?Bf(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=ep({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},Vm=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(af(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},Hm=function(e,t,n,r,i){return Xd(e)?e.call(t,n,r,i):Yd(e)&&~e.indexOf(`random(`)?Xp(e):e},Um=Rf+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,Wm={};Hf(Um+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return Wm[e]=1}),Um=Um.split(`,`);var Gm=function(e){Fd(t,e);function t(t,n,r,i){var a;typeof n==`number`&&(r.duration=n,n=r,r=null),a=e.call(this,i?n:rp(n))||this;var o=a.vars,s=o.duration,c=o.delay,l=o.immediateRender,u=o.stagger,d=o.overwrite,f=o.keyframes,p=o.defaults,m=o.scrollTrigger,h=n.parent||hf,g=(af(t)||rf(t)?Zd(t[0]):`length`in n)?[t]:Lp(t),_,v,y,b,x,S,C,w;if(a._targets=g.length?zf(g):wf(`GSAP target `+t+` not found. https://gsap.com`,!Id.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,f||u||nf(s)||nf(c)){n=a.vars;var T=n.easeReverse||n.yoyoEase;if(_=a.timeline=new jm({data:`nested`,defaults:p||{},targets:h&&h.data===`nested`?h.vars.targets:g}),_.kill(),_.parent=_._dp=Pd(a),_._start=0,u||nf(s)||nf(c)){if(b=g.length,C=u&&Bp(u),$d(u))for(x in u)~Um.indexOf(x)&&(w||={},w[x]=u[x]);for(v=0;v<b;v++)y=np(n,Wm),y.stagger=0,T&&(y.easeReverse=T),w&&ep(y,w),S=g[v],y.duration=+Hm(s,Pd(a),v,S,g),y.delay=(+Hm(c,Pd(a),v,S,g)||0)-a._delay,!u&&b===1&&y.delay&&(a._delay=c=y.delay,a._start+=c,y.delay=0),_.to(S,y,C?C(v,S,g):0),_._ease=_m.none;_.duration()?s=c=0:a.timeline=0}else if(f){rp(Qf(_.vars.defaults,{ease:`none`})),_._ease=wm(f.ease||n.ease||`none`);var E=0,D,O,k;if(af(f))f.forEach(function(e){return _.to(g,e,`>`)}),_.duration();else{for(x in y={},f)x===`ease`||x===`easeEach`||Vm(x,f[x],y,f.easeEach);for(x in y)for(D=y[x].sort(function(e,t){return e.t-t.t}),E=0,v=0;v<D.length;v++)O=D[v],k={ease:O.e,duration:(O.t-(v?D[v-1].t:0))/100*s},k[x]=O.v,_.to(g,k,E),E+=k.duration;_.duration()<s&&_.to({},{duration:s-_.duration()})}}s||a.duration(s=_.duration())}else a.timeline=0;return d===!0&&!Rd&&(Im=Pd(a),hf.killTweensOf(g),Im=0),vp(h,Pd(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(l||!s&&!f&&a._start===Wf(h._time)&&ef(l)&&dp(Pd(a))&&h.data!==`nested`)&&(a._tTime=-Hd,a.render(Math.max(0,-c)||0)),m&&yp(Pd(a),m),a}var n=t.prototype;return n.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-Hd&&!o?i:e<Hd?0:e,c,l,u,d,f,p,m,h;if(!a)Cp(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(c=s,h=this.timeline,this._repeat){if(d=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(d*100+e,t,n);if(c=Wf(s%d),s===i?(u=this._repeat,c=a):(f=Wf(s/d),u=~~f,u&&u===f?(c=a,u--):c>a&&(c=a)),p=this._yoyo&&u&1,p&&(c=a-c),f=pp(this._tTime,d),c===r&&!n&&this._initted&&u===f)return this._tTime=s,this;u!==f&&this.vars.repeatRefresh&&!p&&!this._lock&&c!==d&&this._initted&&(this._lock=n=1,this.render(Wf(d*u),!0).invalidate()._lock=0)}if(!this._initted){if(bp(this,o?e:c,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&u!==f))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var g=c<r;if(g!==this._inv){var _=g?r:a-r;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=_?(g?-1:1)/_:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((c-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(c/a);if(this._from&&(this.ratio=m=1-m),this._tTime=s,this._time=c,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!f&&(em(this,`onStart`),this._tTime!==s))return this;for(l=this._pt;l;)l.r(m,l.d),l=l._next;h&&h.render(e<0?e:h._dur*h._ease(c/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&up(this,e,t,n),em(this,`onUpdate`)),this._repeat&&u!==f&&this.vars.onRepeat&&!t&&this.parent&&em(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&up(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&sp(this,1),!t&&(!o||r)&&(s||r||p)&&(em(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),e.prototype.invalidate.call(this,t)},n.resetTo=function(e,t,n,r,i){mm||hm.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||Rm(this,a),o=this._ease(a/this._dur),zm(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(gp(this,0),this.parent||ap(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},n.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?tm(this):this.scrollTrigger&&this.scrollTrigger.kill(!!zd),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,Im&&Im.vars.overwrite!==!0)._first||tm(this),this.parent&&n!==this.timeline.totalDuration()&&Tp(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?Lp(e):r,a=this._ptLookup,o=this._pt,s,c,l,u,d,f,p;if((!t||t===`all`)&&ip(r,i))return t===`all`&&(this._pt=0),tm(this);for(s=this._op=this._op||[],t!==`all`&&(Yd(t)&&(d={},Hf(t,function(e){return d[e]=1}),t=d),t=Bm(r,t)),p=r.length;p--;)if(~i.indexOf(r[p]))for(d in c=a[p],t===`all`?(s[p]=t,u=c,l={}):(l=s[p]=s[p]||{},u=t),u)f=c&&c[d],f&&(`kill`in f.d&&f.d.kill(d)!==!0||op(this,f,`_pt`),delete c[d]),l!==`all`&&(l[d]=1);return this._initted&&!this._pt&&o&&tm(this),this},t.to=function(e,n){return new t(e,n,arguments[2])},t.from=function(e,t){return kp(1,arguments)},t.delayedCall=function(e,n,r,i){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:n,onReverseComplete:n,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},t.fromTo=function(e,t,n){return kp(2,arguments)},t.set=function(e,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(e,n)},t.killTweensOf=function(e,t,n){return hf.killTweensOf(e,t,n)},t}(Am);Qf(Gm.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),Hf(`staggerTo,staggerFrom,staggerFromTo`,function(e){Gm[e]=function(){var t=new jm,n=Pp.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var Km=function(e,t,n){return e[t]=n},qm=function(e,t,n){return e[t](n)},Jm=function(e,t,n,r){return e[t](r.fp,n)},Ym=function(e,t,n){return e.setAttribute(t,n)},Xm=function(e,t){return Xd(e[t])?qm:Qd(e[t])&&e.setAttribute?Ym:Km},Zm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Qm=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},$m=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},eh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},th=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},nh=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?op(this,t,`_pt`):t.dep||(n=1),t=r;return!n},rh=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},ih=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},ah=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Zm,this.d=o||this,this.set=s||Km,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=rh,this.m=e,this.mt=n,this.tween=t},e}();Hf(Rf+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return Af[e]=1}),yf.TweenMax=yf.TweenLite=Gm,yf.TimelineLite=yf.TimelineMax=jm,hf=new jm({sortChildren:!1,defaults:Ld,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),Id.stringFilter=pm;var oh=[],sh={},ch=[],lh=0,uh=0,dh=function(e){return(sh[e]||ch).map(function(e){return e()})},fh=function(){var e=Date.now(),t=[];e-lh>2&&(dh(`matchMediaInit`),oh.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)i=gf.matchMedia(n[a]).matches,i&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),dh(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),lh=e,dh(`matchMedia`))},ph=function(){function e(e,t){this.selector=t&&Rp(t),this.data=[],this._r=[],this.isReverted=!1,this.id=uh++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){Xd(e)&&(n=t,t=e,e=Xd);var r=this,i=function(){var e=Bd,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=Rp(n)),Bd=r,a=t.apply(r,arguments),Xd(a)&&r._r.push(a),Bd=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===Xd?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=Bd;Bd=null,e(this),Bd=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof Gm&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)i=n.data[r],i.data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)i=n.data[r],i instanceof jm?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof Gm)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=oh.length;r--;)oh[r].id===this.id&&oh.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(fh):e.removeEventListener(`change`,fh)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),mh=function(){function e(e){this.contexts=[],this.scope=e,Bd&&Bd.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){$d(e)||(e={matches:e});var r=new ph(0,n||this.scope),i=r.conditions={},a,o,s;for(o in Bd&&!r.selector&&(r.selector=Bd.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)o===`all`?s=1:(a=gf.matchMedia(e[o]),a&&(oh.indexOf(r)<0&&oh.push(r),(i[o]=a.matches)&&(s=1),a.addListener?a.addListener(fh):a.addEventListener(`change`,fh),(r._mqs||=[]).push(a)));return s&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),hh={registerPlugin:function(){[...arguments].forEach(function(e){return im(e)})},timeline:function(e){return new jm(e)},getTweensOf:function(e,t){return hf.getTweensOf(e,t)},getProperty:function(e,t,n,r){Yd(e)&&(e=Lp(e)[0]);var i=Bf(e||{}).get,a=n?Zf:Xf;return n===`native`&&(n=``),e&&(t?a((Pf[t]&&Pf[t].get||i)(e,t,n,r)):function(t,n,r){return a((Pf[t]&&Pf[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if(e=Lp(e),e.length>1){var r=e.map(function(e){return yh.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=Pf[t],o=Bf(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;nm._pt=0,r.init(e,n?t+n:t,nm,0,[e]),r.render(1,r),nm._pt&&eh(1,nm)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=yh.to(e,Qf((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return hf.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=wm(e.ease,Ld.ease)),tp(Ld,e||{})},config:function(e){return tp(Id,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!Pf[e]&&!yf[e]&&wf(t+` effect requires `+e+` plugin.`)}),Ff[t]=function(e,t,r){return n(Lp(e),Qf(t||{},i),r)},a&&(jm.prototype[t]=function(e,n,r){return this.add(Ff[t](e,$d(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){_m[e]=wm(t)},parseEase:function(e,t){return arguments.length?wm(e,t):_m},getById:function(e){return hf.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new jm(e),r,i;for(n.smoothChildTiming=ef(e.smoothChildTiming),hf.remove(n),n._dp=0,n._time=n._tTime=hf._time,r=hf._first;r;)i=r._next,(t||!(!r._dur&&r instanceof Gm&&r.vars.onComplete===r._targets[0]))&&vp(n,r,r._start-r._delay),r=i;return vp(hf,n,0),n},context:function(e,t){return e?new ph(e,t):Bd},matchMedia:function(e){return new mh(e)},matchMediaRefresh:function(){return oh.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||fh()},addEventListener:function(e,t){var n=sh[e]||(sh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=sh[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Jp,wrapYoyo:Yp,distribute:Bp,random:Up,snap:Hp,normalize:Kp,getUnit:Mp,clamp:Np,splitColor:cm,toArray:Lp,selector:Rp,mapRange:Zp,pipe:Wp,unitize:Gp,interpolate:Qp,shuffle:zp},install:Sf,effects:Ff,ticker:hm,updateRoot:jm.updateRoot,plugins:Pf,globalTimeline:hf,core:{PropTween:ah,globals:Tf,Tween:Gm,Timeline:jm,Animation:Am,getCache:Bf,_removeLinkedListItem:op,reverting:function(){return zd},context:function(e){return e&&Bd&&(Bd.data.push(e),e._ctx=Bd),Bd},suppressOverwrites:function(e){return Rd=e}}};Hf(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return hh[e]=Gm[e]}),hm.add(jm.updateRoot),nm=hh.to({},{duration:0});var gh=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},_h=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=gh(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},vh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(Yd(n)&&(r={},Hf(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}_h(e,n)}}}},yh=hh.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)zd?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},vh(`roundProps`,Vp),vh(`modifiers`),vh(`snap`,Hp))||hh;Gm.version=jm.version=yh.version=`3.15.1`,xf=1,tf()&&gm(),_m.Power0,_m.Power1,_m.Power2,_m.Power3,_m.Power4,_m.Linear,_m.Quad,_m.Cubic,_m.Quart,_m.Quint,_m.Strong,_m.Elastic,_m.Back,_m.SteppedEase,_m.Bounce,_m.Sine,_m.Expo,_m.Circ;var bh,xh,Sh,Ch,wh,Th,Eh,Dh=function(){return typeof window<`u`},Oh={},kh=180/Math.PI,Ah=Math.PI/180,jh=Math.atan2,Mh=1e8,Nh=/([A-Z])/g,Ph=/(left|right|width|margin|padding|x)/i,Fh=/[\s,\(]\S/,Ih={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},Lh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Rh=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},zh=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Bh=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Vh=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Hh=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Uh=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Wh=function(e,t,n){return e.style[t]=n},Gh=function(e,t,n){return e.style.setProperty(t,n)},Kh=function(e,t,n){return e._gsap[t]=n},qh=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Jh=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},Yh=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Xh=`transform`,Zh=Xh+`Origin`,Qh=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in Oh&&a){if(this.tfm=this.tfm||{},t!==`transform`)t=Ih[t]||t,~t.indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=_g(i,e)}):this.tfm[t]=o.x?o[t]:_g(i,t),t===Zh&&(this.tfm.zOrigin=o.zOrigin);else return Ih.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Xh)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(Zh,n,``)),t=Xh}(a||n)&&this.props.push(t,n,a[t])},$h=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},eg=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(Nh,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),i=Eh(),i&&i.isStart||n[Xh]||($h(n),r.zOrigin&&n[Zh]&&(n[Zh]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},tg=function(e,t){var n={target:e,props:[],revert:eg,save:Qh};return e._gsap||yh.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},ng,rg=function(e,t){var n=xh.createElementNS?xh.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):xh.createElement(e);return n&&n.style?n:xh.createElement(e)},ig=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(Nh,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,og(n)||n,1)||``},ag=`O,Moz,ms,Ms,Webkit`.split(`,`),og=function(e,t,n){var r=(t||wh).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(ag[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?ag[i]:``)+e},sg=function(){Dh()&&window.document&&(bh=window,xh=bh.document,Sh=xh.documentElement,wh=rg(`div`)||{style:{}},rg(`div`),Xh=og(Xh),Zh=Xh+`Origin`,wh.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,ng=!!og(`perspective`),Eh=yh.core.reverting,Ch=1)},cg=function(e){var t=e.ownerSVGElement,n=rg(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),Sh.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),Sh.removeChild(n),i},lg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ug=function(e){var t,n;try{t=e.getBBox()}catch{t=cg(e),n=1}return t&&(t.width||t.height)||n||(t=cg(e)),t&&!t.width&&!t.x&&!t.y?{x:+lg(e,[`x`,`cx`,`x1`])||0,y:+lg(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},dg=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ug(e))},fg=function(e,t){if(t){var n=e.style,r;t in Oh&&t!==Zh&&(t=Xh),n.removeProperty?(r=t.substr(0,2),(r===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(Nh,`-$1`).toLowerCase())):n.removeAttribute(t)}},pg=function(e,t,n,r,i,a){var o=new ah(e._pt,t,n,0,1,a?Uh:Hh);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},mg={deg:1,rad:1,turn:1},hg={grid:1,flex:1},gg=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=wh.style,c=Ph.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=100,f=i===`px`,p=i===`%`,m,h,g,_;if(i===o||!a||mg[i]||mg[o])return a;if(o!==`px`&&!f&&(a=e(t,n,r,`px`)),_=t.getCTM&&dg(t),(p||o===`%`)&&(Oh[n]||~n.indexOf(`adius`)))return m=_?t.getBBox()[c?`width`:`height`]:t[u],Uf(p?a/m*d:a/100*m);if(s[c?`width`:`height`]=d+(f?o:i),h=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,_&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==xh&&h.appendChild||(h=xh.body),g=h._gsap,g&&p&&g.width&&c&&g.time===hm.time&&!g.uncache)return Uf(a/g.width*d);if(p&&(n===`height`||n===`width`)){var v=t.style[n];t.style[n]=d+i,m=t[u],v?t.style[n]=v:fg(t,n)}else(p||o===`%`)&&!hg[ig(h,`display`)]&&(s.position=ig(t,`position`)),h===t&&(s.position=`static`),h.appendChild(wh),m=wh[u],h.removeChild(wh),s.position=`absolute`;return c&&p&&(g=Bf(h),g.time=hm.time,g.width=h[u]),Uf(f?m*a/d:m&&a?d/m*a:0)},_g=function(e,t,n,r){var i;return Ch||sg(),t in Ih&&t!==`transform`&&(t=Ih[t],~t.indexOf(`,`)&&(t=t.split(`,`)[0])),Oh[t]&&t!==`transform`?(i=kg(e,r),i=t===`transformOrigin`?i.svg?i.origin:Ag(ig(e,Zh))+` `+i.zOrigin+`px`:i[t]):(i=e.style[t],(!i||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Sg[t]&&Sg[t](e,t,n)||ig(e,t)||Vf(e,t)||+(t===`opacity`))),n&&!~(i+``).trim().indexOf(` `)?gg(e,t,i,n)+n:i},vg=function(e,t,n,r){if(!n||n===`none`){var i=og(t,e,1),a=i&&ig(e,i,1);a&&a!==n?(t=i,n=a):t===`borderColor`&&(n=ig(e,`borderTopColor`))}var o=new ah(this._pt,e.style,t,0,1,$m),s=0,c=0,l,u,d,f,p,m,h,g,_,v,y,b;if(o.b=n,o.e=r,n+=``,r+=``,r.substring(0,6)===`var(--`&&(r=ig(e,r.substring(4,r.indexOf(`)`)))),r===`auto`&&(m=e.style[t],e.style[t]=r,r=ig(e,t)||r,m?e.style[t]=m:fg(e,t)),l=[n,r],pm(l),n=l[0],r=l[1],d=n.match(uf)||[],b=r.match(uf)||[],b.length){for(;u=uf.exec(r);)h=u[0],_=r.substring(s,u.index),p?p=(p+1)%5:(_.substr(-5)===`rgba(`||_.substr(-5)===`hsla(`)&&(p=1),h!==(m=d[c++]||``)&&(f=parseFloat(m)||0,y=m.substr((f+``).length),h.charAt(1)===`=`&&(h=Gf(f,h)+y),g=parseFloat(h),v=h.substr((g+``).length),s=uf.lastIndex-v.length,v||(v=v||Id.units[t]||y,s===r.length&&(r+=v,o.e+=v)),y!==v&&(f=gg(e,t,m,v)||0),o._pt={_next:o._pt,p:_||c===1?_:`,`,s:f,c:g-f,m:p&&p<4||t===`zIndex`?Math.round:0});o.c=s<r.length?r.substring(s,r.length):``}else o.r=t===`display`&&r===`none`?Uh:Hh;return ff.test(r)&&(o.e=0),this._pt=o,o},yg={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},bg=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=yg[n]||n,t[1]=yg[r]||r,t.join(` `)},xg=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],Oh[o]&&(s=1,o=o===`transformOrigin`?Zh:Xh),fg(n,o);s&&(fg(n,Xh),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,kg(n,1),a.uncache=1,$h(r)))}},Sg={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new ah(e._pt,t,n,0,0,xg);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Cg=[1,0,0,1,0,0],wg={},Tg=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},Eg=function(e){var t=ig(e,Xh);return Tg(t)?Cg:t.substr(7).match(lf).map(Uf)},Dg=function(e,t){var n=e._gsap||Bf(e),r=e.style,i=Eg(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,i=[s.a,s.b,s.c,s.d,s.e,s.f],i.join(`,`)===`1,0,0,1,0,0`?Cg:i):(i===Cg&&!e.offsetParent&&e!==Sh&&!n.svg&&(s=r.display,r.display=`block`,a=e.parentNode,a&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,Sh.appendChild(e)),i=Eg(e),s?r.display=s:fg(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):Sh.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},Og=function(e,t,n,r,i,a){var o=e._gsap,s=i||Dg(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Cg&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ug(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Zh]=`0px 0px`,a&&(pg(a,o,`xOrigin`,c,y),pg(a,o,`yOrigin`,l,b),pg(a,o,`xOffset`,u,o.xOffset),pg(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},kg=function(e,t){var n=e._gsap||new km(e);if(`x`in n&&!t&&!n.uncache)return n;var r=e.style,i=n.scaleX<0,a=`px`,o=`deg`,s=getComputedStyle(e),c=ig(e,Zh)||`0`,l=u=d=m=h=g=_=v=y=0,u,d,f=p=1,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,ee,te,ne,P,F,re,I;return n.svg=!!(e.getCTM&&dg(e)),s.translate&&((s.translate!==`none`||s.scale!==`none`||s.rotate!==`none`)&&(r[Xh]=(s.translate===`none`?``:`translate3d(`+(s.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(s.rotate===`none`?``:`rotate(`+s.rotate+`) `)+(s.scale===`none`?``:`scale(`+s.scale.split(` `).join(`,`)+`) `)+(s[Xh]===`none`?``:s[Xh])),r.scale=r.rotate=r.translate=`none`),S=Dg(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+`px `+(n.yOrigin-N.y)+`px`,M=``):M=!t&&e.getAttribute(`data-svg-origin`),Og(e,M||c,!!M||n.originIsAbsolute,n.smooth!==!1,S)),b=n.xOrigin||0,x=n.yOrigin||0,S!==Cg&&(E=S[0],D=S[1],O=S[2],k=S[3],l=A=S[4],u=j=S[5],S.length===6?(f=Math.sqrt(E*E+D*D),p=Math.sqrt(k*k+O*O),m=E||D?jh(D,E)*kh:0,_=O||k?jh(O,k)*kh+m:0,_&&(p*=Math.abs(Math.cos(_*Ah))),n.svg&&(l-=b-(b*E+x*O),u-=x-(b*D+x*k))):(I=S[6],F=S[7],te=S[8],ne=S[9],P=S[10],re=S[11],l=S[12],u=S[13],d=S[14],C=jh(I,P),h=C*kh,C&&(w=Math.cos(-C),T=Math.sin(-C),M=A*w+te*T,N=j*w+ne*T,ee=I*w+P*T,te=A*-T+te*w,ne=j*-T+ne*w,P=I*-T+P*w,re=F*-T+re*w,A=M,j=N,I=ee),C=jh(-O,P),g=C*kh,C&&(w=Math.cos(-C),T=Math.sin(-C),M=E*w-te*T,N=D*w-ne*T,ee=O*w-P*T,re=k*T+re*w,E=M,D=N,O=ee),C=jh(D,E),m=C*kh,C&&(w=Math.cos(C),T=Math.sin(C),M=E*w+D*T,N=A*w+j*T,D=D*w-E*T,j=j*w-A*T,E=M,A=N),h&&Math.abs(h)+Math.abs(m)>359.9&&(h=m=0,g=180-g),f=Uf(Math.sqrt(E*E+D*D+O*O)),p=Uf(Math.sqrt(j*j+I*I)),C=jh(A,j),_=Math.abs(C)>2e-4?C*kh:0,y=re?1/(re<0?-re:re):0),n.svg&&(M=e.getAttribute(`transform`),n.forceCSS=e.setAttribute(`transform`,``)||!Tg(ig(e,Xh)),M&&e.setAttribute(`transform`,M))),Math.abs(_)>90&&Math.abs(_)<270&&(i?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,_+=_<=0?180:-180)),t||=n.uncache,n.x=l-((n.xPercent=l&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-l)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=u-((n.yPercent=u&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-u)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=Uf(f),n.scaleY=Uf(p),n.rotation=Uf(m)+o,n.rotationX=Uf(h)+o,n.rotationY=Uf(g)+o,n.skewX=_+o,n.skewY=v+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(` `)[2])||!t&&n.zOrigin||0)&&(r[Zh]=Ag(c)),n.xOffset=n.yOffset=0,n.force3D=Id.force3D,n.renderTransform=n.svg?Lg:ng?Ig:Mg,n.uncache=0,n},Ag=function(e){return(e=e.split(` `))[0]+` `+e[1]},jg=function(e,t,n){var r=Mp(t);return Uf(parseFloat(t)+parseFloat(gg(e,`x`,n+`px`,r)))+r},Mg=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,Ig(e,t)},Ng=`0deg`,Pg=`0px`,Fg=`) `,Ig=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==Ng||l!==Ng)){var x=parseFloat(l)*Ah,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*Ah,w=Math.cos(x),a=jg(_,a,S*w*-v),o=jg(_,o,-Math.sin(x)*-v),s=jg(_,s,C*w*-v+v)}h!==Pg&&(y+=`perspective(`+h+Fg),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==Pg||o!==Pg||s!==Pg)&&(y+=s!==Pg||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+Fg),c!==Ng&&(y+=`rotate(`+c+Fg),l!==Ng&&(y+=`rotateY(`+l+Fg),u!==Ng&&(y+=`rotateX(`+u+Fg),(d!==Ng||f!==Ng)&&(y+=`skew(`+d+`, `+f+Fg),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+Fg),_.style[Xh]=y||`translate(0, 0)`},Lg=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),l=parseFloat(l),l&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=Ah,c*=Ah,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=Ah,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=Uf(b),x=Uf(x),S=Uf(S),C=Uf(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=gg(f,`x`,a,`px`),y=gg(f,`y`,o,`px`)),(p||m||h||g)&&(v=Uf(v+p-(p*b+m*S)+h),y=Uf(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=Uf(v+r/100*w.width),y=Uf(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Xh]=w)},Rg=function(e,t,n,r,i){var a=360,o=Yd(i),s=parseFloat(i)*(o&&~i.indexOf(`rad`)?kh:1)-r,c=r+s+`deg`,l,u;return o&&(l=i.split(`_`)[1],l===`short`&&(s%=a,s!==s%(a/2)&&(s+=s<0?a:-a)),l===`cw`&&s<0?s=(s+a*Mh)%a-~~(s/a)*a:l===`ccw`&&s>0&&(s=(s-a*Mh)%a-~~(s/a)*a)),e._pt=u=new ah(e._pt,t,n,r,s,Rh),u.e=c,u.u=`deg`,e._props.push(n),u},zg=function(e,t){for(var n in t)e[n]=t[n];return e},Bg=function(e,t,n){var r=zg({},n._gsap),i=`perspective,force3D,transformOrigin,svgOrigin`,a=n.style,o,s,c,l,u,d,f,p;for(s in r.svg?(c=n.getAttribute(`transform`),n.setAttribute(`transform`,``),a[Xh]=t,o=kg(n,1),fg(n,Xh),n.setAttribute(`transform`,c)):(c=getComputedStyle(n)[Xh],a[Xh]=t,o=kg(n,1),a[Xh]=c),Oh)c=r[s],l=o[s],c!==l&&i.indexOf(s)<0&&(f=Mp(c),p=Mp(l),u=f===p?parseFloat(c):gg(n,s,c,p),d=parseFloat(l),e._pt=new ah(e._pt,o,s,u,d-u,Lh),e._pt.u=p||0,e._props.push(s));zg(o,r)};Hf(`padding,margin,Width,Radius`,function(e,t){var n=`Top`,r=`Right`,i=`Bottom`,a=`Left`,o=(t<3?[n,r,i,a]:[n+a,n+r,i+r,i+a]).map(function(n){return t<2?e+n:`border`+n+e});Sg[t>1?`border`+e:e]=function(e,t,n,r,i){var a,s;if(arguments.length<4)return a=o.map(function(t){return _g(e,t,n)}),s=a.join(` `),s.split(a[0]).length===5?a[0]:s;a=(r+``).split(` `),s={},o.forEach(function(e,t){return s[e]=a[t]=a[t]||a[(t-1)/2|0]}),e.init(t,s,i)}});var Vg={name:`css`,register:sg,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,i){var a=this._props,o=e.style,s=n.vars.startAt,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;for(m in Ch||sg(),this.styles=this.styles||tg(e),C=this.styles.props,this.tween=n,t)if(m!==`autoRound`&&(l=t[m],!(Pf[m]&&Fm(m,t,n,r,e,i)))){if(f=typeof l,p=Sg[m],f===`function`&&(l=l.call(n,r,e,i),f=typeof l),f===`string`&&~l.indexOf(`random(`)&&(l=Xp(l)),p)p(this,e,m,l,n)&&(S=1);else if(m.substr(0,2)===`--`)c=(getComputedStyle(e).getPropertyValue(m)+``).trim(),l+=``,dm.lastIndex=0,dm.test(c)||(h=Mp(c),g=Mp(l),g?h!==g&&(c=gg(e,m,c,g)+g):h&&(l+=h)),this.add(o,`setProperty`,c,l,r,i,0,0,m),a.push(m),C.push(m,0,o[m]);else if(f!==`undefined`){if(s&&m in s?(c=typeof s[m]==`function`?s[m].call(n,r,e,i):s[m],Yd(c)&&~c.indexOf(`random(`)&&(c=Xp(c)),Mp(c+``)||c===`auto`||(c+=Id.units[m]||Mp(_g(e,m))||``),(c+``).charAt(1)===`=`&&(c=_g(e,m))):c=_g(e,m),d=parseFloat(c),_=f===`string`&&l.charAt(1)===`=`&&l.substr(0,2),_&&(l=l.substr(2)),u=parseFloat(l),m in Ih&&(m===`autoAlpha`&&(d===1&&_g(e,`visibility`)===`hidden`&&u&&(d=0),C.push(`visibility`,0,o.visibility),pg(this,o,`visibility`,d?`inherit`:`hidden`,u?`inherit`:`hidden`,!u)),m!==`scale`&&m!==`transform`&&(m=Ih[m],~m.indexOf(`,`)&&(m=m.split(`,`)[0]))),v=m in Oh,v){if(this.styles.save(m),w=l,f===`string`&&l.substring(0,6)===`var(--`){if(l=ig(e,l.substring(4,l.indexOf(`)`))),l.substring(0,5)===`calc(`){var T=e.style.perspective;e.style.perspective=l,l=ig(e,`perspective`),T?e.style.perspective=T:fg(e,`perspective`)}u=parseFloat(l)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||kg(e,t.parseTransform),x=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new ah(this._pt,o,Xh,0,1,b.renderTransform,b,0,-1),y.dep=1),m===`scale`)this._pt=new ah(this._pt,b,`scaleY`,b.scaleY,(_?Gf(b.scaleY,_+u):u)-b.scaleY||0,Lh),this._pt.u=0,a.push(`scaleY`,m),m+=`X`;else if(m===`transformOrigin`){C.push(Zh,0,o[Zh]),l=bg(l),b.svg?Og(e,l,0,x,0,this):(g=parseFloat(l.split(` `)[2])||0,g!==b.zOrigin&&pg(this,b,`zOrigin`,b.zOrigin,g),pg(this,o,m,Ag(c),Ag(l)));continue}else if(m===`svgOrigin`){Og(e,l,1,x,0,this);continue}else if(m in wg){Rg(this,b,m,d,_?Gf(d,_+l):l);continue}else if(m===`smoothOrigin`){pg(this,b,`smooth`,b.smooth,l);continue}else if(m===`force3D`){b[m]=l;continue}else if(m===`transform`){Bg(this,l,e);continue}}else m in o||(m=og(m)||m);if(v||(u||u===0)&&(d||d===0)&&!Fh.test(l)&&m in o)h=(c+``).substr((d+``).length),u||=0,g=Mp(l)||(m in Id.units?Id.units[m]:h),h!==g&&(d=gg(e,m,c,g)),this._pt=new ah(this._pt,v?b:o,m,d,(_?Gf(d,_+u):u)-d,!v&&(g===`px`||m===`zIndex`)&&t.autoRound!==!1?Vh:Lh),this._pt.u=g||0,v&&w!==l?(this._pt.b=c,this._pt.e=w,this._pt.r=Bh):h!==g&&g!==`%`&&(this._pt.b=c,this._pt.r=zh);else if(m in o)vg.call(this,e,m,c,_?_+l:l);else if(m in e)this.add(e,m,c||e[m],_?_+l:l,r,i);else if(m!==`parseTransform`){Cf(m,l);continue}v||(m in o?C.push(m,0,o[m]):typeof e[m]==`function`?C.push(m,2,e[m]()):C.push(m,1,c||e[m])),a.push(m)}}S&&ih(this)},render:function(e,t){if(t.tween._time||!Eh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:_g,aliases:Ih,getSetter:function(e,t,n){var r=Ih[t];return r&&r.indexOf(`,`)<0&&(t=r),t in Oh&&t!==Zh&&(e._gsap.x||_g(e,`x`))?n&&Th===n?t===`scale`?qh:Kh:(Th=n||{})&&(t===`scale`?Jh:Yh):e.style&&!Qd(e.style[t])?Wh:~t.indexOf(`-`)?Gh:Xm(e,t)},core:{_removeProperty:fg,_getMatrix:Dg}};yh.utils.checkPrefix=og,yh.core.getStyleSaver=tg,(function(e,t,n,r){var i=Hf(e+`,`+t+`,`+n,function(e){Oh[e]=1});Hf(t,function(e){Id.units[e]=`deg`,wg[e]=1}),Ih[i[13]]=e+`,`+t,Hf(r,function(e){var t=e.split(`:`);Ih[t[1]]=i[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),Hf(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){Id.units[e]=`px`}),yh.registerPlugin(Vg);var Hg=yh.registerPlugin(Vg)||yh;Hg.core.Tween;function Ug(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ci,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Wg(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Wg(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Wg(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fi(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Gg=()=>window;function Kg(e){return e.getContext(`2d`)}function qg(e){if(!e)return;class t{enabled=!0;ctx=null;timers=new Set;introStarted=!1;musicMute=null;_introCleanup=null;_introGestureCleanup=null;init(){if(!this.ctx){let e=window.AudioContext||Gg().webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume()}schedule(e,t){let n=setTimeout(()=>{this.timers.delete(n),e()},t);this.timers.add(n)}playTone(e,t=`square`,n=.12,r=null,i=.07){if(!this.enabled||(this.init(),!this.ctx))return;let a=this.ctx.currentTime,o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=t,o.frequency.setValueAtTime(e,a),r&&o.frequency.exponentialRampToValueAtTime(r,a+n),s.gain.setValueAtTime(i,a),s.gain.exponentialRampToValueAtTime(.001,a+n),o.connect(s),s.connect(this.ctx.destination),o.start(a),o.stop(a+n)}blip(){this.playTone(640,`square`,.07,940,.05)}select(){this.playTone(523.25,`square`,.08,null,.06),this.schedule(()=>this.playTone(880,`square`,.13,null,.06),65)}warp(){this.playTone(165,`sawtooth`,.68,1340,.085),this.schedule(()=>this.playTone(310,`square`,.52,1680,.055),110)}playIntro(){if(!this.enabled||this.introStarted)return;this.introStarted=!0,this.init();let e=this.ctx;if(!e)return;let t=!1,n=Gg().siteConfig.sounds.MUSIC_VOLUME||.6,r=Gg().siteConfig.sounds.PAD_NOTE_VOL||.05,i=Gg().siteConfig.sounds.FADE_IN||1.2,a=Gg().siteConfig.sounds.FADE_OUT||2.5,o=Gg().siteConfig.sounds.BAR||2,s=t=>{let s=e=>440*2**((e-69)/12),c=[[50,57,62,66],[47,54,59,62],[43,55,59,62],[45,57,61,64],[47,54,59,62],[50,57,62,66]],l=c.length*o,u=e.createGain(),d=e.createGain(),f=e.createDynamicsCompressor();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(n,t+i),u.gain.setValueAtTime(n,t+l-a),u.gain.exponentialRampToValueAtTime(1e-4,t+l+.4),d.gain.value=+!!this.enabled,u.connect(d),d.connect(f),f.connect(e.destination),this.musicMute=d;let p=[u,d,f],m=(t,n,r,i,a)=>{let o=e.createOscillator(),s=e.createGain();o.type=`triangle`,o.frequency.value=t,s.gain.setValueAtTime(1e-4,n),s.gain.linearRampToValueAtTime(i,n+a),s.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(s),s.connect(u),o.start(n),o.stop(n+r+.05),p.push(o,s)};c.forEach((e,n)=>{let i=t+n*o,a=n===c.length-1?o*1.6:o+.5;e.forEach(e=>m(s(e),i,a,r,.5))}),this._introCleanup=()=>{p.forEach(e=>{try{e instanceof OscillatorNode&&e.stop(),e.disconnect()}catch{}}),this.musicMute=null}},c=()=>{!t&&this.ctx&&(t=!0,window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l),s(e.currentTime+.08))},l=()=>{e.resume().then(c).catch(()=>{})};e.state===`running`?c():(e.resume().then(c).catch(()=>{}),window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l)),this._introGestureCleanup=()=>{window.removeEventListener(`pointerdown`,l),window.removeEventListener(`keydown`,l)}}dispose(){this._introGestureCleanup&&=(this._introGestureCleanup(),null),this._introCleanup&&=(this._introCleanup(),null),this.timers.forEach(e=>clearTimeout(e)),this.timers.clear(),this.ctx&&=(this.ctx.close().catch(()=>{}),null)}}let n=new t,r=null,i=document.getElementById(`sfx-btn`),a=()=>{n.enabled=!n.enabled,n.musicMute&&(n.musicMute.gain.value=+!!n.enabled),r&&(r.muted=!n.enabled),i?.classList.toggle(`muted`,!n.enabled),n.enabled&&n.blip()};i&&(i.classList.toggle(`muted`,!n.enabled),i.addEventListener(`click`,a));let o=document.getElementById(`energy-bar`),s=document.getElementById(`loader-text`),c=[];for(let e=0;e<16;e++){let e=document.createElement(`div`);e.className=`energy-cell`,o.appendChild(e),c.push(e)}function l(e,t){let n=Math.floor(e*16);c.forEach((e,t)=>e.classList.toggle(`active`,t<n)),s.textContent=`${t} ${Math.round(e*100)}%`}let u=document.getElementById(`webgl-canvas`),d=new jd({canvas:u,antialias:!1,powerPreference:`high-performance`});d.setPixelRatio(Math.min(window.devicePixelRatio,2)),d.setSize(window.innerWidth,window.innerHeight),d.toneMapping=4,d.toneMappingExposure=1.25,d.localClippingEnabled=!0;let f=1.35;d.setPixelRatio(Math.min(window.devicePixelRatio,1.5));let p=Math.max(640,Math.floor(window.innerWidth/f)),m=Math.max(360,Math.floor(window.innerHeight/f)),h=new zn(p,m,{minFilter:ge,magFilter:ge,format:Fe}),g=new aa,_=new ic(-1,1,1,-1,0,1),v=new Wi({uniforms:{tDiffuse:{value:h.texture},uTime:{value:0},uWarp:{value:0},uFade:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uWarp;
        uniform float uFade;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          vec2 centered = vUv - 0.5;
          float dist = length(centered);
          vec2 dir = normalize(centered + 0.0001);
          float shift = uWarp * dist * 0.05;

          float r = texture2D(tDiffuse, vUv - dir * shift).r;
          float g = texture2D(tDiffuse, vUv).g;
          float b = texture2D(tDiffuse, vUv + dir * shift).b;
          vec3 col = vec3(r, g, b);

          col *= mix(1.05, 0.84, smoothstep(0.4, 1.0, dist));

          if (uWarp > 0.02) {
            float angle = atan(centered.y, centered.x);
            float streak = hash(vec2(floor(angle * 80.0), floor(uTime * 30.0)));
            float mask = smoothstep(0.3, 0.85, dist) * step(0.76, streak);
            col += vec3(0.95, 0.55, 0.78) * mask * uWarp * 0.85;
          }

          col *= 1.0 - uFade;
          gl_FragColor = vec4(col, 1.0);
        }
      `});g.add(new Y(new Ss(2,2),v));let y=new aa;y.fog=new ra(2627658,.0017);let b=new tl(d),x=b.fromScene(new Md,.04).texture;y.environment=x,y.environmentIntensity=.55,b.dispose();let S=new Yi(45,window.innerWidth/window.innerHeight,.1,900),C=new U(0,12.5,136),w=new U(0,9.5,0);S.position.copy(C);let T=new Es(460,32,20),E=new Wi({side:1,depthWrite:!1,uniforms:{uTop:{value:new q(`#131138`)},uMid:{value:new q(`#2c1759`)},uBot:{value:new q(`#692045`)}},vertexShader:`
        varying vec3 vPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBot;
        varying vec3 vPos;
        void main() {
          vec3 dir = normalize(vPos);
          float h = dir.y;
          float q = floor((h + 0.4) * 28.0) / 28.0;
          vec3 col = mix(uBot, uMid, smoothstep(-0.22, 0.22, q));
          col = mix(col, uTop, smoothstep(0.22, 0.78, q));

          vec3 moonDir = normalize(vec3(0.27, 0.29, -0.91));
          float cosTheta = max(0.0, dot(dir, moonDir));
          col += vec3(0.85, 0.18, 0.36) * pow(cosTheta, 4.5) * 0.55;
          col += vec3(1.0, 0.42, 0.58) * pow(cosTheta, 18.0) * 0.45;

          gl_FragColor = vec4(col, 1.0);
        }
      `});y.add(new Y(T,E));let D=new Z;D.position.set(68,72,-230),y.add(D);let O=new Wi({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCoreColor:{value:new q(`#fff4f7`)},uRimColor:{value:new q(`#ff4d79`)},uFogScatterColor:{value:new q(`#b8296b`)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uCoreColor;
        uniform vec3 uRimColor;
        uniform vec3 uFogScatterColor;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        void main() {
          vec2 pUv = floor(vUv * 96.0) / 96.0;
          vec2 centered = (pUv - 0.5) * 2.0;
          float r = length(centered);

          float mist1 = noise(pUv * 7.5 + vec2(uTime * 0.08, -uTime * 0.03));
          float mist2 = noise(pUv * 15.0 - vec2(uTime * 0.12, uTime * 0.05));
          float fogWisps = mix(mist1, mist2, 0.45);

          float discMask = 1.0 - smoothstep(0.30, 0.33, r);
          float innerHalo = exp(-pow((r - 0.31) * 4.2, 2.0)) * 0.85;
          float outerScatter = pow(max(0.0, 1.0 - r), 2.4) * (0.55 + 0.55 * fogWisps);

          float craters = smoothstep(0.25, 0.75, noise(pUv * 18.0 + 3.1));
          vec3 discCol = mix(uRimColor * 0.78, uCoreColor, 0.65 + 0.35 * craters);

          vec3 finalCol = discCol * discMask
                        + uRimColor * innerHalo
                        + uFogScatterColor * outerScatter * 1.15;

          float alpha = clamp(discMask + innerHalo * 0.85 + outerScatter * 0.72, 0.0, 0.98);
          if (alpha < 0.01) discard;

          gl_FragColor = vec4(finalCol, alpha);
        }
      `}),k=new Y(new Ss(132,132),O);D.add(k);let A=new Q({color:2760007,roughness:.7,metalness:.2});for(let e=0;e<6;e++){let t=t=>{let n=Math.sin(e*78.233+t*45.164)*43758.5453;return n-Math.floor(n)},n=t(1.1),r=t(2.3),i=t(3.7),a=-48+(t(5.2)-.5)*38-32,o=a- -275,s=12+e%3*4+i*2.5,c=-210+e*84+(n-.5)*36,l=-110-r*95,u=new Z;u.position.set(c,a,l);let d=(e%2==0?1:-1)*(n>.25?1:-1),f=(e%3==0?-1:1)*(r>.3?1:-1),p=d*(.14+n*.26),m=f*(.08+r*.2);u.rotation.set(m,i*Math.PI*2,p);let h=new Y(new X(s,o,s),A);h.position.y=-o*.5,u.add(h);let g=new Y(new $a(s*.68,14,4),A);g.position.y=7,g.rotation.y=Math.PI/4,u.add(g),y.add(u)}let j=[],M=[];function N(e,t){let n=new Wi({uniforms:{uTime:{value:0},uSeed:{value:e},uOpacity:{value:t}},transparent:!0,depthWrite:!1,side:2,blending:1,vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uSeed;
          uniform float uOpacity;
          varying vec2 vUv;
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          float fbm(vec2 p) {
            float value = 0.0;
            float amplitude = 0.5;
            for (int i = 0; i < 3; i++) {
              value += noise(p) * amplitude;
              p *= 2.03;
              amplitude *= 0.5;
            }
            return value;
          }
          void main() {
            vec2 uv = vUv;
            vec2 drift = vec2(uTime * 0.010 + uSeed * 3.7, -uTime * 0.004 + uSeed * 1.9);
            float broad = fbm(uv * vec2(2.6, 1.7) + drift);
            float detail = fbm(uv * vec2(7.5, 4.0) + drift * 1.7 + broad * 1.4);
            float wisps = smoothstep(0.36, 0.72, broad * 0.64 + detail * 0.52);
            float edgeX = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x));
            float edgeY = smoothstep(0.0, 0.30, uv.y) * (1.0 - smoothstep(0.70, 1.0, uv.y));
            float strands = 0.8 + 0.2 * sin(uv.x * 9.0 + broad * 6.0 + uTime * 0.05);
            float alpha = wisps * edgeX * edgeY * strands * uOpacity;
            vec3 color = mix(vec3(0.36, 0.30, 0.58), vec3(0.72, 0.66, 0.90), detail);
            gl_FragColor = vec4(color, alpha);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `});return j.push(n),n}let ee=new Ss(60,26,1,1);[{x:-34,y:-6,z:80,sx:1.4,sy:1.1,op:.34,seed:1.7},{x:8,y:-14,z:80,sx:1.5,sy:1.1,op:.36,seed:2.3},{x:40,y:0,z:80,sx:1.3,sy:1,op:.32,seed:3.1},{x:-40,y:8,z:60,sx:1.5,sy:1.2,op:.27,seed:3.9},{x:-2,y:14,z:60,sx:1.6,sy:1.1,op:.24,seed:4.6},{x:44,y:12,z:60,sx:1.5,sy:1.1,op:.24,seed:5.2},{x:0,y:-30,z:70,sx:1.8,sy:1,op:.4,seed:6.4}].forEach((e,t)=>{let n=new Y(ee,N(e.seed,e.op));n.position.set(e.x,e.y,e.z),n.scale.set(e.sx,e.sy,1),y.add(n),M.push({mesh:n,baseX:e.x,baseY:e.y,amp:6+t%3*3,speed:.05+t%4*.015,phase:t*1.73,drift:.7+t%3*.3})});let te=new Js(12110079,6040647,1.75);y.add(te);let ne=new oc(16741783,2.4);ne.position.set(48,56,-75),y.add(ne);let P=new oc(14412031,1.85);P.position.set(-42,48,68),y.add(P);let F=new rc(62463,4.2,58);F.position.set(-16,2.5,5),y.add(F);let re=new rc(16729982,4.2,58);re.position.set(16,2.5,5),y.add(re);let I=new rc(13073919,4.4,58);I.position.set(0,3,-16),y.add(I);let ie={uScanTime:{value:0}};function ae(e,t,n=.11){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=(e,i)=>{r&&r(e,i),e.uniforms.uScanTime=ie.uScanTime,e.uniforms.uXrayTint={value:new q(t)},e.uniforms.uHalfExt={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
             varying vec3 vWorldVoxelPos;
             varying vec3 vLocalVoxelPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
             vLocalVoxelPos = position;
             vec4 wp = vec4(transformed, 1.0);
             #ifdef USE_INSTANCING
               wp = instanceMatrix * wp;
             #endif
             wp = modelMatrix * wp;
             vWorldVoxelPos = wp.xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
             uniform float uScanTime;
             uniform vec3 uXrayTint;
             uniform float uHalfExt;
             varying vec3 vWorldVoxelPos;
             varying vec3 vLocalVoxelPos;`).replace(`#include <dithering_fragment>`,`
            float cycle = mod(uScanTime * 0.36, 1.65);
            float sweepY = mix(-28.0, 36.0, clamp(cycle, 0.0, 1.0));
            float diag = (vWorldVoxelPos.x * 0.12 + vWorldVoxelPos.z * 0.1);
            float distWave = abs((vWorldVoxelPos.y + diag) - sweepY);
            float band = smoothstep(4.8, 0.0, distWave) * step(cycle, 1.05);

            if (band > 0.01) {
              vec3 aLocal = abs(vLocalVoxelPos);
              float mCoord = max(max(aLocal.x, aLocal.y), aLocal.z);
              float edge = smoothstep(uHalfExt * 0.72, uHalfExt * 0.96, mCoord);
              float flicker = 0.78 + 0.22 * sin(vWorldVoxelPos.y * 24.0 + uScanTime * 24.0);
              vec3 xray = mix(vec3(0.06, 0.10, 0.28), uXrayTint * 1.5, edge) * flicker;
              float laser = smoothstep(0.55, 0.0, distWave);
              xray += vec3(1.0, 0.45, 0.70) * laser * 1.1;
              gl_FragColor.rgb = mix(gl_FragColor.rgb, xray, band * 0.88);
            }
            #include <dithering_fragment>`)},e.customProgramCacheKey=()=>i+`|xray`}function L(e=32){let t=new Uint8Array(e*e*e),n=1337,r=()=>(n=n*16807%2147483647,(n-1)/2147483646);for(let e=0;e<t.length;e++)t[e]=Math.floor(r()*255);let i=new Vn(t,e,e,e);return i.format=Re,i.minFilter=ye,i.magFilter=ye,i.wrapS=me,i.wrapT=me,i.wrapR=me,i.unpackAlignment=1,i.needsUpdate=!0,i}let oe=L(32);function se(e,t=.65,n=.25,r=`world-px-bold-${t}-${n}`){return e.customProgramCacheKey=()=>r,e.onBeforeCompile=e=>{e.uniforms.uBlockSize={value:t},e.uniforms.uMossBias={value:n},e.uniforms.uNoise3D={value:oe},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
                 varying vec3 vWpPos;
                 varying vec3 vWpNorm;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
                 vec4 wp4 = vec4(transformed, 1.0);
                 #ifdef USE_INSTANCING
                   wp4 = instanceMatrix * wp4;
                 #endif
                 wp4 = modelMatrix * wp4;
                 vWpPos = wp4.xyz;
                 mat3 nMat = mat3(modelMatrix);
                 #ifdef USE_INSTANCING
                   nMat = nMat * mat3(instanceMatrix);
                 #endif
                 vWpNorm = normalize(nMat * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
                 uniform float uBlockSize;
                 uniform float uMossBias;
                 uniform sampler3D uNoise3D;
                 varying vec3 vWpPos;
                 varying vec3 vWpNorm;`).replace(`#include <color_fragment>`,`#include <color_fragment>
                 // 1. Snap coordinates into bold 3D pixel blocks + 3x3x3 sub-blocks
                 vec3 scaled = vWpPos / uBlockSize;
                 vec3 blockId = floor(scaled + 1e-4);

                float subResolution = 3.0;
                vec3 subId = floor(fract(scaled + 1e-4) * subResolution); // 3x3x3 per block = chunky retro pixels


                 // 2. Sample 3D noise with high contrast and hard step quantization
                 float nBlock = texture(uNoise3D, fract(blockId * 0.125)).r;
                float nSub = texture(
                    uNoise3D,
                    fract((blockId * subResolution + subId) * 0.25)
                ).r;

                 // Quantize into 3 distinct levels per channel for unmistakable pixel blocks
                 float qBlock = floor(nBlock * 3.0) / 2.0;
                 float qSub = floor(nSub * 3.0) / 2.0;
                 float combined = clamp(qSub * 0.65 + qBlock * 0.35, 0.0, 1.0);

                 // Wide brightness range so adjacent blocks pop clearly
                 float shade = mix(0.35, 1.65, combined);
                 diffuseColor.rgb *= shade;

                 // 3. Blocky moss patches on top/sloped-up surfaces
                 vec3 qNorm = floor(vWpNorm * 2.0 + 0.5) / 2.0;
                 float mossMask = step(0.45, qNorm.y) * step(0.42 - uMossBias * 0.45, nBlock) * step(0.05, uMossBias);
                 vec3 mossCol = mix(vec3(0.05, 0.16, 0.05), vec3(0.30, 0.48, 0.12), qSub);
                 diffuseColor.rgb = mix(diffuseColor.rgb, mossCol, mossMask * 0.9);

                 // 4. Crisp dark pixel grid/bevel line around each 2x2x2 sub-block
                 vec3 subFrac = fract(fract(scaled + 1e-4) * subResolution);
                 float edgeDist = min(min(subFrac.x, 1.0 - subFrac.x), min(subFrac.y, 1.0 - subFrac.y));
                 edgeDist = min(edgeDist, min(subFrac.z, 1.0 - subFrac.z));
                 float gridLine = step(0.11, edgeDist);
                 diffuseColor.rgb *= mix(0.45, 1.08, gridLine);`).replace(`#include <dithering_fragment>`,`float colorLevels = 6.0;
                 gl_FragColor.rgb = floor(gl_FragColor.rgb * colorLevels + 0.5) / colorLevels;
                 #include <dithering_fragment>`)},e.needsUpdate=!0,e}let ce=.32,le={uniforms:{uBuild:{value:0},uVox:{value:ce*1.012},uAxis:{value:new H(0,-3)},uYMin:{value:0},uYSpan:{value:40},uFling:{value:new Ln(0,0,0,0)},uFlingK:{value:0}},done:!1,ready:!1,lateObjs:[],lateK:0},ue=new Q({color:1446431,emissive:722710,roughness:.7,metalness:.25,flatShading:!0}),R=new Q({color:2893128,emissive:1182506,roughness:.55,metalness:.35,flatShading:!0}),de=new Q({color:5591647,roughness:.5,metalness:.3,flatShading:!0}),fe=new J({color:16726891});function pe(){let e=new Z;e.rotation.order=`YXZ`;let t=(t,n,r,i,a,o=e)=>{let s=new Y(t,n);return s.position.set(r,i,a),o.add(s),s};t(new X(.62,.55,1.25),ue,0,.62,0),t(new X(.7,.5,.6),R,0,.66,.36);let n=new Z;n.position.set(0,1,.74),e.add(n),t(new X(.46,.44,.46),ue,0,0,0,n),t(new X(.15,.14,.52),de,0,-.04,.44,n),t(new X(.08,.08,.06),fe,.2,.06,.16,n),t(new X(.08,.08,.06),fe,-.2,.06,.16,n);let r=new Z;r.position.set(0,.62,-.62),e.add(r),t(new X(.38,.08,.95),ue,0,0,-.42,r),t(new X(.2,.07,.8),R,.2,0,-.38,r).rotation.y=.22,t(new X(.2,.07,.8),R,-.2,0,-.38,r).rotation.y=-.22,r.rotation.x=.18;let i=[-1,1].map(n=>{let r=new Z;return r.position.set(n*.3,.84,.08),e.add(r),t(new X(1.5,.07,.82),ue,n*.75,0,-.04,r),t(new X(.6,.06,.6),R,n*1.6,0,-.2,r),t(new X(.4,.05,.42),R,n*2,0,-.34,r),r}),a=new Z;return e.add(a),[-1,1].forEach(e=>{t(new X(.07,.42,.07),de,e*.14,.24,.04,a),t(new X(.2,.05,.3),de,e*.14,.03,.12,a)}),{group:e,head:n,tail:r,wingL:i[0],wingR:i[1],legs:a}}function z(e,t=!0,n=!0){return e.userData.castleLive=!0,t&&le.lateObjs.push({obj:e,scalable:n}),e}function B(){le.done||(le.done=!0,le.uniforms.uBuild.value=1,le.lateObjs.forEach(({obj:e,scalable:t})=>{e.visible=!0,t&&e.scale.setScalar(.001)}))}function he(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,le.uniforms),e.uniforms.uFrame={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
             uniform float uBuild;
             uniform float uVox;
             uniform vec2 uAxis;
             uniform float uYMin;
             uniform float uYSpan;
             uniform vec3 uFrame;
             uniform vec4 uFling;
             uniform float uFlingK;
             varying float vAsmP;
             varying vec3 vAsmCol;
             float asmHash(vec3 p) {
               p = fract(p * vec3(443.8975, 397.2973, 491.1871));
               p += dot(p, p.yxz + 19.19);
               return fract((p.x + p.y) * p.z);
             }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
             vAsmP = 1.0;
             vAsmCol = vec3(0.0);
             #ifdef USE_INSTANCING
             if (uBuild < 1.0) {
               vec3 cp = instanceMatrix[3].xyz + uFrame;            // voxel centre, castle space
               float hN = clamp((cp.y - uYMin) / uYSpan, 0.0, 1.0);
               float r1 = asmHash(cp);
               float r2 = fract(r1 * 91.7 + 0.37);
               float DUR = 0.42;
               float st = (hN * 0.84 + r1 * 0.16) * (1.0 - DUR);   // bottom rows start first
               float p = clamp((uBuild - st) / DUR, 0.0, 1.0);
               float e = 1.0 - pow(1.0 - p, 3.0);
               vec2 rel = cp.xz - uAxis;
               float rF = length(rel);
               float aF = atan(rel.y, rel.x + 0.00001);
               float rr = mix(rF + 24.0 + 16.0 * r2, rF, e);        // start on the magic ring ...
               float aa = mix(aF + 2.2 + 3.2 * r1, aF, e);          // ... and spiral in
               float yy = mix(cp.y - 4.0 - 8.0 * r2, cp.y, e);
               vec3 np = vec3(uAxis.x + cos(aa) * rr, yy, uAxis.y + sin(aa) * rr);
               transformed = transformed * smoothstep(0.0, 0.18, p) + (np - cp) / uVox;
               vAsmP = p;
               float hue = fract(r1 * 3.7 + uBuild * 0.8);
               vAsmCol = 0.55 + 0.45 * cos(6.2831853 * (hue + vec3(0.0, 0.33, 0.67)));
             } else if (uFlingK > 0.5 && dot(uFling, uFling) > 0.00005) {
               // drag "lean": the whole castle shears slightly (tops lag behind), a few stray voxels drift out and spring back
               vec3 cp = instanceMatrix[3].xyz + uFrame;
               float hN = clamp((cp.y - uYMin) / uYSpan, 0.0, 1.0);
               float r1 = asmHash(cp);
               float r2 = fract(r1 * 91.7 + 0.37);
               float r3 = fract(r2 * 57.3 + 0.11);
               vec2 e = mix(uFling.xy, uFling.zw, hN);              // higher up = lags a little more
               float lean = hN * hN;
               vec3 off = vec3(-e.x * 1.9 * lean, 0.0, e.y * 1.1 * lean);
               float stray = step(0.93, r1);                        // ~7% of the voxels
               off += stray * (vec3(-e.x * 2.6, abs(e.x) * 0.9 + e.y * 1.2, e.y * 1.5) * (0.4 + r3) * (0.25 + hN));
               transformed += off / uVox;
             }
             #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
             varying float vAsmP;
             varying vec3 vAsmCol;`).replace(`#include <dithering_fragment>`,`float asmFlight = vAsmP * (1.0 - vAsmP) * 4.0;
             gl_FragColor.rgb = mix(gl_FragColor.rgb, vAsmCol, clamp(asmFlight * 1.25, 0.0, 0.9));
             #include <dithering_fragment>`)},e.customProgramCacheKey=()=>`castle-voxel-assemble-v1`,e.needsUpdate=!0}let _e=e=>e-Math.floor(e);function ve(e,t,n){let r=_e(e*443.8975),i=_e(t*397.2973),a=_e(n*491.1871),o=r*(i+19.19)+i*(r+19.19)+a*(a+19.19);return r+=o,i+=o,a+=o,_e((r+i)*a)}function be(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a;o=o*o*(3-2*o),s=s*s*(3-2*s),c=c*c*(3-2*c);let l=(e,t,n)=>e+(t-e)*n;return l(l(l(ve(r,i,a),ve(r+1,i,a),o),l(ve(r,i+1,a),ve(r+1,i+1,a),o),s),l(l(ve(r,i,a+1),ve(r+1,i,a+1),o),l(ve(r,i+1,a+1),ve(r+1,i+1,a+1),o),s),c)}let xe=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Se=(e,t)=>(e%t+t)%t;function Ce(e){let{castleGroup:t,vox:n,hitMeshes:r,stoneStyles:i,detailList:a,detailHex:o,spireMesh:s,dropObjects:c,pinkMat:l,groundLocal:u}=e,d=1/n;t.updateMatrixWorld(!0);let f=e=>{let n=new hr().copy(e.matrix),r=e.parent;for(;r&&r!==t;)n.premultiply(r.matrix),r=r.parent;return n},p=[{glow:!1,pink:!1,base:new q(7829367),style:null,mortar:new q,hi:new q,moss:new q}],m=new Map,h=e=>{let t=m.get(e);if(t!==void 0)return t;let n=i.get(e)||null,r={glow:!!(e&&e.isMeshBasicMaterial),pink:!1,base:new q(e&&e.color?e.color:7829367),style:n,mortar:new q,hi:new q,moss:new q};return n&&n.mortarColor&&(r.mortar=new q(n.mortarColor),r.hi=new q(n.highlightColor),r.moss=new q(n.mossColor)),p.push(r),t=p.length-1,m.set(e,t),t},g=e=>{let t=`hex`+e,n=m.get(t);return n===void 0&&(p.push({glow:!1,pink:!1,base:new q(e),style:null,mortar:new q,hi:new q,moss:new q}),n=p.length-1,m.set(t,n)),n};p.push({glow:!0,pink:!0,base:new q(16777215),style:null,mortar:new q,hi:new q,moss:new q});let _=p.length-1,v=(e,t)=>{let n=Math.floor(e.x*d)-2,r=Math.floor(e.y*d)-2,i=Math.floor(e.z*d)-2,a=Math.floor(t.x*d)+3-n,o=Math.floor(t.y*d)+3-r,s=Math.floor(t.z*d)+3-i,c=a*o*s;return{ox:n,oy:r,oz:i,nx:a,ny:o,nz:s,solid:new Uint8Array(c),owner:new Uint16Array(c),paint:new Uint16Array(c)}},y=(e,t,n,r)=>{let i=Math.floor(t*d)-e.ox,a=Math.floor(n*d)-e.oy,o=Math.floor(r*d)-e.oz;return i<0||a<0||o<0||i>=e.nx||a>=e.ny||o>=e.nz?-1:(a*e.nz+o)*e.nx+i},b=(e,t)=>{let n=e.geometry,r=n.attributes.position,i=n.index,a=i?i.count:r.count,o=new Float64Array(a*3),s=new U;for(let e=0;e<a;e++)s.fromBufferAttribute(r,i?i.getX(e):e).applyMatrix4(t),o[e*3]=s.x,o[e*3+1]=s.y,o[e*3+2]=s.z;return o},x=(e,t,n)=>{for(let r=0;r<e.length;r+=3)e[r]<t.x&&(t.x=e[r]),e[r]>n.x&&(n.x=e[r]),e[r+1]<t.y&&(t.y=e[r+1]),e[r+1]>n.y&&(n.y=e[r+1]),e[r+2]<t.z&&(t.z=e[r+2]),e[r+2]>n.z&&(n.z=e[r+2])},S=(e,t,r)=>{for(let i=0;i<t.length;i+=9){let a=t[i],o=t[i+1],s=t[i+2],c=t[i+3],l=t[i+4],u=t[i+5],d=t[i+6],f=t[i+7],p=t[i+8],m=Math.max(Math.hypot(c-a,l-o,u-s),Math.hypot(d-a,f-o,p-s),Math.hypot(d-c,f-l,p-u));if(m<1e-6)continue;let h=Math.max(1,Math.ceil(m/(n*.45)));for(let t=0;t<=h;t++)for(let n=0;n<=h-t;n++){let i=t/h,m=n/h,g=y(e,a+(c-a)*i+(d-a)*m,o+(l-o)*i+(f-o)*m,s+(u-s)*i+(p-s)*m);g>=0&&(e.solid[g]=1,e.owner[g]=r)}}},C=(e,t,r)=>{let i=new Map;for(let r=0;r<t.length;r+=9){let a=t[r],o=t[r+1],s=t[r+2],c=t[r+3],l=t[r+4],u=t[r+5],f=t[r+6],p=t[r+7],m=t[r+8],h=(u-m)*(a-f)+(f-c)*(s-m);if(Math.abs(h)<1e-9)continue;let g=Math.ceil(Math.min(a,c,f)*d-.5),_=Math.floor(Math.max(a,c,f)*d-.5),v=Math.ceil(Math.min(s,u,m)*d-.5),y=Math.floor(Math.max(s,u,m)*d-.5);for(let t=g;t<=_;t++){let r=(t+.5)*n+137e-6;for(let d=v;d<=y;d++){let g=(d+.5)*n+219e-6,_=((u-m)*(r-f)+(f-c)*(g-m))/h,v=((m-s)*(r-f)+(a-f)*(g-m))/h,y=1-_-v;if(_<0||v<0||y<0)continue;let b=t-e.ox,x=d-e.oz;if(b<0||x<0||b>=e.nx||x>=e.nz)continue;let S=b*e.nz+x,C=i.get(S);C||(C=[],i.set(S,C)),C.push(_*o+v*l+y*p)}}}i.forEach((t,n)=>{t.sort((e,t)=>e-t);let i=[];for(let e=0;e<t.length;e++)(!i.length||t[e]-i[i.length-1]>1e-6)&&i.push(t[e]);if(i.length<2||i.length&1)return;let a=Math.floor(n/e.nz),o=n%e.nz;for(let t=0;t+1<i.length;t+=2){let n=Math.max(0,Math.ceil(i[t]*d-.5)-e.oy),s=Math.min(e.ny-1,Math.floor(i[t+1]*d-.5)-e.oy);for(let t=n;t<=s;t++){let n=(t*e.nz+o)*e.nx+a;e.solid[n]=1,e.owner[n]=r}}})},w={BoxGeometry:1,ConeGeometry:1,CylinderGeometry:1,TorusGeometry:1},T=new U,E=new fn,D=new U,O=(e,t)=>{let r=f(t),i=b(t,r),a=h(t.material),o=t.geometry.type,s=!1;if(o===`BoxGeometry`){let e=t.geometry.parameters;r.decompose(D,E,T),s=Math.min(e.width*T.x,e.height*T.y,e.depth*T.z)<n*1.5}w[o]&&C(e,i,a),(!w[o]||o!==`BoxGeometry`||s)&&S(e,i,a)},k=(e,t,r,i,a,o,s,c)=>{let l=n*.5;for(let n=0;n<=5;n++)for(let u=-1;u<=1;u+=2){if(n===0&&u===1)continue;let d=y(e,t+a*l*n*u,r+o*l*n*u,i+s*l*n*u);if(d>=0&&e.solid[d]){e.paint[d]=c;return}}},A=new U,j=new U,M=new U,N=new U,ee=new U,te=(e,t)=>{let r=f(t),i=b(t,r),a=h(t.material),o=t.geometry.type,s=null;if(o===`BoxGeometry`){let e=t.geometry.parameters,n=[e.width,e.height,e.depth],i=n.indexOf(Math.min(...n));s=new U(+(i===0),+(i===1),+(i===2)).transformDirection(r)}for(let t=0;t<i.length;t+=9){if(A.set(i[t],i[t+1],i[t+2]),j.set(i[t+3],i[t+4],i[t+5]),M.set(i[t+6],i[t+7],i[t+8]),N.subVectors(j,A),ee.subVectors(M,A),N.cross(ee),N.lengthSq()<1e-12||(N.normalize(),s&&Math.abs(N.dot(s))<.9))continue;let r=Math.max(A.distanceTo(j),A.distanceTo(M),j.distanceTo(M)),o=Math.max(1,Math.ceil(r/(n*.45)));for(let t=0;t<=o;t++)for(let n=0;n<=o-t;n++){let r=t/o,i=n/o;k(e,A.x+(j.x-A.x)*r+(M.x-A.x)*i,A.y+(j.y-A.y)*r+(M.y-A.y)*i,A.z+(j.z-A.z)*r+(M.z-A.z)*i,N.x,N.y,N.z,a)}}},ne=e=>{let t=(t,r)=>{(a[t]||[]).forEach(t=>{let i=Math.cos(t.ry),a=-Math.sin(t.ry),o=Math.sin(t.ry),s=Math.cos(t.ry),c=Math.max(1,Math.ceil(t.sx/(n*.5))),l=Math.max(1,Math.ceil(t.sy/(n*.5)));for(let n=0;n<c;n++)for(let u=0;u<l;u++){let d=((n+.5)/c-.5)*t.sx,f=((u+.5)/l-.5)*t.sy;k(e,t.x+i*d,t.y+f,t.z+a*d,o,0,s,r)}})};[`edge`,`rib`,`plate`,`dark`].forEach(e=>t(e,g(o[e]))),t(`pink`,_)},P=[],F=[],re=[],I=e=>{if(!(e.userData&&e.userData.castleLive)&&e!==s&&!e.isInstancedMesh){if(e.isMesh&&e.geometry&&e.geometry.attributes.position){let t=e.geometry.type,r=e.material,i=t===`PlaneGeometry`||t===`CircleGeometry`;if(!i&&t===`BoxGeometry`&&r&&r.isMeshBasicMaterial){let t=e.geometry.parameters;i=Math.min(t.width,t.height,t.depth)<n*1.6}if(t===`BufferGeometry`)return;(i?F:P).push(e),re.push(e)}e.children.forEach(I)}};t.children.slice().forEach(I);let ie=new U(1/0,1/0,1/0),ae=new U(-1/0,-1/0,-1/0);P.forEach(e=>x(b(e,f(e)),ie,ae)),s&&x(b(s,f(s)),ie,ae);let L=v(ie,ae);P.forEach(e=>O(L,e)),F.forEach(e=>te(L,e)),ne(L);let oe=null;if(s){let e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0);x(b(s,f(s)),e,t),oe=v(e,t),O(oe,s)}let se=new q,ce=(e,t,n,r,i,a)=>{let o=p[e]||p[0];a.copy(o.base);let s=ve(t,n,r),c=o.style;if(o.pink)a.setRGB(1,1,1);else if(!o.glow){if(c&&c.roof){let e=Se(n,2),i=Se(t+r+Se(Math.floor(n*.5),2),2),o=Math.min(.85,(e<=.05?.55:0)+(i<=.05?.25:0));a.multiplyScalar(.78+s*.36),a.lerp(se.setRGB(.11,.05,.22),o),s>=.86&&(a.r+=.24,a.g+=.08,a.b+=.36)}else if(c&&c.mortarColor){let e=Math.floor(n*.5),l=Se(e,2)*2,u=Se(t+r+l,4),d=Se(n,2),f=ve(Math.floor((t+r+l)*.25),e,Math.floor(r*.25)),p=+(u<=.05&&s>=.45)+ +(d<=.05&&f>=.28);p=Math.min(1,p),a.multiplyScalar(.76+.34*f+(s-.5)*.18),s>=.84&&a.lerp(o.hi,.32),a.lerp(o.mortar,p*.72);let m=be(t*.22,n*.22,r*.22),h=xe(.55-c.mossBias,.85,m+(i?.25:0));s<.32&&(h=0),a.lerp(o.moss,h*c.weathering)}else a.multiplyScalar(1+(s-.5)*.18)}},ue=(e,t,r)=>{let i=[],{nx:a,ny:o,nz:s,solid:c}=e,l=a,u=a*s;for(let d=0;d<o;d++)for(let f=0;f<s;f++)for(let p=0;p<a;p++){let m=d*u+f*l+p;if(!c[m])continue;let h=d+1>=o||!c[m+u];if(!(h||d===0||!c[m-u]||p===0||!c[m-1]||p+1>=a||!c[m+1]||f===0||!c[m-l]||f+1>=s||!c[m+l]))continue;let g=p+e.ox,_=d+e.oy,v=f+e.oz,y=(g+.5)*n,b=(_+.5)*n,x=(v+.5)*n;r&&b<r(y,x)||i.push({x:y-t.x,y:b-t.y,z:x-t.z,cy:b,lx:g,ly:_,lz:v,top:h,kind:e.paint[m]||e.owner[m]})}return i},R=new U,de=ue(L,R,u?(e,t)=>u(e,t)-1.2:null),fe=new X(1,1,1),pe=n*1.012,z=(e,t)=>{if(!e.length)return null;let n=new Pa(fe,t,e.length),r=new hr,i=new q;return e.forEach((e,t)=>{r.makeScale(pe,pe,pe),r.setPosition(e.x,e.y,e.z),n.setMatrixAt(t,r),ce(e.kind,e.lx,e.ly,e.lz,e.top,i),n.setColorAt(t,i)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n},me=()=>new Q({color:16777215,emissive:1314598,roughness:.62,metalness:.26,flatShading:!0}),B=[],ge=[],_e=[],ye=1/0,Ce=-1/0;de.forEach(e=>{let t=p[e.kind]||p[0];(t.pink?_e:t.glow?ge:B).push(e),e.cy<ye&&(ye=e.cy),e.cy>Ce&&(Ce=e.cy)});let we=me();he(we,R);let Te=new J({color:16777215});he(Te,R),he(l,R);let Ee={stone:z(B,we),glow:z(ge,Te),pink:z(_e,l),spire:null,count:0};if([Ee.stone,Ee.glow,Ee.pink].forEach(e=>{e&&(Ee.count+=e.count)}),s&&oe){let e=s.position.clone(),t=ue(oe,e,null);t.forEach(e=>{e.cy<ye&&(ye=e.cy),e.cy>Ce&&(Ce=e.cy)});let n=me();he(n,e.clone());let r=z(t,n),i=new Z;i.position.copy(s.position),i.rotation.copy(s.rotation);let a=new Z;a.rotation.y=-s.rotation.y,r&&(a.add(r),Ee.count+=r.count),i.add(a),Ee.spire=i}return le.uniforms.uYMin.value=ye,le.uniforms.uYSpan.value=Math.max(1,Ce-ye),[Ee.stone,Ee.glow,Ee.pink].forEach(e=>{e&&t.add(e)}),Ee.spire&&t.add(Ee.spire),re.concat(s?[s]:[]).forEach(e=>{r.includes(e)?e.visible=!1:(e.parent&&e.parent.remove(e),e.geometry&&e.geometry.dispose())}),c.forEach(e=>{e.parent&&e.parent.remove(e),e.geometry&&e.geometry.dispose(),e.dispose&&e.dispose()}),Ee}function we(){let e=new Z;e.visible=!1;let t=[],n=new Wi({uniforms:{uTime:{value:0},uDissolve:{value:0},uOpacity:{value:0}},vertexShader:`
          attribute vec4 aStreamMeta;
          uniform float uTime;
          uniform float uDissolve;
          varying vec2 vUv;
          varying vec4 vMeta;
          varying float vHeightNorm;

          void main() {
            vUv = uv;
            vMeta = aStreamMeta;

            vec3 pos = position;
            float angle = uv.x * 6.2831853;
            float travel = uTime * aStreamMeta.x + aStreamMeta.y;

            float radialWave = sin(angle * aStreamMeta.w - travel * 2.2) * 2.35
                             + cos(angle * (aStreamMeta.w + 2.0) + travel * 1.4) * 1.15;
            float verticalWave = sin(angle * 3.0 - travel * 1.75) * 4.2
                               + cos(angle * 5.0 + travel * 1.1) * 1.85;

            vec2 radialDir = normalize(pos.xz + vec2(0.0001));
            pos.xz += radialDir * (radialWave + uDissolve * 6.5);
            pos.y += verticalWave + uDissolve * 2.4;
            vHeightNorm = (uv.y - 0.5) * 2.0;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uDissolve;
          uniform float uOpacity;
          varying vec2 vUv;
          varying vec4 vMeta;
          varying float vHeightNorm;

          float hash21(vec2 p) {
            p = fract(p * vec2(234.34, 435.345));
            p += dot(p, p + 34.23);
            return fract(p.x * p.y);
          }

          float noise2D(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
              mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          vec3 magicSpectrum(float t) {
            vec3 c0 = vec3(0.00, 0.96, 1.00);
            vec3 c1 = vec3(0.76, 0.34, 1.00);
            vec3 c2 = vec3(1.00, 0.22, 0.52);
            vec3 c3 = vec3(1.00, 0.84, 0.12);
            vec3 c4 = vec3(0.24, 1.00, 0.58);

            float s = fract(t) * 5.0;
            if (s < 1.0) return mix(c0, c1, smoothstep(0.0, 1.0, s));
            if (s < 2.0) return mix(c1, c2, smoothstep(1.0, 2.0, s));
            if (s < 3.0) return mix(c2, c3, smoothstep(2.0, 3.0, s));
            if (s < 4.0) return mix(c3, c4, smoothstep(3.0, 4.0, s));
            return mix(c4, c0, smoothstep(4.0, 5.0, s));
          }

          void main() {
            if (uOpacity <= 0.001 || uDissolve >= 0.999) discard;

            vec2 pUv = vec2(floor(vUv.x * 260.0) / 260.0, floor(vUv.y * 28.0) / 28.0);

            float flow = uTime * vMeta.x * 0.42 + vMeta.y * 0.16;
            float packetCoord = fract(pUv.x * 2.0 - flow);
            float gatherSurge = smoothstep(0.0, 0.22, packetCoord);
            float longTailDissolve = pow(max(0.0, 1.0 - smoothstep(0.20, 0.96, packetCoord)), 1.65);
            float waveEnvelope = gatherSurge * longTailDissolve;

            float streak1 = noise2D(vec2(pUv.x * 26.0 - flow * 9.0, pUv.y * 6.0 + vMeta.y));
            float streak2 = noise2D(vec2(pUv.x * 52.0 - flow * 15.0, pUv.y * 12.0 - uTime * 0.9));
            float filaments = mix(streak1, streak2, 0.45);

            float tailThreshold = smoothstep(0.42, 0.96, packetCoord) * 0.72;
            float sparkleGrain = hash21(floor(vec2(vUv.x * 320.0, vUv.y * 36.0 + floor(uTime * 16.0))));
            float dissipateMask = smoothstep(tailThreshold, tailThreshold + 0.28, filaments + sparkleGrain * 0.35);

            float crossDist = abs(vHeightNorm);
            float ribbonMask = pow(max(0.0, 1.0 - crossDist), 1.55);
            float coreBeam = exp(-crossDist * crossDist * 7.5);

            float colorPhase = pUv.x * 2.5 - flow * 1.15 + vMeta.y * 0.25 + vHeightNorm * 0.14;
            vec3 spectrumCol = magicSpectrum(colorPhase);
            vec3 finalCol = mix(spectrumCol, vec3(1.0, 0.98, 1.0), coreBeam * gatherSurge * 0.65);

            float dissolveNoise = mix(
              noise2D(vec2(pUv.x * 34.0 + vMeta.y * 2.1, pUv.y * 10.0 - uTime * 1.4)),
              sparkleGrain,
              0.42
            );
            float dissolveEdge = smoothstep(uDissolve - 0.10, uDissolve + 0.04, dissolveNoise);
            float rimGlow = smoothstep(uDissolve - 0.02, uDissolve + 0.08, dissolveNoise) * (1.0 - dissolveEdge);
            finalCol += vec3(0.45, 0.92, 1.0) * rimGlow * step(0.001, uDissolve) * 1.35;

            float baseAlpha = waveEnvelope * dissipateMask * ribbonMask * (0.55 + 0.75 * filaments);
            float tailMotes = step(0.88, sparkleGrain) * smoothstep(0.35, 0.85, packetCoord) * (1.0 - packetCoord) * ribbonMask * 1.4;
            float finalAlpha = clamp(baseAlpha + tailMotes, 0.0, 0.94) * dissolveEdge * uOpacity;

            if (finalAlpha < 0.015) discard;
            gl_FragColor = vec4(finalCol * (1.3 + coreBeam * 0.85), finalAlpha);
          }
        `,transparent:!0,depthWrite:!1,side:2,blending:2});for(let r=0;r<7;r++){let i=53.5+r%4*3.8,a=25.2+r%3*1.4,o=-11+r*4.4,s=new Ci,c=[],l=[],u=[],d=[],f=(.48+r%3*.14)*(r%2==0?1:-.85),p=r*1.37,m=2+r%3;for(let e=0;e<=180;e++){let t=e/180,n=t*Math.PI*2,s=Math.sin(n*2+p)*3.6+(t-.5)*4.5;for(let e=0;e<=8;e++){let d=e/8,h=(d-.5)*a,g=i+Math.abs(d-.5)*1.4;c.push(Math.cos(n)*g,o+s+h,Math.sin(n)*g),l.push(t,d),u.push(f,p,r,m)}}for(let e=0;e<180;e++)for(let t=0;t<8;t++){let n=e*9+t,r=(e+1)*9+t,i=(e+1)*9+(t+1),a=e*9+(t+1);d.push(n,r,a,r,i,a)}s.setIndex(d),s.setAttribute(`position`,new hi(c,3)),s.setAttribute(`uv`,new hi(l,2)),s.setAttribute(`aStreamMeta`,new hi(u,4)),t.push(s);let h=new Y(s,n);h.rotation.z=(r%3-1)*.14,h.rotation.x=(r%2==0?1:-1)*.11,h.frustumCulled=!1,e.add(h)}let r=new Ci,i=new Float32Array(1260),a=new Float32Array(1680);for(let e=0;e<420;e++){let t=Math.random()*Math.PI*2,n=32+Math.random()*16.5,r=-14+Math.random()*32;i[e*3]=Math.cos(t)*n,i[e*3+1]=r,i[e*3+2]=Math.sin(t)*n,a[e*4]=t,a[e*4+1]=n,a[e*4+2]=r,a[e*4+3]=Math.random()}r.setAttribute(`position`,new fi(i,3)),r.setAttribute(`aMote`,new fi(a,4));let o=new Wi({uniforms:{uTime:{value:0},uDissolve:{value:0},uOpacity:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
          attribute vec4 aMote;
          uniform float uTime;
          uniform float uDissolve;
          uniform float uPixelRatio;
          varying float vLife;
          varying float vHue;
          varying float vSeed;

          void main() {
            vSeed = aMote.w;
            float cycle = fract(aMote.w + uTime * (0.14 + fract(aMote.w * 7.3) * 0.09));
            float gather = smoothstep(0.0, 0.25, cycle);
            float dissipate = pow(max(0.0, 1.0 - smoothstep(0.3, 1.0, cycle)), 1.4);
            vLife = gather * dissipate;

            float dir = aMote.w > 0.35 ? 1.0 : -1.0;
            float orbitAngle = aMote.x + uTime * (0.48 + aMote.w * 0.25) * dir;
            float rad = aMote.y + sin(orbitAngle * 3.0 + uTime) * 2.0 + cycle * 4.2 + uDissolve * (6.0 + aMote.w * 7.0);
            float y = aMote.z + sin(orbitAngle * 2.0 - uTime * 1.4) * 3.5 + cycle * 2.8 + uDissolve * 4.5;

            vec3 pos = vec3(cos(orbitAngle) * rad, y, sin(orbitAngle) * rad);
            vHue = fract(aMote.w * 3.17 + uTime * 0.22 + cycle * 0.4);

            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPos;
            gl_PointSize = clamp((145.0 * (0.65 + vLife * 0.9) * uPixelRatio) / max(-mvPos.z, 6.0), 2.5, 10.0);
          }
        `,fragmentShader:`
          uniform float uDissolve;
          uniform float uOpacity;
          varying float vLife;
          varying float vHue;
          varying float vSeed;

          vec3 spectrum(float t) {
            vec3 c0 = vec3(0.0, 0.96, 1.0);
            vec3 c1 = vec3(0.78, 0.35, 1.0);
            vec3 c2 = vec3(1.0, 0.24, 0.55);
            vec3 c3 = vec3(1.0, 0.85, 0.15);
            vec3 c4 = vec3(0.25, 1.0, 0.6);
            float s = fract(t) * 5.0;
            if (s < 1.0) return mix(c0, c1, s);
            if (s < 2.0) return mix(c1, c2, s - 1.0);
            if (s < 3.0) return mix(c2, c3, s - 2.0);
            if (s < 4.0) return mix(c3, c4, s - 3.0);
            return mix(c4, c0, s - 4.0);
          }

          void main() {
            if (uOpacity <= 0.001 || vSeed < uDissolve) discard;

            vec2 uv = abs(gl_PointCoord - 0.5) * 2.0;
            float boxDist = max(uv.x, uv.y);
            if (boxDist > 1.0) discard;

            float core = 1.0 - smoothstep(0.35, 1.0, boxDist);
            vec3 col = mix(spectrum(vHue), vec3(1.0), core * 0.55);
            float dissolveFade = smoothstep(uDissolve, min(1.0, uDissolve + 0.15), vSeed);
            gl_FragColor = vec4(col * 1.55, core * vLife * dissolveFade * uOpacity * 0.95);
          }
        `,transparent:!0,depthWrite:!1,blending:2}),s=new qa(r,o);s.frustumCulled=!1,e.add(s);let c=`idle`,l=null,u=0;function d(){c!==`disposed`&&(c=`disposed`,ss=!1,e.visible=!1,Ta?.classList.add(`shown`),za?.classList.add(`shown`),e.parent&&e.parent.remove(e),t.forEach(e=>e.dispose()),r.dispose(),n.dispose(),o.dispose())}return{group:e,dispose:d,getElapsed(){return c===`idle`?-1:c===`disposed`?99:u},trigger(){c===`idle`&&(c=`active`,l=null,e.visible=!0)},update(e){if(c!==`active`)return;l===null&&(l=e);let t=e-l;if(u=t,t>=4.5){d();return}let r=dn.smoothstep(t,0,.45),i=t<3?0:dn.clamp((t-3)/1.5,0,1),a=t<3?1:1-dn.smoothstep(t,3.3,4.5);n.uniforms.uTime.value=t,n.uniforms.uDissolve.value=i,n.uniforms.uOpacity.value=r*a,o.uniforms.uTime.value=t,o.uniforms.uDissolve.value=i,o.uniforms.uOpacity.value=r*a}}}function Te(){let e=new Ci,t=new Float32Array(240),n=new Float32Array(320);for(let e=0;e<80;e++){let r=(e%3==0?Math.random()**.7*.65:.42+Math.random()*.58)*48,i=Math.random()*Math.PI*2;t[e*3]=Math.cos(i)*r,t[e*3+1]=0,t[e*3+2]=Math.sin(i)*r,n[e*4]=Math.random()*Math.PI*2,n[e*4+1]=Math.random(),n[e*4+2]=.55+Math.random()*1.05,n[e*4+3]=.75+Math.random()*1.35}e.setAttribute(`position`,new fi(t,3)),e.setAttribute(`aSeed`,new fi(n,4));let r=new Wi({uniforms:{uTime:{value:0},uHeight:{value:74},uBaseY:{value:-22},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uCoreColor:{value:new q(`#fff2b8`)},uRimColor:{value:new q(`#ff6699`)},uCyanColor:{value:new q(`#66f7ff`)}},vertexShader:`
          attribute vec4 aSeed;
          uniform float uTime;
          uniform float uHeight;
          uniform float uBaseY;
          uniform float uPixelRatio;
          varying float vAlpha;
          varying float vTwinkle;
          varying float vTintSel;

          void main() {
            float speed = 0.042 * aSeed.z;
            float progress = fract(aSeed.y + uTime * speed);

            vec3 pos = position;
            pos.y = uBaseY + progress * uHeight;

            float flow = uTime * (0.42 + aSeed.z * 0.25) + aSeed.x;
            float radialPush = 1.0 + progress * 0.09;
            pos.x = pos.x * radialPush + sin(flow) * 2.2 + cos(flow * 0.63 + aSeed.y * 6.2831) * 1.05;
            pos.z = pos.z * radialPush + cos(flow * 0.85) * 2.2 + sin(flow * 0.51 + aSeed.x) * 1.05;

            float fadeIn = smoothstep(0.0, 0.12, progress);
            float fadeOut = 1.0 - smoothstep(0.86, 1.0, progress);
            vAlpha = fadeIn * fadeOut * (0.62 + 0.38 * aSeed.z);
            vTwinkle = 0.72 + 0.28 * sin(uTime * (2.4 + aSeed.z * 2.8) + aSeed.x * 4.0);
            vTintSel = fract(aSeed.x * 2.13 + aSeed.y * 3.17);

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            float rawSize = 145.0 * aSeed.w * uPixelRatio;
            gl_PointSize = clamp(rawSize / max(-mvPosition.z, 5.0), 2.4, 11.0);
          }
        `,fragmentShader:`
          uniform vec3 uCoreColor;
          uniform vec3 uRimColor;
          uniform vec3 uCyanColor;
          varying float vAlpha;
          varying float vTwinkle;
          varying float vTintSel;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float dist = length(uv) * 2.0;
            if (dist > 1.0) discard;

            float core = exp(-dist * dist * 5.8);
            float halo = pow(max(0.0, 1.0 - dist), 2.0) * 0.85;
            float glow = (core + halo) * vTwinkle;

            vec3 accent = vTintSel > 0.72 ? uCyanColor : uRimColor;
            vec3 tint = mix(uCoreColor, accent, 0.38);
            vec3 finalCol = mix(tint, vec3(1.0, 0.99, 0.94), core * 0.72);

            gl_FragColor = vec4(finalCol * glow * 1.85, clamp(glow * vAlpha * 1.15, 0.0, 1.0));
          }
        `,transparent:!0,depthWrite:!1,blending:2}),i=new qa(e,r);return i.frustumCulled=!1,{points:i,update(e){r.uniforms.uTime.value=e}}}function Ee(){let e=document.createElement(`canvas`);e.width=512,e.height=1024;let t=Kg(e);t.fillStyle=`#7e7974`,t.fillRect(0,0,512,1024);for(let e=0;e<4;e++){let n=e*128;t.strokeStyle=`#24211f`,t.lineWidth=6,t.strokeRect(n+9,14,110,996),t.strokeStyle=`#b0a89f`,t.lineWidth=2,t.strokeRect(n+14,19,100,986);for(let r=0;r<5;r++){let i=n+64,a=28+(r+.5)*193.6;if(t.save(),t.translate(i,a),(e+r)%3==0)t.strokeStyle=`#1e1b19`,t.lineWidth=7.5,t.beginPath(),t.arc(2,-16,26,Math.PI*.12,Math.PI*.88,!1),t.moveTo(0,-22),t.lineTo(0,40),t.stroke(),t.strokeStyle=`#c4bab0`,t.lineWidth=2.5,t.stroke();else if((e+r)%3==1)t.strokeStyle=`#221f1d`,t.lineWidth=7.5,t.beginPath(),t.ellipse(0,-18,14,19,0,0,Math.PI*2),t.moveTo(-24,4),t.lineTo(24,4),t.moveTo(0,0),t.lineTo(0,44),t.stroke(),t.strokeStyle=`#bdb3a8`,t.lineWidth=2.5,t.stroke();else{t.fillStyle=`#24201e`,t.beginPath(),t.arc(0,-14,17,0,Math.PI*2),t.fill(),t.fillStyle=`#c2b7ab`,t.beginPath(),t.arc(0,-14,11.5,0,Math.PI*2),t.fill(),t.strokeStyle=`#201d1b`,t.lineWidth=4.5;for(let e=-1;e<=1;e++)t.beginPath(),t.moveTo(-24,16+e*11),t.lineTo(-9,11+e*11),t.lineTo(9,21+e*11),t.lineTo(24,16+e*11),t.stroke()}t.restore()}}let n=t.getImageData(0,0,512,1024);for(let e=0;e<n.data.length;e+=4){let t=(Math.random()-.5)*44;n.data[e]=Math.min(255,Math.max(0,n.data[e]+t)),n.data[e+1]=Math.min(255,Math.max(0,n.data[e+1]+t)),n.data[e+2]=Math.min(255,Math.max(0,n.data[e+2]+t))}t.putImageData(n,0,0);let r=new Ya(e);r.wrapS=me,r.wrapT=me,r.repeat.set(1,2),r.magFilter=ge,r.minFilter=ge;let i=new Q({color:new q(`#3b3532`),bumpMap:r,bumpScale:.14,roughness:.88,metalness:.14,flatShading:!0});return i.onBeforeCompile=e=>{e.uniforms.uCarvingMap={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
             varying vec3 vPillarLocalPos;
             varying vec3 vPillarWorldPos;
             varying vec2 vPillarUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
             vPillarLocalPos = position;
             vPillarWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
             vPillarUv = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
             uniform sampler2D uCarvingMap;
             varying vec3 vPillarLocalPos;
             varying vec3 vPillarWorldPos;
             varying vec2 vPillarUv;

             float pHash31(vec3 p) {
               p = fract(p * vec3(443.8975, 397.2973, 491.1871));
               p += dot(p, p.yxz + 19.19);
               return fract((p.x + p.y) * p.z);
             }

             float pNoise3D(vec3 p) {
               vec3 i = floor(p);
               vec3 f = fract(p);
               f = f * f * (3.0 - 2.0 * f);
               return mix(
                 mix(
                   mix(pHash31(i + vec3(0,0,0)), pHash31(i + vec3(1,0,0)), f.x),
                   mix(pHash31(i + vec3(0,1,0)), pHash31(i + vec3(1,1,0)), f.x),
                   f.y
                 ),
                 mix(
                   mix(pHash31(i + vec3(0,0,1)), pHash31(i + vec3(1,0,1)), f.x),
                   mix(pHash31(i + vec3(0,1,1)), pHash31(i + vec3(1,1,1)), f.x),
                   f.y
                 ),
                 f.z
               );
             }

             float pFbm(vec3 p) {
               float v = 0.0;
               float a = 0.5;
               for (int i = 0; i < 4; i++) {
                 v += a * pNoise3D(p);
                 p *= 2.18;
                 a *= 0.5;
               }
               return v;
             }`).replace(`#include <color_fragment>`,`#include <color_fragment>
             // Quantize UVs & world coords to pixel blocks matching the Gothic castle
             vec2 qUv = floor(vPillarUv * vec2(48.0, 128.0)) / vec2(48.0, 128.0);
             vec3 qWPos = floor(vPillarWorldPos / 0.24);
             float pixRnd = pHash31(qWPos);

             float carveVal = texture2D(uCarvingMap, qUv * vec2(1.0, 2.0)).r;
             float erosion = pFbm(qWPos * 0.28);
             float grit = pixRnd;

             float recess = 1.0 - smoothstep(0.18, 0.50, carveVal);
             float chipped = smoothstep(0.56, 0.78, erosion);
             float pit = step(0.84, grit);

             // Pixelated block mortar rings along pillar height
             float ringSeam = step(mod(qWPos.y, 3.0), 0.05) * step(0.42, pixRnd);

             vec3 tombSoot = vec3(0.06, 0.055, 0.05);
             vec3 agedSandstone = vec3(0.34, 0.30, 0.26);

             diffuseColor.rgb = mix(diffuseColor.rgb, agedSandstone, chipped * 0.62);
             diffuseColor.rgb = mix(diffuseColor.rgb, tombSoot, max(max(recess * 0.82, pit * 0.55), ringSeam * 0.65));
             diffuseColor.rgb *= (0.76 + 0.38 * grit);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
             vec3 rQPillar = floor(vPillarWorldPos / 0.24);
             roughnessFactor = clamp(0.60 + pHash31(rQPillar + 5.3) * 0.36, 0.58, 0.98);`)},i.customProgramCacheKey=()=>`egyptian-death-pillar-pixel-shader-v3`,i}function De(e=`#cfd6e0`){let t=document.createElement(`canvas`);t.width=512,t.height=512;let n=Kg(t),r=document.createElement(`canvas`);r.width=512,r.height=512;let i=Kg(r);n.fillStyle=`#787878`,n.fillRect(0,0,512,512),i.fillStyle=`#808080`,i.fillRect(0,0,512,512);for(let e=0;e<460;e++){let e=10+Math.random()*245.76,t=Math.random()*Math.PI*2,r=.25+Math.random()*2.1,a=Math.random()>.45;n.strokeStyle=a?`rgba(38, 38, 38, 0.36)`:`rgba(185, 185, 185, 0.30)`,n.lineWidth=.8+Math.random()*1.5,n.beginPath(),n.arc(256,256,e,t,t+r),n.stroke(),i.strokeStyle=a?`rgba(165, 165, 165, 0.28)`:`rgba(90, 90, 90, 0.28)`,i.lineWidth=1,i.beginPath(),i.arc(256,256,e,t,t+r),i.stroke()}for(let e=0;e<180;e++){let e=Math.random()*512,t=Math.random()*512,r=6+Math.random()*34,i=n.createRadialGradient(e,t,1,e,t,r);i.addColorStop(0,`rgba(215, 215, 215, 0.25)`),i.addColorStop(1,`rgba(215, 215, 215, 0)`),n.fillStyle=i,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.fill()}let a=new Ya(t);a.wrapS=a.wrapT=me;let o=new Ya(r);return o.wrapS=o.wrapT=me,new Q({color:new q(`#272b31`).lerp(new q(e),.14),metalness:.9,roughness:.5,roughnessMap:a,bumpMap:o,bumpScale:.022,envMapIntensity:1.45})}let V=new Z;y.add(V);let Oe=.22,ke=.225,Ae=Ee(),je=[],Me=[],Ne=[],Pe=[],Ie=null,Le={ready:!1,hit:null,group:null,hover:!1,enter:0,open:0,local:(e,t,n,r)=>r.set(e,t,n)},ze=[],Be=[],Ve=(e,t,n,r,i,a=!1)=>{ze.push({x:e,z:t,rx:n,rz:r,height:i,rect:a})},He=null,Ue=0,We=null;function Ge(){if(We)return We;let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=Kg(e),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),We=new Ya(e),We}function Ke(e,t,n=.6){let r=new Ca(new la({map:Ge(),color:e,transparent:!0,opacity:n,depthWrite:!1,blending:2,fog:!1}));return r.scale.set(t,t,1),r}function qe(e,t){let n=e*.024,r=t*.024,i=Math.sin(n*1.15+.4)*Math.cos(r*1.05-.3)*2.15,a=Math.sin((n*.85-r*.72)*1.65)*1.25,o=Math.cos(n*2.3+r*1.9)*.55,s=dn.clamp((-t-10)/140,-.35,1)*2.4;return 17.5+i+a+o+s}let Je=[{gx:-46,gz:24,r:9.5,depth:2.2},{gx:42,gz:18,r:8.5,depth:1.9},{gx:-26,gz:-22,r:10.5,depth:2.4},{gx:54,gz:-18,r:20,depth:1.7}];function Ye(e,t){let n=e/Oe,r=t/Oe,i=0;for(let e of Je){let t=Math.hypot(n-e.gx,r-e.gz);if(t<e.r){let n=1-t/e.r;i=Math.max(i,n*n*e.depth)}}return qe(n,r)-i+ke*.5}function Xe(e,t,n=12){let r=e/Oe,i=t/Oe,a=Math.atan2(i,r),o=Math.sin(a*5)*14+Math.cos(a*9)*8;return Math.sqrt(r*r+i*i*1.12)+o<=158-n}function Ze(){let e=document.createElement(`canvas`);e.width=512,e.height=148;let t=Kg(e);t.fillStyle=`rgba(11, 16, 38, 0.92)`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#00f3ff`,t.lineWidth=6,t.strokeRect(8,8,e.width-16,e.height-16),t.strokeStyle=`#ff3b6b`,t.lineWidth=2,t.strokeRect(16,16,e.width-32,e.height-32),t.fillStyle=`#ffd500`,t.font=`bold 46px "Press Start 2P", monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`UIUX LAB`,e.width/2,62),t.fillStyle=`#00f3ff`,t.font=`bold 18px "Silkscreen", monospace`,t.fillText(`EXPLORING SMALL IMPROVEMENT`,e.width/2,112);let n=new Ya(e);return n.magFilter=ge,n.minFilter=ge,n}function Qe(){let e=[],t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=(e,t)=>{let n=Math.sin(e*23.17+t*53.91)*43758.5453;return n-Math.floor(n)},l=Je;Ve(-72*Oe,56*Oe,3.7,3.7,99);for(let o=-158;o<=158;o+=2)for(let s=-158;s<=158;s+=2){let u=Math.atan2(s,o),d=Math.sin(u*5)*14+Math.cos(u*9)*8,f=Math.sqrt(o*o+s*s*1.12)+d;if(f+(c(o*.4,s*.4)-.5)*9>158||Math.hypot(o+72,s-56)<14)continue;let p=0;for(let e of l){let t=Math.hypot(o-e.gx,s-e.gz);if(t<e.r){let n=1-t/e.r;p=Math.max(p,n*n*e.depth)}}let m=qe(o,s)-p;if(e.push(new U(o*Oe,m,s*Oe)),c(o*.9,s*.9)>.35&&e.push(new U(o*Oe,m-Oe,s*Oe)),f>147&&c(o*1.3,s*1.9)>.48){let e=2+Math.floor(c(o,s*5)*14);for(let i=1;i<=e;i++)t.push(new U(o*Oe+1.1,m-i*Oe*1.1,s*Oe)),n.push(new U(o*Oe+0,m-i*Oe*1.1,s*Oe-.55)),r.push(new U(o*Oe+1.1,m-i*Oe*1.1,s*Oe-1.1))}let h=Math.max(4,Math.floor(Math.max(0,1-f/176)**.7*64+c(o*.5,s*.5)*20));for(let e=1;e<=h;e+=2){if(c(o+e,s-e)>.86)continue;let t=new U(o*Oe,m-e*Oe,s*Oe);(o+e+s)%4==0?i.push(t):a.push(t)}}for(let t=-148;t<=148;t+=2)for(let n=-148;n<=148;n+=2){let r=Math.atan2(n,t),l=Math.cos(r*4)*13+Math.sin(r*7)*9,u=Math.sqrt(t*t+n*n*1.1)+l;if(u+(c(t*.45+17,n*.45-9)-.5)*8.5>148)continue;u<138?n>88&&Math.abs(t)<88?s.push(new U(t*Oe,-6.6,n*Oe)):o.push(new U(t*Oe,-6.8,n*Oe)):e.push(new U(t*Oe,-6.8,n*Oe));let d=Math.abs(Math.sin(t*.08)*Math.cos(n*.08))**2.2*64*Math.max(.15,1-u/160),f=Math.max(3,Math.floor((1-u/162)*24+d+c(t*1.5,n*1.5)*10));for(let e=1;e<=f;e+=2){let r=u<106.56&&e>6&&e<f-5;if(r&&c(t*.3,e*.3)>.35||!r&&e>8&&e<f-4&&c(t*.3,e*.3)>.75)continue;let o=new U(t*Oe,-6.8-e*Oe,n*Oe);c(t*.7,e*.7)>.46?i.push(o):a.push(o)}}let u=(e,t,n,r=0,i=.65,a=.12,o=0)=>{if(!e.length)return;let s=new Q({color:t,emissive:r,roughness:i,metalness:a});ae(s,n,ke*.5);let l=new Pa(new X(ke,ke,ke),s,e.length),u=new Vr,d=new q;e.forEach((e,t)=>{if(u.position.copy(e),u.updateMatrix(),l.setMatrixAt(t,u.matrix),o>0){let n=1+(c(e.x*3.1+e.y*1.3,e.z*2.7-e.y*1.9)-.5)*2*o,r=1+(c(e.z*1.7,e.x*2.3+e.y)-.5)*.12;d.setRGB(n*r,n,n/r),l.setColorAt(t,d)}}),o>0&&l.instanceColor&&(l.instanceColor.needsUpdate=!0),V.add(l)},d=[[],[],[],[],[],[]];e.forEach((e,t)=>{let n=c(e.x*7.1+t*.17,e.z*6.3-t*.11);d[n<.12?0:n<.3?1:n<.54?2:n<.72?3:n<.94?4:5].push(e)}),u(d[0],1852215,43128,266766,.96,.02,.1),u(d[1],2846014,4183690,465421,.94,.02,.1),u(d[2],4560447,7077737,729608,.92,.02,.12),u(d[3],8368971,12124010,1189384,.9,.02,.12),u(d[4],2585951,4381104,399892,.96,.01,.1),u(d[5],8018488,13804634,1708038,.95,.02,.14),u(t,1854008,62463,266760,.8,.04,.1),u(n,2846014,4183690,334344,.8,.04,.1),u(r,4954692,62463,532490,.8,.06,.12),u(i,7035466,13215358,460036,.9,.06,.3),u(a,2498073,9071186,197122,.92,.05,.28),u(o,3813417,12096626,394243,.88,.08,.22),u(s,1060922,3133648,267290,.22,.5,.06);let f=new Q({color:2959655,roughness:.72,metalness:.45,flatShading:!0});se(f,{pixelSize:.24,creviceColor:`#120f1a`,highlightColor:`#69607a`,mossColor:`#295c3a`,mossBias:.22,contrast:.25});function p(e,t,n,r){let i=new Z;i.position.set(e,-6.8,t);let a=new Y(new X(n*3.1,1.1,n*3.1),f);a.position.y=.55;let o=new Y(new X(n*2.6,.9,n*2.6),Ae);o.position.y=1.5;let s=new Y(new Qa(n*1.12,n*1.24,r-2.4,8),Ae);s.position.y=1.9+(r-2.4)*.5;let c=new Y(new X(n*2.55,.72,n*2.55),f);c.position.y=r*.52;let l=new Y(new X(n*2.7,.9,n*2.7),Ae);l.position.y=r-.85;let u=new Y(new X(n*3.2,.8,n*3.2),f);u.position.y=r-.1,i.add(a,o,s,c,l,u),V.add(i)}[{x:-24.5,z:-2,r:1.75,h:24.5},{x:24.5,z:-2,r:1.75,h:24.5},{x:-19.5,z:-16.5,r:1.6,h:24.5},{x:19.5,z:-16.5,r:1.6,h:24.5},{x:-9.5,z:-18.5,r:1.55,h:24.5},{x:9.5,z:-18.5,r:1.55,h:24.5},{x:-16.5,z:12.5,r:1.45,h:24.5},{x:16.5,z:12.5,r:1.45,h:24.5}].forEach(e=>p(e.x,e.z,e.r,e.h));let m=new Z;V.add(m);let h=(e,t)=>qe(e/Oe,t/Oe),g=new Q({color:6058824,emissive:1055243,roughness:.82,flatShading:!0});se(g,{pixelSize:.24,creviceColor:`#1f2b18`,highlightColor:`#8eb06f`,mossColor:`#3a8c4a`,mossBias:.35,contrast:.26});let _=new Q({color:7107978,emissive:1514278,roughness:.45,metalness:.55,flatShading:!0});se(_,{pixelSize:.22,creviceColor:`#1e2230`,highlightColor:`#b8c4de`,mossColor:`#2d6343`,mossBias:.14,contrast:.24});let v=new Q({color:10369870,emissive:2492688,roughness:.52,metalness:.35,flatShading:!0});se(v,{pixelSize:.22,creviceColor:`#2b0d16`,highlightColor:`#e37b90`,mossColor:`#2c593c`,mossBias:.1,contrast:.24}),[{x:-15.5,z:6.5,w:3.4,h:2.6,d:3,mat:_,cyl:!1},{x:-12.8,z:5.2,r:1.3,h:4.4,mat:_,cyl:!0},{x:-10.5,z:6.2,r:1.15,h:3.2,mat:v,cyl:!0},{x:-8.6,z:5.8,r:1.1,h:2.7,mat:v,cyl:!0},{x:13.5,z:4.5,w:3.2,h:3.1,d:2.8,mat:_,cyl:!1},{x:16.4,z:3.2,w:2.4,h:3.9,d:2.4,mat:_,cyl:!1}].forEach(e=>{let t=h(e.x,e.z),n=new Y(new X((e.w||e.r*2.4)+.8,.7,(e.d||e.r*2.4)+.8),g);n.position.set(e.x,t+.2,e.z),m.add(n);let r=e.cyl?new Y(new Qa(e.r,e.r*1.06,e.h,8),e.mat):new Y(new X(e.w,e.h,e.d),e.mat);r.position.set(e.x,t+.4+e.h*.5,e.z),m.add(r),Ve(e.x,e.z,e.cyl?e.r+.5:e.w/2+.5,e.cyl?e.r+.5:e.d/2+.5,99,!e.cyl)});let y=new Q({color:7236211,emissive:1315354,roughness:.88,metalness:.12,flatShading:!0});se(y,{pixelSize:.24,creviceColor:`#211c2b`,highlightColor:`#b3acc2`,mossColor:`#367a48`,mossBias:.28,contrast:.3});let b=new Q({color:1446689,emissive:328458,roughness:.95,flatShading:!0});se(b,{pixelSize:.22,creviceColor:`#090710`,highlightColor:`#362e4d`,mossBias:0,contrast:.22});let x=new Q({color:7030066,emissive:1510150,roughness:.82,metalness:.35,flatShading:!0});se(x,{pixelSize:.2,creviceColor:`#24130b`,highlightColor:`#ad785c`,mossColor:`#2e633b`,mossBias:.18,contrast:.28});let S=new Q({color:5522748,emissive:1182729,roughness:.9,flatShading:!0});se(S,{pixelSize:.18,creviceColor:`#1f1814`,highlightColor:`#8c7668`,mossColor:`#356e41`,mossBias:.2,contrast:.26}),[[-21,9,1.35],[-19.4,10.2,.85],[20.5,8.8,1.45],[22.1,7.6,.9],[-7.2,13.5,1.15],[7.8,13,1.25],[-24,-4,1.6],[23.5,-5.5,1.5],[-14,-9,1.2],[15,-10.5,1.35],[4.5,9.5,.8],[-5.2,10.2,.75]].forEach(([e,t,n],r)=>{let i=h(e,t),a=new Y(new to(n,0),y);a.scale.set(1.15,.78+r%3*.14,.95),a.position.set(e,i+n*.25,t),a.rotation.set(r*.5,r*1.1,r*.3),Ve(e,t,n*1.12,n*1.12,n*(1.03+r%3*.14)),m.add(a)}),[[-10.2,11.4,1.4],[9.4,11.8,1.35],[-5.8,-8.5,1.55],[6.4,-9.2,1.45]].forEach(([e,t,n])=>{let r=h(e,t),i=new Y(new Os(n,.36,5,8),y);i.rotation.x=Math.PI/2,i.scale.set(1.15,.85,1),i.position.set(e,r+.12,t);let a=new Y(new Qa(n*.82,n*.55,.55,8),b);a.position.set(e,r-.12,t),m.add(i,a),Ve(e,t,n*1.15+.45,n*1.15+.45,99)}),[{x:-17.8,z:11.2,type:`crate`},{x:-16.4,z:12.1,type:`barrel`},{x:18.2,z:10.5,type:`crate`},{x:19.6,z:9.8,type:`barrel`},{x:-3.8,z:12.8,type:`crate`},{x:3.4,z:13.4,type:`barrel`}].forEach((e,t)=>{let n=h(e.x,e.z);if(Ve(e.x,e.z,.8,.8,.85),e.type===`crate`){let r=new Y(new X(1.1,.85,1),x);r.position.set(e.x,n+.35,e.z),r.rotation.set(.12,t*.7,-.18),m.add(r)}else{let r=new Y(new Qa(.45,.48,1.15,8),x);r.position.set(e.x,n+.32,e.z),r.rotation.set(Math.PI*.44,t*.9,.25),m.add(r)}}),[[-22.5,4.2,.45],[-11.8,14.2,-.35],[11.5,14,.38],[22.4,2.5,-.42],[-8.2,-6.5,.28],[8.6,-7.2,-.3]].forEach(([e,t,n],r)=>{let i=h(e,t);Ve(e,t,.75,.75,99);let a=new Z;a.position.set(e,i+.1,t),a.rotation.set(.18,r*1.05,n);let o=new Y(new X(.22,2.5,.22),S);o.position.y=1.15,o.rotation.z=.22;let s=new Y(new X(.14,1.35,.14),S);s.position.set(.35,1.65,.1),s.rotation.z=-.65;let c=new Y(new X(.12,1.1,.12),S);c.position.set(-.22,1.25,-.12),c.rotation.z=.72,a.add(o,s,c),m.add(a)});let C=new Q({color:5792618,emissive:1055517,roughness:.72,metalness:.68,flatShading:!0});se(C,{pixelSize:.2,creviceColor:`#1b2226`,highlightColor:`#9fb0ba`,mossBias:.1});let w=new Q({color:7754042,emissive:2166790,roughness:.9,metalness:.28,flatShading:!0});se(w,{pixelSize:.2,creviceColor:`#29170d`,highlightColor:`#b88567`,mossBias:.16});let T=new Q({color:7183209,emissive:1456928,roughness:.35,metalness:.38,flatShading:!0});se(T,{pixelSize:.18,creviceColor:`#1b3822`,highlightColor:`#b3f2ae`,mossBias:0}),[[-27,5],[-24,-13],[-19,17],[-13,21],[-8,17],[8,20],[15,17],[23,13],[27,1],[25,-16],[13,-23],[-14,-22]].forEach(([e,t],n)=>{let r=h(e,t);Ve(e,t,1.3,1.3,99);let i=new Z;i.position.set(e,r+.16,t),i.rotation.y=n*1.73;let a=new Y(new X(1.8+n%3*.45,.16,.85+n%2*.5),n%2?w:C);a.position.set(0,.12,0),a.rotation.set(.18+n*.07,.25,(n%2?-1:1)*.28),i.add(a);let o=new Y(new X(.22,.22,2.3),C);o.position.set(.42,.35,-.12),o.rotation.set(.4,.2,.68),i.add(o);let s=new Y(new X(.28,1.65,.28),w);s.position.set(-.55,.42,.34),s.rotation.set(.95,.2,.42),i.add(s);let c=new Y(new $a(.38+n%3*.1,1.35+n%4*.28,4),T);if(c.position.set(.68,.68,.42),c.rotation.set(.35,n,.8+n%3*.22),i.add(c),n%2==0){let e=new Y(new Os(.48,.12,4,8),C);e.position.set(-.25,.26,-.52),e.rotation.set(Math.PI/2+.35,.2,.4),i.add(e)}m.add(i)});let E=new J({color:6547547,transparent:!0,opacity:.48,side:2,depthWrite:!1}),D=new J({color:12713834,transparent:!0,opacity:.16,side:2,depthWrite:!1}),O=new Q({color:3754805,emissive:1322002,roughness:.88,metalness:.12,flatShading:!0});se(O,{pixelSize:.22,creviceColor:`#131f11`,highlightColor:`#678c5e`,mossBias:.35}),[{x:-29,z:-4,sx:1,sz:.72},{x:28,z:-8,sx:.9,sz:.66},{x:-4,z:25,sx:.78,sz:.62}].forEach((e,t)=>{let n=h(e.x,e.z)+.11;Ve(e.x,e.z,2.35*e.sx*1.35+.3,1.55*e.sz*1.35+.3,99);let r=new Mo;for(let n=0;n<10;n++){let i=n/10*Math.PI*2,a=1+.16*Math.sin(i*3+t)+.09*Math.cos(i*5-t*.8),o=Math.cos(i)*2.35*e.sx*a,s=Math.sin(i)*1.55*e.sz*a;n===0?r.moveTo(o,s):r.lineTo(o,s)}r.closePath();let i=new Z;i.position.set(e.x,n,e.z),i.rotation.x=-Math.PI/2;let a=new Y(new ws(r,1),O);a.scale.set(1.12,1.12,1),a.position.z=-.035;let o=new Y(new ws(r,1),E.clone());o.position.z=.015;let s=new Y(new Za(1,8),D.clone());s.scale.set(1.3*e.sx,.72*e.sz,1),s.position.set(.12,-.08,.025),i.add(a,o,s);let c=[];for(let n=0;n<5;n++){let r=.11+n%2*.06,a=new Y(new X(r,r,r),new J({color:12255093,transparent:!0,opacity:.46,depthWrite:!1}));a.position.set(Math.sin(n*7.1+t)*1.35*e.sx,Math.cos(n*4.3)*.75*e.sz,.07+n*.012),i.add(a),c.push({mesh:a,phase:n*1.7,baseZ:a.position.z})}m.add(i),Me.push({group:i,water:o,core:s,bubbles:c,phase:t*2.1})});{let e=11.9,t=4.6,n=2.7,r=h(e,-4)-1.15;Ve(e,-4,7.074,4.6129999999999995,99);let i=new Z;i.position.set(e,r,-4),m.add(i);let a=new Mo;for(let e=0;e<16;e++){let r=e/16*Math.PI*2,i=1+.12*Math.sin(r*3+.7)+.07*Math.cos(r*5),o=Math.cos(r)*t*i,s=Math.sin(r)*n*i;e===0?a.moveTo(o,s):a.lineTo(o,s)}a.closePath();let o=(e=1)=>{let t=new ws(a,1);return t.rotateX(-Math.PI/2),e!==1&&t.scale(e,1,e),t},s=new Y(o(1.04),new J({color:666128}));s.position.y=-.18;let l=new Y(o(1),new J({color:5111610,transparent:!0,opacity:.62,depthWrite:!1}));l.position.y=0;let u=new Y(o(.62),new J({color:13827962,transparent:!0,opacity:.28,depthWrite:!1}));u.position.y=.04,i.add(s,l,u);let d=[0,1,2].map(()=>{let e=new Y((()=>{let e=new Cs(.9,1,28);return e.rotateX(-Math.PI/2),e})(),new J({color:12124026,transparent:!0,opacity:.4,depthWrite:!1}));return e.position.y=.06,i.add(e),e}),f=[];for(let e=0;e<9;e++){let r=.14+e%3*.06,a=new Y(new X(r,r,r),new J({color:13172618,transparent:!0,opacity:.55,depthWrite:!1}));a.position.set(Math.sin(e*5.3)*t*.6,.1,Math.cos(e*3.1)*n*.6),i.add(a),f.push({mesh:a,phase:e*1.37})}let p=new Pa(new X(.15,.15,.15),new J({color:12124010,fog:!1}),30);p.frustumCulled=!1,i.add(p);let g=Array.from({length:30},(e,r)=>({ox:(c(r*1.7,4.1)-.5)*t*1.6,oz:(c(r*2.3,7.7)-.5)*n*1.6,sp:.14+c(r*3.1,1.3)*.18,ph:c(r*5.9,2.2)})),_=new Vr,v=Ke(5832506,15,.5);v.scale.set(15,8,1),v.position.y=.9,i.add(v);let b=new rc(5111610,3.4,22);b.position.set(0,1.6,0),i.add(b);for(let i=0;i<20;i++){let a=i/20*Math.PI*2+(c(i,3.3)-.5)*.12,o=1+.12*Math.sin(a*3+.7)+.07*Math.cos(a*5),s=e+Math.cos(a)*(t*o+.35),l=-4+Math.sin(a)*(n*o+.3),u=h(s,l),d=Math.min(u,r)-.8,f=r+.5+i%3*.17,p=new Y(new X(1.35+c(i*1.3,2.1)*.9,f-d,1+c(i*2.1,5.2)*.6),i%3==0?y:O);p.position.set(s,(f+d)/2,l),p.rotation.y=-a+(c(i,8.8)-.5)*.5,m.add(p)}for(let t=0;t<6;t++){let n=t*1.05+.4,i=e+Math.cos(n)*5.5,a=-4+Math.sin(n)*3.5,o=1.1+t%3*.5,s=new Y(new $a(.28,o,4),new J({color:t%2?8126298:13041514}));s.position.set(i,r+.5+o*.5,a),s.rotation.set((c(t,1.1)-.5)*.5,t,(c(t,2.2)-.5)*.5),m.add(s)}Ne.push(e=>{let r=.5+.5*Math.sin(e*1.3);l.material.opacity=.55+r*.14,u.material.opacity=.2+r*.18,v.material.opacity=.42+r*.25,b.intensity=3+r*1.4,d.forEach((r,i)=>{let a=(e*.32+i/3)%1;r.scale.set(t*(.2+a*.95),1,n*(.2+a*.95)),r.material.opacity=.45*(1-a)}),f.forEach(t=>{let n=(e*.5+t.phase)%1;t.mesh.position.y=.08+Math.sin(n*Math.PI)*.35,t.mesh.scale.setScalar(.5+Math.sin(n*Math.PI)*.9)});for(let t=0;t<30;t++){let n=g[t],r=(e*n.sp+n.ph)%1;_.position.set(n.ox+Math.sin(e*.8+n.ph*9)*.35,.2+r*5.2,n.oz+Math.cos(e*.7+n.ph*7)*.35),_.scale.setScalar(Math.max(.05,Math.sin(r*Math.PI))),_.rotation.set(e+t,e*.7,0),_.updateMatrix(),p.setMatrixAt(t,_.matrix)}p.instanceMatrix.needsUpdate=!0})}let k=h(0,-1.8),A=k+3.2,j=new J({map:Ze(),side:2}),M=new Mo;M.moveTo(-5.75,-1.42),M.lineTo(-5.42,-1.72),M.lineTo(-3.9,-1.64),M.lineTo(-3.55,-1.82),M.lineTo(4.95,-1.7),M.lineTo(5.78,-1.32),M.lineTo(5.63,1.26),M.lineTo(5.24,1.63),M.lineTo(2.9,1.56),M.lineTo(2.55,1.78),M.lineTo(-4.95,1.65),M.lineTo(-5.72,1.25),M.closePath();let N=new Y(new gs(M,{depth:.72,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.13,bevelThickness:.12,curveSegments:2,UVGenerator:{generateTopUV:(e,t,n,r,i)=>{let a=e=>new H((t[e*3]+5.9)/11.8,(t[e*3+1]+1.9)/3.8);return[a(n),a(r),a(i)]},generateSideWallUV:(e,t,n,r,i,a)=>{let o=e=>new H(t[e*3]*.08,t[e*3+1]*.08+t[e*3+2]*.08);return[o(n),o(r),o(a),o(i)]}}}),j);N.position.set(0,A+5,-10.280000000000001),N.rotation.z=-.018,m.add(N);let ee=new Y(new X(11.9,3.72,.48),new Q({color:2436170,emissive:857395,roughness:.56,metalness:.72,flatShading:!0}));ee.position.set(0,A+5,-10.9),ee.rotation.z=-.018,m.add(ee);let te=new Q({color:6845052,emissive:1516330,roughness:.48,metalness:.82,flatShading:!0}),ne=new Q({color:8868923,emissive:2428934,roughness:.86,metalness:.38});[[-5.25,-1.48,-.08,.72],[5.18,-1.43,.12,-.58],[-5.2,1.42,-.1,-.7],[5.12,1.38,.08,.62]].forEach(([e,t,n,r],i)=>{let a=new Y(new X(.72,.22,.2),i%2?ne:te);a.position.set(e,A+t+5,-10.23),a.rotation.set(r,.1,n),m.add(a)}),[-4.9,-2.5,2.4,4.85].forEach((e,t)=>{let n=new Y(new X(.16,.16,.16),te);n.position.set(e,A+(t%2?1.43:-1.43)+5,-9.940000000000001),m.add(n)}),[-4.2,4.2].forEach(e=>{let t=new Y(new X(.55,9.6,.55),_);t.position.set(e,k+1.4+1,-10.280000000000001),Ve(e,-10.280000000000001,.8,.8,99),m.add(t)});let P=new Z;P.position.set(0,h(0,-14),-14),Ie=P,Ve(0,-14,23.4,2.7,99,!0),V.add(P);let F=new Map,re=new Q({color:7037061,emissive:1708843,roughness:.58,metalness:.24,flatShading:!0});F.set(re,{pixelSize:.28,mortarColor:`#211833`,highlightColor:`#b7a9d9`,mossColor:`#2c6b45`,mossBias:.25,weathering:.52});let I=new Q({color:10392250,roughness:.48,metalness:.32,flatShading:!0});F.set(I,{pixelSize:.24,mortarColor:`#362b4f`,highlightColor:`#e2d9f7`,mossColor:`#3e8558`,mossBias:.14,weathering:.32});let ie=new Q({color:4992366,emissive:1575209,roughness:.55,metalness:.32,flatShading:!0});F.set(ie,{roof:!0});let L=new Q({color:3617615,emissive:1051941,roughness:.78,metalness:.22,flatShading:!0});F.set(L,{pixelSize:.28,mortarColor:`#130e1f`,highlightColor:`#766c9c`,mossColor:`#265c3b`,mossBias:.32,weathering:.62});let oe=new Q({color:8615583,emissive:2168376,roughness:.58,metalness:.3,flatShading:!0});F.set(oe,{pixelSize:.26,mortarColor:`#281d40`,highlightColor:`#c9bce8`,mossColor:`#367a50`,mossBias:.2,weathering:.42});let ue=new J({color:16764758}),R=new J({color:16726891}),de=new Y(new X(45.6,1.35,4.1),L);de.position.set(0,.65,0),P.add(de);let fe=new Y(new X(44,6.2,3.2),re);fe.position.set(0,3.1,0),P.add(fe),Pe.push(fe);let me=new Y(new X(45.4,.85,4),I);me.position.set(0,6.4,0),P.add(me);for(let e=-21;e<=21;e+=2.1){let t=new Y(new X(.65,1.05,.65),L);if(t.position.set(e,5.65,1.75),P.add(t),e>12.5&&c(e*1.3,7.7)>.4)continue;let n=new Y(new X(1.2,1.35,1.45),I);n.position.set(e,7.45,1.15),P.add(n);let r=new Y(new X(1.4,.28,1.65),L);r.position.set(e,8.2,1.15),P.add(r)}let B=new Z;B.position.set(0,0,1.4);let he=new Y(new X(1.65,6.4,1.6),L);he.position.set(-2.35,3.2,.2);let ge=he.clone();ge.position.x=2.35;let _e=new Y(new X(6.8,1.4,1.85),I);_e.position.set(0,6.5,.25);let ve=new Y(new X(3.2,5.2,.4),new J({color:722712}));ve.position.set(0,2.6,.25),B.add(he,ge,_e,ve),P.add(B);{let e=3.05,t=5.2,n=2.1,r=new Z;r.position.set(0,0,1.95),P.add(r),z(r,!0,!1);let i=new Ra(new U(0,-1,0),0),a=new Q({color:4869985,metalness:.8,roughness:.38,emissive:658194,flatShading:!0,clippingPlanes:[i]}),o=new Q({color:2500918,metalness:.85,roughness:.4,flatShading:!0,clippingPlanes:[i]}),s=new Q({color:11569724,metalness:.7,roughness:.35,emissive:3810054,flatShading:!0,clippingPlanes:[i]}),c=new Z;r.add(c);let l=(e,t,n,r,i,a,o,s=c)=>{let l=new Y(new X(e,t,n),o);return l.position.set(r,i,a),s.add(l),l};l(.2,t,.22,-3.05/2+.1,t/2,0,o),l(.2,t,.22,e/2-.1,t/2,0,o),l(e,.26,.26,0,5.07,0,o);for(let e=-1.2;e<=1.201;e+=.4){l(.13,5,.13,e,t/2-.1,.02,a);let n=new Y(new $a(.1,.42,4),a);n.rotation.set(Math.PI,Math.PI/4,0),n.position.set(e,-.2,.02),c.add(n)}for(let e=.7;e<4.9;e+=1){l(2.75,.14,.15,0,e,0,a);for(let t=-1.2;t<=1.201;t+=.4)l(.1,.1,.19,t,e,0,s)}let u=[-1,1].map(e=>{l(.26,.5,.26,e*1.42,.25,.2,o,r);let t=new Y(new Qa(.055,.055,1,6),s);return t.position.set(e*1.42,.5,.2),r.add(t),t}),d=new Q({color:8094102,metalness:.75,roughness:.4,emissive:723988,flatShading:!0}),f=new J({color:16762982}),p=[-1,1].map(e=>{let t=new Z;t.position.set(e*2.55,6.5,.78);let n=new Y(new Qa(.62,.62,.24,12),d);n.rotation.x=Math.PI/2,t.add(n);for(let e=0;e<10;e++){let n=e/10*Math.PI*2,r=new Y(new X(.2,.2,.24),d);r.position.set(Math.cos(n)*.72,Math.sin(n)*.72,0),r.rotation.z=n,t.add(r)}let i=new Y(new X(.28,.28,.3),f);return t.add(i),r.add(t),t}),m=[-1,1].map(e=>{let t=new J({color:6697745}),n=new Y(new X(.22,.22,.12),t);return n.position.set(e*2.35,5,.52),r.add(n),t}),h={uOpen:{value:0},uTime:{value:0}},g=(e,t={})=>new Wi({uniforms:{...h,...t},transparent:!0,depthWrite:!1,blending:2,fog:!1,side:2,vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float uOpen; uniform float uTime; varying vec2 vUv; ${e}`}),_=new Y(new Ss(2.8499999999999996,t),g(`void main(){
                    vec2 c = vUv - vec2(0.5, 0.42);
                    float d = length(c * vec2(1.0, 0.8));
                    float g = smoothstep(0.62, 0.0, d);
                    float floorGlow = smoothstep(0.35, 0.0, vUv.y) * 0.5;
                    float flick = 0.92 + 0.08 * sin(uTime * 9.0) * sin(uTime * 4.3);
                    vec3 col = mix(vec3(0.95, 0.62, 0.22), vec3(1.0, 0.9, 0.6), g);
                    gl_FragColor = vec4(col * (g + floorGlow) * flick, (g + floorGlow) * uOpen);
                }`));_.position.set(0,t/2,-.07),r.add(_),[-1,1].forEach(e=>{let t=new Y(new Ss(.9,5.4),g(`void main(){
                float e = smoothstep(1.0, 0.0, vUv.x);
                float h = smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
                float flick = 0.9 + 0.1 * sin(uTime * 11.0 + vUv.y * 6.0);
                gl_FragColor = vec4(vec3(1.0, 0.78, 0.38) * e * e * h * flick, e * e * h * uOpen * 0.9);
            }`));t.position.set(e*1.9749999999999999,2.7,.5),e<0&&(t.rotation.y=Math.PI),r.add(t)});let v=new Y(new Ss(4.05,.9),g(`void main(){
                    float e = smoothstep(1.0, 0.0, vUv.y);
                    float h = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
                    gl_FragColor = vec4(vec3(1.0, 0.78, 0.38) * e * e * h, e * e * h * uOpen * 0.8);
                }`));v.position.set(0,5.75,.66),r.add(v);let y=new Y(new Ss(16,13),g(`void main(){
                    float p = (vUv.x - 0.5) * 16.0;
                    float q = vUv.y * 13.0;
                    float halfW = 1.5 + q * 0.62;
                    float cone = smoothstep(halfW, halfW * 0.35, abs(p));
                    float fall = exp(-q * 0.26) * smoothstep(0.0, 0.5, q);
                    float ang = atan(p, q + 0.8);
                    float rays = 0.55 + 0.45 * sin(ang * 34.0 + uTime * 0.8) * sin(ang * 13.0 - uTime * 0.5);
                    float i = cone * fall * rays;
                    gl_FragColor = vec4(vec3(1.0, 0.8, 0.42) * i, i * uOpen * 0.8);
                }`));y.rotation.x=Math.PI/2,y.position.set(0,.7,7),r.add(y);let b=Ke(16765578,10,0);b.position.set(0,2.6,1.2),r.add(b);let x=new Ci,S=new Float32Array(108),C=Array.from({length:36},()=>({t:Math.random(),x:(Math.random()-.5)*2.6,y:.4+Math.random()*3.6,s:.5+Math.random()}));x.setAttribute(`position`,new fi(S,3));let w=new Ha({color:16767392,size:.1,transparent:!0,opacity:0,depthWrite:!1,blending:2,sizeAttenuation:!0,fog:!1}),T=new qa(x,w);T.frustumCulled=!1,r.add(T);let E=new Y(new X(3.3499999999999996,5.8,1.6),new J({visible:!1}));E.position.set(0,2.9,1.95),P.add(E),z(E,!1),Le.hit=E,Le.group=r,Le.local=(e,t,n,r)=>(P.updateWorldMatrix(!0,!1),P.localToWorld(r.set(e,t,n)));let D=new U,O=0,k=0,A=0,j=0;Ne.push((e,t)=>{if(!le.done)return;Le.ready=!0;let r=Le.hover||Le.enter>0?1:0;k+=(r-O)*38*t,k*=Math.exp(-t*7.5),O=dn.clamp(O+k*t,0,1.06),Le.open=O;let a=A;A=n*O+1.6*Le.enter;let o=Math.abs(A-a)/Math.max(t,1e-4)>.05?Math.sin(e*70)*.012:0;c.position.y=A+o,u.forEach(e=>{let t=Math.max(.01,A+.1);e.scale.y=t,e.position.y=.5+t/2}),j+=(A-a)*2.2+t*(O>.02?.35:0),p[0].rotation.z=j,p[1].rotation.z=-j;let s=Math.min(1.4,A/n);h.uOpen.value=dn.clamp(s,0,1.3),h.uTime.value=e,b.material.opacity=.42*Math.min(1,s),b.scale.setScalar(8+3*Math.min(1,s)),m.forEach((t,n)=>{let r=O>.02?.6+.4*Math.sin(e*8+n*1.7):.25+.1*Math.sin(e*1.4+n);t.color.setRGB(1*r,(O>.02?.78:.3)*r,O>.02?.28*r:.08)}),w.opacity=.9*Math.min(1,s);for(let n=0;n<36;n++){let r=C[n];r.t+=t*.22*r.s,r.t>1&&(--r.t,r.x=(Math.random()-.5)*2.6,r.y=.4+Math.random()*Math.max(.6,A-.2)),S[n*3]=r.x*(1+r.t*1.5),S[n*3+1]=r.y+r.t*.7+Math.sin(e*2+n)*.05,S[n*3+2]=.2+r.t*6}x.attributes.position.needsUpdate=!0,i.constant=Le.local(0,5.8,1.95,D).y})}let ye=[{x:-19,z:4.6,w:6.4,h:14.5,spireH:10.5},{x:19,z:1.5,w:6.4,h:11,spireH:0,ruin:!0},{x:-11,z:-2.5,w:5.4,h:18,spireH:12.5},{x:11,z:-2.5,w:5.4,h:16,spireH:8.5,snapped:!0},{x:0,z:-5,w:8.2,h:22.5,spireH:15.5}];ye.forEach(e=>Ve(e.x,-14+e.z,e.w/2+1.7,e.w/2+1.7,99,!0));let be=new J({color:722712}),xe=new Q({color:10135480,emissive:1778736,metalness:.9,roughness:.3,flatShading:!0}),Se=new J({color:12123135}),we=new J({color:15138047}),Te=new Q({color:3878698,roughness:.95,flatShading:!0}),Ee=new U(0,1,0),De=pe,Fe=e=>{let t=new Y(new X(e.w-.9,.3,e.w-.9),be);t.position.set(e.x,e.h+.15,e.z),P.add(t),[[-.46,.46,2.6],[-.05,.5,1.2],[.44,.44,3.1],[.5,-.02,1.7],[.42,-.48,.9],[-.1,-.5,2.2],[-.48,-.4,1.4],[-.5,.05,2.9]].forEach(([t,n,r],i)=>{let a=new Y(new X(1.35+i%3*.25,r,1+i%2*.35),i%2?re:I);a.position.set(e.x+t*e.w,e.h+r*.5+.15,e.z+n*e.w),a.rotation.set((i%3-1)*.05,i*.7,(i%2?1:-1)*.06),P.add(a)}),[[1.3,1.5,1.1,.5,.4,.35],[-1.6,1.2,-.7,-.4,.9,-.3]].forEach(([t,n,r,i,a,o])=>{let s=new Y(new X(.32,.32,4.2),Te);s.position.set(e.x+t,e.h+n+1.4,e.z+r),s.rotation.set(i,a,o),P.add(s)})},Re=e=>{let t=e.spireH*.62/6,n=e.h+.4+3*t;[[-.75,.2,2.9,.16,-.12],[.7,-.3,1.9,-.22,.2],[.15,.8,1.4,.12,.34],[-.3,-.75,2.3,-.26,-.22]].forEach(([t,r,i,a,o],s)=>{let c=new Y(new $a(.9-s*.08,i,4),ie);c.position.set(e.x+t,n+i*.5-.1,e.z+r),c.rotation.set(a,s*.9,o),P.add(c)});let r=8.6,i=n+6.3,a=n+r-.2,o=new Y(new X(.18,r,.18),xe);o.position.set(e.x,n+r*.5-.2,e.z);let s=new Y(new X(.75,.45,.75),xe);s.position.set(e.x,n+.1,e.z);let c=new Y(new X(3,.14,.14),xe);c.position.set(e.x,i,e.z);let l=new Y(new X(1.7,.12,.12),xe);l.position.set(e.x,i+1.1,e.z);let u=new Y(new $a(.13,1.5,4),xe);u.position.set(e.x,a+.7,e.z);let d=new Y(new xs(.3,0),Se);d.position.set(e.x,a+1.55,e.z),P.add(o,s,c,l,u,d),z(d,!0,!1),[-1,1].forEach(t=>{let n=new Y(new $a(.09,.9,4),xe);n.position.set(e.x+t*.42,a+.35,e.z),n.rotation.z=-t*.5,P.add(n);let r=new Y(new X(.2,.2,.2),Se);r.position.set(e.x+t*1.5,i,e.z),P.add(r)});for(let t=0;t<6;t++){let r=new Z,i=.5+t%3*.28;r.add(new Y(t%2?new X(i*1.4,i,i*1.1):new to(i,0),t%2?re:L)),r.position.set(e.x+Math.cos(t*1.2)*(3.4+t*.35),n+.5+t%3*1.4,e.z+Math.sin(t*1.2)*(3+t*.3)),P.add(r),z(r),je.push({group:r,baseY:r.position.y,phase:t*1.3,bobAmp:.25+t%3*.1,bobSpeed:.9+t*.13,rotSpeedX:.2,rotSpeedY:.3})}let f=Array.from({length:8},()=>{let e=new Y(new X(.14,1,.14),we);return e.visible=!1,P.add(e),z(e,!1),e}),p=new U(e.x,a+1.55,e.z),m=new U,h=new U,g=()=>{h.copy(p),f.forEach((e,t)=>{let n=h.x+(Math.random()-.5)*2.4+(t>3?1.2:0),r=h.y+1.6+Math.random()*1.2,i=h.z+(Math.random()-.5)*2;m.set(n-h.x,r-h.y,i-h.z);let a=m.length();e.position.set((h.x+n)/2,(h.y+r)/2,(h.z+i)/2),e.scale.set(1,a,1),e.quaternion.setFromUnitVectors(Ee,m.normalize()),h.set(n,r,i)})},_=De();_.group.scale.setScalar(2.6),_.group.visible=!1,P.add(_.group),z(_.group,!1);let v=new U(e.x+46,n+12,e.z-26),y=new U(e.x+24,n+14,e.z+4),b=new U(e.x+.7,i+.07,e.z),x=new U(e.x-14,n+17,e.z+14),S=new U(e.x-62,n+26,e.z+38),C=new U,w=-1.3,T={away:3,approach:6.5,perch:6.5,leave:5.5},E=`away`,D=2.2,O=0,k=3,A=0,j=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},M=(e,t,n)=>e+((t-e+Math.PI*3)%(Math.PI*2)-Math.PI)*n,N=(e,t,n,r,i)=>{let a=1-r;return i.set(a*a*e.x+2*a*r*t.x+r*r*n.x,a*a*e.y+2*a*r*t.y+r*r*n.y,a*a*e.z+2*a*r*t.z+r*r*n.z)},ee=(e,t,n,r,i)=>i.set(2*(1-r)*(t.x-e.x)+2*r*(n.x-t.x),2*(1-r)*(t.y-e.y)+2*r*(n.y-t.y),2*(1-r)*(t.z-e.z)+2*r*(n.z-t.z));Ne.push((e,t)=>{if(!le.done)return;D+=t;let n=0,r=10,i=!1,a=_.group;if(E===`away`&&D>=T.away&&(E=`approach`,D=0,a.visible=!0),E===`approach`){let e=Math.min(D/T.approach,1),t=1-(1-e)**2.4;N(v,y,b,t,a.position),ee(v,y,b,t,C);let o=Math.hypot(C.x,C.z),s=j(.78,1,e);a.rotation.y=M(Math.atan2(C.x,C.z),w,s);let c=j(.8,.94,e)*(1-j(.94,1,e));a.rotation.x=-Math.atan2(C.y,o)*.6*(1-s)-.5*c,n=1-j(.8,.985,e),r=9+5*(1-e),i=e>.88,e>=1&&(E=`perch`,D=0)}else if(E===`perch`)a.position.copy(b),a.rotation.set(0,w,0),i=!0,D>=T.perch&&(E=`leave`,D=0);else if(E===`leave`){let e=Math.min(D/T.leave,1),t=e**1.7;N(b,x,S,t,a.position),ee(b,x,S,t,C);let o=Math.hypot(C.x,C.z);a.rotation.y=M(w,Math.atan2(C.x,C.z),j(0,.15,e)),a.rotation.x=-Math.atan2(C.y,o)*.6*j(0,.2,e),n=j(0,.08,e),r=11,i=e<.12,e>=1&&(E=`away`,D=0,a.visible=!1)}if(a.visible){let o;if(E===`perch`){let t=D%2.8;o=-1.3+(t<.35?Math.sin(t/.35*Math.PI)*.5:0),_.head.rotation.y=Math.sin(e*.8)*.55*(Math.sin(e*.37)>0?1:.3),_.head.rotation.x=Math.sin(e*2.1)*.08,_.tail.rotation.x=.18+Math.sin(e*1.7)*.06}else O+=t*r,o=-1.3+(Math.sin(O)*.85+.15+1.3)*n,a.position.y+=Math.sin(O)*.12*n,_.head.rotation.set(0,0,0),_.tail.rotation.x=.18-.1*n;_.wingR.rotation.z=o,_.wingL.rotation.z=-o,_.legs.visible=i}if(d.scale.setScalar(1+.25*Math.sin(e*6)+(A>0?1.2:0)),k-=t,k<=0&&E!==`perch`&&(A=.18,k=4+Math.random()*5,g()),A>0){A-=t;let e=A>0&&Math.floor(A*40)%4!=1;f.forEach(t=>{t.visible=e})}else f[0].visible&&f.forEach(e=>{e.visible=!1})})};ye.forEach((e,t)=>{let n=new Y(new X(e.w+1.1,1.5,e.w+1.1),L);n.position.set(e.x,.75,e.z),P.add(n),Pe.push(n);let r=new Y(new X(e.w,e.h,e.w),re);r.position.set(e.x,e.h*.5,e.z),P.add(r),Pe.push(r);let i=e.w*.48;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,n])=>{let r=new Y(new X(.68,e.h+.4,.68),L);r.position.set(e.x+t*i,e.h*.5,e.z+n*i),P.add(r)}),[e.h*.35,e.h*.72,e.h].forEach(t=>{let n=new Y(new X(e.w+.9,.72,e.w+.9),I);n.position.set(e.x,t,e.z),P.add(n)});let a=e.ruin?0:e.snapped?3:6;for(let t=0;t<a;t++){let n=1-t/6,r=e.w*(1.06*n),i=e.spireH*.62/6,a=new Y(new X(r,i,r),ie);a.position.set(e.x,e.h+.4+(t+.5)*i,e.z),P.add(a)}if(!e.ruin&&!e.snapped){let t=new Y(new $a(e.w*.52,e.spireH*.65,4),ie),n=e.h+e.spireH*.62+e.spireH*.32;t.position.set(e.x,n,e.z),t.rotation.y=Math.PI/4,P.add(t),e.x===0&&e.z===-5&&(He=t,Ue=n)}e.ruin&&Fe(e),e.snapped&&Re(e);for(let n=0;n<3;n++){let r=4.2+n*4.6;if(r>e.h-1.5)continue;let i=e.z+e.w*.5+.06,a=new Y(new X(1.55,2.55,.16),L);a.position.set(e.x,r,i),P.add(a);let o=new Y(new Ss(1.05,2.05),(t+n)%2==0?ue:R);o.position.set(e.x,r,i+.09),P.add(o)}});let ze={plate:new Q({color:9078438,emissive:1380650,roughness:.5,metalness:.5,flatShading:!0}),edge:new Q({color:12170450,emissive:1709360,roughness:.45,metalness:.5,flatShading:!0}),rib:new Q({color:8157337,emissive:1183268,roughness:.5,metalness:.5,flatShading:!0}),dark:new Q({color:2433340,emissive:525594,roughness:.8,metalness:.2,flatShading:!0}),slit:new Q({color:722964,roughness:.9,metalness:.1,flatShading:!0}),rivet:new Q({color:13618147,emissive:2104376,roughness:.4,metalness:.6,flatShading:!0}),pink:new J({color:16732042}),core:new J({color:16762844}),halo:new J({map:Ge(),color:16726891,transparent:!0,opacity:.38,depthWrite:!1,blending:2,fog:!1})},We={};Object.keys(ze).forEach(e=>{We[e]=[]});function Ye(e,t,n,r){let i=Math.cos(r),a=-Math.sin(r),o=Math.sin(r),s=Math.cos(r);return(c,l,u,d,f,p,m)=>{We[c].push({x:e+i*l+o*d,y:t+u,z:n+a*l+s*d,sx:f,sy:p,sz:m,ry:r})}}function Xe(e,t,n,r){e(`edge`,t,n,.05,.52,r+.3,.1),e(`dark`,t,n,.07,.46,r+.22,.14),e(`pink`,t,n,.13,.2,r,.06),e(`core`,t,n,.165,.07,r*.82,.04),e(`halo`,t,n,.2,1.3,r+.9,.01)}function Qe(e,t,n,r){e(`rib`,t,n,.08,.26,r,.16),e(`edge`,t,n+r/2-.06,.1,.36,.12,.2),e(`edge`,t,n-r/2+.06,.1,.36,.12,.2),e(`dark`,t-.27,n,.04,.2,r-.2,.08);for(let i=-r/2+.3;i<r/2-.15;i+=.3)e(`rivet`,t-.27,n+i,.1,.11,.08,.06)}function $e(e,t,n,r){e(`edge`,t,n,.04,r+.12,.98,.08),e(`plate`,t,n,.07,r,.86,.1);let i=Math.max(2,Math.floor(r/.28));for(let r=0;r<i;r++)e(`slit`,t+(r-(i-1)/2)*.22,n,.125,.07,.5,.04)}function et(e,t,n,r){e(`edge`,t,n,.04,r+.12,1,.08),e(`plate`,t,n,.07,r,.88,.1);for(let i=0;i<5;i++)e(`slit`,t,n+(i-2)*.15,.125,r*.74,.065,.04)}function tt(e,t,n){e(`dark`,t,n,.05,.36,.36,.1),e(`plate`,t,n,.08,.22,.22,.08)}function nt(e,t,n,r,i,a){t===0?(Qe(e,n,r,i-.3),i>=2.4&&Xe(e,n+.5,r,Math.min(1.5,i*.42))):t===1?($e(e,n,r+i*.1,a),i>3.2&&tt(e,n,r-i*.32)):(et(e,n,r+i*.1,a),i>3.2&&tt(e,n,r-i*.32))}{let e=Ye(0,0,1.6,0);[[6.4,0],[10.6,1],[12.75,0],[14.9,2],[-6.4,0],[-10.5,2],[-14.7,0]].forEach(([t,n])=>{nt(e,n,t,3.3,3.1,1.2)})}ye.forEach(e=>{let t=e.z+e.w*.5<1.7,n=[e.h*.35,e.h*.72,e.h],r=[[1.7,n[0]-.45],[n[0]+.45,n[1]-.45],[n[1]+.45,n[2]-.45]];[{ry:0,ox:e.x,oz:e.z+e.w/2,front:!0},{ry:Math.PI/2,ox:e.x+e.w/2,oz:e.z,front:!1},{ry:-Math.PI/2,ox:e.x-e.w/2,oz:e.z,front:!1}].forEach(n=>{let i=Ye(n.ox,0,n.oz,n.ry);r.forEach(([r,a],o)=>{let s=t?Math.max(r,6.9):r,c=a-s;if(c<1.8)return;let l=s+c/2;if(n.front){let t=.95,n=e.w*.48-.38-.22,r=n-.3,a=Math.min(1.35,r-t);[-1,1].forEach((e,s)=>{c>=2.4&&Xe(i,e*n,l,Math.min(1.5,c*.42)),a>=.7&&nt(i,(o+s)%2+1,e*(t+r)/2,l,c,a)})}else{let t=e.w*.48-.9,n=Math.max(1,Math.floor(2*t/2.3)+1);for(let e=0;e<n;e++)nt(i,(e+o)%3,(e-(n-1)/2)*2.3,l,c,1.2)}})})});{let e=new X(1,1,1),t=new hr,n=new fn,r=new U,i=new U,a=new U(0,1,0);Object.keys(We).forEach(o=>{let s=We[o];if(!s.length||o!==`halo`)return;let c=new Pa(e,ze[o],s.length);s.forEach((e,o)=>{n.setFromAxisAngle(a,e.ry),i.set(e.x+Math.sin(e.ry)*.45,e.y,e.z+Math.cos(e.ry)*.45),r.set(e.sx,e.sy,e.sz),t.compose(i,n,r),c.setMatrixAt(o,t)}),c.instanceMatrix.needsUpdate=!0,c.frustumCulled=!1,c.renderOrder=5,P.add(c),z(c,!0,!1)}),Ne.push(e=>{let t=.78+.22*Math.sin(e*1.9);ze.pink.color.setRGB(1*t,.31*t,.54*t),ze.halo.opacity=(.26+.16*t)*le.lateK})}let rt=new Y(new Os(1.65,.26,6,12),I);rt.position.set(0,15.6,-5+4.18);let it=new Y(new Za(1.48,12),new J({color:16729989}));it.position.set(0,15.6,-5+4.14),P.add(rt,it),[{x:-5.5,y:12.8,z:-3.7,w:6.2,rotY:.42},{x:4.7,y:12,z:-3.7,w:3,rotY:-.42,rotZ:-.16},{x:-15,y:10.6,z:-.5,w:6.8,rotY:.62}].forEach(e=>{let t=new Z;t.position.set(e.x,e.y,e.z),t.rotation.y=e.rotY,t.rotation.z=e.rotZ||0;let n=new Y(new X(e.w,.85,1.85),L),r=new Y(new X(e.w,.75,.25),I);r.position.set(0,.75,.78);let i=r.clone();i.position.z=-.78,t.add(n,r,i),P.add(t)});let at=new Q({color:9302015,emissive:1477061,emissiveIntensity:1.2,roughness:.2,metalness:.55,transparent:!0,opacity:.9,flatShading:!0});se(at,{pixelSize:.16,creviceColor:`#0e4c73`,highlightColor:`#e0fbff`,mossBias:0});let ot=new Q({color:9249869,emissive:3737887,side:2,flatShading:!0}),st=[[-23.5,-5.2,3.2,10.5,8.5],[23,-4,3,6.2,0],[-15,-10.2,2.8,13,10.5],[15.2,-9.8,2.5,9,7.2],[-5.8,2.8,2.25,7.5,7.8],[7.2,3,2,4.6,0],[-8.4,-11.5,3.4,15.5,11.2],[8.8,-11.2,3.1,14.2,9.8],[-24.5,-1.5,3.2,19,13.5]];st.forEach(([e,t,n])=>Ve(e,-14+t,n/2+1.3,n/2+1.3,99,!0)),st.forEach(([e,t,n,r,i],a)=>{let o=new Z;o.position.set(e,a%2?-.25:.2,t),o.rotation.y=(a%2?1:-1)*(.12+a*.035),a===3&&(o.rotation.z=-.07);let s=new Y(new X(n,r,n*(.82+a%3*.08)),a%2?re:L);s.position.y=r*.5,o.add(s);for(let e=0;e<3;e++){let t=new Y(new X(n*(1.18-e*.08),.42,n*(1.18-e*.08)),e===1?oe:I);t.position.y=r*(.32+e*.3),o.add(t)}if(i>0){let e=new Y(new $a(n*.72,i,4),ie);e.position.y=r+i*.5,e.rotation.y=a*.47,o.add(e)}else[[-.35,.3,1.9],[.3,.35,.9],[.38,-.3,1.5],[-.3,-.38,.7]].forEach(([e,t,i],a)=>{let s=new Y(new X(n*.4,i,n*.36),a%2?re:I);s.position.set(e*n,r+i*.5,t*n),s.rotation.y=a*.6,o.add(s)});for(let e=0;e<Math.max(1,Math.floor(r/5));e++){let t=new Y(new X(.22,1.45,.08),a%2?R:ue);t.position.set(0,2.4+e*3.2,n*.5+.06),o.add(t)}if(P.add(o),i>0){let n=new Y(new X(.12,2.5,.12),I);n.position.set(e,r+i+1.15,t),P.add(n);let o=new Y(new Ci,ot);o.geometry.setAttribute(`position`,new fi(new Float32Array([e,r+i+2.25,t,e+(a%2?-1.6:1.6),r+i+1.85,t,e+(a%2?-1.25:1.25),r+i+.65,t]),3)),o.geometry.computeVertexNormals(),P.add(o),z(o,!0,!1)}});for(let e of[-1,1])for(let t=0;t<4;t++){if(e===1&&(t===1||t===3))continue;let n=new Y(new X(1.05,11.2-t*1.2,1.2),oe);n.position.set(e*(12.8+t*2.3),5.2+t*1,-3.4+t*2.2),n.rotation.z=e*-.42,n.rotation.x=.16,e===1&&t===2&&(n.rotation.z+=.3,n.position.y-=.9),P.add(n);let r=new Y(new $a(.9,3.2,4),ie);r.position.set(n.position.x,n.position.y+5.6-t*.55,n.position.z),r.rotation.y=Math.PI/4,P.add(r)}let ct=[new J({color:2220016}),new J({color:14240666}),new J({color:16765804})];for(let e=0;e<9;e++){if(e===4||e===7)continue;let t=-17+e*4.25,n=2.2+e%3*.35,r=new Y(new X(.9,2.25+e%2*.5,.12),ct[e%ct.length]);r.position.set(t,n,1.67),P.add(r);let i=new Y(new $a(.62,1.15,4),I);i.position.set(t,n+1.48,1.66),i.rotation.y=Math.PI/4,P.add(i)}let lt=new Z;lt.position.set(0,25.5,-5);for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new Y(new xs(e%3==0?.62:.36,0),e%3==0?at:I);n.position.set(Math.cos(t)*5.7,Math.sin(t*2)*.65,Math.sin(t)*5.7),n.rotation.set(t,t*1.7,t*.5),lt.add(n)}let ut=new Y(new xs(1.25,0),at);ut.position.y=1,lt.add(ut),P.add(lt),z(lt),je.push({group:lt,baseY:lt.position.y,phase:.8,bobAmp:.42,bobSpeed:.9,rotSpeedX:.08,rotSpeedY:.22});let dt=new Pa(new X(.34,.26,.26),oe,720),ft=new Vr;for(let e=0;e<720;e++){if(e<340){let t=e%2?1:-1,n=-21.5+e*37%430/10,r=.6+e*19%68/10;ft.position.set(n,r,t*(1.62+e%4*.05)),ft.rotation.set(0,0,(e%3-1)*.04),ft.scale.set(.75+e%4*.22,.72+e%3*.2,.9)}else{let t=ye[e%ye.length],n=e%4,r=1.2+e*29%100/100*(t.h-1.8),i=t.w*.5+.08,a=(e%2==0?1:-1)*(t.w*.44);n===0?ft.position.set(t.x+a,r,t.z+i):n===1?ft.position.set(t.x+a,r,t.z-i):n===2?ft.position.set(t.x+i,r,t.z+a):ft.position.set(t.x-i,r,t.z+a),ft.rotation.set(0,n>=2?Math.PI/2:0,0),ft.scale.set(1.15+e%3*.28,.85,1.15)}ft.updateMatrix(),dt.setMatrixAt(e,ft.matrix)}P.add(dt);let pt=(e,t)=>h(e,-14+t)-P.position.y,mt=(e,t,n,r)=>{let i=1/0;for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)i=Math.min(i,pt(e-n/2+n*a/4,t-r/2+r*o/4));let a=i-.9,o=.25-a;if(o<.35)return;let s=new Y(new X(n,o,r),L);s.position.set(e,a+o/2,t),P.add(s);let c=new Y(new X(n+.9,.8,r+.9),I);c.position.set(e,a+.4,t),P.add(c)};ye.forEach(e=>mt(e.x,e.z,e.w+1.1,e.w+1.1));for(let e=-22;e<22;e+=3)mt(e+1.5,0,3.3,4.1);{let e=new Q({color:5204597,emissive:727586,roughness:.8,metalness:.15,flatShading:!0});se(e,{pixelSize:.2,creviceColor:`#10202a`,highlightColor:`#9cc4d2`,mossBias:0,contrast:.3});let t=[new Q({color:9434879,emissive:696520,emissiveIntensity:1,roughness:.18,metalness:.3,flatShading:!0}),new Q({color:5223679,emissive:1204424,emissiveIntensity:.9,roughness:.2,metalness:.3,flatShading:!0})];t.forEach(e=>{se(e,{pixelSize:.16,creviceColor:`#0a3a52`,highlightColor:`#e6fcff`,mossBias:0,contrast:.24,posterizeSteps:4})});let n=(e,t)=>{if(Math.abs(e)<25&&t>-20.5&&t<-6||Math.hypot(e-11.9,(t+4)*1.5)<7.5||Math.hypot(e,t-7.5)<6.5)return!1;for(let[n,r]of[[-10.2,11.4],[9.4,11.8],[-5.8,-8.5],[6.4,-9.2]])if(Math.hypot(e-n,t-r)<2.6)return!1;return!0},r=(e,t,r,i)=>{let a=[];for(let o=0;o<600&&a.length<e;o++){let e=c(o*1.7+t,t*3.1)*Math.PI*2,s=r+c(o*2.9,t+4.4)*(i-r),l=Math.cos(e)*s,u=Math.sin(e)*s*.92;n(l,u)&&(a.some(e=>Math.hypot(e[0]-l,e[1]-u)<4.5)||a.push([l,u]))}return a};r(11,5.5,9,30).forEach(([e,n],r)=>{let i=new Z;i.position.set(e,h(e,n)-.15,n),Ve(e,n,1.3,1.3,99);let a=4+r%3;for(let e=0;e<a;e++){let n=(.9+c(r*3.3,e*1.9)*2.4)*(e===0?1.5:1),a=.2+c(e*2.7,r*1.3)*.22,o=t[(r+e)%2],s=new Z,l=new Y(new Qa(a*.82,a,n,6),o);l.position.y=n/2;let u=new Y(new $a(a*.82,n*.32,6),o);u.position.y=n+n*.16,s.add(l,u);let d=c(e*4.1,r)*Math.PI*2,f=e===0?.08:.35+c(e,r*2.2)*.4;s.position.set(Math.cos(d)*(e===0?0:.45),0,Math.sin(d)*(e===0?0:.45)),s.rotation.set(Math.sin(d)*f,c(e,r)*3,-Math.cos(d)*f),i.add(s)}let o=Ke(6285567,3.2,.32);o.position.y=1,i.add(o),m.add(i),Be.push({group:i})}),r(9,9.1,6,31).forEach(([t,n],r)=>{let i=2.6+c(r*1.9,3.3)*4.2,a=.55+c(r*2.3,1.7)*.5,o=[];for(let e=0;e<=14;e++){let t=e/14,n=(1-t)**2.4,s=1+.16*Math.sin(t*13+r*1.7),c=Math.max(.02,a*(.14+1*n)*s);o.push(new H(c,t*i))}let s=new Y(new bs(o,7),e);s.position.set(t,h(t,n)-.3,n),Ve(t,n,a*1.9+.35,a*1.9+.35,99),s.rotation.set((c(r,4.4)-.5)*.18,c(r,1.1)*6,(c(r,7.7)-.5)*.18),m.add(s);let l=new Y(new Qa(a*1.35,a*1.9,.35,7),e);l.position.set(t,h(t,n)+.05,n),m.add(l)})}let ht=[re,L,I];for(let e=0;e<26;e++){let t=17+c(e*1.7,2.3)*11,n=5.2+c(e*2.9,1.1)*4.5,r=.35+c(e*.7,e*3.1)*.9,i=new Y(new X(r*(1+e%3*.3),r,r*(1+e%2*.4)),ht[e%3]);i.position.set(t,pt(t,n)+r*.35,n),i.rotation.set(c(e,5)*.8,c(e,9)*3,c(e,2)*.8),P.add(i)}Ve(22.5,-6.55,6.4,2.9,99,!0);try{let e=Ce({castleGroup:P,vox:ce,hitMeshes:Pe,stoneStyles:F,detailList:We,detailHex:{plate:9078438,edge:12170450,rib:8157337,dark:2433340},spireMesh:He,dropObjects:[dt],pinkMat:ze.pink,groundLocal:pt});e.spire&&(He=e.spire),le.lateObjs.forEach(({obj:e})=>{e.visible=!1}),le.ready=!0}catch(e){console.error(`[castle] voxelisation failed, keeping the mesh castle`,e),le.done=!0,le.lateK=1,le.uniforms.uBuild.value=1}let gt=new Q({color:7036282,emissive:1774121,roughness:.82,metalness:.18,flatShading:!0});se(gt,{pixelSize:.26,creviceColor:`#211833`,highlightColor:`#b7a9d9`,mossColor:`#2c6b45`,mossBias:.24,contrast:.32}),ae(gt,16726891,1.2);let _t=new Q({color:4627516,emissive:795658,roughness:.78,flatShading:!0});se(_t,{pixelSize:.22,creviceColor:`#193d15`,highlightColor:`#8ae87d`,mossColor:`#56bd4a`,mossBias:.4,contrast:.28});let vt=new Q({color:12999935,emissive:6558888,emissiveIntensity:.9,metalness:.42,roughness:.22,flatShading:!0});se(vt,{pixelSize:.16,creviceColor:`#370961`,highlightColor:`#f0c7ff`,mossBias:0,contrast:.24});function yt(e=1){let t=new ys(1,0),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=.62+Math.abs(Math.sin(r*13.7+i*8.1+e*2.3))*.78+Math.sin(r*8.7+e*2.1)*.12+Math.cos(i*10.3-e*1.7)*.1+Math.sin(a*12.1+r*4.2+e)*.09,s=Math.round(o*6)/6;n.setXYZ(t,r*s,i*s*(.9+Math.abs(r)*.28),a*s)}return t.computeVertexNormals(),t}let bt=Array.from({length:12},(e,t)=>yt(t+1));for(let e=0;e<34;e++){let t=c(e*1.7+3,e*2.9+7),n=c(e*4.3+11,e*1.3+5),r=c(e*2.1+19,e*3.7+2),i=e/34*Math.PI*2+(t-.5)*.38,a=28.5+n*16.5,o=-18+r*34,s=new Z;s.position.set(Math.cos(i)*a,o,Math.sin(i)*a);let l=.65+t*1.75,u=bt[e%bt.length],d=new Y(u,gt);d.scale.set(l*(.8+n*.65),l*(.65+r*1.15),l*(.75+e*5%7*.12)),d.rotation.set(t*3.1,n*6.2,r*2.4),s.add(d);let f=e%2==0?2:1;for(let t=0;t<f;t++){let i=new Y(bt[(e+t+1)%bt.length],gt),a=l*(.35+(t*.18+r*.2));i.scale.set(a*1.2,a*.75,a),i.position.set((t===0?-1:1)*l*.85,(t===0?.45:-.55)*l,((t+e)%3-1)*l*.65),i.rotation.set(t*1.2+e,n*4,t*.8),s.add(i)}if(e%3!=1){let i=e%2==0?at:vt,a=new Y(new xs(.48+n*.42,0),i);a.position.set((t-.5)*l*1.8,l*(.85+r),(n-.5)*l*1.8),a.scale.y=1.8+r,a.rotation.set(n*2.4,t*3.2,r*2.8),s.add(a)}if(o>2&&e%3==0){let e=new Y(new to(l*.68,0),_t);e.scale.set(1.1,.35,1),e.position.y=l*.58,s.add(e)}V.add(s),je.push({group:s,baseY:o,phase:t*Math.PI*2,bobAmp:.45+n*.85,bobSpeed:.75+r*.9,rotSpeedX:(t-.5)*.25,rotSpeedY:(n-.5)*.32})}}Qe();function $e(){let e=new Z,t=Math.PI,n=Math.PI*2/3,r=25.5,i=-6.7,a=new Q({color:3553607,emissive:1183521,roughness:.9,metalness:.14,flatShading:!0}),o=new Q({color:2303280,emissive:723220,roughness:.86,metalness:.2,flatShading:!0}),s=new Q({color:4935265,roughness:.84,metalness:.16,flatShading:!0}),c=t-n*.5,l=n/24,u=new Set([4,5,12,18]),d=[];for(let t=0;t<24;t++){let n=(c+t*l+(c+(t+1)*l))*.5,d=r*l*1.06,f=u.has(t)?2.2:5.4,p=new Y(new X(d,f,1.55),t%2==0?a:o);if(p.position.set(Math.sin(n)*26.1,i+f*.5,Math.cos(n)*26.1),p.rotation.y=n,e.add(p),!u.has(t)){let t=new Y(new X(d*.45,1,1.75),s);t.position.set(Math.sin(n)*26.1,i+f+.5,Math.cos(n)*26.1),t.rotation.y=n,e.add(t)}if(t===0||t===12||t===23){let t=new Y(new Qa(1.75,2.05,8.2,8),o);t.position.set(Math.sin(n)*26.1,-2.6000000000000005,Math.cos(n)*26.1),e.add(t)}}for(let t=0;t<=24;t++){let n=c+t*l,f=r+Math.sin(t*2.3)*.65,p=Math.sin(n)*f,m=Math.cos(n)*f,h=Math.sin(t/24*Math.PI),g=u.has(t),_=g?1:Math.max(2,Math.round((4+t*3%4)*(.45+.55*h)));for(let r=0;r<_;r++){if(!g&&r>1&&r<_-1&&(t*7+r*13)%6==0)continue;let c=2.1+(t+r)%3*.45,l=1.25+(r*3+t)%2*.25,u=1.65+r%2*.35,p=(t+r)%4==0?s:r%2==0?a:o,m=new Y(new X(c,l,u),p),h=n+(r%2==0?.012:-.012);m.position.set(Math.sin(h)*f,i+r*1.32+l*.5,Math.cos(h)*f),m.rotation.y=h+Math.sin(t+r)*.06,m.rotation.z=Math.cos(t*1.7+r)*.045,e.add(m),(r===_-1||g)&&d.push(m.position.clone())}if(t%2==0){let r=new Y(new to(.45+t%3*.22,0),o);r.position.set(p+Math.cos(n)*1.35,-6.3500000000000005,m-Math.sin(n)*1.35),r.rotation.set(t*.7,t*1.1,t*.4),e.add(r)}}let f=new ys(.18,0),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e),r=p.getZ(e),i=Math.sin(e*91.73+t*17.1+n*31.7)*43758.5,a=.48+(i-Math.floor(i))*1.05,o=(Math.abs(n)/.18)**1.7;p.setXYZ(e,t*a,n*a*(1+o*1.45),r*a)}f.computeVertexNormals();let m=new Pa(f,new Q({color:5658985,roughness:.92,metalness:.06,flatShading:!0}),160);m.instanceMatrix.setUsage(Ft);let h=[];for(let e=0;e<160;e++){let t=d[e%d.length]||new U(0,-4.7,-25.5),n=e*19%100/100-.5,r=e*37%100/100-.5,i=t.x+n*1.8,a=t.y-.2,o=t.z+r*1.8,s=e*29%100/100*15,c=n*.55,l=r*.55,u=7.5;h.push({spawnX:i,spawnY:a,spawnZ:o,x:i+c*s,y:a-s,z:o+l*s,vx:c,vz:l,vy:Math.sqrt(2*u*s),gravity:u,rx:e*.6,ry:e*.9,rz:e*.3,rSpdX:(e%2==0?1:-1)*(1.8+e%5*.6),rSpdY:(e%3==0?-1:1)*(2.1+e%4*.5),scale:.45+e*13%10*.14,stretchX:.62+e*7%8*.12,stretchY:1.15+e*11%9*.19,stretchZ:.58+e*5%7*.14})}e.add(m);let g=new Vr;return{group:e,update(e){for(let t=0;t<h.length;t++){let n=h[t];n.vy+=n.gravity*e,n.x+=n.vx*e,n.y-=n.vy*e,n.z+=n.vz*e,n.rx+=n.rSpdX*e,n.ry+=n.rSpdY*e,n.spawnY-n.y>15&&(n.x=n.spawnX,n.y=n.spawnY,n.z=n.spawnZ,n.vy=.25+t%7*.12);let r=(n.spawnY-n.y)/15,i=r>.8?Math.max(.02,(1-r)/.2):1;g.position.set(n.x,n.y,n.z),g.rotation.set(n.rx,n.ry,n.rz),g.scale.set(n.scale*n.stretchX*i,n.scale*n.stretchY*i,n.scale*n.stretchZ*i),g.updateMatrix(),m.setMatrixAt(t,g.matrix)}m.instanceMatrix.needsUpdate=!0}}}let et=$e();V.add(et.group);function tt(){let e=new Z,t=.34,n=-8.2,r=-6.8,i=2.21,a=-1.4,o=-34*Math.PI/180,s=214*Math.PI/180,c=e=>25.3+.8*Math.sin(e),l=e=>{let t=Math.cos(e*4)*3.2,n=Math.sin(e*7+.7)*2.1,r=Math.cos(e*13-1.1)*.95,i=Math.sin(e*29.3+5.1)*43758.5453,a=Math.floor((i-Math.floor(i)-.5)*5)/5*1.8;return t+n+r+a},u=90210,d=()=>{u|=0,u=u+1831565813|0;let e=Math.imul(u^u>>>15,1|u);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},f=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},p=5e3,m=[],h=[],g=0,_=null;for(let e=0;e<=p;e++){let t=o+(s-o)*(e/p),n=c(t),r=Math.cos(t)*n,i=Math.sin(t)*n;_&&(g+=Math.hypot(r-_.x,i-_.z)),_={x:r,z:i},m.push(t),h.push(g)}let v=g,y=e=>{let t=0,n=p;for(;n-t>1;){let r=t+n>>1;h[r]<=e?t=r:n=r}let r=(e-h[t])/Math.max(1e-6,h[n]-h[t]);return m[t]+(m[n]-m[t])*r},b=(()=>{let e=0,t=Math.PI/2;for(;m[e]<t&&e<p;)e++;return h[e]})(),x=-Math.floor(b/t),S=Math.floor((v-b)/t),C=S-x+1,w=(e,t)=>(e-x)*63+t,T=new Uint32Array(C*63),E=new Float32Array(C*63),D=new Int32Array(C*63).fill(-1),O=new Uint8Array(C*63),k=(e,t)=>{let n=Math.min(255,Math.round((e>>16&255)*t)),r=Math.min(255,Math.round((e>>8&255)*t)),i=Math.min(255,Math.round((e&255)*t));return n<<16|r<<8|i},A=(e,t,n)=>{let r=Math.round((e>>16&255)*(1-n)+(t>>16&255)*n),i=Math.round((e>>8&255)*(1-n)+(t>>8&255)*n),a=Math.round((e&255)*(1-n)+(t&255)*n);return r<<16|i<<8|a},j={stone:[527119,856599,1251872,1778731,2371382,3095362,3885134,4872285,5925481],mortar:329482,moss:[2046519,2574143,3102026]},M=e=>e<.5?A(1002072,3122875,e/.5):A(3122875,14220287,(e-.5)/.5),N=e=>Math.max(0,Math.min(j.stone.length-1,e));for(let e=x;e<=S;e++)for(let t=0;t<63;t++){let n=w(e,t);T[n]=j.stone[2+(f(e,t)*3|0)],E[n]=f(t,e)*.05}let ee=(e,t)=>e>=x&&e<=S&&t>=0&&t<63,te=(e,t,n,r,i)=>{if(!ee(e,t))return;let a=w(e,t);T[a]=n,r!==void 0&&(E[a]=r),D[a]=i===void 0?-1:i},ne=5;for(;ne<61;){let e=Math.min(63-ne,4+Math.floor(d()*5)),t=x-Math.floor(d()*8);for(;t<=S;){let n=7+Math.floor(d()*9),r=Math.max(x,t),i=Math.min(S+1,t+n);if(t+=n,i<=r)continue;let a=ne/63,o=N(Math.round(2+a*3.2+(d()-.5)*3)),s=d(),c=s<.28?.22+d()*.3:s<.5?-.08:.06,l=d()<.12;for(let t=r;t<i;t++)for(let n=ne;n<ne+e;n++){let a=t===r,s=t===i-1,u=n===ne,d=n===ne+e-1;if(u||s){te(t,n,j.mortar,-.14);continue}let p=o,m=f(t*1.7,n*2.3);m>.8?p+=1:m<.18&&--p,(d||a)&&(p+=1),(n===ne+1||t===i-2)&&--p;let h=j.stone[N(p)];l&&n<ne+e*.55&&f(t*3.1,n*1.3)>.6&&(h=j.moss[f(n,t)*3|0]),te(t,n,h,c+f(t,n)*.05)}}ne+=e}for(let e=0;e<Math.floor(C/14);e++){let e=x+Math.floor(d()*C),t=3+Math.floor(d()*4),n=6+Math.floor(d()*23),r=20+Math.floor(d()*40),i=d()<.6,a=i?1.2:.78;for(let o=e;o<e+t;o++)for(let e=n;e<Math.min(60,n+r);e++){if(!ee(o,e))continue;let t=w(o,e);T[t]!==j.mortar&&(T[t]=k(T[t],a),E[t]+=i?.28+f(o,e)*.08:-.1)}}for(let e=x;e<=S;e++){for(let t=0;t<4;t++)te(e,t,j.stone[3+((e>>2)+t&1)],.34);te(e,4,j.stone[6],.22)}for(let e=x;e<=S;e++){let t=((e-x)%44+44)%44,n=e-x<6||S-e<6;if(t>=0&&t<5||n)for(let r=5;r<63;r++){let i=r%9==0,a=(t===1||t===2||t===3)&&!n?j.stone[7]:j.stone[6];te(e,r,i?j.stone[2]:k(a,.92+f(e,r)*.16),i?.95:.65)}}for(let e=0;e<5;e++){let e=x+20+Math.floor(d()*(C-40)),t=55-Math.floor(d()*20),n=14+Math.floor(d()*22);for(let r=0;r<n;r++)ee(e,t)&&T[w(e,t)]!==j.stone[7]&&te(e,t,j.stone[1],-.1,4174532),--t,d()<.3&&(e+=d()<.5?1:-1)}let P=new Int32Array(C),F=3;for(let e=0;e<C;e++)d()<.35&&(F+=d()<.5?1:-1),F=Math.max(0,Math.min(7,F)),P[e]=63-F;for(let e=x;e<=S;e++){let t=P[e-x];for(let n=t;n<63;n++)O[w(e,n)]=1;t-1>=0&&te(e,t-1,(e+t)%4<2?j.stone[6]:j.stone[3],.4)}let re=[2897725,3556170,2436660,4477528,1910315];for(let e=x;e<=S;e++){let o=e*t;if(!(Math.abs(o)>4.7))for(let s=0;s<63;s++){let c=n+(s+.5)*t,l=w(e,s);if(c>2.7)continue;let u=Math.hypot(o,c-a),d=Math.abs(o)<=i&&c>=r&&c<=a,p=c>a&&u<=i;if(d){O[l]=1;continue}if(p){let e=Math.max(0,1-u/i);T[l]=k(666163,.5+e),E[l]=-.28,D[l]=e>.04?M(e):-1;continue}let m=Math.abs(o)<=3.2&&c<=a&&c>=-7.2,h=c>a&&u<=3.2,g=Math.floor(s/2),_=g%2*1.5,v=Math.floor((e+_)/3),y=((e+_)%3+3)%3<1||s%2==1&&!1,b=re[f(v,g)*re.length|0];f(v*2,g*5)>.88&&(b=2969415),h&&(b=Math.floor(Math.atan2(c-a,o)/(Math.PI/9))%2==0?5662315:4148562),y&&(b=527375);let x=m||h?.85:.5;T[l]=b,E[l]=y?x-.1:x+f(e,s)*.1,D[l]=-1,O[l]=0,Math.abs(o)>3.2&&Math.abs(c- -.19999999999999996)<t&&(T[l]=6715260,E[l]=1.15)}}for(let e=-1;e<=0;e++)for(let t=0;t<2;t++){let n=e,r=28+t;if(ee(n,r)){let e=w(n,r);T[e]=666163,E[e]=1,D[e]=12580607,O[e]=0}}let I=0,ie=0;for(let e=0;e<T.length;e++)O[e]||(I++,D[e]>=0&&ie++);let ae=new X(1,1,1),L=new Q({color:16777215,roughness:.92,metalness:.04,emissive:263946}),oe=new Pa(ae,L,I),se=new J({color:16777215}),ce=new Pa(ae,se,Math.max(1,ie)),le=new hr,ue=new fn,R=new U,de=new U,fe=new U(0,1,0),pe=new q,z=0,me=0;for(let e=x;e<=S;e++){let r=y(b+e*t),i=.002,a=e=>{let t=Math.min(1,Math.abs(e-Math.PI/2)/.28),n=c(e)+l(e)*(.15+.85*t);return{x:Math.cos(e)*n,z:Math.sin(e)*n}},o=a(r-i),s=a(r+i),u=a(r),d=s.x-o.x,f=s.z-o.z,p=Math.hypot(d,f)||1,m=f/p,h=-d/p,g=Math.atan2(m,h);ue.setFromAxisAngle(fe,g);let _=u.x,v=u.z;for(let r=0;r<63;r++){let i=w(e,r);if(O[i])continue;let a=E[i],o=1+a,s=a/2;de.set(_+m*s,n+(r+.5)*t,v+h*s),R.set(t*1.1,t*1.02,o),le.compose(de,ue,R),oe.setMatrixAt(z,le),pe.setHex(T[i]),oe.setColorAt(z,pe),z++,D[i]>=0&&(de.set(_+m*(a+1/2+.03),n+(r+.5)*t,v+h*(a+1/2+.03)),R.set(t*.7,t*.7,.08),le.compose(de,ue,R),ce.setMatrixAt(me,le),pe.setHex(D[i]),ce.setColorAt(me,pe),me++)}}oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),ce.count=me,ce.instanceMatrix.needsUpdate=!0,ce.instanceColor&&(ce.instanceColor.needsUpdate=!0),oe.frustumCulled=!1,ce.frustumCulled=!1,e.add(oe,ce);let B=l(y(b))*.25,he=c(Math.PI/2)+B,ge=i/7,_e=5.4/16;function ve(t){let n=new Z;n.position.set(t*i,r,he-.12);let a=[],o=[],s=5.4;for(let e=0;e<7;e++)for(let t=0;t<16;t++){let n=e===6||e===0||t===15||t===0,r=(i-(e+.5)*ge)/i,c=((t+.5)*_e-s*.5)/(s*.5),l=Math.hypot(r,c),u=856855,d=.04,f=-1;if(t<3)u=(e+t)%4<2?1778731:988442,d=.12;else if(n)u=[3095362,3885134,2371382][(e+t)%3],d=.16;else if(t%5==2)u=1383458,d=.1;else if(l<.72){let e=1-l/.72;u=k(997956,.4+e*1.4),e>.06&&(f=M(e))}else Math.floor((Math.atan2(c,r)+Math.PI)/(Math.PI/14))%2==0&&l<.95?(u=461068,d=.2):l<.78&&(u=993841,f=2789283);a.push({a:e,b:t,c:u,r:d}),f>=0&&o.push({a:e,b:t,c:f})}let c=new Pa(ae,L,a.length),l=new Vr;a.forEach((e,n)=>{l.position.set(-t*(e.a+.5)*ge,(e.b+.5)*_e,e.r/2-.05),l.scale.set(ge*1.04,_e*1.04,.3+e.r),l.updateMatrix(),c.setMatrixAt(n,l.matrix),c.setColorAt(n,pe.setHex(e.c))}),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0,c.frustumCulled=!1,n.add(c);let u=new Pa(ae,se,o.length);return o.forEach((e,n)=>{l.position.set(-t*(e.a+.5)*ge,(e.b+.5)*_e,.3),l.scale.set(ge*.7,_e*.7,.06),l.updateMatrix(),u.setMatrixAt(n,l.matrix),u.setColorAt(n,pe.setHex(e.c))}),u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0,u.frustumCulled=!1,n.add(u),e.add(n),n}let ye=ve(-1),be=ve(1),xe=[],Se=new Q({color:2304548,roughness:.8,metalness:.3});[-1,1].forEach((t,n)=>{let r=new Z;r.position.set(t*3.9,.10000000000000009,he+1.55);let i=new Y(new X(.9,.4,.9),Se);i.position.y=0;let a=new Y(new X(.46,.5,.46),new J({color:3127241}));a.position.y=.42;let o=new Y(new X(.28,.42,.28),new J({color:12580607}));o.position.y=.78;let s=Ke(5230816,3.4,.55);s.position.y=.6,r.add(i,a,o,s),e.add(r),xe.push({f1:a,f2:o,halo:s,phase:n*1.7})});let Ce=Ke(7332080,11,.32);Ce.position.set(0,-3.4,he+.55),e.add(Ce),new U(0,-3.2,he+.14);let we=new Wi({uniforms:{uTime:{value:0},uK:{value:0}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`
          attribute vec3 aDir;
          attribute vec3 aMeta;            // x = along (0..1), y = side (-1/1), z = seed
          uniform float uK;
          varying float vT;
          varying float vSide;
          varying float vSeed;
          void main() {
            float t = aMeta.x;
            float seed = aMeta.z;
            float len = 12.0 + seed * 12.0;
            vec3 p = position + aDir * t * len * (0.3 + 0.7 * uK);
            vec3 wp = (modelMatrix * vec4(p, 1.0)).xyz;
            vec3 dW = normalize(mat3(modelMatrix) * aDir);
            vec3 side = normalize(cross(dW, cameraPosition - wp) + vec3(0.0001));
            float w = mix(0.05, 0.16 + seed * 0.22, pow(t, 0.85));
            wp += side * aMeta.y * w * (0.45 + 0.55 * uK);
            vT = t; vSide = aMeta.y; vSeed = seed;
            gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uK;
          varying float vT;
          varying float vSide;
          varying float vSeed;
          void main() {
            float prof = pow(1.0 - smoothstep(0.0, 1.0, abs(vSide)), 1.6);
            float fade = pow(1.0 - vT, 1.4) * smoothstep(0.0, 0.06, vT);
            float flow = fract(vT * 3.0 - uTime * (0.9 + vSeed * 0.8) + vSeed * 5.0);
            float pulse = 0.55 + 0.45 * smoothstep(0.0, 0.5, flow) * (1.0 - smoothstep(0.5, 1.0, flow));
            float a = prof * fade * pulse * uK * (0.45 + 0.55 * vSeed);
            if (a < 0.004) discard;
            vec3 col = mix(vec3(0.25, 0.85, 1.0), vec3(0.9, 1.0, 1.0), prof * prof * 0.8 + (1.0 - vT) * 0.3);
            gl_FragColor = vec4(col * 1.1, a * 0.6);
          }
        `}),Te=(()=>{let t=[];for(let e=0;e<8;e++){let n=-6.45+e/7*4.9;t.push({o:[-2.21,n],d:[-.22,0]}),t.push({o:[i,n],d:[.22,0]})}for(let e=0;e<5;e++){let n=-1.91+e/4*(2*i-.6);t.push({o:[n,a],d:[n*.07,.2]})}let n=[],r=[],o=[],s=[];t.forEach((e,t)=>{let i=Math.abs(Math.sin(t*12.9898)*43758.5453%1),a=new U(e.d[0]+(i-.5)*.08,e.d[1]+(i-.5)*.06,1).normalize(),c=t*4;[[0,-1],[0,1],[1,-1],[1,1]].forEach(([t,s])=>{n.push(e.o[0],e.o[1],he+.14),r.push(a.x,a.y,a.z),o.push(t,s,i)}),s.push(c,c+1,c+2,c+1,c+3,c+2)});let c=new Ci;c.setAttribute(`position`,new hi(n,3)),c.setAttribute(`aDir`,new hi(r,3)),c.setAttribute(`aMeta`,new hi(o,3)),c.setIndex(s);let l=new Y(c,we);return l.frustumCulled=!1,l.renderOrder=6,l.visible=!1,e.add(l),l})(),Ee=new U(0,-3,he+.3),De=0,Oe=new U,ke=e=>(e=Math.min(1,Math.max(0,e)),e*e*(3-2*e)),Ae=new Y(new X(6.8,7.5,3.2),new J({visible:!1}));return Ae.position.set(0,-3.2,he+.4),e.add(Ae),{group:e,doorZ:he,doorCenter:Ee,hitBox:Ae,update(e,t,n,r=!1){let i=0;if(n){Oe.copy(n),V.worldToLocal(Oe);let e=Oe.distanceTo(Ee);i=ke((44-e)/20)}else r&&(i=.45);let a=r?9:6.5;De+=(i-De)*(1-Math.exp(-t*a));let o=De*1.75;ye.rotation.y=o,be.rotation.y=-o;let s=.78+.22*Math.sin(e*2.3);se.color.setScalar(s),Ce.material.opacity=(.22+.14*De)*(.85+.15*Math.sin(e*2.3)),xe.forEach(t=>{let n=.8+.25*Math.sin(e*9+t.phase)+.12*Math.sin(e*17+t.phase*2);t.f1.scale.set(1,n,1),t.f2.scale.set(1,n*1.2,1),t.halo.material.opacity=.42+.18*n});let c=ke(De/.4)*(1-.4*ke((De-.6)/.4)),l=c>.01;Te.visible=l,l&&(we.uniforms.uTime.value=e,we.uniforms.uK.value=c)},get openAmount(){return De}}}let nt=tt();V.add(nt.group);let rt=!1,it=new Z;it.position.set(0,qe(0,7.5/Oe)+.3,7.5),it.rotation.x=-.05,Ve(1,7.6,10.6,2.8,99,!0),V.add(it);function at(){let e=document.createElement(`canvas`);e.width=340,e.height=84;let t=Kg(e);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textBaseline=`middle`,[{ch:`U`,x:20,y:46,size:60,rot:-.11},{ch:`I`,x:64,y:40,size:66,rot:.07},{ch:`U`,x:92,y:47,size:58,rot:-.06},{ch:`X`,x:138,y:42,size:68,rot:.09},{ch:`L`,x:198,y:44,size:64,rot:-.08},{ch:`a`,x:240,y:50,size:54,rot:.11},{ch:`b`,x:278,y:43,size:60,rot:-.07}].forEach(e=>{t.save(),t.translate(e.x,e.y),t.rotate(e.rot),t.font=`900 ${e.size}px Georgia, serif`,t.fillText(e.ch,0,0),t.restore()});let n=t.getImageData(0,0,e.width,e.height).data,r=[],i=[],a=.125;for(let t=0;t<e.height;t+=2)for(let o=0;o<e.width;o+=2)if(n[(t*e.width+o)*4]>110){let s=(o-e.width/2)*a,c=(e.height-t)*a,l=2+(o+t)%3;for(let e=0;e<l;e++){let n=Math.sin(o*.35+t*.25)*.16;r.push(new U(s,c,(e-2)*.24+n))}t>4&&n[((t-2)*e.width+o)*4]<80&&i.push(new U(s,c+.18,.15))}let o=new X(.24,.24,1.45),s=new Q({color:9338526,emissive:1905705,roughness:.65,metalness:.25});ae(s,62463,.12);let c=new Pa(o,s,r.length),l=new Vr;r.forEach((e,t)=>{l.position.copy(e),l.updateMatrix(),c.setMatrixAt(t,l.matrix)}),it.add(c);let u=new Q({color:4576828,emissive:931851,roughness:.6});ae(u,3800852,.12);let d=new Pa(new X(.23,.18,.27),u,i.length);i.forEach((e,t)=>{l.position.copy(e),l.updateMatrix(),d.setMatrixAt(t,l.matrix)}),it.add(d);let f=new Q({color:12740351,emissive:8792547,emissiveIntensity:.95});se(f,{pixelSize:.16,creviceColor:`#0a3a52`,highlightColor:`#e6fcff`,mossBias:0,contrast:.24,posterizeSteps:4}),[[-16.5,1.4,.9,1.8],[-5,7.6,.3,1.2],[7,7.2,-.3,1.3],[16.8,1.8,.8,1.9]].forEach(([e,t,n,r])=>{let i=new Y(new xs(.8*r,0),f);i.scale.set(.68,2,.68),i.position.set(e,t,n),i.rotation.set(.2,e*.25,e>0?-.35:.35),it.add(i)});let p=new Q({color:5518886,roughness:.82}),m=new Q({color:15788287,emissive:3677273});for(let e=0;e<20;e++){let t=e/19,n=-17.5+t*35,r=3.6+Math.sin(t*Math.PI*2.6)*2.9,i=Math.cos(t*Math.PI*3.2)*1.2,a=new Y(new X(2.4,.38,.38),p);a.position.set(n,r,i),a.rotation.z=Math.cos(t*Math.PI*2.6)*.55,it.add(a);let o=new Y(new $a(.22,1.1,4),m);o.position.set(n,r+(e%2==0?.62:-.62),i+.18),o.rotation.z=e%2==0?-.3:2.8,it.add(o)}let h=new Z;h.position.set(-2.1,2.3,1.15),h.scale.setScalar(1.35);let g=new Q({color:16117734,roughness:.45}),_=new J({color:16719446}),v=new Y(new X(1.15,.95,.85),g),y=new Y(new X(.75,.42,.72),g);y.position.set(0,-.55,.05);let b=new Y(new X(.26,.26,.15),_);b.position.set(-.26,-.05,.4);let x=b.clone();x.position.x=.26,h.add(v,y,b,x),h.rotation.set(.1,.15,-.18),it.add(h);let S=new Z;S.position.set(9.5,4.6,.4),S.rotation.z=-.52,S.scale.setScalar(1.35);let C=new Y(new X(.32,13,.32),new Q({color:7029030,roughness:.7}));S.add(C);let w=new Q({color:15137023,emissive:16726891,emissiveIntensity:.45,metalness:.75,roughness:.2}),T=new J({color:62463});for(let e=0;e<10;e++){let t=-e*.64-.3,n=5.8-(e*.25)**2*1.18,r=.78,i=Math.max(.22,.9-e*.065),a=new Y(new X(r,i,.16),w);a.position.set(t,n,0),a.rotation.z=e*.08,S.add(a);let o=new Y(new X(r,.1,.2),T);o.position.set(t,n-i*.5,0),o.rotation.z=e*.08,S.add(o)}it.add(S)}at();let ot=new Z;ot.position.set(0,-6.55,0),V.add(ot);let st=[],ct=[],lt=new Q({color:5587311,emissive:2363460,metalness:.45,roughness:.35}),ut=[new J({color:62463}),new J({color:16726891}),new J({color:16766208})];[[-22.5,-6.8,3.5],[-8,-6.8,13.5],[8.2,-6.8,13],[22.5,-6.8,3.5],[-7,-6.8,-19.5],[7,-6.8,-19.5]].forEach(([e,t,n],r)=>{let i=new Z;i.position.set(e,t,n);let a=new Y(new Qa(.72,1,.55,6),lt),o=new Y(new X(.48,2.2,.48),lt);o.position.y=1.25;let s=new Y(new xs(.42,0),ut[r%ut.length]);s.position.y=2.65,s.rotation.z=Math.PI/4,i.add(a,o,s),ot.add(i),ct.push({group:i,rune:s,phase:r*1.13})});function dt(e,t,n,r){let i=new Z,a=De(r),o=new Y(new Qa(e,e,n,28),a);o.rotation.x=Math.PI/2,i.add(o);for(let r=0;r<t;r++){let o=r/t*Math.PI*2,s=new Y(new X(e*.24,e*.33,n*1.04),a);s.position.set(Math.cos(o)*(e+e*.105),Math.sin(o)*(e+e*.105),0),s.rotation.z=o+Math.PI/2,i.add(s)}let s=new Y(new Qa(e*.25,e*.25,n*1.24,16),De(`#eef3f8`));return s.rotation.x=Math.PI/2,i.add(s),i}function ft(e=1){let t=new Z,n=new Y(new X(.24,6.8,.24),new Q({color:8004918,metalness:.45,roughness:.45}));t.add(n);let r=new Q({color:15661311,emissive:16726891,emissiveIntensity:.5,metalness:.8,roughness:.15});for(let e=0;e<9;e++){let n=new Y(new X(.58,Math.max(.18,.58-e*.04),.13),r);n.position.set(-e*.44-.2,3.2-(e*.23)**2*.72,0),n.rotation.z=e*.08,t.add(n)}return t.scale.setScalar(e),t}function pt(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=Kg(e);t.fillStyle=`#243054`,t.fillRect(0,0,128,128);for(let e=0;e<128;e+=16)t.fillStyle=e/16%2==0?`#00f3ff`:`#ffd500`,t.fillRect(8,e+2,112,6);let n=new Ya(e);n.wrapS=me,n.wrapT=me,n.repeat.set(1,7),n.magFilter=ge,n.minFilter=ge;let r=new Q({map:n,emissive:863055,roughness:.38});[[-19.5,-2,1],[-11.5,-2,-1],[19.5,-2,-1]].forEach(([e,t,i])=>{let a=new Y(new X(3.2,.24,15),r);a.position.set(e,.12,t),ot.add(a),st.push({type:`conveyor`,tex:n,dir:i})}),[{x:-21.5,y:6.2,z:-9.5,r:2.6,t:12,tint:`#d8dee6`,spd:.8},{x:-18,y:8.2,z:-10,r:1.7,t:8,tint:`#9aa5b4`,spd:-1.25},{x:21.5,y:6.2,z:-9.5,r:2.6,t:12,tint:`#bfc7d1`,spd:-.85},{x:19,y:8.2,z:-10,r:1.7,t:8,tint:`#8b95a5`,spd:1.3}].forEach(e=>{let t=dt(e.r,e.t,.48,e.tint);t.position.set(e.x,e.y,e.z),ot.add(t),st.push({type:`gear`,mesh:t,speed:e.spd})});let i=new Z;i.position.set(14.5,4.4,-8.5);let a=new Y(new Os(3.1,.24,10,32),new Q({color:12999935,emissive:8788454,emissiveIntensity:.95})),o=new Y(new Os(2.2,.18,10,28),new Q({color:16726891,emissive:16711744,emissiveIntensity:1})),s=new Y(new Za(2.05,32),new J({color:3871354,transparent:!0,opacity:.75,side:2}));i.add(a,o,s),ot.add(i),st.push({type:`portal`,outer:a,inner:o,disc:s});let c=new J({color:16234751,transparent:!0,opacity:.92});[10.5,19.5].forEach((e,t)=>{let n=new Z;n.position.set(e,0,-5.5);for(let e=0;e<9;e++){let r=Math.sin(e*2.4+t)*.35,i=new Y(new X(.24,1.05,.24),c);i.position.set(r,.5+e*.95,0),n.add(i)}ot.add(n),st.push({type:`lightning`,mesh:n,phase:t*2.2})});let l=new J({color:16754202}),u=new J({color:16774855});for(let e=0;e<6;e++){let t=new Z;t.add(new Y(new X(.65,.65,.65),l)),t.add(new Y(new X(.35,.35,.72),u)),ot.add(t),st.push({type:`fireball`,mesh:t,angle:e/6*Math.PI*2,radius:10.5+e%2*3.5,yBase:2.2+e%3*1.4})}[{x:6.5,y:6.2,z:-15.5,s:1.05,phase:Math.PI}].forEach(e=>{let t=ft(e.s);t.position.set(e.x,e.y,e.z),ot.add(t),st.push({type:`scythe`,mesh:t,baseX:e.x,baseY:e.y,phase:e.phase})})}pt();let mt=[[-24.8,.55,22.6],[-30.5,1.35,21.5],[-36.5,-.45,19.9],[-42.8,.65,18.1],[-49.2,-1.25,16.2],[-56.5,-1.55,14.3]],ht=[5,6,12,18,19,24],gt=e=>Math.sin(e*Math.PI*3)*.42+Math.cos(e*Math.PI*5)*.18,_t=()=>new uo(mt.map(e=>new U(e[0],e[1],e[2])),!1,`centripetal`);function vt(e=3,t=.965,n=150){let r=.38,i=_t(),a=[];for(let e=0;e<30;e++)ht.includes(e)||a.push(e);let o=[],s=i.getPointAt(0),c=i.getTangentAt(0).normalize(),l=s.y+gt(0)+r;for(let t=0;t<4;t++){let n=e*(1-t/4);o.push({x:s.x-c.x*n,y:l,z:s.z-c.z*n,gap:0})}for(let e=0;e<=n;e++){let s=t*e/n,c=i.getPointAt(s),l=s*29,u=1/0;for(let e of a)u=Math.min(u,Math.abs(l-e));let d=dn.clamp((u-.55)/.55,0,1);o.push({x:c.x,y:c.y+gt(s)+r,z:c.z,gap:d*d*(3-2*d)})}return o}function yt(){let e=(e,t)=>{let n=Math.sin(e*23.17+t*53.91)*43758.5453;return n-Math.floor(n)},t=new U(0,1,0),n=De(`#a99a83`);n.color.set(`#8f7d65`),n.emissive.set(`#1b140d`);let r=new Q({color:9269320,emissive:1839624,metalness:.72,roughness:.58,flatShading:!0});se(r,{pixelSize:.14,creviceColor:`#21170e`,highlightColor:`#c8ad82`,mossBias:0,contrast:.22});let i=new Q({color:3156e3,emissive:591621,metalness:.48,roughness:.72,flatShading:!0});se(i,{pixelSize:.2,creviceColor:`#120d09`,highlightColor:`#75614c`,mossBias:0,contrast:.22});let a=new Q({color:1644051,emissive:328707,metalness:.62,roughness:.68,flatShading:!0});se(a,{pixelSize:.16,creviceColor:`#090705`,highlightColor:`#5d4a38`,mossBias:0,contrast:.22});let o=new J({color:8416080}),s=new J({color:9597007}),c=new J({color:11967088}),l=new J({color:5849908});function u(e,t,n,r,i){let a=new Mo,o=Math.PI*2/t,s=e*1.2;for(let n=0;n<t;n++){let t=n*o;[[e,t-o*.28],[s,t-o*.16],[s,t+o*.16],[e,t+o*.28]].forEach(([e,t],r)=>{let i=Math.cos(t)*e,o=Math.sin(t)*e;n===0&&r===0?a.moveTo(i,o):a.lineTo(i,o)})}a.closePath();let c=new jo;c.absarc(0,0,e*r,0,Math.PI*2,!0),a.holes.push(c);for(let t=0;t<i;t++){let n=t/i*Math.PI*2+.14,r=(t+1)/i*Math.PI*2-.14,o=new jo;o.absarc(0,0,e*.78,n,r,!1),o.absarc(0,0,e*.4,r,n,!0),o.closePath(),a.holes.push(o)}let l=new gs(a,{depth:n,bevelEnabled:!1,curveSegments:6});return l.translate(0,0,-n/2),l}let d=new Map,f=(e,t,n,r,i=0,a=.2)=>{let o=`${e}|${t}|${n}|${i}|${a}`,s=d.get(o);return s||(s=u(e,t,n,a,i),d.set(o,s)),new Y(s,r)},p=(e,t,n,r,i,a=110)=>{let o=[];for(let r=0;r<=a;r++){let i=r/a,s=i*n*Math.PI*2,c=e+(t-e)*i;o.push(new U(Math.cos(s)*c,Math.sin(s)*c,0))}return new Y(new ks(new uo(o),a,r,4,!1),i)},m=(e,t,n,r)=>new Y(new X(e,t,n),r);function h(e,t){let a=new Z,u=new Y(new Qa(e,e,.55,40),i);u.rotation.x=Math.PI/2,a.add(u);let d=new Y(new Os(e,e*.075,6,56),r);a.add(d);let h=new Y(new Cs(e*.9,e*.925,72),o);h.position.z=.29,a.add(h);let g=new Pa(new X(e*.022,e*.06,.06),c,48),_=new Vr;for(let t=0;t<48;t++){let n=t/48*Math.PI*2,r=t%4==0;_.position.set(Math.cos(n)*e*.84,Math.sin(n)*e*.84,.3),_.rotation.set(0,0,n+Math.PI/2),_.scale.set(r?1.8:1,r?1.6:1,1),_.updateMatrix(),g.setMatrixAt(t,_.matrix)}a.add(g);let v=[{r:.34,t:20,win:5,p:[-.36,.2],mat:r},{r:.24,t:15,win:4,ang:-.45,mat:n},{r:.18,t:12,win:3,ang:.35,mat:r},{r:.15,t:10,win:0,ang:-1.9,mat:n},{r:.12,t:15,win:0,ang:-2.6,mat:r,escape:!0}],y=[],b=null;v.forEach((t,n)=>{let r=new H;if(n===0)r.set(t.p[0],t.p[1]);else{let e=1.1*(b.r+t.r);r.set(b.pos.x+Math.cos(t.ang)*e,b.pos.y+Math.sin(t.ang)*e)}let i=f(t.r*e,t.t,.24,t.mat,t.win,.2);i.position.set(r.x*e,r.y*e,.42),a.add(i);let o=new Y(new Qa(e*.035,e*.035,.2,8),l);o.rotation.x=Math.PI/2,o.position.set(r.x*e,r.y*e,.62),a.add(o);let s={mesh:i,r:t.r,t:t.t,pos:r,escape:!!t.escape,phase0:n%2?Math.PI/t.t:0,omega:n===0?.32:-b.omega*b.t/t.t};y.push(s),b=s});let x=p(e*.05,e*.27,3.5,e*.013,r);x.position.z=.16,y[0].mesh.add(x);let S=f(.28*e,24,.2,n,6,.16);S.position.set(.203*e,.585*e,.3),a.add(S),y.push({mesh:S,r:.28,t:24,pos:new H(.2,.58),phase0:.1,omega:-y[0].omega*20/24});let C=new Z;C.position.set(-.2*e,-.5*e,.5),C.add(new Y(new Os(.2*e,.028*e,5,28),r));for(let t=0;t<3;t++){let n=m(.4*e,.03*e,.05,r);n.rotation.z=t*Math.PI/3,C.add(n)}for(let t=0;t<6;t++){let n=t/6*Math.PI*2,r=m(.05*e,.05*e,.07,c);r.position.set(Math.cos(n)*.2*e,Math.sin(n)*.2*e,.03),C.add(r)}let w=p(e*.03,e*.15,4,e*.007,o);w.position.z=.1,C.add(w),a.add(C);let T=new Z;T.position.set(.06*e,-.47*e,.5),[-1,1].forEach(t=>{let n=m(.3*e,.035*e,.06,r);n.position.set(t*.12*e,0,0),n.rotation.z=t*.35,T.add(n);let i=m(.04*e,.07*e,.08,l);i.position.set(t*.26*e,t*.05*e,0),T.add(i)}),a.add(T),[[y[0],y[1]],[y[2],y[3]]].forEach(([t,n],i)=>{let o=(n.pos.x-t.pos.x)*e,s=(n.pos.y-t.pos.y)*e,l=m(Math.hypot(o,s)+e*.3,e*.07,.14,r);l.position.set((t.pos.x+n.pos.x)/2*e,(t.pos.y+n.pos.y)/2*e,.86+i*.04),l.rotation.z=Math.atan2(s,o),a.add(l),[t,n].forEach(t=>{let n=new Y(new Qa(e*.032,e*.032,.16,6),c);n.rotation.x=Math.PI/2,n.position.set(t.pos.x*e,t.pos.y*e,.98+i*.04),a.add(n)})});for(let t=0;t<9;t++){let n=t/9*Math.PI*2+.3,r=e*(.7+t%3*.06),i=m(e*(.14+t%2*.08),e*.016,.03,t%2?s:o);i.position.set(Math.cos(n)*r,Math.sin(n)*r,.29),i.rotation.z=n+Math.PI/2,a.add(i)}let E=new Y(new Os(e*.97,e*.022,4,40,Math.PI*.55),s);return E.position.z=.3,a.add(E),{root:a,update:e=>{y.forEach(n=>{if(n.escape){let r=e*3+t,i=Math.floor(r),a=r-i,o=a<.22?1-(1-a/.22)**3:1;n.mesh.rotation.z=-(i+o)*(Math.PI*2/n.t)}else n.mesh.rotation.z=n.phase0+e*n.omega});let n=Math.sin((e*1.5+t*.5)*Math.PI*2);C.rotation.z=n*1.25,T.rotation.z=Math.tanh(n*4)*.22,E.rotation.z=e*.9}}}[{R:2.7,x:-21.6,y:2.2,z:20.3,ry:.46,rx:-.18,ph:.37}].forEach(e=>{let t=h(e.R,e.ph);t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(e.rx,e.ry,0,`YXZ`),ot.add(t.root),[-1,1].forEach(t=>{let n=m(.36,e.R*1.15,.36,a);n.position.set(e.x+t*e.R*.42,e.y*.55,e.z-1.3),n.rotation.x=.28,ot.add(n)}),Ne.push(e=>t.update(e))});{let e=new Z;ot.add(e);let t=new Q({color:3813933,emissive:591622,roughness:.9,metalness:.1,flatShading:!0}),n=new Q({color:2235675,emissive:328708,roughness:.95,metalness:.08,flatShading:!0}),r=new Q({color:5655364,emissive:920329,roughness:.84,metalness:.12,flatShading:!0}),i=new Q({color:3022871,emissive:459779,roughness:.93,metalness:.06,flatShading:!0}),a=_t(),o=new Set(ht),s=new X(3.8,.62,1.18),c=new to(.95,0),l=new X(.26,.28,2.3),u=gt,d=[{startTime:.2,duration:2.6,centerU:.35,spread:.22,amplitude:.24,freq:6.2,dir:1},{startTime:1.5,duration:2.8,centerU:.72,spread:.2,amplitude:.22,freq:6.8,dir:-1},{startTime:2.8,duration:2.4,centerU:.18,spread:.18,amplitude:.2,freq:5.8,dir:1}],f=1.1,p=17,m=()=>(p=(p*1664525+1013904223)%4294967296,p/4294967296),h=(e,t,n)=>{let r=0;for(let i=0;i<d.length;i++){let a=d[i],o=e-a.startTime;if(o<=0||o>=a.duration)continue;let s=o/a.duration,c=Math.sin(s*Math.PI)*Math.exp(-s*1.25),l=(n-a.centerU)/a.spread,u=Math.exp(-l*l*1.6),f=Math.sin(o*a.freq-(n-a.centerU)*16*a.dir+t*.35);r+=f*a.amplitude*c*u}return r},g=[];for(let d=0;d<30;d++){if(o.has(d))continue;let f=d/29,p=a.getPointAt(f),m=a.getTangentAt(f).normalize(),h=Math.atan2(m.x,m.z),_=o.has(d+1),v=o.has(d-1),y=d*1.37+Math.sin(d*2.9)*.8,b=u(f),x=_||v?-.26:0,S=p.y+b+x,C=_?.16:v?-.14:Math.cos(d*2.3)*.05,w=Math.sin(d*1.93)*.09,T=new Y(s,d%5==0?r:d%2==0?t:n);if(T.position.set(p.x-m.z*Math.sin(d*2.1)*.35,S,p.z+m.x*Math.sin(d*2.1)*.35),T.rotation.set(C,h+Math.sin(d*1.7)*.14,w),T.scale.set(.72+d*7%5*.09,.85+d*3%4*.18,.78+d*11%4*.12),e.add(T),g.push({obj:T,baseY:S,baseRotX:C,baseRotZ:w,u:f,phase:y,ampScale:1,tiltScale:.25}),d%2==0||_||v){let r=d%2==0?1:-1,i=S-.32-d%2*.18,a=d*.6,o=d*.4,s=new Y(c,d%3==0?n:t);s.position.set(T.position.x-m.z*r*(1.25+d%3*.25),i,T.position.z+m.x*r*(1.25+d%3*.25)),s.rotation.set(a,h+d*.9,o),s.scale.set(1.15,.55,.95),e.add(s),g.push({obj:s,baseY:i,baseRotX:a,baseRotZ:o,u:f,phase:y+.9,ampScale:1.25,tiltScale:.45})}if(d%4==1&&[-1.35,1.35].forEach((r,i)=>{if((d+i)%3==0)return;let a=T.position.x-m.z*r,o=T.position.z+m.x*r;for(let r=0;r<3;r++){let s=S-.72-r*.65,l=r*.25,u=(i-.5)*.2,d=new Y(c,(r+i)%2==0?t:n);d.position.set(a+(r%2==0?.18:-.18),s,o),d.rotation.set(l,h+r*.7,u),d.scale.set(.95-r*.1,.68,.88-r*.08),e.add(d),g.push({obj:d,baseY:s,baseRotX:l,baseRotZ:u,u:f,phase:y+r*.55+i,ampScale:.85-r*.15,tiltScale:.2})}}),d%7==2){let t=S-.34,n=.14,r=new Y(l,i);r.position.set(T.position.x,t,T.position.z),r.rotation.set(0,h+1.48,n),e.add(r),g.push({obj:r,baseY:t,baseRotX:0,baseRotZ:n,u:f,phase:y+1.7,ampScale:1.15,tiltScale:.5})}}let _=new Pa(new to(.55,0),n,56);_.instanceMatrix.setUsage(Ft),_.frustumCulled=!1,e.add(_);let v=Array.from({length:56},(e,t)=>{let n=t*.61803398875%1,r=a.getPointAt(n),i=a.getTangentAt(n).normalize(),o=t%2?1:-1,s=t*17%100/100*2.1;return{x:r.x-i.z*o*s,y:r.y+u(n)-.45-t*11%100/100*.9,z:r.z+i.x*o*s,vx:o*.24+(t*7%11-5)*.04,vy:-.45-t*13%10*.12,vz:(t*19%13-6)*.05,age:t*23%100/100*3,size:.14+t*29%100/100*.28,rot:t*.73,spin:(t%2?1:-1)*(.6+t%5*.2)}}),y=0,b=new Vr;Ne.push((e,t)=>{let n=Math.min(Math.max(t||.016,0),.1);if(y+=n,y>=f){let e=d.find(e=>y-e.startTime>=e.duration)??d[0];e.startTime=y,e.duration=2+m()*1.4,e.centerU=.08+m()*.84,e.spread=.16+m()*.14,e.amplitude=.18+m()*.12,e.freq=5.4+m()*2.6,e.dir=m()>.5?1:-1,f=y+1.1+m()*2}for(let e=0;e<g.length;e++){let t=g[e],n=h(y,t.phase,t.u)*t.ampScale;t.obj.position.y=t.baseY+n,t.obj.rotation.x=t.baseRotX+n*t.tiltScale*1.5,t.obj.rotation.z=t.baseRotZ+n*t.tiltScale*1.2}v.forEach((e,t)=>{if(e.age+=n,e.vy-=5.6*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.rot+=e.spin*n,e.age>3.2||e.y<-24){let n=(t*37+Math.floor(y*2.2)*13)%100/100,r=a.getPointAt(n),i=a.getTangentAt(n).normalize(),o=t%2?1:-1,s=t%5*.42;e.x=r.x-i.z*o*s,e.y=r.y+u(n)+h(y,t*.7,n)-.45,e.z=r.z+i.x*o*s,e.vx=o*(.2+t%4*.07),e.vy=-.4-t%5*.14,e.vz=(t%7-3)*.06,e.age=0}b.position.set(e.x,e.y,e.z),b.rotation.set(e.rot*.7,e.rot,e.rot*.43),b.scale.set(e.size*1.35,e.size*.75,e.size),b.updateMatrix(),_.setMatrixAt(t,b.matrix)}),_.instanceMatrix.needsUpdate=!0})}let g=18.4,_=[{r:1.4,t:14,win:4,x:-8,y:2,mat:r},{r:2.2,t:20,win:6,dy:.9,mat:n},{r:1.2,t:12,win:3,dy:-.6,mat:r},{r:1.8,t:16,win:5,dy:.5,mat:n},{r:1,t:10,win:0,dy:-.4,mat:r}],v=[],y=null;_.forEach((e,t)=>{let n,i;if(t===0)n=e.x,i=e.y;else{let t=1.1*(y.r+e.r);i=y.y+e.dy,n=y.x+Math.sqrt(Math.max(.01,t*t-e.dy*e.dy))}let c=f(e.r,e.t,.5,e.mat,e.win,.2);c.position.set(n,i,g),ot.add(c);let l=new Y(new Qa(e.r*.2,e.r*.2,1.3,10),r);l.rotation.x=Math.PI/2,l.position.set(n,i,g),ot.add(l);let u=new Y(new Cs(e.r*.44,e.r*.5,28),t%2?o:s);u.position.set(n,i,18.669999999999998),c.add(u),u.position.set(0,0,.27);let d=m(.34,i,.34,a);d.position.set(n,i/2,17.65),ot.add(d);let p={mesh:c,r:e.r,t:e.t,x:n,y:i,phase0:t%2?Math.PI/e.t:0,omega:t===0?.55:-y.omega*y.t/e.t};v.push(p),y=p}),Ne.push(e=>{v.forEach(t=>{t.mesh.rotation.z=t.phase0+e*t.omega})});let b=m(v[v.length-1].x-v[0].x+3,.4,.4,a);b.position.set((v[0].x+v[v.length-1].x)/2,.4,17.65),ot.add(b);function x(e,i,o){let s=new Z;s.position.set(e,0,22),ot.add(s);let c=1.7,u=f(1.1,12,.34,a,4,.16);u.position.set(0,c,0);let d=new Y(new Qa(.16,.16,.7,8),l);d.rotation.x=Math.PI/2,d.position.set(0,.75,.2),u.add(d),s.add(u);let p=m(1.5,.5,1.5,a);p.position.set(0,3.8,0);let h=m(1.5,.35,1.5,r);h.position.set(0,6.75,0),s.add(p,h),[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([e,t])=>{let r=m(.14,3,.14,n);r.position.set(e,5.3,t),s.add(r)});let g=m(1,.5,1,r),_=m(.2,1,.2,n),v=m(.18,1,.18,n);s.add(g,_,v);let y=3.4,b=new U,x=new U,S=new U,C=m(.5,c,.5,a);C.position.set(0,c/2,-.7),s.add(C),Ne.push(e=>{let n=e*2.2*i+o;u.rotation.z=-n,b.set(.75*Math.sin(n),c+.75*Math.cos(n),.2);let r=b.y+Math.sqrt(Math.max(.1,y*y-b.x*b.x));x.set(0,r,.2),g.position.set(0,r+.55,0),S.subVectors(x,b);let a=S.length();v.position.copy(b).addScaledVector(S,.5),v.scale.set(1,a,1),v.quaternion.setFromUnitVectors(t,S.normalize()),_.position.set(0,r+1.6,0),_.scale.set(1,2.2,1)})}x(-4.5,1,0),x(4.5,-1,Math.PI);let S=new J({color:16777215}),C=[],w=(e,t,n)=>{let r=new uo(e.map(e=>new U(e[0],e[1],e[2]))),i=new Y(new ks(r,56,.07,5,!1),new J({color:t}));ot.add(i);let a=[0,1,2].map(()=>{let e=new Y(new X(.22,.22,.22),S);return ot.add(e),e});C.push({curve:r,pulses:a,speed:n})};w([[-14.5,.2,20.5],[-11.5,.2,19.2],[-9.2,.2,18.6],[-8,1,18.4]],8416080,.16),w([[13.8,.2,19.5],[10.5,.2,19],[7.5,.2,18.6],[6,.9,18.4]],9597007,.14),w([[-4.5,.2,21.2],[-2,.2,20.2],[2,.2,20.2],[4.5,.2,21.2]],7166276,.2),w([[-12,.2,25],[-6,.2,26.3],[0,.2,26.8],[6,.2,26.3],[12,.2,25]],10585181,.1);let T=new U;Ne.push(e=>{C.forEach((t,n)=>{t.pulses.forEach((r,i)=>{t.curve.getPointAt((e*t.speed+i/3+n*.17)%1,T),r.position.copy(T),r.position.y+=.05})})});let E=new Q({color:1775142,emissive:722708,metalness:.75,roughness:.42,flatShading:!0});se(E,{pixelSize:.16,creviceColor:`#07040c`,highlightColor:`#8a6fb5`,mossBias:0,contrast:.3});let D=[new Q({color:7010047,emissive:697792,emissiveIntensity:1.1,roughness:.25,metalness:.4,flatShading:!0}),new Q({color:16740256,emissive:12589656,emissiveIntensity:1,roughness:.25,metalness:.4,flatShading:!0})],O=(t,n,r,i,a,o)=>{let s=new Z;s.position.set(t,-.05,n);for(let t=0;t<r;t++){let n=t%4==0,r=(1.4+e(t*1.3,a)*4)*i*(n?1.5:1),c=(.22+e(t*2.1,a+1)*.42)*i*(n?.4:1),l=o&&t%3==0,u=new Y(new $a(c,r,t%2?4:5),l?D[(t/3|0)%2]:E),d=e(t*3.7,a+2)*Math.PI*2,f=e(t*4.1,a+3)*1.2*i,p=(e(t*5.3,a+4)-.5)*.9,m=e(t*6.1,a+5)*Math.PI*2;u.position.set(Math.cos(d)*f,r*.5-.2,Math.sin(d)*f),u.rotation.set(Math.sin(m)*p,e(t,a)*6,-Math.cos(m)*p),s.add(u)}ot.add(s)};[[-21,25.5,7,1,1,!0],[-16,26,6,1.2,2,!1],[-9,26.5,7,1.1,3,!0],[-3,27,6,1.3,4,!1],[4,26.8,7,1.2,5,!0],[10,26.4,6,1,6,!1],[17,25.2,7,1.15,7,!0],[22,22,6,1,8,!1],[-24.5,18,6,1.1,9,!0],[24.5,17,6,1.2,10,!1],[-26.5,10,5,1.2,11,!0],[26,9.5,5,1.1,12,!1],[-4.5,24.5,4,.8,13,!1],[1,24.8,4,.7,14,!0],[-20,20,5,.9,15,!1],[-10.5,16.2,4,.7,16,!0],[9.5,16.4,4,.7,17,!1]].filter(([e,t])=>{let n=Math.hypot(e,t);return n<21.5||n>29.5}).forEach(([e,t,n,r,i,a])=>O(e,t,n,r,i,a))}yt();let bt=[],xt=[];function St(){let e=(e,t)=>{let n=Math.sin(e*23.17+t*53.91)*43758.5453;return n-Math.floor(n)},t=new U(0,1,0),n=new Q({color:1445140,emissive:590340,roughness:.96,metalness:.05,flatShading:!0});se(n,{pixelSize:.24,creviceColor:`#14080c`,highlightColor:`#9c7a86`,mossBias:0,contrast:.32});let r=new Q({color:2759716,emissive:2361350,roughness:.92,metalness:.1,flatShading:!0});se(r,{pixelSize:.2,creviceColor:`#0b0408`,highlightColor:`#7a4a4a`,mossBias:0,contrast:.34});let i=new J({color:16738842}),a=new J({color:16766042}),o=new J({color:16777215,fog:!1}),s=(t,n,r=.25,i=6)=>{let a=t.attributes.position,o=new Map;for(let t=0;t<a.count;t++){let s=a.getX(t),c=a.getY(t),l=a.getZ(t),u=s.toFixed(3)+`,`+c.toFixed(3)+`,`+l.toFixed(3),d=o.get(u);d===void 0&&(d=1+(e(s*7.1+n,l*5.3+c*3.7)-.5)*r*2,d=Math.round(d*i)/i,o.set(u,d)),a.setXYZ(t,s*d,c,l*d)}return t.computeVertexNormals(),t};function c(t,c){let l=new Z,u=new Y(s(new Qa(4.6*t,.4*t,6.5*t,8,3),c,.22),n);u.position.y=-3.2*t;let d=new Q({color:1445140,emissive:590340,roughness:.96,metalness:.05,flatShading:!0}),f=new Y(s(new Qa(1.35*t,3.5*t,4*t,8,3),c+3,.2),d);f.position.y=2*t,l.add(u,f);let p=new Y(new Es(6.2*t,10,8),new J({visible:!1}));p.position.y=-1*t,l.add(p);let m=4*t,h=new Y(new Za(1.2*t,8),i);h.rotation.x=-Math.PI/2,h.position.y=m-.12*t;let g=new Y(new Za(.62*t,8),a);g.rotation.x=-Math.PI/2,g.position.y=m-.06*t;let _=new Y(new Os(1.38*t,.17*t,5,10),r);_.rotation.x=Math.PI/2,_.position.y=m,l.add(h,g,_);for(let e=0;e<4;e++){let n=e/4*Math.PI*2+c,r=new Z;r.rotation.y=-n;let a=new Y(new X(.26*t,3.3*t,.3*t),i);a.position.set(2.45*t,2.15*t,0),a.rotation.z=.494,r.add(a),l.add(r)}for(let e=0;e<3;e++){let r=new Y(new $a(.55*t,(2.4+e*.7)*t,5),n);r.rotation.x=Math.PI,r.position.set(Math.cos(e*2.1+c)*1.3*t,-7.4*t-e*.2*t,Math.sin(e*2.1+c)*1.3*t),l.add(r)}let v=[];for(let e=0;e<2;e++){let r=new Y(new to((.6+e*.3)*t,0),n);l.add(r),v.push({mesh:r,r:(6.2+e*1.6)*t,ph:c*1.7+e*3.1,y:(-1.5+e*2.2)*t,sp:.35-e*.1})}let y=Ke(16742946,13*t,.6);y.position.y=m+.8*t;let b=Ke(16769162,5*t,.7);b.position.y=m+.2*t,l.add(y,b);let x=new Y(new Qa(.25*t,.6*t,1,6,1,!0),new J({color:16738842,transparent:!0,opacity:.78,depthWrite:!1,side:2})),S=new Y(new Qa(.1*t,.3*t,1,6,1,!0),new J({color:16769162,transparent:!0,opacity:.9,depthWrite:!1,side:2}));x.visible=S.visible=!1,l.add(x,S);let C=new Pa(new X(.2*t,.2*t,.2*t),o,44);C.frustumCulled=!1,l.add(C);let w=new q,T=new Vr,E=Array.from({length:44},(t,n)=>({age:e(n*1.3,c)*3,life:1.6+e(n*2.9,c*2)*1.8,vx:0,vy:0,vz:0,x0:0,z0:0})),D=(e,n,r=!1)=>{let i=Math.random()*Math.PI*2,a=(r?4.2:n?3.2:1.4)*t*(.4+Math.random());e.vx=Math.cos(i)*a,e.vz=Math.sin(i)*a,e.vy=(r?13:n?11:5.5)*t*(.55+Math.random()*.6),e.life=(r?1.9:1.6)+Math.random()*1.8,e.x0=r?(Math.random()-.5)*.9*t:0,e.z0=r?(Math.random()-.5)*.9*t:0,e.age=0};E.forEach((t,n)=>{D(t,!1),t.age=e(n*1.3,c)*t.life,C.setColorAt(n,w.setHex(16747050))});let O=0,k=0,A=2+e(c,3)*6;function j(e,n,r){let i=r.home,a=+!!r.active;k+=(a-k)*(1-Math.exp(-n*(a>k?7:2.2))),r.justActivated&&(r.justActivated=!1,O=1.4,E.forEach((e,t)=>{D(e,!0,!0),t>=18&&(e.age=-Math.random()*.5)})),A-=n,A<=0&&(O=Math.max(O,1.1),A=6+Math.random()*6,E.forEach((e,t)=>{t<18&&Math.random()<.55&&D(e,!0)})),O=Math.max(0,O-n);let o=9*t,s=k>.35;for(let t=0;t<44;t++){let r=E[t],i=t>=18;if(r.age+=n,r.age>=r.life){if(i&&k<.05){T.position.set(0,m,0),T.scale.setScalar(1e-4),T.updateMatrix(),C.setMatrixAt(t,T.matrix);continue}D(r,O>0||s,s)}if(r.age<0){T.position.set(0,m,0),T.scale.setScalar(1e-4),T.updateMatrix(),C.setMatrixAt(t,T.matrix);continue}let a=1-r.age/r.life;T.position.set(r.x0+r.vx*r.age,m+r.vy*r.age-.5*o*r.age*r.age,r.z0+r.vz*r.age),T.scale.setScalar(Math.max(.05,a)*(1+k*.6)),T.rotation.set(e*3+t,e*2,0),T.updateMatrix(),C.setMatrixAt(t,T.matrix),w.setHSL(.03+.09*a,1,.45+.25*a),C.setColorAt(t,w)}C.instanceMatrix.needsUpdate=!0,C.instanceColor&&(C.instanceColor.needsUpdate=!0);let u=k>.03;if(x.visible=S.visible=u,u){let n=Math.max(.01,k*(6+2.5*Math.sin(e*17)+1.2*Math.sin(e*31))*t);x.scale.set(1+.25*Math.sin(e*23),n,1+.25*Math.cos(e*19)),x.position.y=m+n*.5-.3*t,S.scale.set(1+.3*Math.cos(e*27),n*.8,1+.3*Math.sin(e*21)),S.position.y=m+n*.4-.3*t}y.material.opacity=.5+.2*Math.sin(e*3+c)+O*.4+k*.4,b.material.opacity=.55+.25*Math.sin(e*5+c*2)+O*.3+k*.3,y.scale.set(13*t*(1+k*.5),13*t*(1+k*.5),1),b.scale.set(5*t*(1+k*.7),5*t*(1+k*.7),1),l.position.set(i.x+r.off.x,i.y+r.off.y+Math.sin(e*.6+c)*.8,i.z+r.off.z),l.rotation.y=e*.05+c,v.forEach(t=>{let n=e*t.sp+t.ph;t.mesh.position.set(Math.cos(n)*t.r,t.y+Math.sin(e*.9+t.ph)*.4,Math.sin(n)*t.r),t.mesh.rotation.set(e*.6,e*.4+t.ph,0)})}return{group:l,hit:p,update:j}}[{x:-58,y:-8,z:14,s:1.15,seed:1},{x:62,y:-4,z:24,s:1,seed:2},{x:-72,y:8,z:-18,s:.9,seed:3},{x:56,y:-16,z:-40,s:1.25,seed:4},{x:-34,y:-22,z:58,s:.8,seed:5}].forEach(e=>{let t=c(e.s,e.seed);t.group.position.set(e.x,e.y,e.z),V.add(t.group);let n={s:e.s,home:new U(e.x,e.y,e.z),group:t.group,hit:t.hit,off:new U,vel:new U,target:new U,active:!1,justActivated:!1,enterR:6*e.s,leaveR:8.5*e.s,maxOff:4*e.s};xt.push(n),bt.push({group:t.group,topY:4.2*e.s,baseY:e.y,rig:n}),Ne.push((e,r)=>t.update(e,r,n))}),Ne.push(e=>{let t=.5+.5*Math.sin(e*2.4);i.color.setHSL(.06+.02*t,1,.5+.08*t)});let l=new Q({color:1709346,emissive:3999510,roughness:.4,metalness:.8,flatShading:!0});se(l,{pixelSize:.16,creviceColor:`#07040c`,highlightColor:`#8a6fb5`,mossBias:0,contrast:.3});let u=new J({color:16726858});function d(n,r,i,a){let o=new Z,s=[];for(let c=0;c<n;c++){let n=(2.2+e(c*1.7,a)*3.8)*i,d=(.22+e(c*2.3,a+1)*.28)*i,f=new Z,p=new Y(new $a(d,n,4),l);p.position.y=n*.5;let m=new Y(new $a(d*.55,n*.34,4),u);m.position.y=n*.83,f.add(p,m);let h=e(c*3.1,a+2)*Math.PI*2,g=Math.acos(2*e(c*4.7,a+3)-1),_=new U(Math.sin(g)*Math.cos(h),Math.cos(g),Math.sin(g)*Math.sin(h));f.quaternion.setFromUnitVectors(t,_),f.position.copy(_).multiplyScalar(r*.35*(.6+e(c*5.9,a+4)*.8)),o.add(f),s.push({holder:f,base:f.position.clone(),dir:_,q0:f.quaternion.clone(),ph:e(c*5.3,a)*10})}let c=new Y(new ys(.9*i,0),l);return o.add(c),{group:o,spikes:s,scale:i}}let f=new U(1,0,1).normalize(),p=new fn;[{x:-37,y:-1,z:36,n:9,spread:5,sc:1},{x:38,y:-12,z:40,n:10,spread:5.5,sc:1.1},{x:62,y:-16,z:-4,n:8,spread:4.5,sc:.9},{x:-52,y:-10,z:-34,n:9,spread:5,sc:1.1},{x:16,y:-26,z:46,n:8,spread:4.2,sc:.9},{x:-12,y:-31,z:20,n:7,spread:4,sc:.8}].forEach((e,t)=>{let n=d(e.n,e.spread,e.sc,t*7+3);n.group.position.set(e.x,e.y,e.z),V.add(n.group),bt.push({group:n.group,topY:.6,baseY:e.y});let r=t*1.9;Ne.push(t=>{let i=Math.max(0,Math.sin(t*.9+r))**10;n.group.position.y=e.y+Math.sin(t*.7+r)*.9,n.group.rotation.y=t*.25+r,n.group.rotation.x=Math.sin(t*.4+r)*.35,n.spikes.forEach(e=>{let r=(Math.sin(t*17+e.ph)+Math.sin(t*23.3+e.ph*1.7))*.5,a=i*2.4*n.scale+r*.09*n.scale;e.holder.position.copy(e.base).addScaledVector(e.dir,a),p.setFromAxisAngle(f,r*.12+Math.sin(t*3+e.ph)*.06),e.holder.quaternion.copy(e.q0).multiply(p)})})}),Ne.push(e=>{let t=.5+.5*Math.sin(e*4);u.color.setHSL(.99,1,.5+.12*t)})}St(),(function(){let e=new Os(.3,.085,5,8),t=new Q({color:3159103,emissive:658450,roughness:.5,metalness:.85,flatShading:!0}),n=new Q({color:2237742,roughness:.6,metalness:.8,flatShading:!0}),r=new U(0,1,0),i=new U,a=new U,o=new U,s=new U,c=new U;new U;let l=new fn,u=new fn,d=new hr,f=new U(.85,1.45,1),p=new U(0,1,0),m=bt.map((r,i)=>{let a=r.group.position,o=new H(a.x,a.z),s=o.length()||1;o.multiplyScalar(1/s);let c=new U(o.x*29.5,8.6-i%3*.7,o.y*29.5),l=c.distanceTo(new U(a.x,a.y+r.topY,a.z)),u=Math.ceil(l*1.18/.5),d=new Pa(e,t,u);d.frustumCulled=!1,V.add(d);let f=new Y(new X(1.5,.5,1.5),n);return f.position.copy(c),f.rotation.y=Math.atan2(o.x,o.y),V.add(f),{tg:r,anchor:c,n:u,mesh:d,rest:l,sagBase:1.2+l*.05,phase:i*1.37,perp:new U(-o.y,0,o.x)}});Ne.push(e=>{m.forEach(t=>{let n=t.tg.group.position;i.copy(t.anchor),a.set(n.x,n.y+t.tg.topY,n.z);let m=t.sagBase+Math.sin(e*.9+t.phase)*.35,h=.9+.35*Math.sin(e*.37+t.phase),g=t.rest-i.distanceTo(a);g>0?m+=Math.sqrt(g*t.rest*.375)*.45:m*=Math.max(.35,1+g*.08),t.tg.rig&&(h+=Math.min(1.6,t.tg.rig.vel.length()*.16));let _=(n,r)=>{let o=4*n*(1-n);return r.lerpVectors(i,a,n),r.y-=m*o,r.addScaledVector(t.perp,Math.sin(e*1.25+t.phase+n*3.2)*h*o),r};for(let e=0;e<t.n;e++){let n=(e+.5)/t.n;_(n,o),_(Math.min(1,n+.01),s),c.subVectors(s,o),c.lengthSq()<1e-8&&c.set(0,-1,0),c.normalize(),l.setFromUnitVectors(r,c),u.setFromAxisAngle(p,e%2*Math.PI*.5),l.multiply(u),d.compose(o,l,f),t.mesh.setMatrixAt(e,d)}t.mesh.instanceMatrix.needsUpdate=!0})})})();let Ct=new Z;Ct.position.set(-15.5,3.5,4),Ct.rotation.y=0,ot.add(Ct);let wt=null;function Tt(){let e=window.innerWidth,t=window.innerHeight,n=e<=768,r=e/Math.max(1,t),i=1,a=0,o=0,s=0;return n&&(i=dn.clamp(e/768,.42,.85),r<1&&(i*=dn.clamp(r/.75,.65,1)),a=(1-i)*10.5,o=(1-i)*1.6,s=(1-i)*1.4),{scale:i,camZOffset:a,camXOffset:o,lookXOffset:s,hoverRadiusSq:.8*i*i,hoverForce:.06*i}}let Et=Tt();function Dt(){let e=Array.from(document.querySelectorAll(`#about-source p`)).map(e=>e.textContent.trim()).filter(Boolean),t=Math.max(1,e.length),n=document.createElement(`canvas`);n.width=640,n.height=t*30+28;let r=Kg(n);r.fillStyle=`#000`,r.fillRect(0,0,n.width,n.height),r.fillStyle=`#fff`,r.font=`20px monospace`,r.textAlign=`center`,r.textBaseline=`middle`,e.forEach((e,t)=>{r.fillText(e,n.width/2,24+t*30)});let i=r.getImageData(0,0,n.width,n.height).data,a=[],o=.024;for(let e=0;e<n.height;e+=1)for(let t=0;t<n.width;t+=1)if(i[(e*n.width+t)*4]>128){let r=(t-n.width/2)*o,i=(n.height/2-e)*o,s=Math.sin(t*.16)*.05;a.push({base:new U(r,i,s),cur:new U(r+(Math.random()-.5)*8,i+(Math.random()-.5)*5,s+(Math.random()-.5)*5),vel:new U,phase:(t+e)*.08})}let s=new Pa(new X(.036,.036,.036),new Q({color:62463,emissive:35071,emissiveIntensity:.95}),a.length);Ct.add(s),wt={inst:s,pts:a,dummy:new Vr},Ct.scale.setScalar(Et.scale)}Dt();let Ot=5.5,At=new Z;At.position.set(12.2,Ot,1.2),At.rotation.y=0,ot.add(At);let jt=0,Mt=[],Nt=null,Pt=null,It,Lt,Rt,zt=null,Bt=null,Vt=!1;function Ht(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=340;let r=Kg(n),i=[[`#18123b`,`#00f3ff`,`#ff3b6b`],[`#241238`,`#ffd500`,`#c65cff`],[`#102a3d`,`#39ff14`,`#00f3ff`],[`#301133`,`#ff9f1c`,`#ff3b6b`]],[a,o,s]=i[t%i.length];r.fillStyle=a,r.fillRect(0,0,512,340),r.strokeStyle=`rgba(255,255,255,0.09)`,r.lineWidth=2;for(let e=0;e<512;e+=32)r.beginPath(),r.moveTo(e,0),r.lineTo(e,340),r.stroke();for(let e=0;e<340;e+=32)r.beginPath(),r.moveTo(0,e),r.lineTo(512,e),r.stroke();r.fillStyle=s,r.fillRect(42,46,82,82),r.fillStyle=o,r.fillRect(60,64,82,82);let c=()=>{r.save(),r.fillStyle=`#ffd500`,r.font=`bold 22px monospace`,r.textAlign=`left`,r.textBaseline=`middle`,r.shadowColor=`rgba(0, 0, 0, 0.85)`,r.shadowBlur=4,r.shadowOffsetX=0,r.shadowOffsetY=2,r.fillText(`0${t+1} // ${e.title.toUpperCase()}`,10,296,502),r.restore()};c();let l=new Ya(n);if(l.magFilter=ge,l.minFilter=ge,e.cover){let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>{let e=512/262,n=t.width/Math.max(1,t.height),i=0,a=0,o=t.width,s=t.height;n>e?(o=t.height*e,i=(t.width-o)*.5):(s=t.width/e,a=(t.height-s)*.5),r.drawImage(t,i,a,o,s,0,0,512,262),c(),l.needsUpdate=!0},t.src=e.cover}return l}let Ut=new U,Wt=new U;function Gt(){let e=window.innerWidth<=768;if(At){let t=e?.78:1;At.scale.setScalar(t),At.userData.basePos||(At.userData.basePos=At.position.clone());let n=+!!e;At.position.set(At.userData.basePos.x+n,At.userData.basePos.y,At.userData.basePos.z);let r=window.workCards;(Array.isArray(r)?r:At.children).forEach(e=>{let t=e.mesh||e.group||e;t&&t.scale&&t.userData.baseScale&&t.scale.copy(t.userData.baseScale)})}if(da===`works`&&!fa&&Na?.works){let t=Na.works,n=e?1.8:0;pa.set(t.camPos[0],t.camPos[1],t.camPos[2]+n)}Qt()}let Kt=330,qt=220,Jt=-1e9,Yt=``,Xt=``,Zt=!1;function Qt(){if(window.innerWidth<=768){Zt||=(Da.style.left=``,Da.style.top=``,Da.style.width=``,Da.style.transform=``,Yt=``,Xt=``,!0);return}if(Zt=!1,da!==`works`||!Mt.length)return;let e=Mt[jt];if(!e)return;Ut.set(2.05,1.65,0),e.localToWorld(Ut),Wt.copy(Ut).project(S);let t=(Wt.x*.5+.5)*window.innerWidth,n=(-Wt.y*.5+.5)*window.innerHeight,r=performance.now();r-Jt>250&&(Kt=Da.offsetWidth||330,qt=Da.offsetHeight||220,Jt=r);let i=Kt,a=qt,o=dn.clamp(t+18,16,Math.max(16,window.innerWidth-i-16)),s=dn.clamp(n,16,Math.max(16,window.innerHeight-a-16)),c=`${Math.round(o)}px`,l=`${Math.round(s)}px`;c!==Yt&&(Da.style.left=c,Yt=c),l!==Xt&&(Da.style.top=l,Xt=l)}function $t(){let e=Gg().worksData||[];if(!e.length)return;let t=new Q({color:2696493,roughness:.95,metalness:.05}),n=new Q({color:1512220,roughness:1}),r=new Q({color:4735050,roughness:.9}),i=new Q({color:16721215,emissive:16715821,emissiveIntensity:2.2}),a=new J({color:525066}),o=new Q({color:12102043,roughness:.8}),s=new Z;s.scale.set(1.12,1.12,1.12),At.add(s);function c(e,t,n,r,i,a,o,c=s){let l=new Y(new X(r,i,a),o);return l.position.set(e,t,n),c.add(l),l}function l(e,n,r,i,a,o){let c=new Y(new $a(i,a,5),t);return c.position.set(e,n,r),c.rotation.z=o,s.add(c),c}c(0,.1,0,5.8,4.8,.9,t),c(0,2.25,.05,4.8,1.2,1,r),c(-2.25,.9,.5,1.1,2.5,.55,t),c(2.25,.9,.5,1.1,2.5,.55,t),c(-1.65,-1.25,.55,1.6,1,.65,r),c(1.65,-1.25,.55,1.6,1,.65,r),c(0,-2,.35,3.9,.8,.9,t),c(0,-2.45,.25,2.8,.45,.75,n),l(-2.25,2.65,.1,.75,2.1,-.45),l(2.25,2.65,.1,.75,2.1,.45),l(-1.45,2.85,.15,.42,1.2,-.25),l(1.45,2.85,.15,.42,1.2,.25),c(-1.15,.95,.78,1.35,.75,.25,n),c(1.15,.95,.78,1.35,.75,.25,n);let u=new X(.48,.2,.12),d=new Y(u,i);d.position.set(-1.15,.92,.96),s.add(d);let f=new Y(u,i);f.position.set(1.15,.92,.96),s.add(f),c(-1.15,1.55,.9,1.7,.38,.35,r),c(1.15,1.55,.9,1.7,.38,.35,r);let p=new Q({color:2433063,roughness:.95,metalness:.05}),m=new Q({color:4796730,roughness:.9}),h=new Y(new X(5.2,.55,1.5),p);h.position.set(0,-2.35,.15),s.add(h);let g=new Y(new X(4.75,.22,1.25),m);g.position.set(0,-1.98,.15),s.add(g);let _=new Y(new X(5.6,.28,1.65),p);_.position.set(0,-2.75,.15),s.add(_);let v=new Q({color:9273712,roughness:.95,metalness:0}),y=new Q({color:5325886,roughness:1});function b(e,t){let n=new Z;n.position.set(e,-2,0),s.add(n);let r=new Y(new ks(new uo([new U(0,.1,0),new U(t*.08,-.55,.02),new U(t*.16,-1.15,.04),new U(t*.12,-1.85,.02),new U(t*.02,-2.5,0)]),20,.18,7,!1),v);r.scale.set(1,1,1),n.add(r),[{y:-.65,r:.23,x:.05},{y:-1.35,r:.27,x:.13},{y:-2.1,r:.34,x:.14},{y:-2.9,r:.43,x:.07},{y:-3.55,r:.48,x:.02}].forEach((e,r)=>{let i=new Y(new ys(e.r,0),r%2==0?v:y);i.position.set(e.x*t,e.y,.015),i.scale.set(.85,.65,.75),n.add(i)});let i=new Y(new to(.58,0),v);return i.position.set(t*.02,-2.65,.02),i.scale.set(1,.65,.9),n.add(i),n}b(-1.85,-1),b(1.85,1);let x=new Q({color:2168093,roughness:.92,flatShading:!0}),C=new Q({color:3481898,roughness:.95,flatShading:!0}),w=new Q({color:2505513,roughness:.95}),T=new Q({color:4216109,roughness:.9});[[-2.25,.65,.55,.42,.35],[-1.65,.92,.42,.55,.32],[-.85,.88,.35,.38,.3],[.75,.92,.4,.48,.32],[1.65,.82,.48,.55,.35],[2.25,.35,.4,.48,.32],[-2.35,-1.85,.42,.55,.35],[-1.75,-2.05,.5,.35,.32],[1.75,-2.05,.5,.4,.32],[2.3,-1.75,.42,.52,.35]].forEach(([e,t,n,r,i],a)=>{let o=new Y(new ys(.5,0),a%2==0?C:x);o.position.set(e,t,.85),o.scale.set(n,r,i),o.rotation.z=(a%2?1:-1)*.35,s.add(o)});function E(e,t,n,r,i,a=0){let o=new Y(new $a(i,r,5),x);o.position.set(e,t,n),o.rotation.z=a,s.add(o)}E(-2,1.05,.9,.9,.28,-.35),E(-1,1.15,.9,.65,.2,.2),E(.9,1.1,.9,.8,.24,-.2),E(2,.95,.9,1,.3,.45),E(-2.65,-.35,.9,.8,.26,-Math.PI/2),E(2.65,-.55,.9,.75,.24,Math.PI/2),E(-1.9,-2,.9,.65,.24,Math.PI),E(1.9,-2,.9,.75,.27,Math.PI);function D(e,t=.055){let n=new uo(e),r=new Y(new ks(n,24,t,5,!1),w);return s.add(r),n}let O=D([new U(1.45,1.25,1),new U(1.75,1.55,1),new U(2.15,1.45,1),new U(2.45,1.75,1),new U(2.65,2.05,1)],.065);[.2,.48,.72].forEach((e,t)=>{let n=O.getPointAt(e),r=new Y(new ys(.13,0),T);r.position.copy(n),r.position.x+=t%2==0?-.13:.13,r.scale.set(1.5,.65,.45),r.rotation.z=t%2==0?-.55:.55,s.add(r)});let k=[],A=new Q({color:1050894,roughness:1}),j=new J({color:16714028});[{x:-1.35,y:1.35},{x:1.35,y:1.35}].forEach((e,t)=>{let n=new Y(new Es(.38,8,6),A);n.position.set(e.x,e.y,1),n.scale.set(.4,.35,.55),s.add(n);let r=new Z;r.position.set(e.x,e.y,1.28),s.add(r);let i=new Y(new Es(.005,10,8),new J({color:16715823}));i.scale.set(1,.9,.75),r.add(i);let a=new Y(new Es(.02,8,6),j);a.position.z=.12,r.add(a);let o=new Y(new Es(.04,10,8),new J({color:16711710,transparent:!0,opacity:.17,blending:2,depthWrite:!1}));o.position.set(e.x,e.y,1.22),o.scale.set(1.2,.85,.5),s.add(o),k.push({eye:r,home:new U(e.x,e.y,1.28),target:new U,offset:new H,side:t===0?-1:1})});let M=new Ra,N=new U,ee=new U,te=new U,ne=new U;Ne.push((e,t)=>{da===`works`&&!fa&&!ga.dragging&&Math.abs(Ua.x)<=1&&Math.abs(Ua.y)<=1?(s.updateMatrixWorld(!0),N.set(0,1.35,1.28),s.localToWorld(N),S.getWorldDirection(te),M.setFromNormalAndCoplanarPoint(te,N),Wa.setFromCamera(Ua,S),Wa.ray.intersectPlane(M,ee)&&(s.worldToLocal(ne.copy(ee)),k.forEach(e=>{let t=dn.clamp((ne.x-e.home.x)*.12,-.13,.13),n=dn.clamp((ne.y-e.home.y)*.12,-.1,.1);e.target.set(t,n,0)}))):k.forEach(e=>e.target.set(0,0,0));let n=1-Math.exp(-Math.min(t,.1)*12);k.forEach(e=>{e.offset.lerp(e.target,n),e.eye.position.set(e.home.x+e.offset.x,e.home.y+e.offset.y,e.home.z)})}),c(0,-.72,.83,4.5,2.5,.2,n);let P=new Y(new Ss(4.35,2.35),a);P.position.set(0,-.72,1),s.add(P);let F=new J({map:Ht(e[0],0),transparent:!0,opacity:1});zt=new Y(new Ss(4,2.12),F),zt.position.set(0,-.72,1.08),zt.userData={idx:0,url:e[0].url},s.add(zt),Mt.push(zt),It=document.createElement(`canvas`),It.width=512,It.height=340,Lt=It.getContext(`2d`),Rt=new Ya(It),Rt.colorSpace=kt,Pt=new J({map:Rt,transparent:!0,opacity:1,depthWrite:!1,side:2}),Nt=new Y(new Ss(4.04,2.14),Pt),Nt.position.set(0,-.72,1.12),Nt.renderOrder=20,s.add(Nt),Nt.visible=!1,Nt.position.set(0,-.72,1.12),Nt.renderOrder=20,s.add(Nt),Nt.visible=!1;function re(e,t,n,r){let i=new Y(new $a(.16,.48,4),o);i.position.set(e,t,n),i.rotation.z=r,s.add(i)}re(-1.45,.25,1.2,Math.PI),re(1.45,.25,1.2,Math.PI),re(-.65,.28,1.2,Math.PI),re(.65,.28,1.2,Math.PI),re(-1.45,-1.75,1.2,0),re(1.45,-1.75,1.2,0);let I=new J({color:16716344,transparent:!0,opacity:.12,blending:2,depthWrite:!1});Bt=new Y(new Ss(4.25,2.3),I),Bt.position.set(0,-.72,1.095),s.add(Bt),en()}function en(){let e=Gg().worksData||[];if(!e.length)return;let t=e[jt],n=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t)};n(`work-index`,`ARCHIVE [0${jt+1} / 0${e.length}]`),n(`work-title`,t.title),n(`work-desc`,t.desc);let r=document.getElementById(`work-link`);r&&(r.href=t.url)}let tn=!1;function nn(){Da.classList.remove(`shown`)}function rn(){da!==`works`||tn||fa||(en(),At.updateMatrixWorld(),Qt(),Da.classList.add(`shown`))}let an=Gg().siteConfig.worksAuto||8e3,on=null;function sn(){on!==null&&(clearInterval(on),on=null)}let cn=!1;function ln(){sn(),da!==`works`||fa||cn||(on=setInterval(()=>{da!==`works`||fa||tn||cn||ga.dragging||document.hidden||pn(1)},an))}function un(e,t=0){let n=Lt,r=It.width,i=It.height;n.clearRect(0,0,r,i),n.save(),n.translate(0,t*i),n.beginPath(),n.rect(0,0,r,i),n.clip();let a=e*i,o=n.createLinearGradient(0,0,0,i);o.addColorStop(0,`#39050b`),o.addColorStop(.45,`#780d18`),o.addColorStop(1,`#4b0710`),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.lineTo(r,0);for(let e=r;e>=0;e-=8){let t=a+(Math.sin(e*.035)*5+Math.sin(e*.081)*3);n.lineTo(e,t)}n.closePath(),n.fill(),[45,112,185,274,360,448].forEach((e,t)=>{let r=a+Math.sin(e*.035)*5+Math.sin(e*.081)*3,i=[52,92,38,76,110,48][t];n.fillStyle=`#680b15`,n.beginPath(),n.moveTo(e-5,r-2),n.bezierCurveTo(e-6,r+i*.35,e+3,r+i*.8,e,r+i),n.bezierCurveTo(e-3,r+i*.8,e+6,r+i*.35,e+5,r-2),n.fill(),n.beginPath(),n.arc(e,r+i,4,0,Math.PI*2),n.fill()}),n.restore(),Rt.needsUpdate=!0}function pn(e){let t=Gg().worksData||[];if(!t.length||Vt)return;Vt=!0,tn=!0,n.blip(),nn();let r=(jt+e+t.length)%t.length,i={cover:0,fall:0};Nt.visible=!0,Pt.opacity=1,un(0),Hg.to(i,{cover:1,duration:.48,ease:`power2.in`,onUpdate:()=>{un(i.cover)},onComplete:()=>{jt=r;let e=Ht(t[jt],jt),n=zt.material;n.map&&n.map.dispose(),n.map=e,n.needsUpdate=!0,en(),Hg.to(i,{fall:1.2,duration:.68,ease:`power2.in`,onUpdate:()=>{un(1,i.fall)},onComplete:()=>{Nt.visible=!1,Lt.clearRect(0,0,It.width,It.height),Rt.needsUpdate=!0,Vt=!1,tn=!1,rn(),Gt()}})}})}$t();let mn=document.getElementById(`prev-work`),hn=document.getElementById(`next-work`),gn=()=>pn(-1),_n=()=>pn(1);mn?.addEventListener(`click`,gn),hn?.addEventListener(`click`,_n);let vn=new Z;vn.position.set(0,3,-11.5),ot.add(vn);let yn=[];function bn(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=256;let r=Kg(n);if(r.fillStyle=`#0c1230`,r.fillRect(20,20,216,216),r.strokeStyle=t,r.lineWidth=14,r.strokeRect(20,20,216,216),r.fillStyle=t,e===`GITHUB`)r.fillRect(88,66,80,62),r.fillRect(88,50,20,18),r.fillRect(148,50,20,18),r.fillRect(102,128,52,42),r.fillStyle=`#0c1230`,r.fillRect(104,90,14,15),r.fillRect(138,90,14,15);else if(e===`X`)for(let e=0;e<6;e++)r.fillRect(72+e*18,62+e*18,22,22),r.fillRect(162-e*18,62+e*18,22,22);else e===`FACEBOOK`?(r.fillRect(114,56,46,22),r.fillRect(104,74,24,108),r.fillRect(88,106,58,20)):(r.strokeStyle=t,r.lineWidth=12,r.strokeRect(66,78,124,84),r.beginPath(),r.moveTo(68,82),r.lineTo(128,130),r.lineTo(188,82),r.stroke());r.fillStyle=`#fff`,r.font=`bold 23px monospace`,r.textAlign=`center`,r.fillText(e,128,212);let i=new Ya(n);return i.magFilter=ge,i.minFilter=ge,i}function xn(){let e=window.innerWidth<=768;return{isMobile:e,cols:e?2:yn.length,spacingX:e?2.4:2.8,spacingY:e?2.2:0,scale:e?.82:1}}function Sn(){if(!yn||!yn.length)return;let{isMobile:e,cols:t,spacingX:n,spacingY:r,scale:i}=xn(),a=yn.length,o=Math.ceil(a/t);yn.forEach((s,c)=>{let l=s.root||s.holder;if(e){let e=c%t,i=Math.floor(c/t);l.position.x=(e-(t-1)/2)*n,s.baseY=((o-1)/2-i)*r,l.position.y=s.baseY}else{let e=(c-(a-1)/2)*n;l.position.x=e,s.baseY=0,l.position.y=0}l.scale.setScalar(i)})}function Cn(){let e=Gg().siteConfig||{},t=document.getElementById(`contact-hud`);t&&(t.style.display=`none`);let n=e.contacts||[],r=3.4,i=-((n.length-1)*r)/2,a=.17,o=.21,s=new X(a,.12,a),c=new Q({color:1842208,roughness:.85,metalness:.1}),l=new Q({color:3684416,roughness:.75,metalness:.15}),u=new Q({color:6052966,roughness:.65,metalness:.2});n.forEach((e,t)=>{let n=new Z;n.position.set(i+t*r,0,t%2==0?.35:-.35);let a=new Y(new X(1.85,1.85,1.85),new J({map:bn(e.label,e.color)}));a.userData={url:e.url};let d=new Z;d.position.y=-1.55;for(let e=-4;e<=4;e++)for(let t=-4;t<=4;t++){let n=e===0&&t===0,r=Math.abs(e)===4&&Math.abs(t)===4,i=(e+t)%2==0?c:l;(n||r)&&(i=u);let a=new Y(s,i);a.position.set(e*o,0,t*o),d.add(a)}n.add(a,d),vn.add(n),yn.push({holder:n,cube:a,phase:t*1.4})}),Sn()}Cn();let wn=Te();V.add(wn.points);let Tn=we();V.add(Tn.group);let W={u:0,vel:0,active:!1,busy:!1,target:null,startPos:new U,startLook:new U,startPitch:0,swing:0,hcRel:null,kick:0,autoOn:!1,cool:0,savedYaw:0,savedPitch:0,pos:new U,look:new U},En=!1,G=null,Dn=!1,On=null,kn=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};new U;let An=new U,jn=new U;new U,new U,new U,new U(0,1,0);let Mn={o:0},Nn=document.createElement(`div`);Object.assign(Nn.style,{position:`fixed`,inset:`0`,zIndex:`55`,pointerEvents:`none`,opacity:`0`,background:`radial-gradient(circle at 50% 50%, #f2ffff 0%, #9af7ff 30%, #3aa8e8 70%, #1b5fc0 100%)`}),document.body.appendChild(Nn);let Pn=e=>{Mn.o=e,Nn.style.opacity=String(e)},Fn=()=>{Dn=parseFloat(getComputedStyle(Ta).opacity||`0`)>.5,Hg.to(Ta,{opacity:0,y:24,duration:.3,pointerEvents:`none`}),za?.classList.add(`hidden-in-interior`),wa?.classList.remove(`visible`)},In=()=>{Dn&&Hg.to(Ta,{opacity:1,y:0,duration:.45,pointerEvents:`auto`}),za?.classList.remove(`hidden-in-interior`)},Rn=document.getElementById(`large-island-back-btn`),Bn=e=>{e?Rn?.classList.add(`shown`):Rn?.classList.remove(`shown`)},Un=e=>{e.stopPropagation(),kr()};Rn.addEventListener(`click`,Un);let Wn=[`KeyW`,`ArrowUp`,`KeyS`,`ArrowDown`,`KeyA`,`ArrowLeft`,`KeyD`,`ArrowRight`],Gn=e=>{if(e.repeat||!Wn.includes(e.code))return;let t=e.target;t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)||!En||G&&G.auto||(Hg.killTweensOf(ga),Hg.to(ga,{yaw:0,pitch:0,duration:.8,ease:`power2.out`}))};window.addEventListener(`keydown`,Gn);function Kn(){W.active&&(ga.pitch=W.startPitch,_a.pitch=W.startPitch),W.active=!1,W.u=0,W.vel=0,W.target&&W.target.group.scale.setScalar(1),W.target=null,ma.copy(w),os=1,Pn(0)}let qn=()=>{Kn(),va=0,ya=0,S.position.copy(C)},Jn=null,Yn=0,Xn=0,Zn=!1,Qn=!1,$n=0,er=new wc,tr=new H;function nr(e,t){let n=ua!==void 0&&ua?ua:null,r=n?.mesh||n?.group||(n instanceof Vr?n:null);if(!r)return!1;r.updateWorldMatrix(!0,!0),r.getWorldPosition(e);let i=new fn;return r.getWorldQuaternion(i),t.set(0,0,1).applyQuaternion(i).setY(0),t.lengthSq()<1e-6?t.set(0,0,-1):t.normalize(),e.y+=20.35,!0}function rr(e){let t=new U,n=new U;if(!nr(t,n)){e.group.visible=!1;return}let r=e.group.parent||y;r.updateWorldMatrix(!0,!1);let i=new hr().copy(r.matrixWorld).invert(),a=t.clone().applyMatrix4(i),o=n.clone().transformDirection(i).setY(0);o.lengthSq()<1e-6&&o.set(0,0,-1),o.normalize();let s=3.6,c=a.x+o.x*s,l=a.z+o.z*s,u;u=r===V?br(Ye,c,l,1.5)+2.85:a.y,e.group.position.set(c,u,l),e.group.rotation.set(0,Math.atan2(-o.x,-o.z),0)}function ir(){$n=0,ha.gateValid=!1,or=!1,Jn&&(Jn.dispose(),Jn=null,Yn=0)}function ar(e){if(En||Zn||W.busy)return;let t=typeof ba==`number`?ba:1,n=t-.15,r=t-.25,i=Math.max(va,ya);if(!Jn&&i>=n)Lr(),Jn=Rr(V||y),Yn=0,Xn=0,or=!1,ha.gateValid?(ha.gateValid=!1,Jn.group.position.copy(ha.gatePos),Jn.group.quaternion.copy(ha.gateQuat),V&&Jn.group.parent===V&&(Jn.group.userData.localPos=ha.gatePos.clone())):(rr(Jn),V&&Jn.group.parent===V&&(Jn.group.userData.localPos=Jn.group.position.clone())),Jn.group.userData.anchored=!0;else if(Jn&&i<=r){ir();return}if(Jn){Jn.group.userData.anchored?V&&Jn.group.parent===V&&Jn.group.userData.localPos&&Jn.group.position.copy(Jn.group.userData.localPos):(rr(Jn),Jn.group.userData.anchored=!0),Xn+=e,Yn=dn.clamp(Yn+e*3.5,0,1);let t=+!!Qn;$n=dn.lerp($n,t,Math.min(1,e*10)),Jn.update(Xn,Yn,$n),lr()}}let or=!1,sr=new U,cr=new U;function lr(){if(!Jn||En||Zn||W.busy||fa||Yn<.9||!Jn.group.visible)return;let e=ua===void 0?null:ua,t=e?.mesh||e?.group||null;if(!t)return;t.updateWorldMatrix(!0,!1),Jn.group.updateWorldMatrix(!0,!1),t.getWorldPosition(sr),Jn.group.getWorldPosition(cr);let n=sr.x-cr.x,r=sr.z-cr.z,i=Math.hypot(n,r);or?i<=1.3&&(or=!1,Qn=!1,ur(),fr()):i>2.1&&(or=!0)}let ur=()=>{if(wa===void 0||!wa)return;let e=window.siteConfig?.hint?.warpGateFirst;Qn?(e&&(wa.textContent=e),wa.classList.add(`visible`)):wa.textContent===e&&wa.classList.remove(`visible`)},dr=e=>{if(En||Zn||W.busy||!Jn||!Jn.group.visible){Qn=!1,ur();return}let t=u.getBoundingClientRect();tr.x=(e.clientX-t.left)/t.width*2-1,tr.y=-((e.clientY-t.top)/t.height)*2+1,Jn.group.updateWorldMatrix(!0,!0),er.setFromCamera(tr,S),Qn=er.intersectObjects(Jn.group.children,!0).length>0,ur(),u.style.cursor=Qn?`pointer`:ga!==void 0&&ga.dragging?`grabbing`:`grab`};function fr(){if(!Jn||En||Zn||W.busy)return;ha.cameraPos.copy(S.position),ha.lookAt.copy(ma),ha.zoomTarget=va,ha.zoomCurrent=ya,ha.yaw=ga.yaw,ha.pitch=ga.pitch,ha.smoothYaw=_a.yaw,ha.smoothPitch=_a.pitch,ha.islandRotationY=V.rotation.y,ha.valid=!0,Zn=!0,W.busy=!0,fa=!0,Bn(!1),n.warp(),Hg.killTweensOf(ga),ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,Jn.group.updateWorldMatrix(!0,!0);let e=new U;Jn.group.getWorldPosition(e);let t=new fn;Jn.group.getWorldQuaternion(t);let r=new U(0,0,1).applyQuaternion(t).setY(0);r.lengthSq()<1e-6&&r.set(0,0,1),r.normalize();let i=e.y,a=5.5,o=new U(e.x+r.x*a,i,e.z+r.z*a),s=new U(e.x,i,e.z),c=new U(e.x-r.x*2.2,i,e.z-r.z*2.2),l=new U(e.x-r.x*7,i,e.z-r.z*7),d=S.position.clone();S.getWorldDirection(jn);let f=d.clone().addScaledVector(jn,18),p=new uo([d,o,e,c],!1,`catmullrom`,.25),m=new uo([f,s,s,l],!1,`catmullrom`,.2);ha.gatePos.copy(Jn.group.position),ha.gateQuat.copy(Jn.group.quaternion),ha.gateValid=!0;let h=Jn;Jn=null;let g={t:0},_={active:!0},v=Xn,y=$n,b=()=>{_.active&&(v+=.016,y=Math.min(1,y+.03),h.update(v,1,y))};Hg.ticker.add(b),Hg.to(g,{t:1,duration:1.35,ease:`power1.inOut`,onUpdate:()=>{let e=p.getPoint(g.t),t=m.getPoint(g.t);S.position.copy(e),ma.copy(t),S.lookAt(t),Pn(kn((g.t-.55)/.45)),pa.copy(e),ma.copy(t)},onComplete:()=>{_.active=!1,Hg.ticker.remove(b),h.dispose(),Lr(),Fn(),W.savedYaw=ga.yaw,W.savedPitch=ga.pitch,G.enter(),En=!0,G.auto=!1,da=`far`,Pn(1),Bn(!0),u.style.cursor=`grab`,Hg.to(Mn,{o:0,duration:1.1,ease:`power2.out`,onUpdate:()=>Pn(Mn.o)}),Zn=!1,W.busy=!1,fa=!1}})}let pr=e=>{if(En||Zn||W.busy||!Jn||!Jn.group.visible)return;let t=u.getBoundingClientRect();tr.x=(e.clientX-t.left)/t.width*2-1,tr.y=-((e.clientY-t.top)/t.height)*2+1,er.setFromCamera(tr,S),er.intersectObjects(Jn.group.children,!0).length>0&&(e.stopPropagation(),fr())};u.addEventListener(`pointermove`,dr),u.addEventListener(`click`,pr);function mr(e,t=!1){if(!t||W.busy||En||Zn)return;let n=+!!Zi.forward-!!Zi.backward,r=+!!Zi.right-!!Zi.left;r&&(ga.yaw=dn.clamp(ga.yaw+r*1.4*e,-1.15,1.15)),n&&(va=dn.clamp(va+n*.9*e,0,ba))}function gr(e){W.busy||Zn?W.kick=0:(W.cool=Math.max(0,W.cool-e),W.kick=0,W.active&&Kn(),ar(e))}function _r(e,t,n){W.target.group.getWorldPosition(An);let r=An.clone(),i=r.y+1.6,a=3.6,o=i+a,s=new U(r.x,i,r.z),c=W.startPos,l=c.x-r.x,u=c.z-r.z,d=Math.hypot(l,u)||1,f=Math.atan2(l,u),p=Math.min(d,58),m=f+W.swing,h=new U(r.x+Math.sin(f)*p,o,r.z+Math.cos(f)*p),g=new U(Math.sin(m),0,Math.cos(m)),_=new U(r.x+g.x*8,i,r.z+g.z*8),v=new U(r.x+g.x*3.2,i,r.z+g.z*3.2),y=new U(r.x-g.x*.3,i,r.z-g.z*.3);if(e<.25){let r=kn(e/.25);t.copy(c).lerp(h,r),n.copy(W.startLook).lerp(s,r),n.y=dn.lerp(W.startLook.y,i+a*.35,r)}else if(e<.72){let c=kn((e-.25)/.47),l=f+W.swing*c,u=p+(8-p)*c;t.set(r.x+Math.sin(l)*u,dn.lerp(o,i,c),r.z+Math.cos(l)*u),n.set(s.x,dn.lerp(i+a*.35,i,c),s.z)}else if(e<.93)t.copy(_).lerp(v,kn((e-.72)/.21)),n.set(s.x,i,s.z);else{let r=kn((e-.93)/.07);t.copy(v).lerp(y,r),n.set(s.x,i,s.z).addScaledVector(g,-(2+2*r)),n.y=i}}function vr(e,t){V.rotation.y=Math.sin(e*.28)*.06+_a.yaw,_r(W.u,W.pos,W.look),S.position.copy(W.pos),ma.copy(W.look);let n=kn((W.u-.88)/.12);W.target.group.scale.setScalar(1+2.6*n),Pn(kn((W.u-.955)/.045))}let yr=null;function br(e,t,n,r){let i=e(t,n);for(let a=0;a<8;a++){let o=a/8*Math.PI*2;i=Math.max(i,e(t+Math.cos(o)*r,n+Math.sin(o)*r))}return i}function xr(){wr&&(wr=!1,u.style.cursor=`grab`),yr&&=(yr.gate.dispose(),null)}function Sr(){if(!G||yr)return;let e=G.wiz.mesh.position,t=new U(e.x-S.position.x,0,e.z-S.position.z);t.lengthSq()<1e-6&&t.set(0,0,-1),t.normalize();let n=e.x+t.x*6,r=e.z+t.z*6;search:for(let i of[6,8,10,4.5])for(let a of[0,.45,-.45,.9,-.9]){let o=Math.cos(a),s=Math.sin(a),c=t.x*o-t.z*s,l=t.x*s+t.z*o,u=e.x+c*i,d=e.z+l*i;if(G.isFree(u,d,1.7999999999999998)){n=u,r=d;break search}}let i=br((e,t)=>Fr(e,t)+ke*.5,n,r,1.4)+2.6,a=Rr(G.scene||S.parent);a.group.position.set(n,i,r),a.group.lookAt(e.x,i,e.z),yr={gate:a,elapsed:0,open:0,center:new U(n,i,r),leaving:!1,hover:0}}function Cr(e){let t=yr;if(!t)return;t.elapsed+=e,t.open=dn.clamp(t.open+e*3.5,0,1);let n=wr&&!t.leaving?1:+!!t.leaving;if(t.hover=dn.lerp(t.hover,n,Math.min(1,e*10)),t.gate.update(t.elapsed,t.open,t.hover),t.leaving||!En||!G||G.auto||W.busy||t.open<.9)return;let r=G.wiz.mesh.position;Math.hypot(r.x-t.center.x,r.z-t.center.z)<=1.4&&Ar()}let wr=!1;function Tr(){let e=yr;return!!e&&!e.leaving&&e.open>=.5&&En&&!!G&&!G.auto&&!W.busy}function Er(e){let t=yr;if(!t)return!1;let n=u.getBoundingClientRect();return tr.x=(e.clientX-n.left)/n.width*2-1,tr.y=-((e.clientY-n.top)/n.height)*2+1,t.gate.group.updateWorldMatrix(!0,!0),er.setFromCamera(tr,S),er.intersectObjects(t.gate.group.children,!0).length>0}let Dr=e=>{let t=Tr()&&Er(e);t!==wr&&(wr=t,u.style.cursor=t?`pointer`:ga!==void 0&&ga.dragging?`grabbing`:`grab`)},Or=e=>{Tr()&&Er(e)&&(e.stopPropagation(),wr=!1,Ar())};u.addEventListener(`pointermove`,Dr),u.addEventListener(`click`,Or);function kr(){En&&G&&!G.auto&&!W.busy&&(yr?yr.leaving||xr():Sr())}function Ar(){let e=yr;if(!e||e.leaving||!En||!G||G.auto||W.busy)return;e.leaving=!0,W.busy=!0,G.auto=!0,Bn(!1),n.warp(),Hg.killTweensOf(ga),ga.yaw=0,ga.pitch=0;let t=G.wiz.mesh.position,r=G.groundY?G.groundY(t.x,t.z):t.y,i=Math.max(t.y+1.65,r+1.85),a=new U(t.x,i,t.z),o=e.center.clone(),s=new U(o.x-t.x,0,o.z-t.z);s.lengthSq()<1e-6&&s.set(0,0,-1),s.normalize();let c=!!G.isDead?.();c||(G.wiz.mesh.rotation.y=Math.atan2(s.x,s.z));let l=G.wiz;c||(typeof l.playCast==`function`?l.playCast():typeof l.cast==`function`?l.cast():typeof l.setState==`function`&&l.setState(`cast`));let d=S.position.clone(),f=new U;S.getWorldDirection(f);let p=d.clone().addScaledVector(f,20);G.autoPos.copy(d),G.autoLook.copy(p);let m=a.clone().addScaledVector(s,-4.5);m.y=i+.85;let h=o.clone(),g=o.clone().addScaledVector(s,1.2),_=o.clone().addScaledVector(s,5),v=new uo([d,m,o,g],!1,`catmullrom`,.2),y=new uo([p,h,h,_],!1,`catmullrom`,.15),b={flow:0};Hg.timeline({onComplete:()=>{xr(),G.exit(),En=!1,da=`exterior`,ha.valid?(S.position.copy(ha.cameraPos),S.lookAt(ha.lookAt),pa.copy(ha.cameraPos),ma.copy(ha.lookAt),va=ha.zoomTarget,ya=ha.zoomCurrent,ga.yaw=ha.yaw,ga.pitch=ha.pitch,_a.yaw=ha.smoothYaw,_a.pitch=ha.smoothPitch,V.rotation.y=ha.islandRotationY,W.active=!1,W.vel=0,W.kick=0,W.autoOn=!1,ha.valid=!1):(W.active=!!W.target,W.active||(va=0,ya=0,S.position.copy(C),pa.copy(C),ma.copy(w)),W.u=.9,W.vel=0,W.kick=0,W.autoOn=!1,ga.yaw=W.savedYaw,ga.pitch=W.savedPitch,_a.yaw=W.savedYaw,_a.pitch=W.savedPitch),Pn(1),In(),u.style.cursor=`grab`,Hg.to(Mn,{o:0,duration:1.2,ease:`power2.out`,onUpdate:()=>Pn(Mn.o)}),W.busy=!1}}).to(b,{flow:1,duration:1.15,ease:`power1.inOut`,onUpdate:()=>{G.autoPos.copy(v.getPoint(b.flow)),G.autoLook.copy(y.getPoint(b.flow)),Pn(kn((b.flow-.78)/.22))}})}let jr=Math.PI*2/180,Mr=(e,t)=>1.9*Math.sin(jr*3*e+.4)*Math.cos(jr*3*t-.3)+1.1*Math.sin(jr*(3*e-2*t))+.5*Math.cos(jr*(7*e+5*t)),Nr=[{x:0,z:-6,r0:34,r1:52,dy:0},{x:-52,z:-18,r0:20,r1:33,dy:0},{x:58,z:22,r0:19,r1:30,dy:-.5}].map(e=>({...e,base:Mr(e.x,e.z)+e.dy})),Pr=[{x:64,z:19,r:6.5,d:1},{x:50,z:30,r:4.2,d:.8}],Fr=(e,t)=>{let n=Mr(e,t),r=e-180*Math.round(e/180),i=t-180*Math.round(t/180);for(let e of Nr){let t=kn((e.r1-Math.hypot(r-e.x,i-e.z))/(e.r1-e.r0));t>0&&(n=n*(1-t)+e.base*t)}for(let e of Pr){let t=1-Math.hypot(r-e.x,i-e.z)/e.r;t>0&&(n-=t*t*e.d)}return n},K=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Ir=[{x:-26,z:40},{x:36,z:46}];function Lr(){return G||(G=zr(),G)}function Rr(e){let t=new Z;t.visible=!1;let n=1.094,r=1.9,i=new Es(1,56,40),a=new Wi({transparent:!0,depthWrite:!1,side:2,fog:!1,uniforms:{uTime:{value:0},uOpen:{value:0},uHover:{value:0}},vertexShader:`
                varying vec3 vN;
                varying vec3 vV;
                varying vec3 vP;
                void main() {
                    vP = position;
                    vN = normalize(normalMatrix * normal);
                    vec4 mv = modelViewMatrix * vec4(position, 1.0);
                    vV = normalize(-mv.xyz);
                    gl_Position = projectionMatrix * mv;
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform float uOpen;
                uniform float uHover;
                varying vec3 vN;
                varying vec3 vV;
                varying vec3 vP;

                float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
                float noise(vec2 p) {
                    vec2 i = floor(p), f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
                }
                float fbm(vec2 p) {
                    float v = 0.0, a = 0.5;
                    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
                    return v;
                }

                void main() {
                    vec3 n = normalize(vN);
                    vec3 v = normalize(vV);
                    float ndv = abs(dot(n, v));
                    float fres = pow(1.0 - ndv, 2.2);

                    // swirling mist on the oval face (unit-sphere xy, so the pattern is the same on both sides)
                    vec2 q = vP.xy;
                    float r = length(q);
                    float ang = atan(q.y, q.x);
                    float spin = uTime * (0.55 + uHover * 0.9);
                    float warp = fbm(q * 2.6 + vec2(cos(spin), sin(spin)) * 0.7);
                    float arms = 0.5 + 0.5 * sin(ang * 3.0 + r * 7.0 - spin * 2.4 + warp * 3.2);
                    float mist = smoothstep(0.25, 0.95, warp);

                    vec3 deep   = vec3(0.012, 0.055, 0.085);
                    vec3 mid    = vec3(0.04, 0.34, 0.46);
                    vec3 bright = vec3(0.62, 0.97, 1.00);

                    vec3 col = mix(deep, mid, arms * mist * (0.75 + uHover * 0.35));
                    col += mid * smoothstep(0.55, 1.0, r) * 0.55;                 // brighter towards the edge
                    col += bright * fres * (1.05 + uHover * 0.9);                 // glowing silhouette
                    col = mix(col, vec3(1.0), uHover * 0.14 * fres);

                    float alpha = clamp(0.80 + fres * 0.2, 0.0, 1.0) * uOpen;
                    gl_FragColor = vec4(col, alpha);
                }
            `}),o=new Y(i,a);o.scale.set(n,r,.62),o.name=`warpgate_core`,t.add(o);class s extends no{k;constructor(e=1){super(),this.k=e}getPoint(e,t=new U){let i=e*Math.PI*2;return t.set(Math.cos(i)*n*this.k,Math.sin(i)*r*this.k,0)}}let c=new ks(new s(1),112,.085,10,!0),l=new J({color:14679295,transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1}),u=new Y(c,l);u.name=`warpgate_ring`,t.add(u);let d=new ks(new s(1),112,.26,10,!0),f=new J({color:3528447,transparent:!0,opacity:.22,blending:2,depthWrite:!1,fog:!1}),p=new Y(d,f);p.name=`warpgate_glow`,t.add(p),p.raycast=()=>{};let m=Ke(5233919,7.5,.5);m.position.z=-.05,m.name=`warpgate_halo`,t.add(m),m.raycast=()=>{};let h=[],g=new Cs(1,1.06,64);g.scale(n,r,1);for(let e=0;e<2;e++){let n=new J({color:10155263,transparent:!0,opacity:0,side:2,blending:2,depthWrite:!1,fog:!1}),r=new Y(g,n);r.name=`warpgate_wave`,t.add(r),r.raycast=()=>{},h.push({mesh:r,mat:n,phase:e/2})}let _=new Float32Array(78),v=[];for(let e=0;e<26;e++)v.push({a:Math.random()*Math.PI*2,sp:(.25+Math.random()*.5)*(Math.random()<.5?-1:1),k:1.02+Math.random()*.3,z:(Math.random()-.5)*.9});let y=new Ci;y.setAttribute(`position`,new fi(_,3));let b=new Ha({color:13499135,size:.09,transparent:!0,opacity:.85,blending:2,depthWrite:!1,sizeAttenuation:!0,fog:!1}),x=new qa(y,b);x.frustumCulled=!1,t.add(x),x.raycast=()=>{},e.add(t);let S=new q(14679295),C=new q(16777215),w=new q(3528447),T=new q(9434111);return{group:t,update:(e,i,o=0)=>{let s=dn.clamp(i,0,1);if(t.visible=s>.001,!t.visible)return;let c=dn.clamp(o,0,1),u=1-(1-s)**3,d=1+Math.sin(e*2.6)*.012+c*(.06+Math.sin(e*9)*.012);t.scale.setScalar(u*d),a.uniforms.uTime.value=e,a.uniforms.uOpen.value=s,a.uniforms.uHover.value=c,l.opacity=(.92+.08*c)*s,l.color.copy(S).lerp(C,c),f.opacity=(.2+.2*c+Math.sin(e*3.1)*.03)*s,f.color.copy(w).lerp(T,c),m.material.opacity=(.45+.3*c+Math.sin(e*2.2)*.05)*s;let p=7.5*(1+.28*c);m.scale.set(p,p,1);for(let t of h){let n=(e*(.8+.5*c)+t.phase)%1,r=1+n*.9;t.mesh.scale.set(r,r,1),t.mat.opacity=(1-n)*(.5+.3*c)*s}let g=y.attributes.position.array;for(let t=0;t<26;t++){let i=v[t],a=i.a+e*i.sp*(1+c*1.2),o=i.k+Math.sin(e*1.3+t)*.06;g[t*3]=Math.cos(a)*n*o,g[t*3+1]=Math.sin(a)*r*o+Math.sin(e*1.7+t*2.1)*.08,g[t*3+2]=i.z+Math.sin(e*.9+t)*.1}y.attributes.position.needsUpdate=!0,b.opacity=(.7+.25*c)*s},dispose:()=>{e.remove(t),i.dispose(),a.dispose(),c.dispose(),l.dispose(),d.dispose(),f.dispose(),m.material.dispose(),g.dispose(),h.forEach(e=>e.mat.dispose()),y.dispose(),b.dispose()}}}function zr(){let e=new aa,t=3416154;e.background=new q(t),e.fog=new ra(t,.0125),e.environment=x,e.environmentIntensity=.5,e.add(new Js(12110079,6040647,1.6));let i=t=>{e.remove(t);let n=new Set;t.traverse(e=>{e.geometry&&!n.has(e.geometry)&&(n.add(e.geometry),e.geometry.dispose())})},a=new oc(14412031,1.9);a.position.set(-40,60,70),e.add(a);let o=new oc(16741783,1.7);o.position.set(50,40,-70),e.add(o);let s=window.siteConfig.audios.bgm.farIsland||`/assets/audios/bgm/boss.mp3`;r=new Audio(s),r.loop=!0,r.volume=.5;let c=null,l=(e,t=1200)=>{c!==null&&(cancelAnimationFrame(c),c=null);let n=r.volume,i=performance.now(),a=o=>{let s=Math.min((o-i)/t,1);r&&(r.volume=n+(e-n)*s,s<1?c=requestAnimationFrame(a):(c=null,e===0&&(r.pause(),r.currentTime=0)))};c=requestAnimationFrame(a)},u=async()=>{if(r!==null){r.currentTime=0;try{await r.play(),l(.35,1500)}catch(e){console.warn(`Far Island music playback failed:`,e)}}},d=()=>{l(0,1e3)},f=new Z;{let e=new Float32Array(1350);for(let t=0;t<450;t++){let n=K(t,1.3)*Math.PI*2,r=Math.acos(1-K(t,7.7)*.95);e[t*3]=Math.sin(r)*Math.cos(n)*420,e[t*3+1]=Math.cos(r)*420,e[t*3+2]=Math.sin(r)*Math.sin(n)*420}let t=new Ci;t.setAttribute(`position`,new fi(e,3)),f.add(new qa(t,new Ha({color:13621503,size:1.6,sizeAttenuation:!1,fog:!1})))}e.add(f);let p=(e,t=0,n={})=>new Q({color:e,emissive:t,roughness:.85,metalness:.05,flatShading:!0,...n}),m=[],h=(e,t,n,r,i,a=!1)=>m.push({x:e,z:t,rx:n,rz:r,height:i,rect:a}),g=new Z,_=new hr;{let e=1.1,t=e*.5,n=new Pa(new X(t,t,t),new Q({roughness:.9,metalness:.05,flatShading:!0}),26569),r=new Vr,i=new q,a=[new q(1852215),new q(2846014),new q(4560447),new q(8368971),new q(2585951)],o=[new q(7035466),new q(8018488),new q(4866106)],s=new q(7582288),c=new q(2901558),l=new q(3882834),u=0;for(let d=0;d<163;d++)for(let f=0;f<163;f++){let p=-90+(d+.5)*e,m=-90+(f+.5)*e,h=Fr(p,m);r.position.set(p,h-t*.5,m),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.updateMatrix(),n.setMatrixAt(u,r.matrix);let g=Math.floor(K(Math.floor(p*.7),Math.floor(m*.7))*4)/4,_=K(d*1.37+3.1,f*1.91+7.7),v=_<.2?0:_<.42?1:_<.68?2:_<.8?3:4;i.copy(a[v]);let y=K(Math.floor(p/3.3)+9.1,Math.floor(m/3.3)+4.7)>.84,b=K(d*2.63+1.9,f*.87+5.3);(y&&b<.5||b>.98)&&i.copy(o[Math.floor(K(d*.57+8.2,f*1.73+2.4)*o.length)%o.length]),i.multiplyScalar(.9+K(d*4.1+.7,f*3.3+6.1)*.2);let x=kn(1-Math.hypot(p+52,m+18)/28),S=kn(1-Math.hypot(p-58,m-22)/26);x>0&&i.lerp(s,x*(.55+g*.45)),S>0&&i.lerp(g>.5?l:c,S),n.setColorAt(u,i),u++}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.castShadow=!0,n.receiveShadow=!0,g.add(n)}let v=[new Q({color:9434879,emissive:696520,emissiveIntensity:1,roughness:.18,metalness:.3,flatShading:!0}),new Q({color:5223679,emissive:1204424,emissiveIntensity:.9,roughness:.2,metalness:.3,flatShading:!0})];v.forEach(e=>se(e,{pixelSize:.16,creviceColor:`#0a3a52`,highlightColor:`#e6fcff`,mossBias:0,contrast:.24,posterizeSteps:4}));let y=new Q({color:11204863,emissive:1619176,emissiveIntensity:1.2,roughness:.15,metalness:.3,flatShading:!0,side:2}),b=e=>{let t=new Z,n=4+e%3;for(let r=0;r<n;r++){let n=(.9+K(e*3.3,r*1.9)*2.4)*(r===0?1.5:1),i=.2+K(r*2.7,e*1.3)*.22,a=v[(e+r)%2],o=new Z,s=new Y(new Qa(i*.82,i,n,6),a);s.position.y=n/2;let c=new Y(new $a(i*.82,n*.32,6),a);c.position.y=n+n*.16,o.add(s,c);let l=K(r*4.1,e)*Math.PI*2,u=r===0?.08:.35+K(r,e*2.2)*.4;o.position.set(Math.cos(l)*(r===0?0:.45),0,Math.sin(l)*(r===0?0:.45)),o.rotation.set(Math.sin(l)*u,K(r,e)*3,-Math.cos(l)*u),t.add(o)}let r=Ke(6285567,3.2,.32);return r.position.y=1,t.add(r),t},C=e=>{let t=new Z;t.name=`portal`+e;let n=new Y(new Qa(1,1.5,7.5,6),y);n.position.y=3.75;let r=new Y(new $a(1,2.6,6),y);r.position.y=8.8,t.add(n,r);for(let n=0;n<5;n++){let r=n*1.26+e,i=3+K(n,e)*2.5,a=new Y(new Qa(.5,.75,i,6),v[n%2]);a.position.set(Math.cos(r)*2.1,i/2-.2,Math.sin(r)*2.1),a.rotation.set(Math.sin(r)*.35,0,-Math.cos(r)*.35),t.add(a)}let i=Ke(8384767,11,.4);return i.position.y=4,t.add(i),t},w=[];for(let e=0;e<700&&w.length<11;e++){let t=K(e*1.7+5.5,16.9)*Math.PI*2,n=9+K(e*2.9,9.9)*24,r=Math.cos(t)*n,i=Math.sin(t)*n*.92;Math.abs(r)<28&&i>-23&&i<-4||Math.abs(r)<14&&i>1&&i<14||i>30||w.some(e=>Math.hypot(e[0]-r,e[1]-i)<5.5)||w.push([r,i])}w.forEach(([e,t],n)=>{let r=b(n);r.position.set(e,Fr(e,t)-.15,t),g.add(r),h(e,t,1.3,1.3,99)});let T=p(5204597,727586);se(T,{pixelSize:.2,creviceColor:`#10202a`,highlightColor:`#9cc4d2`,mossBias:0,contrast:.3});let E=[];for(let e=0;e<700&&E.length<9;e++){let t=K(e*2.3+1.1,4.7)*Math.PI*2,n=8+K(e*1.9,2.2)*26,r=Math.cos(t)*n,i=Math.sin(t)*n*.92;Math.abs(r)<28&&i>-23&&i<-4||Math.abs(r)<14&&i>1&&i<14||i>30||w.concat(E).some(e=>Math.hypot(e[0]-r,e[1]-i)<5.5)||E.push([r,i])}E.forEach(([e,t],n)=>{let r=2.6+K(n*1.9,3.3)*4.2,i=.55+K(n*2.3,1.7)*.5,a=[];for(let e=0;e<=14;e++){let t=e/14,o=(1-t)**2.4,s=1+.16*Math.sin(t*13+n*1.7);a.push(new H(Math.max(.02,i*(.14+o)*s),t*r))}let o=new Y(new bs(a,7),T);o.position.set(e,Fr(e,t)-.3,t),o.rotation.set((K(n,4.4)-.5)*.18,K(n,1.1)*6,(K(n,7.7)-.5)*.18),g.add(o),h(e,t,i*1.9+.35,i*1.9+.35,99)});let D=e=>{let t=e.clone(!0),n=[],r=[];e.traverse(e=>n.push(e)),t.traverse(e=>r.push(e));for(let e=0;e<n.length;e++)n[e].isInstancedMesh&&(r[e].instanceMatrix=n[e].instanceMatrix,n[e].instanceColor&&(r[e].instanceColor=n[e].instanceColor));return t};if(Ie){let e=D(Ie);e.position.set(0,Fr(0,-14),-14),e.traverse(e=>{(Array.isArray(e.material)?e.material:e.material?[e.material]:[]).some(e=>e.clippingPlanes&&e.clippingPlanes.length)&&(e.visible=!1)}),g.add(e),h(0,-13.5,27,9,99,!0)}{let e=D(it);e.position.set(0,Fr(0,7.5)+.3,7.5),g.add(e),h(1,7.6,10.6,2.8,99,!0)}{let e=.32,t=new X(e,e,e),n=new Q({roughness:.85,metalness:.08,flatShading:!0}),r=new Q({color:16765565,emissive:16751421,emissiveIntensity:1.55,roughness:.2,flatShading:!0}),i=p(2313267,464397),a=p(14203135,10181887,{emissiveIntensity:1.45}),o=p(4838636,1280168,{emissiveIntensity:.95,transparent:!0,opacity:.85}),s=Fr(-52,-18),c=new Y(new Qa(2.6,2.9,.8,10),p(5657704,1052184));c.position.set(-52,s+.4,-18);let l=new Y(new Qa(2.1,2.1,.2,10),o);l.position.set(-52,s+.78,-18);let u=new Y(new Qa(.35,.5,2.6,8),p(5657704,1052184));u.position.set(-52,s+1.9,-18);let d=new Y(new xs(.55,0),v[0]);d.position.set(-52,s+3.5,-18),g.add(c,l,u,d),h(-52,-18,2.9,2.9,99);for(let e=0;e<28;e++){let t=e/28*Math.PI*2,n=-52+Math.cos(t)*7.2,r=-18+Math.sin(t)*7.2,i=new Y(new X(1.25,.14,.88),p(4736600,723474));i.position.set(n,Fr(n,r)+.07,r),i.rotation.y=-t,g.add(i)}let f=(e,t,n,r)=>{let a=new Y(new X(n,1.75,r),i);a.position.set(e,Fr(e,t)+.88,t),g.add(a),h(e,t,n/2,r/2,99,!0)};for(let e of[-1,1])f(-52+e*14,-25,.9,8),f(-52+e*14,-10,.9,5),f(-59+(e+1)*0,-18+e*14,8,.9),f(-44,-18+e*14,5,.9);let m=[],_=(e,t,n,r,i=1,a=1,o=1,s=!1)=>m.push({x:e,y:t,z:n,sx:i,sy:a,sz:o,color:r,isWin:s}),y=-61.2,b=-21.8,x=Fr(y,b)-.08,S=2499128,C=6972546,w=4923768,T=8077268;for(let t=-5;t<=5;t++)for(let n=-4;n<=4;n++){let r=Math.abs(t)===5||Math.abs(n)===4,i=Math.abs(t)===5&&Math.abs(n)===4,a=n===4&&Math.abs(t)<=1,o=Math.abs(t)===5&&Math.abs(n)<=1;_(y+t*e,x+.5*e,b+n*e,i?C:S);for(let s=1;s<=8;s++)if(!(!r&&s>1)&&!(a&&s<=5)){if(o&&s>=3&&s<=6||n===4&&Math.abs(t)===3&&s>=3&&s<=5)_(y+t*e,x+(s+.5)*e,b+n*e,16765565,.85,.85,.85,!0);else{let r=i||s===8?C:t<0?3880020:S;_(y+t*e,x+(s+.5)*e,b+n*e,r)}}let s=Math.max(Math.abs(t),Math.abs(n)),c=Math.max(0,(6-s)*2);for(let r=0;r<c;r++){let i=s<=1&&r===c-1;_(y+t*e,x+(9+r+.5)*e,b+n*e,i?T:r%2==0?w:3544665)}}for(let t=0;t<7;t++){let n=+(t<3);for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)n===1&&Math.abs(r)+Math.abs(i)>1||_(y+r*e,x+(18+t+.5)*e,b+i*e,t>4?T:w)}h(y,b,1.9500000000000002,1.63,99,!0);let E=[1786674,2976335,4152909,5651836],D=[16740296,14191871,8384767,16766810,11701503];for(let t=0;t<44;t++){let n=t%8/8*Math.PI*2+.3,r=-52+Math.cos(n)*11.4+(K(t,1.1)-.5)*3.4,i=-18+Math.sin(n)*11.4+(K(t,2.2)-.5)*3.4;if(Math.hypot(r-y,i-b)<4.2)continue;let a=Fr(r,i)-.05,o=t%3==0?2:1,s=t%3==0?3:2;for(let n=0;n<s;n++)for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){if(Math.abs(c)+Math.abs(l)>o+1||n===s-1&&Math.abs(c)+Math.abs(l)>o)continue;let u=E[(t+n+Math.abs(c))%E.length];_(r+c*e,a+(n+.5)*e,i+l*e,u)}_(r+.25,a+(s+.35)*e,i-.2,D[t%D.length],.65,.65,.65,!0),o===2&&h(r,i,o*e*.85,o*e*.85,99)}[{x:-42.4,z:-27.2,hSteps:17,crownColor:3876956,accentColor:13208575},{x:-56.5,z:-7.6,hSteps:19,crownColor:2508354,accentColor:8058328}].forEach((t,n)=>{let r=Fr(t.x,t.z)-.08,i=Math.floor(t.hSteps*.58),a=[2365734,3679802,5059919];for(let o=0;o<t.hSteps;o++){let s=r+(o+.5)*e;if(o<=i){let r=o<2?2:1;for(let i=-r;i<=r;i++)for(let c=-r;c<=r;c++)r===2&&Math.abs(i)+Math.abs(c)>3||_(t.x+i*e,s,t.z+c*e,a[(o+Math.abs(i)+n)%a.length])}else{let r=(o-i)/(t.hSteps-i),a=Math.max(1,Math.round((1-r*.55)*4));for(let r=-a;r<=a;r++)for(let i=-a;i<=a;i++){if(Math.abs(r)+Math.abs(i)>a+2)continue;let c=Math.abs(r)+Math.abs(i)>=a&&K(r+o,i+n)>.65,l=c?t.accentColor:K(r*2+n,i+o)>.45?t.crownColor:1846328;_(t.x+r*e,s,t.z+i*e,l,1,1,1,c)}}}let o=[2169123,3154739,4468804],s=Fr(t.x,t.z);for(let r=0;r<7;r++){let i=r/7*Math.PI*2+n*.8,a=1.2+K(r,n+4.2)*1.8;for(let n=0;n<5;n++){let c=n/5;_(t.x+Math.cos(i)*a*c,s+e*.25,t.z+Math.sin(i)*a*c,o[(n+r)%o.length],1.2-c*.35,.75,1.2-c*.35)}}h(t.x,t.z,1.05,1.05,99)});let O=[2366257,3744062,5646669];for(let e=0;e<18;e++){let t=K(e,81.2)*Math.PI*2,n=8+K(e,71.3)*6,r=-52+Math.cos(t)*n,i=-18+Math.sin(t)*n,a=Fr(r,i);for(let e=0;e<5;e++){let n=e/4,o=Math.cos(t+e*.8)*n*1.5,s=Math.sin(t+e*.8)*n*1.5;_(r+o,a+.35+n*.65,i+s,O[e%O.length],.8,.8,.8),e%2==0&&_(r+o+Math.cos(t+e)*.3,a+.7+n*.65,i+s+Math.sin(t+e)*.3,9329565,.45,1.2,.45)}}let k=[3420228,4736092,6445938];for(let t=0;t<7;t++){let n=t/7*Math.PI*2+.2,r=8.5+K(t,94.1)*2.5,i=-52+Math.cos(n)*r,a=-18+Math.sin(n)*r,o=Fr(i,a),s=4+Math.floor(K(t,12.1)*3);for(let n=0;n<s;n++)_(i,o+(n+.5)*e,a,k[(t+n)%k.length],1.4,1,.8);_(i,o+(s+.5)*e,a,9274280,1.8,.7,.8),_(i,o+(s+1.2)*e,a,11701503,.35,1.2,.35,!0),h(i,a,.55,.55,99)}let A=m.filter(e=>!e.isWin),j=m.filter(e=>e.isWin),M=new Vr,N=new q;if(A.length>0){let e=new Pa(t,n,A.length);A.forEach((t,n)=>{M.position.set(t.x,t.y,t.z),M.rotation.set(0,0,0),M.scale.set(t.sx,t.sy,t.sz),M.updateMatrix(),e.setMatrixAt(n,M.matrix),e.setColorAt(n,N.setHex(t.color))}),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=!0,e.receiveShadow=!0,g.add(e)}if(j.length>0){let e=new Pa(t,r,j.length);j.forEach((t,n)=>{M.position.set(t.x,t.y,t.z),M.rotation.set(0,0,0),M.scale.set(t.sx,t.sy,t.sz),M.updateMatrix(),e.setMatrixAt(n,M.matrix),e.setColorAt(n,N.setHex(t.color))}),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),g.add(e)}for(let e=0;e<8;e++){let t=e/8*Math.PI*2+.4,n=-52+Math.cos(t)*9.4,r=-18+Math.sin(t)*9.4,i=Fr(n,r),o=new Y(new Qa(.08,.1,2.4,5),p(3812674,656910));o.position.set(n,i+1.2,r);let s=new Y(new Es(.26,6,5),a);s.position.set(n,i+2.55,r),g.add(o,s)}let ee=new X(.22,.18,.22),te=[5817458,10182117,5032432,7532509],ne=[14250650,15243624,13073919,9485933];for(let e=0;e<10;e++){let t=e>=5,n=t?4:7,r=new Z,i=t?ne:te,a=i[e%i.length];for(let e=0;e<n;e++){let n=t?.95:Math.max(.45,1.05-e*.09),i=new Y(ee,new Q({color:e===0?16765286:a,emissive:e===0?6044160:1185824,roughness:.6,flatShading:!0}));i.scale.set(n,n,n),i.position.set(-e*.2,.09*n,0),r.add(i)}let o=e/10*Math.PI*2+.35,s=5.2+e%3*2.3,c=-52+Math.cos(o)*s,l=-18+Math.sin(o)*s,u=Fr(c,l)+.04;r.position.set(c,u,l),r.userData.farCritter={baseX:c,baseZ:l,baseY:u,ph:e*1.45,speed:t?.85+e%3*.2:1.25+e%4*.25,radiusX:1.1+e%3*.55,radiusZ:.95+(e+1)%3*.5,isWorm:t},g.add(r)}}{let e=.36,t=new X(e,e,e),n=new Q({roughness:.88,metalness:.06,flatShading:!0}),r=new Q({roughness:.22,metalness:.15,flatShading:!0,transparent:!0,opacity:.86}),i=[],a=(e,t,n,r,a=1,o=1,s=1,c=!1)=>i.push({x:e,y:t,z:n,sx:a,sy:o,sz:s,color:r,isWater:c}),o=p(1780004,264455),s=p(8058328,1620120,{emissiveIntensity:1.25}),c=p(4835544,1210520,{emissiveIntensity:1.15}),l=p(9345682,1449498),u=[1264476,1861752,2854044,4568254];Pr.forEach((t,n)=>{let r=Fr(t.x+t.r*.9,t.z)-.14,i=e*1.15,o=t.r*.84,s=Math.ceil(o*2/i);for(let e=-s;e<=s;e++)for(let c=-s;c<=s;c++){let s=t.x+e*i,l=t.z+c*i,d=Math.hypot(s-t.x,l-t.z);if(d>o)continue;let f=Math.sin(s*1.4+l*1.1+n*2.1)*.5+.5,p=K(s*1.7+n,l*2.3),m=d>o*.72?u[3]:u[Math.min(3,Math.floor((f*.6+p*.5)*3.5))];a(s,r,l,m,1.05,.35,1.05,!0)}for(let i=0;i<7;i++){let a=K(i,n*5.1)*Math.PI*2,s=o*(.2+K(i,n*2.7)*.6),c=t.x+Math.cos(a)*s,l=t.z+Math.sin(a)*s,u=new Y(new X(e*1.5,e*.25,e*.6),new J({color:10287103,transparent:!0,opacity:.78}));u.position.set(c,r+.1,l),u.userData.farRipple={baseX:c,baseZ:l,baseY:r+.1,ph:i*1.3+n,speed:.8+i*.12},g.add(u)}h(t.x,t.z,t.r*.85,t.r*.85,99)});let d=Fr(68,10)-.15,f=[1844267,2897986,4149078,5662812,7241064],m=6.2,v=e;for(let t=-18;t<=18;t++)for(let n=-18;n<=18;n++){let r=t*v,i=n*v,o=Math.hypot(r*.95,(i+.8)*1.15);if(o>m)continue;let s=o/m,c=Math.floor((1-s)*4.2),l=K(t*1.9+4.2,n*2.7+8.1),u=Math.max(1,c*3+Math.floor(l*2.2)),p=Math.abs(r+.6)<1.35&&i>-1.2&&i<3.6;for(let t=0;t<u;t++){if(p&&t>=Math.max(2,u-3)&&i>.5)continue;let n=t===u-1,s=o>m*.82||t===0,c=f[1];c=s||l<.22?f[0]:n?l>.58?f[4]:f[3]:l>.5?f[2]:f[1],a(68+r,d+(t+.5)*e,10+i,c)}}let y=d+4.4,b=[2267304,3720912,7139058,12124159];for(let t=0;t<7;t++){let n=66.32000000000001+t*e,r=t===0||t===6?.65:1;for(let i=0;i<15;i++){let o=y-i*e,s=13.4+i/15*.85,c=Math.floor(K(t*3.1,i*1.7)*4);a(n,o,s,i>12?b[3]:b[Math.min(3,c)],r,1.05,.85,!0)}}for(let t=0;t<5;t++){let n=new Y(new X(e*.9,e*2.2,e*.4),new J({color:13959167,transparent:!0,opacity:.72})),r=y-t*1.1;n.position.set(67.4+(t-2)*e*.95,r,13.85),n.userData.farWaterfallBand={baseY:r,ph:t*1.1,speed:3.4+t*.4},g.add(n)}h(68,10.6,6.2,5,99,!0);for(let e=0;e<6;e++){let t=58+(K(e,8.1)-.5)*30,n=22+(K(e,3.9)-.5)*26,r=new Y(new Za(1.6+K(e,1.7)*1.8,9),o);r.rotation.x=-Math.PI/2,r.position.set(t,Fr(t,n)+.05,n),g.add(r)}let x=[1577488,2760474,4075044,5521458];for(let t=0;t<10;t++){let n=K(t,12.3)*Math.PI*2,r=6+K(t,6.1)*17,i=58+Math.cos(n)*r,o=22+Math.sin(n)*r*.85;if(Pr.some(e=>Math.hypot(i-e.x,o-e.z)<e.r+1.5)||Math.hypot(i-68,o-10)<8.5)continue;let s=5.4+K(t,2.2)*3.6,c=Math.ceil(s/e),l=Fr(i,o)-.1,u=(K(t,4.4)-.5)*.22;for(let n=0;n<c;n++){let r=n/c,s=Math.max(1,Math.round((1-r*.68)*1.65)),d=i+n*u*e,f=l+(n+.5)*e;for(let t=-s;t<=s;t++)for(let n=-s;n<=s;n++){if(Math.abs(t)+Math.abs(n)>s+1)continue;let r=t<0?x[3]:t===0?x[2]:x[1];a(d+t*e,f,o+n*e,r)}if(n<4)for(let r=0;r<4;r++){let s=r/4*Math.PI*2+K(t,r+3)*.7,c=(4-n)*.75;a(i+Math.cos(s)*c*e,l+(n+.5)*e,o+Math.sin(s)*c*e,x[n===0?0:2],1.1,1,1.1)}if(n>c*.35&&n%3==0){let r=(n+t)%2==0?1:-1,i=3+Math.floor(K(t,n)*4);for(let n=1;n<=i;n++)a(d+r*n*e,f+n*e*.45,o+((n+t)%2==0?.35:-.35),x[2],.85,.85,.85)}}h(i,o,.95,.95,99)}let S=[2365716,3876892,5388582,4346424];for(let t=0;t<6;t++){let n=K(t,41.7)*Math.PI*2,r=5+K(t,19.3)*16,i=58+Math.cos(n)*r,o=22+Math.sin(n)*r*.85;if(Pr.some(e=>Math.hypot(i-e.x,o-e.z)<e.r+1.8)||Math.hypot(i-68,o-10)<8)continue;let s=Fr(i,o)-.08;if(t%2==0){let n=10+Math.floor(K(t,3.1)*5),r=K(t,7.7)*Math.PI*2,c=Math.cos(r),l=Math.sin(r);for(let r=-n/2;r<=n/2;r++){let n=r*e,u=i+c*n,d=o+l*n;for(let n=0;n<2;n++)for(let i=-1;i<=1;i++){if(n===1&&Math.abs(i)===1)continue;let o=u-l*i*e,f=d+c*i*e,p=n===1?S[2]:K(r,n+t)>.78?S[3]:S[1];a(o,s+(n+.5)*e,f,p)}}let u=n*e*.5+.45;h(i,o,Math.abs(c)*u+.45,Math.abs(l)*u+.45,99,!0)}else{let n=4+Math.floor(K(t,6.4)*3);for(let t=0;t<n;t++){let r=+(t===0);for(let c=-r;c<=r;c++)for(let l=-r;l<=r;l++){if(Math.abs(c)+Math.abs(l)>r+1)continue;let u=t===n-1?S[2]:K(c,l+t)>.75?S[3]:S[0];a(i+c*e,s+(t+.5)*e,o+l*e,u)}}h(i,o,.75,.75,99)}}for(let t=0;t<8;t++){let n=K(t,53.2)*Math.PI*2,r=4+K(t,14.8)*18,i=58+Math.cos(n)*r,o=22+Math.sin(n)*r*.85;if(Pr.some(e=>Math.hypot(i-e.x,o-e.z)<e.r+1.2)||Math.hypot(i-68,o-10)<7.5)continue;let s=7+Math.floor(K(t,8.9)*10),c=Fr(i,o)-.12;for(let n=0;n<s;n++){let r=n<2?2:+(n<s-2);for(let l=-r;l<=r;l++)for(let u=-r;u<=r;u++){if(r===2&&Math.abs(l)+Math.abs(u)>3)continue;let d=n===s-1||n>2&&K(l+n,u+t)>.72?f[3]:l<0?f[2]:f[0];a(i+l*e,c+(n+.5)*e,o+u*e,d)}}h(i,o,1.05,1.05,99)}let C=p(2648916,600868),w=p(6482108,1809783,{emissiveIntensity:1.4});for(let e=0;e<28;e++){let t=Pr[e%Pr.length],n=K(e,101.3)*Math.PI*2,r=t.r*(.3+K(e,103.7)*.55),i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r,o=Fr(i,a)+.12,s=.45+K(e,105.1)*.75,c=new Y(new Qa(s,s*.9,.12,7),C);if(c.position.set(i,o,a),c.rotation.y=n,g.add(c),e%4==0){let e=new Y(new xs(.2,0),w);e.position.set(i,o+.2,a),g.add(e)}}let T=p(3679774,1051400);for(let e=0;e<12;e++){let t=K(e,111.3)*Math.PI*2,n=5+K(e,113.7)*20,r=58+Math.cos(t)*n,i=22+Math.sin(t)*n;if(Pr.some(e=>Math.hypot(r-e.x,i-e.z)<e.r+1.2))continue;let a=1.8+K(e,117.1)*2.8,o=new Y(new X(a,.28,.35),T);o.position.set(r,Fr(r,i)+.18,i),o.rotation.y=K(e,119.3)*Math.PI,o.rotation.z=(K(e,121.7)-.5)*.15,g.add(o);let s=new Y(new X(a*.35,.2,.22),T);s.position.set(r+Math.cos(o.rotation.y)*a*.15,Fr(r,i)+.35,i+Math.sin(o.rotation.y)*a*.15),s.rotation.y=o.rotation.y+.7,g.add(s)}let E=i.filter(e=>!e.isWater),D=i.filter(e=>e.isWater),O=new Vr,k=new q;if(E.length>0){let e=new Pa(t,n,E.length);E.forEach((t,n)=>{O.position.set(t.x,t.y,t.z),O.rotation.set(0,0,0),O.scale.set(t.sx,t.sy,t.sz),O.updateMatrix(),e.setMatrixAt(n,O.matrix),e.setColorAt(n,k.setHex(t.color))}),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.castShadow=!0,e.receiveShadow=!0,g.add(e)}if(D.length>0){let e=new Pa(t,r,D.length);D.forEach((t,n)=>{O.position.set(t.x,t.y,t.z),O.rotation.set(0,0,0),O.scale.set(t.sx,t.sy,t.sz),O.updateMatrix(),e.setMatrixAt(n,O.matrix),e.setColorAt(n,k.setHex(t.color))}),e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),g.add(e)}let A=new Pa(t,n,120),j=[3950672,5398632,2634296,4938834];for(let t=0;t<120;t++){let n=t%5/5*Math.PI*2+.5,r=58+Math.cos(n)*11,i=22+Math.sin(n)*9.5,a=r+(K(t,17.1)-.5)*5.2,o=i+(K(t,23.7)-.5)*4.8,s=.65+K(t,3.7)*1.15,c=.45+K(t,6.9)*.85,l=.65+K(t,10.3)*1.15,u=Fr(a,o);O.position.set(a,u+e*c*.4,o),O.rotation.set(0,K(t,4.5)*Math.PI*.5,0),O.scale.set(s,c,l),O.updateMatrix(),A.setMatrixAt(t,O.matrix),A.setColorAt(t,k.setHex(j[t%j.length]));let d=e*Math.max(s,l)*.6;d>.36&&h(a,o,d,d,e*c+.25)}A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),g.add(A);for(let e=0;e<16;e++){let t=K(e,31.1)*Math.PI*2,n=4+K(e,5.3)*20,r=58+Math.cos(t)*n,i=22+Math.sin(t)*n*.85;if(Pr.some(e=>Math.hypot(r-e.x,i-e.z)<e.r+.8))continue;let a=.7+K(e,7.7)*.9,o=new Z,u=new Y(new Qa(.1*a,.14*a,.6*a,6),l);u.position.y=.3*a;let d=new Y(new Es(.42*a,7,4,0,Math.PI*2,0,Math.PI/2),e%2?s:c);d.position.y=.6*a,o.add(u,d),o.position.set(r,Fr(r,i),i),g.add(o)}let M=new Pa(new $a(.06,1.5,4),p(3894888,465432),70);for(let e=0;e<70;e++){let t=Pr[e%2],n=K(e,3.3)*Math.PI*2,r=t.r*(.9+K(e,1.9)*.45),i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r;_.makeTranslation(i,Fr(i,a)+.7,a),M.setMatrixAt(e,_)}g.add(M);for(let e=0;e<14;e++){let t=Ke(e%3==0?6225128:e%3==1?9437144:4379893,1.75+K(e,9.1)*.65,.88),n=58+(K(e,2.5)-.5)*32,r=22+(K(e,8.5)-.5)*28,i=Fr(n,r)+1.3+K(e,4.9)*2.6;t.position.set(n,i,r),t.userData.farWisp={baseX:n,baseY:i,baseZ:r,ph:e*1.7,speed:.75+K(e,6.3)*.85,driftR:.9+K(e,11.7)*1.8,vertAmp:.45+K(e,13.4)*.65},g.add(t)}}Ir.forEach((e,t)=>{let n=C(t);n.position.set(e.x,Fr(e.x,e.z)-.2,e.z),g.add(n),h(e.x,e.z,2.6,2.6,99)});let O=[],k=[],A=[],j=[],M=[];for(let t=0;t<9;t++){let t=D(g);t.traverse(e=>{e.userData.farWisp&&k.push({s:e,...e.userData.farWisp}),e.userData.farCritter&&A.push({group:e,...e.userData.farCritter}),e.userData.farRipple&&j.push({mesh:e,...e.userData.farRipple}),e.userData.farWaterfallBand&&M.push({mesh:e,...e.userData.farWaterfallBand})}),e.add(t),O.push(t)}let N=1e9,ee=1e9,te=[],ne=(e,t)=>{N=e,ee=t,te.length=0;let n=0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=(e+i)*180,o=(t+r)*180;O[n++].position.set(a,0,o);for(let e of m)te.push({...e,x:e.x+a,z:e.z+o})}},P=14/3,F=na({scale:2.3,palette:zi,chatKey:`upper`,start:{x:Ir[0].x+5,z:Ir[0].z-4},wander:{groundY:(e,t)=>Fr(e,t)+ke*.5,isWalkable:()=>!0,obstacles:te,walkSpeed:4,runSpeed:7.2},keyboardControl:!0,keyboardRun:!0,keyboardKeepFacingOnBackward:!0,keyboardSpeed:14,keyboardEnabled:()=>En&&!or.auto&&!W.busy});e.add(F.mesh);let re=0,I=()=>{re=.2},ie=()=>{F.mesh.traverse(e=>{if(!e.isMesh||!e.material)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){let t=e.userData?.playerFlashOriginal;t&&(e.color.copy(t.color),e.emissive&&t.emissive&&(e.emissive.copy(t.emissive),e.emissiveIntensity=t.emissiveIntensity),delete e.userData.playerFlashOriginal)}})},ae=e=>{if(re<=0)return;if(re=Math.max(0,re-e),re<=0){ie();return}let t=Math.floor(re*45)%2==0;F.mesh.traverse(e=>{if(!e.isMesh||!e.material)return;let n=Array.isArray(e.material)?e.material:[e.material];for(let e of n){if(!e.color)continue;e.userData.playerFlashOriginal||(e.userData.playerFlashOriginal={color:e.color.clone(),emissive:e.emissive?.clone(),emissiveIntensity:e.emissiveIntensity});let n=e.userData.playerFlashOriginal;t?(e.color.set(16719904),e.emissive&&(e.emissive.set(16711680),e.emissiveIntensity=2.5)):(e.color.copy(n.color),e.emissive&&n.emissive&&(e.emissive.copy(n.emissive),e.emissiveIntensity=n.emissiveIntensity))}})},L=0,oe=100,ce=!1,le=0,ue=!1,R=!1,de=()=>{let e=Rn!==void 0&&Rn||document.querySelector(`[data-action="exit"], [data-exit], #exit-far-island, .exit-btn, .back-btn`);e&&typeof e.click==`function`?e.click():typeof or.exit==`function`&&or.exit()},fe=document.querySelector(`#far-arpg-hud`),pe=document.querySelector(`#far-arpg-score-val`),z=pe.parentElement??fe,me=document.querySelector(`#far-arpg-gameover`),B=document.querySelector(`#far-arpg-hp-text`),he=document.querySelector(`#far-arpg-hp-fill`),ge=e=>{fe.style.display=e?`block`:`none`},_e=e=>{me.style.display=e?`block`:`none`},ve=e=>{L+=e,pe.textContent=String(L)},ye=()=>{let e=Math.max(0,Math.min(100,oe)),t=e/100;he&&(he.style.width=`${Math.round(t*100)}%`,he.style.backgroundColor=t>.35?`#4ef2b8`:`#ff5964`),B&&(B.textContent=`${Math.ceil(e)} / 100`)};ye();let be=[],xe=.6,Se=new Q({color:15133424,emissive:2502200,roughness:.72,flatShading:!0}),Ce=new Q({color:16777215,emissive:3687250,roughness:.5,flatShading:!0}),we=new J({color:1580068}),Te=new J({color:329482,transparent:!0,opacity:.72,depthWrite:!1}),Ee=new J({color:461327,transparent:!0,opacity:.9}),De=[{bone:15133424,hi:16777215,em:2502200,eye:0},{bone:13621437,hi:15397590,em:1911322,eye:8257434},{bone:11846362,hi:14477562,em:1713732,eye:7330047},{bone:14272672,hi:15852736,em:3812888,eye:16757575},{bone:9275546,hi:12169928,em:1775652,eye:16735603}].map(e=>({bone:new Q({color:e.bone,emissive:e.em,roughness:.72,flatShading:!0}),hi:new Q({color:e.hi,emissive:e.em,roughness:.5,flatShading:!0}),eye:e.eye?new J({color:e.eye}):null})),V=[8004918,3104650,4880954,7031439,11037482].map(e=>new Q({color:e,roughness:.9,flatShading:!0})),Oe=()=>{let e=Math.random();return{tint:Math.floor(Math.random()*De.length),hat:e<.5?`wizard`:e<.78?`cap`:`bare`,scarf:Math.random()<.45?Math.floor(Math.random()*V.length):-1}},Ae=(e={tint:0,hat:`wizard`,scarf:-1})=>{let t=De[e.tint].bone,n=De[e.tint].hi,r=De[e.tint].eye,i=new Z,a=new Y(new X(1.65,.07,.42),Ee);a.position.y=.03;let o=new Y(new Za(.72,16),Te);o.rotation.x=-Math.PI/2,o.position.y=.02,i.add(o,a);let s=new Z,c=new Y(new X(.56,.24,.36),t);c.position.y=.82;let l=new Y(new X(.24,.56,.24),t);l.position.y=1.18;let u=new Y(new X(.76,.16,.44),n);u.position.y=1.42;let d=new Y(new X(.68,.14,.4),t);d.position.y=1.22;let f=new Y(new X(.56,.12,.36),t);f.position.y=1.03;let p=new Y(new X(.92,.16,.34),n);if(p.position.y=1.56,s.add(c,l,u,d,f,p),e.scarf>=0){let t=V[e.scarf],n=new Y(new X(1,.14,.42),t);n.position.set(0,1.64,.02);let r=new Y(new X(.16,.52,.06),t);r.position.set(.3,1.38,.24),r.rotation.z=.08,s.add(n,r)}let m=new Z;m.position.set(0,1.98,.04);let h=new Y(new Es(.4,10,8),n);h.scale.set(1,1,.96),h.position.set(0,.02,0);let g=new Y(new Qa(.66,.72,.09,12),t);g.position.set(0,.28,-.02),g.rotation.x=-.08;let _=new Y(new $a(.44,.92,10),n);_.position.set(0,.76,-.06),_.rotation.x=-.18;let v=new Y(new $a(.16,.42,8),t);v.position.set(0,1.24,-.16),v.rotation.x=-.45;let y=new Y(new X(.2,.22,.36),t);y.position.set(-.26,-.08,.02);let b=new Y(new X(.2,.22,.36),t);b.position.set(.26,-.08,.02);let x=new Y(new X(.42,.18,.36),t);x.position.set(0,-.28,.04);let S=new Y(new X(.15,.16,.12),we);S.position.set(-.15,-.02,.36);let C=new Y(new X(.15,.16,.12),we);C.position.set(.15,-.02,.36);let w=new Y(new X(.08,.1,.08),we);if(w.position.set(0,-.12,.38),m.add(h),e.hat===`wizard`?m.add(g,_,v):e.hat===`cap`&&(g.scale.set(.78,1,.78),_.scale.set(.92,.5,.92),_.position.y=.55,m.add(g,_)),m.add(y,b,x,S,C,w),r){let e=new X(.08,.09,.05),t=new Y(e,r);t.position.set(-.15,-.02,.43);let n=new Y(e,r);n.position.set(.15,-.02,.43),m.add(t,n)}s.add(m);let T=e=>{let r=new Z;r.position.set(e*.52,1.5,.04);let i=new Y(new X(.18,.42,.18),t);i.position.set(0,-.2,.04);let a=new Y(new X(.16,.42,.16),n);return a.position.set(e*.03,-.52,.18),a.rotation.x=-.35,r.add(i,a),r},E=T(-1),D=T(1);s.add(E,D);let O=e=>{let r=new Z;r.position.set(e*.2,.74,0);let i=new Y(new X(.18,.36,.18),t);i.position.set(0,-.18,0);let a=new Y(new X(.16,.38,.16),n);return a.position.set(0,-.54,0),r.add(i,a),r},k=O(-1),A=O(1);return s.add(k,A),s.position.y=-2.2,i.add(s),{g:i,fissure:a,body:s,headGroup:m,armL:E,armR:D,legL:k,legR:A}},je=(e,t,n)=>{for(let r of te){let i=Math.abs(e-r.x),a=Math.abs(t-r.z);if(r.rect){if(i<r.rx+n&&a<r.rz+n)return r}else{let e=r.rx+n,t=r.rz+n;if(i*i/(e*e)+a*a/(t*t)<1)return r}}return null},Me=[0,.45,-.45,.95,-.95,1.55,-1.55],Ne=(e,t,n,r)=>{let i=Math.hypot(t,n)||1;t/=i,n/=i;for(let i=0;i<Me.length;i++){let a=i===0?0:Me[i]*(e.steerBias>=0?1:-1),o=Math.cos(a),s=Math.sin(a),c=t*o-n*s,l=t*s+n*o,u=e.x+c*r,d=e.z+l*r;if(!je(u,d,e.radius))return e.x=u,e.z=d,e.faceX=c,e.faceZ=l,!0}return!1},Pe=e=>{let t=je(e.x,e.z,e.radius*.6);if(!t)return;let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i<1e-4?(n=1,r=0):(n/=i,r/=i),e.x+=n*.25,e.z+=r*.25},Fe=e=>{e.flashTime=.2},Le=(e,t)=>{e.flashTime<=0||(e.flashTime=Math.max(0,e.flashTime-t),e.group.traverse(t=>{if(!t.isMesh||!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let t of n){if(!t.color)continue;t.userData.skeletonFlashOriginal||(t.userData.skeletonFlashOriginal={color:t.color.clone(),emissive:t.emissive?.clone(),emissiveIntensity:t.emissiveIntensity});let n=t.userData.skeletonFlashOriginal;e.flashTime>0&&Math.floor(e.flashTime*45)%2==0?(t.color.set(16719904),t.emissive&&(t.emissive.set(16711680),t.emissiveIntensity=2.5)):(t.color.copy(n.color),t.emissive&&n.emissive&&(t.emissive.copy(n.emissive),t.emissiveIntensity=n.emissiveIntensity)),e.flashTime<=0&&delete t.userData.skeletonFlashOriginal}}))},Re=()=>{if(be.length>=8||ce)return;let t=F.mesh.position,n=0,r=0,i=!1;for(let e=0;e<12&&!i;e++){let e=Math.random()*Math.PI*2,a=7+Math.random()*10;n=t.x+Math.cos(e)*a,r=t.z+Math.sin(e)*a,i=!je(n,r,1.1)}if(!i)return;let a=Fr(n,r),o=Oe(),{g:s,fissure:c,body:l,headGroup:u,armL:d,armR:f,legL:p,legR:m}=Ae(o),h=.86+Math.random()*.4,g=(.92+Math.random()*.18)*(1.04-(h-1)*.35);s.scale.set(g,h,g),s.position.set(n,a,r),e.add(s),be.push({group:s,fissure:c,body:l,headGroup:u,armL:d,armR:f,legL:p,legR:m,x:n,z:r,baseY:a,phase:`emerge`,timer:0,atkCd:.8,walkCycle:Math.random()*6,role:`wander`,chasing:!1,speedMul:.8+Math.random()*.4,slotAng:Math.random()*Math.PI*2,homeX:n,homeZ:r,wx:n,wz:r,hasTarget:!1,wWait:.4+Math.random()*2.5,stuck:0,steerBias:Math.random()<.5?1:-1,radius:.62*g,hitR:.95+.4*h,faceX:0,faceZ:1,flashTime:0})},ze=[],Be=(()=>{let e=.5,t=.2,n=[0,0,1.798],r=[0,t,.05],i=[0,-.2*.55,.05],a=[-.5,.02,-.29],o=[e,.02,-.29],s=[0,t*.55,-1.044],c=[0,-.06,-1.044],l=[-.725,0,-1.45],u=[e*1.45,0,-1.45],d=[[n,r,a],[n,o,r],[r,s,a],[r,o,s],[n,a,i],[n,i,o],[i,a,c],[i,c,o],[s,a,c],[s,c,o],[a,l,s],[a,c,l],[o,s,u],[o,u,c]],f=[];d.forEach(e=>e.forEach(e=>f.push(e[0],e[1],e[2])));let p=new Ci;return p.setAttribute(`position`,new hi(f,3)),p.computeVertexNormals(),p})(),Ve=new Ds(.09,0),He=new Q({color:11072255,emissive:2078463,emissiveIntensity:1.35,roughness:.08,metalness:.1,transparent:!0,opacity:.82,side:2,flatShading:!0}),Ue=new J({color:15138815,transparent:!0,opacity:.6,blending:2,depthWrite:!1,side:2}),We=new J({color:3655935,transparent:!0,opacity:.24,blending:2,depthWrite:!1,side:2}),Ge=new J({color:4577023,transparent:!0,opacity:.38,blending:2,depthWrite:!1,side:2}),qe=new J({color:13629695,transparent:!0,opacity:.9,blending:2,depthWrite:!1}),Je=(()=>{let e=new Ci;return e.setAttribute(`position`,new hi([0,0,-.6,-.34,0,-2.6,.34,0,-2.6,0,0,-.6,.34,0,-2.6,-.34,0,-2.6],3)),e})(),Ye=Ke(7333631,3.4,.55),Xe=()=>{let e=new Z,t=new Y(Be,He),n=new Y(Be,Ue);n.scale.set(.5,.55,.78),n.position.z=.05;let r=new Y(Be,We);r.scale.setScalar(1.22);let i=new Y(Je,Ge),a=new Ca(Ye.material);a.scale.set(3.4,3.4,1),a.position.z=-.1;let o=[];for(let t=0;t<7;t++){let t=new Y(Ve,qe);o.push({m:t,t:Math.random(),ox:(Math.random()-.5)*.9,oy:(Math.random()-.3)*.5,sp:1.6+Math.random()*1.6}),e.add(t)}return e.add(i,r,t,n,a),{g:e,sparks:o,glow:a,shell:r}},Ze=(e,t)=>{let n=.5+.5*Math.sin(e.phase*.7);e.shell.scale.setScalar(1.18+n*.1),e.glow.scale.setScalar(3.1+n*.7),e.group.rotation.z=Math.sin(e.phase*.35)*.05;for(let n of e.sparks){n.t+=t*n.sp*.5,n.t>=1&&(--n.t,n.ox=(Math.random()-.5)*.9,n.oy=(Math.random()-.3)*.5);let e=.3+n.t;n.m.position.set(n.ox*e,n.oy*e,-.5-n.t*2.4),n.m.scale.setScalar(Math.max(.05,1-n.t)),n.m.rotation.x+=t*6,n.m.rotation.y+=t*5}},Qe=()=>{if(!En||ce||or.auto||W.busy||le>0)return;le=.24,n.blip?.();let t=F.mesh.position,r=F.mesh.rotation.y,i=Math.sin(r),a=Math.cos(r),o=Fr(t.x,t.z)+1.8,s=Xe(),c=s.g;c.position.set(t.x+i*1.1,o,t.z+a*1.1),c.rotation.y=r,e.add(c),ze.push({group:c,vx:i*26,vz:a*26,traveled:0,maxRange:13.5,phase:Math.random()*Math.PI*2,sparks:s.sparks,glow:s.glow,shell:s.shell})},$e=240,et=!1,tt=`fly`,nt=0,rt=1.4,at=0,ot=!1,st=document.getElementById(`far-boss-hud`),ct=document.querySelector(`#far-boss-hud .far-boss-fill`),lt=document.querySelector(`#far-boss-hud .far-boss-value`),ut=document.getElementById(`far-victory`);function dt(e,t){let n=Math.max(1,t),r=Math.max(0,Math.min(e,n)),i=r/n*100;ct&&(ct.style.width=`${i}%`),lt&&(lt.textContent=`${Math.ceil(r)} / ${n}`)}function ft(e){ut&&(e?ut?.classList.add(`shown`):ut?.classList.remove(`shown`))}function pt(e){st&&(e?st?.classList.add(`shown`):st?.classList.remove(`shown`))}dt(240,240);let mt=(e,t=0)=>new Q({color:e,emissive:t,emissiveIntensity:.75,roughness:.62,metalness:.12,flatShading:!0}),ht=mt(5513381,2164571),gt=mt(9262573,3477624),_t=mt(2363455,1049887),vt=mt(3743855,1706052),yt=mt(11635455,5711029),bt=mt(8225950,2369592),xt=mt(13950194,4541542),St=new J({color:16771583}),Ct=new J({color:16720972}),wt=new Z,Tt=new Z;wt.add(Tt);let Et=(e,t,n,r,i,a)=>{let o=new Y(t,n);return o.position.set(r,i,a),e.add(o),o};{let e=.14,t=new X(e,e,e),n=new Vr,r=new q,i=[],a=(t,n,r,a,o,s=1,c=1,l=1)=>{i.push({x:t*e,y:n*e,z:r*e,sx:s,sy:c,sz:l,color:a,matKey:o})};for(let e=-2;e<=5;e++){let t=e>=2?4:3,n=e>=2?3:2;for(let r=-t;r<=t;r++)for(let i=-n;i<=n;i++){if(Math.abs(r)===t&&Math.abs(i)===n)continue;let o=5513381,s=`purple`;if(Math.abs(r)===t||i===-n?(o=2363455,s=`dark`):e>=3&&i>=1&&Math.abs(r)<=2&&(o=9262573,s=`light`),i===n&&e>=0&&e<=4&&Math.abs(r)<=3){let t=e===1||e===3;o=t?13950194:8225950,s=t?`chestLight`:`chestDark`}a(r,e,i,o,s)}}Et(Tt,new X(e*.9,e*.9,e*.6),Ct,0,2*e,3.25*e);for(let e=6;e<=12;e++){let t=e>=10?2:3;for(let n=-t;n<=t;n++)for(let r=-2;r<=3;r++){if(Math.abs(n)===t&&Math.abs(r)===3)continue;let i=5513381,o=`purple`;Math.abs(n)===t?(i=2363455,o=`dark`):r===3&&n===0&&e>=8?(i=11635455,o=`edge`):r>=2&&Math.abs(n)<=1?(i=9262573,o=`light`):(e===6||r<=-2)&&(i=2363455,o=`dark`),a(n,e,r+.4,i,o)}}Et(Tt,new X(.14,.11,.08),St,-.19,1.28,.48),Et(Tt,new X(.14,.11,.08),St,.19,1.28,.48);for(let e of[-1,1])a(e*2,13,.2,9262573,`light`,1,1.2,1),a(e*3,14,-.4,11635455,`edge`,1,1.2,1);for(let e of[-1,1]){for(let t=0;t<6;t++){let n=e*(4+Math.floor(t*.25)),r=5-t,i=t<=2?0:1,o=t<3?2:1;for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){let l=s===e*o;a(n+s,r,i+c,l?9262573:t>=4?2363455:5513381,l?`light`:t>=4?`dark`:`purple`)}}a(e*4.5,-2,1.3,11635455,`edge`,.8,1.3,.8)}for(let e of[-1,1]){for(let t=-3;t>=-6;t--)a(e*2,t,.2,2363455,`dark`,1.4,1,1.4),a(e*2+e*.4,t,.6,5513381,`purple`,.8,1,.8);a(e*2,-7,1.1,13950194,`chestLight`,1.3,.8,1.1)}let o=e=>i.filter(t=>t.matKey===e),s={purple:ht,light:gt,dark:_t,edge:yt,chestDark:bt,chestLight:xt};Object.keys(s).forEach(e=>{let i=o(e);if(i.length===0)return;let a=new Pa(t,s[e],i.length);i.forEach((e,t)=>{n.position.set(e.x,e.y,e.z),n.rotation.set(0,0,0),n.scale.set(e.sx,e.sy,e.sz),n.updateMatrix(),a.setMatrixAt(t,n.matrix),r.setHex(e.color),a.setColorAt(t,r)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),Tt.add(a)})}let Dt=Et(Tt,new $a(.24,1.65,5),ht,0,-.82,-.42);Dt.rotation.x=Math.PI*.78;let Ot=e=>{let t=new Z;t.position.set(e*.48,.72,-.08),Tt.add(t);let n=Et(t,new X(1.22,.14,.92),vt,e*.68,.06,-.04);n.rotation.z=e*-.14;for(let n=0;n<7;n++){let r=Et(t,new X(.38,.11,.72-n*.06),n%2?ht:gt,e*(1.02+n*.18),-.02-n*.025,-.22-n*.11);r.rotation.y=e*(.1+n*.08),r.rotation.z=e*-.14}let r=Et(t,new X(1.75,.11,.14),yt,e*.92,.1,.02);return r.rotation.z=e*-.11,t},kt=Ot(-1),At=Ot(1),jt=new Ca(Ke(10175231,7,.48).material);jt.scale.set(8,6,1),jt.position.y=.7,wt.add(jt);let Mt=new rc(10109695,3.2,24);Mt.position.y=1,wt.add(Mt),e.add(wt),wt.updateMatrixWorld(!0);let Nt=F.mesh.rotation.y,Pt=F.mesh.position.x+Math.sin(Nt)*17,Ft=F.mesh.position.z+Math.cos(Nt)*17,It=new U(Pt,Fr(Pt,Ft)+9,Ft);wt.position.copy(It);let Lt=[],Rt=[],zt={uTime:{value:0}},Bt=new Wi({uniforms:{uTime:zt.uTime,uCoreColor:{value:new q(16773288)},uMidColor:{value:new q(16726092)},uRimColor:{value:new q(10164296)}},vertexShader:`
                uniform float uTime;
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                varying vec3 vLocalPos;

                float hash(vec3 p) {
                    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
                    p *= 17.0;
                    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
                }

                float noise3D(vec3 x) {
                    vec3 i = floor(x);
                    vec3 f = fract(x);
                    f = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
                        f.z
                    );
                }

                void main() {
                    vLocalPos = position;
                    float n = noise3D(position * 6.5 + vec3(0.0, -uTime * 5.0, uTime * 3.0));
                    vec3 displaced = position + normal * ((n - 0.5) * 0.11);
                    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
                    vNormalView = normalize(normalMatrix * normal);
                    vViewDir = normalize(-mvPosition.xyz);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform vec3 uCoreColor;
                uniform vec3 uMidColor;
                uniform vec3 uRimColor;
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                varying vec3 vLocalPos;

                float hash2(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
                }

                float vnoise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    vec2 u = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(hash2(i + vec2(0.0, 0.0)), hash2(i + vec2(1.0, 0.0)), u.x),
                        mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
                        u.y
                    );
                }

                void main() {
                    vec2 uvFlow = vLocalPos.xy * 4.2 + vLocalPos.zz * 3.1 - vec2(0.0, uTime * 4.5);
                    float n1 = vnoise(uvFlow);
                    float n2 = vnoise(uvFlow * 2.3 + vec2(uTime * 2.2, -uTime * 3.0));
                    float plasma = clamp(n1 * 0.65 + n2 * 0.35, 0.0, 1.0);

                    float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
                    float fresnel = pow(1.0 - ndotv, 1.85);

                    vec3 col = mix(uMidColor, uCoreColor, smoothstep(0.35, 0.88, plasma * (0.55 + 0.65 * ndotv)));
                    col = mix(col, uRimColor, fresnel * 0.72);
                    col *= (1.15 + 0.35 * sin(uTime * 12.0 + plasma * 6.0));

                    gl_FragColor = vec4(col, 1.0);
                }
            `}),Vt=new Wi({uniforms:{uTime:zt.uTime,uColor:{value:new q(16732728)}},vertexShader:`
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                void main() {
                    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                    vNormalView = normalize(normalMatrix * normal);
                    vViewDir = normalize(-mvPosition.xyz);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform vec3 uColor;
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                void main() {
                    float ndotv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
                    float glow = pow(ndotv, 1.6) * (0.75 + 0.25 * sin(uTime * 10.0));
                    gl_FragColor = vec4(uColor * 1.35, glow * 0.55);
                }
            `,transparent:!0,blending:2,depthWrite:!1,side:0}),Ht=new Wi({uniforms:{uTime:zt.uTime,uBottomColor:{value:new q(16769648)},uMidColor:{value:new q(16728612)},uTopColor:{value:new q(5900584)}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform vec3 uBottomColor;
                uniform vec3 uMidColor;
                uniform vec3 uTopColor;
                varying vec2 vUv;

                float hash2(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
                }

                float noise2(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    vec2 u = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(hash2(i + vec2(0.0, 0.0)), hash2(i + vec2(1.0, 0.0)), u.x),
                        mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), u.x),
                        u.y
                    );
                }

                void main() {
                    float h = clamp(vUv.y, 0.0, 1.0);
                    vec2 flowUv = vec2(vUv.x * 5.0, h * 4.5 - uTime * 6.5);
                    float n = noise2(flowUv) * 0.65 + noise2(flowUv * 2.4 + vec2(1.7, -uTime * 3.5)) * 0.35;

                    float taper = (1.0 - smoothstep(0.25, 1.0, h)) * smoothstep(0.0, 0.08, h);
                    float intensity = clamp(taper * (0.55 + 0.85 * n), 0.0, 1.0);

                    vec3 col = mix(uBottomColor, uMidColor, smoothstep(0.05, 0.55, h + (n - 0.5) * 0.25));
                    col = mix(col, uTopColor, smoothstep(0.5, 0.95, h));

                    gl_FragColor = vec4(col * (1.2 + intensity * 0.8), intensity * 0.92);
                }
            `,transparent:!0,blending:2,depthWrite:!1,side:2}),Ut=new J({color:16739133,transparent:!0,opacity:.38,blending:2,depthWrite:!1}),Wt=new ys(.42,2),Gt=new Es(.68,12,10),Kt=[],qt=new J({color:16757575,transparent:!0,opacity:1,blending:2,depthWrite:!1}),Jt=new ys(.045,0),Yt=Ke(16721226,3.8,.8).material,Xt=[0,1,2].map(e=>new Qa(.14,.24,.65+e*.22,8,1,!0)),Zt=0,Qt=()=>{Zt=.18},$t=()=>{if(ct===null||lt===null)return;let e=Math.max(0,$e/240);ct.style.width=`${Math.round(e*100)}%`,lt.textContent=`${Math.max(0,$e)} / 240`},en=null,tn=()=>{st!==null&&ut!==null&&(ot||(ot=!0,pt(!1),ft(!0),en=window.setTimeout(()=>{ft(!1),en=null},3e3)))};$t();let nn=()=>{ht.color.set(5513381),ht.emissive.set(2164571),ht.emissiveIntensity=.75,gt.color.set(9262573),gt.emissive.set(3477624),gt.emissiveIntensity=.75,_t.color.set(2363455),_t.emissive.set(1049887),_t.emissiveIntensity=.75,vt.color.set(3743855),vt.emissive.set(1706052),vt.emissiveIntensity=.75,yt.color.set(11635455),yt.emissive.set(5711029),yt.emissiveIntensity=.75,St.color.set(16771583)},rn=()=>{if(!et){et=!0,tt=`dead`,at=0,yn(),Tt.traverse(e=>{e.isMesh&&e.material&&`color`in e.material&&(e.material.color.set(16720972),`emissive`in e.material&&e.material.emissive.set(16715822))});for(let t=0;t<34;t++){let n=new Y(new X(.16+Math.random()*.2,.16+Math.random()*.2,.16+Math.random()*.2),new J({color:t%3==0?16769184:16724319,transparent:!0}));n.position.copy(wt.position).add(new U((Math.random()-.5)*1.8,(Math.random()-.5)*2.2,(Math.random()-.5)*1.4)),e.add(n);let r=new U((Math.random()-.5)*10,2+Math.random()*8,(Math.random()-.5)*10);Kt.push({mesh:n,velocity:r,life:.9+Math.random()*.5})}be.forEach(e=>i(e.group)),be.length=0;for(let e of Gn)e.state=`hidden`,e.t=0,e.stabs.visible=!1,e.warn.visible=!1;Lt.splice(0).forEach(t=>e.remove(t.group)),wt.userData.exploding=!0}},an=()=>{let t=F.mesh.position,n=t.x-wt.position.x,r=t.z-wt.position.z,i=Math.hypot(n,r)||1,a=new Z,o=new Y(Wt,Bt),s=new Y(Gt,Vt);s.scale.set(1.28,1.28,1.28);let c=new Ca(Yt);c.scale.set(3.8,3.8,1),a.add(s,o,c),a.position.copy(wt.position),a.position.y-=.45,e.add(a),Lt.push({group:a,vx:n/i*8,vz:r/i*8,t:0})},on=(t,n)=>{let r=new Z,i=Fr(t,n)+.04,a=[];for(let e=0;e<9;e++){let t=.65+e%3*.22,n=new Y(Xt[e%3],Ht);n.position.set(Math.sin(e*2.4)*.48,t*.5,Math.cos(e*2.4)*.48),r.add(n),a.push(n)}let o=[];for(let e=0;e<48;e++){let e=new Y(Jt,qt.clone()),t=Math.random()*Math.PI*2,n=4+Math.random()*7;e.position.set(0,.08,0);let i=1.2+Math.random()*2.2;e.scale.set(i,i,i),r.add(e),o.push({mesh:e,vx:Math.cos(t)*n*(.8+Math.random()*.6),vy:2.5+Math.random()*5.5,vz:Math.sin(t)*n*(.8+Math.random()*.6),life:.7+Math.random()*.65})}r.position.set(t,i,n),e.add(r),Rt.push({group:r,t:0,sparks:o})},sn=t=>{e.remove(t.group);for(let e of t.sparks)e.mesh.material.dispose();t.sparks.length=0},cn=e=>{et||tt!==`recover`||($e=Math.max(0,$e-e),$t(),Qt(),$e<=0&&rn())},ln=new Wi({uniforms:{uTime:zt.uTime,uCoreColor:{value:new q(16773826)},uBeamColor:{value:new q(16722773)},uEdgeColor:{value:new q(10164479)}},vertexShader:`
                varying vec2 vUv;
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                void main() {
                    vUv = uv;
                    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                    vNormalView = normalize(normalMatrix * normal);
                    vViewDir = normalize(-mvPosition.xyz);
                    gl_Position = projectionMatrix * mvPosition;
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform vec3 uCoreColor;
                uniform vec3 uBeamColor;
                uniform vec3 uEdgeColor;
                varying vec2 vUv;
                varying vec3 vNormalView;
                varying vec3 vViewDir;

                void main() {
                    // vUv.y runs along the beam length (0 = origin, 1 = tip) on CylinderGeometry.
                    float along = clamp(vUv.y, 0.0, 1.0);
                    float pulse = 0.75 + 0.25 * sin(along * 38.0 - uTime * 28.0);
                    float streak = 0.65 + 0.35 * sin(vUv.x * 25.1327 + uTime * 16.0);

                    float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
                    float coreMask = pow(ndotv, 2.2);
                    float edgeFade = smoothstep(0.0, 0.06, along) * (1.0 - smoothstep(0.82, 1.0, along));

                    vec3 col = mix(uEdgeColor, uBeamColor, smoothstep(0.15, 0.75, ndotv));
                    col = mix(col, uCoreColor, coreMask * 0.85);
                    col *= pulse * streak * 1.45;

                    float alpha = clamp((0.35 + 0.65 * coreMask) * pulse * edgeFade, 0.0, 0.95);
                    gl_FragColor = vec4(col, alpha);
                }
            `,transparent:!0,blending:2,depthWrite:!1,side:2}),un=new Qa(.22,.28,30,12,1,!0);un.rotateX(Math.PI/2);let fn=new Y(un,ln);fn.visible=!1,e.add(fn);let pn=0,mn=!1,hn={uTime:zt.uTime,uProgress:{value:0},uColor:{value:new q(16747039)},uCore:{value:new q(16773816)}},gn=new Wi({uniforms:hn,vertexShader:`
                varying vec3 vLocal;
                varying vec3 vNormalView;
                varying vec3 vViewDir;
                void main() {
                    vLocal = position;
                    vec4 mv = modelViewMatrix * vec4(position, 1.0);
                    vNormalView = normalize(normalMatrix * normal);
                    vViewDir = normalize(-mv.xyz);
                    gl_Position = projectionMatrix * mv;
                }
            `,fragmentShader:`
                uniform float uTime;
                uniform float uProgress;
                uniform vec3 uColor;
                uniform vec3 uCore;
                varying vec3 vLocal;
                varying vec3 vNormalView;
                varying vec3 vViewDir;

                float hash21(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
                }
                float hexDist(vec2 p) {
                    p = abs(p);
                    return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
                }
                vec4 hexCell(vec2 uv) {
                    vec2 r = vec2(1.0, 1.7320508);
                    vec2 h = r * 0.5;
                    vec2 a = mod(uv, r) - h;
                    vec2 b = mod(uv - h, r) - h;
                    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
                    return vec4(gv, uv - gv);
                }

                void main() {
                    vec3 n = normalize(vLocal);
                    // 3.1831 * 2PI = 20 -> whole number of hex columns around the sphere (no seam)
                    vec2 uv = vec2(atan(n.z, n.x) * 3.1831, n.y * 6.0);
                    vec4 hc = hexCell(uv);
                    float edgeD = 0.5 - hexDist(hc.xy);
                    float edge = 1.0 - smoothstep(0.0, 0.07, edgeD);

                    float rnd = hash21(hc.zw);
                    float cellPulse = 0.5 + 0.5 * sin(uTime * 6.0 + rnd * 6.2831);
                    float fill = smoothstep(0.55, 1.0, cellPulse) * 0.3 * step(0.4, rnd);

                    float sweep = smoothstep(0.18, 0.0, abs(n.y - sin(uTime * 2.4) * 0.9));

                    float ndv = clamp(dot(normalize(vNormalView), normalize(vViewDir)), 0.0, 1.0);
                    float fresnel = pow(1.0 - ndv, 2.0);

                    float p = uProgress;
                    float fade = smoothstep(0.0, 0.1, p) * (1.0 - smoothstep(0.86, 1.0, p));

                    float a = (edge * 0.9 + fill + sweep * 0.35 + fresnel * 0.55) * fade;
                    vec3 col = mix(uColor, uCore, clamp(edge * 0.8 + fresnel * 0.6 + sweep * 0.4, 0.0, 1.0));
                    gl_FragColor = vec4(col * 1.4, clamp(a, 0.0, 1.0));
                }
            `,transparent:!0,blending:2,depthWrite:!1,side:2}),_n=new Es(1,40,28),vn=new Y(_n,gn);vn.visible=!1,vn.frustumCulled=!1,vn.renderOrder=10,wt.add(vn);let yn=()=>{vn.visible=!1,hn.uProgress.value=0,Mt.color.set(10109695)},bn=(t,r)=>{nt+=t,zt.uTime.value=r;let i=F.mesh.position,a=i.x-wt.position.x,o=i.z-wt.position.z;if(et){at+=t,wt.scale.multiplyScalar(Math.max(.01,1-t*1.7)),jt.scale.multiplyScalar(1+t*1.8),Mt.intensity=Math.max(0,Mt.intensity-t*5);for(let n=Kt.length-1;n>=0;n--){let r=Kt[n];r.life-=t,r.velocity.y-=t*9,r.mesh.position.addScaledVector(r.velocity,t),r.mesh.rotation.x+=t*8,r.mesh.rotation.y+=t*11,r.mesh.material.opacity=Math.max(0,r.life),r.life<=0&&(e.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),Kt.splice(n,1))}at>.8&&(wt.visible=!1,tn())}else if(tt===`fly`){let e=F.mesh.rotation.y,s=i.x+Math.sin(e)*8+Math.sin(r*.42)*5,c=i.z+Math.cos(e)*8+Math.cos(r*.31)*4,l=Fr(s,c);wt.position.x+=(s-wt.position.x)*Math.min(1,t*.8),wt.position.z+=(c-wt.position.z)*Math.min(1,t*.8),wt.position.y+=(l+8.5+Math.sin(r*2.1)*.6-wt.position.y)*Math.min(1,t*2),wt.rotation.y=Math.atan2(a,o),rt-=t,rt<=0&&(an(),rt=2),nt>9&&(nt=0,pn++,pn>=5?(pn=0,mn=!1,tt=`atfield`,vn.visible=!0,hn.uProgress.value=0,Mt.color.set(16747039),n.warp?.()):tt=`land`)}else if(tt===`land`){let e=wt.position.x,n=wt.position.z;wt.position.y+=(Fr(e,n)+2.2-wt.position.y)*Math.min(1,t*2.5),wt.rotation.y=Math.atan2(a,o),nt>1.1&&(tt=`laser`,nt=0)}else if(tt===`laser`)wt.position.y=Fr(wt.position.x,wt.position.z)+2.2,nt>.95&&(tt=`recover`,nt=0);else if(tt===`recover`)wt.position.y=Fr(wt.position.x,wt.position.z)+2.2,nt>=3&&(tt=`fly`,nt=0,rt=1.3);else if(tt===`atfield`){let e=Fr(wt.position.x,wt.position.z);wt.position.y+=(e+8.5+Math.sin(r*2.1)*.6-wt.position.y)*Math.min(1,t*2),wt.rotation.y=Math.atan2(a,o);let n=Math.min(1,nt/2.6),i=.42,s;if(n<i)s=.8+6.7*(1-(1-n/i)**3);else{let e=(n-i)/.5800000000000001;s=7.5+-6.3*e*e}vn.position.y=Tt.position.y+.3,vn.scale.setScalar(s),vn.rotation.y+=t*1.6,hn.uProgress.value=n,Mt.intensity=3.2+Math.sin(n*Math.PI)*5,!mn&&n>=.8&&(mn=!0,$e=Math.min(240,$e+45),$t()),n>=1&&(yn(),Mt.intensity=3.2,tt=`fly`,nt=0,rt=1.3)}let s=Math.sin(r*9)*.52;if(kt.rotation.z=-.2+s,At.rotation.z=.2-s,Tt.position.y=Math.sin(r*3)*.12,jt.material.opacity=.32+Math.sin(r*4)*.12,Zt>0){Zt=Math.max(0,Zt-t);let e=Zt>0&&Math.floor(Zt*45)%2==0;Tt.traverse(t=>{if(!t.isMesh||!t.material)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let t of n){if(!t.color)continue;t.userData.bossFlashOriginal||(t.userData.bossFlashOriginal={color:t.color.clone(),emissive:t.emissive?.clone(),emissiveIntensity:t.emissiveIntensity});let n=t.userData.bossFlashOriginal;e?(t.color.set(16719904),t.emissive&&(t.emissive.set(16711680),t.emissiveIntensity=2.5)):(t.color.copy(n.color),t.emissive&&n.emissive&&(t.emissive.copy(n.emissive),t.emissiveIntensity=n.emissiveIntensity))}})}for(let n=Lt.length-1;n>=0;n--){let r=Lt[n];r.t+=t,r.group.position.x+=r.vx*t,r.group.position.z+=r.vz*t,r.group.position.y-=t*7,r.group.rotation.y+=t*4;let a=Fr(r.group.position.x,r.group.position.z)+.4;r.group.position.y<=a||r.t>4?(on(r.group.position.x,r.group.position.z),e.remove(r.group),Lt.splice(n,1)):!ce&&Math.hypot(r.group.position.x-i.x,r.group.position.z-i.z)<1.15&&Math.abs(r.group.position.y-(a+1))<1.8&&(An(14),r.t=99)}for(let n=Rt.length-1;n>=0;n--){let r=Rt[n];r.t+=t;let a=Math.min(1,r.t/3);r.group.children.forEach((e,t)=>{if(e.isMesh&&t<9){let n=.65+.35*Math.sin(r.t*15+t*1.7);e.scale.y=Math.max(.02,(.35+Math.sin(a*Math.PI)*1.5)*n),e.position.y=e.scale.y*.5+a*1.2,e.position.x=Math.sin(r.t*8+t*2)*(.25+t%3*.12)}});for(let e=r.sparks.length-1;e>=0;e--){let n=r.sparks[e];n.life-=t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.vy-=9*t;let i=n.mesh.material;i.opacity=Math.min(1,n.life/.45),n.mesh.scale.multiplyScalar(Math.max(.01,1-t*1.4)),(n.life<=0||n.mesh.position.y<=.02)&&(r.group.remove(n.mesh),n.mesh.material.dispose(),r.sparks.splice(e,1))}if(!ce&&Math.hypot(r.group.position.x-i.x,r.group.position.z-i.z)<1.35&&An(10*t),r.t>=3){e.remove(r.group);for(let e of r.sparks)e.mesh.material.dispose();Rt.splice(n,1)}}let c=!et&&tt===`laser`;if(fn.visible=c,c){let e=wt.rotation.y,n=new U(0,.28+Tt.position.y,.52);wt.localToWorld(n),fn.position.copy(n),fn.rotation.set(0,e,0);let a=.85+.3*Math.sin(r*32);fn.scale.set(a,a,1);let o=Math.sin(e),s=Math.cos(e),c=i.x-n.x,l=i.z-n.z,u=c*o+l*s,d=Math.abs(c*s-l*o);!ce&&u>.2&&u<30.2&&d<1.35&&nt>.22&&An(24*t)}},xn=!1,Sn=0,Cn=0,wn=Math.PI,Tn=Math.PI/2,G=()=>{let e=F.mesh.position,t=F.mesh.rotation.y,n=F.getBodyLength?F.getBodyLength():3.4,r=.4,i={phi:Math.PI,free:-1};for(let a of[Math.PI,Math.PI/2,-Math.PI/2,0]){let o=t+a,s=n;for(let t=.7;t<=n;t+=r)if(je(e.x+Math.sin(o)*t,e.z+Math.cos(o)*t,.35)){s=t-r;break}if(s>i.free&&(i={phi:a,free:s}),s>=n)break}wn=i.phi,Tn=Math.max(.5,Math.min(Math.PI/2,Math.asin(Math.min(1,Math.max(0,i.free)/n))))},Dn=()=>{xn||(xn=!0,de())},On=null,An=t=>{if(!ce&&(I(),oe=Math.max(0,oe-t),ye(),n.blip?.(),z.style.borderColor=`rgba(255,90,100,0.9)`,On!==null&&window.clearTimeout(On),On=window.setTimeout(()=>{On=null,z.style.borderColor=`rgba(130, 235, 255, 0.35)`},160),oe<=0)){ce=!0,Sn=0,Cn=1.1,G();let t=new Y(new Es(1.2,6,5),new J({color:16717629,transparent:!0,opacity:.78,blending:2,depthWrite:!1}));t.position.copy(F.mesh.position),t.position.y+=1.2,e.add(t),Hg.to(t.scale,{x:4.5,y:4.5,z:4.5,duration:.48,ease:`power2.out`}),Hg.to(t.material,{opacity:0,duration:.55,onComplete:()=>{e.remove(t),t.geometry.dispose(),t.material.dispose()}}),_e(!0)}},jn=new bs([new H(.001,0),new H(.2,.1),new H(.3,.38),new H(.25,.75),new H(.13,1.12),new H(.001,1.55)],6),Mn=new J({color:2787071,transparent:!0,opacity:.72,blending:2,depthWrite:!1}),Nn=new J({color:7918335,transparent:!0,opacity:.85,blending:2,depthWrite:!1}),Pn=new J({color:15400959,transparent:!0,opacity:.95,blending:2,depthWrite:!1}),Fn=new Za(1,20),In=new J({color:4169983,transparent:!0,opacity:.16,blending:2,depthWrite:!1}),Ln=[],zn=e=>{let t=F.mesh.position,n=Math.random()*Math.PI*2,r=12+Math.random()*36;e.x=t.x+Math.cos(n)*r,e.z=t.z+Math.sin(n)*r,e.heading=Math.random()*Math.PI*2,e.speed=.7+Math.random()*1.3,e.hover=1.1+Math.random()*1.9,e.fade=0};for(let t=0;t<6;t++){let t=new Z,n=new Z,r=new Y(jn,Mn),i=new Y(jn,Nn);i.scale.set(.68,.78,.68);let a=new Y(jn,Pn);a.scale.set(.36,.5,.36);let o=new Y(jn,Mn);o.scale.set(.55,.62,.55),o.position.set(.34,0,.05),n.add(r,i,a,o);let s=Ke(4168703,5.2,.5);s.position.y=.7;let c=new Y(Fn,In);c.rotation.x=-Math.PI/2,c.scale.setScalar(3.2);let l=new rc(4892927,0,14,1.8);l.position.y=.9,t.add(n,s,l),e.add(t),e.add(c);let u={group:t,body:n,tongue:o,glow:s,decal:c,light:l,x:0,z:0,heading:0,speed:1,hover:1.5,phase:Math.random()*10,fade:0};zn(u),u.fade=Math.random(),Ln.push(u)}let Bn=(e,t)=>{let n=F.mesh.position;for(let r of Ln){r.heading+=(Math.random()-.5)*e*2.2,r.x+=Math.cos(r.heading)*r.speed*e,r.z+=Math.sin(r.heading)*r.speed*e,Math.hypot(r.x-n.x,r.z-n.z)>62&&zn(r),r.fade=Math.min(1,r.fade+e*.6);let i=Fr(r.x,r.z),a=Math.sin(t*1.6+r.phase)*.35;r.group.position.set(r.x,i+r.hover+a,r.z),r.decal.position.set(r.x,i+.06,r.z);let o=1+Math.sin(t*13+r.phase)*.1+Math.sin(t*7.3+r.phase*2)*.08,s=r.fade;r.body.scale.set(s*(1.05-(o-1)*.5),s*o,s*(1.05-(o-1)*.5)),r.body.rotation.z=Math.sin(t*2.1+r.phase)*.12,r.body.rotation.y+=e*1.2,r.tongue.scale.y=.62*(1+Math.sin(t*9+r.phase)*.18),r.glow.scale.setScalar(5*s*(.92+(o-1)*.8)),r.light.intensity=22*s*(.85+(o-1)*1.2),r.decal.scale.setScalar(3.2*s*(.95+(o-1)*.6))}},Vn=(()=>{let e=new $a(.17,1.5,5);e.translate(0,.75,0);let t=e.attributes.position,n=new Float32Array(t.count*3),r=new q(2918954),i=new q(15138670),a=new q;for(let e=0;e<t.count;e++){let o=dn.clamp(t.getY(e)/1.5,0,1)**2.2;a.copy(r).lerp(i,o),n[e*3]=a.r,n[e*3+1]=a.g,n[e*3+2]=a.b}return e.setAttribute(`color`,new fi(n,3)),e})(),Hn=new Q({vertexColors:!0,emissive:1931810,emissiveIntensity:.85,roughness:.6,flatShading:!0}),Un=new Za(.75,14),Wn=new J({color:659976,transparent:!0,opacity:.6,depthWrite:!1}),Gn=[],Kn=e=>{let t=F.mesh.position;for(let n=0;n<12;n++){let n=Math.random()*Math.PI*2,r=5+Math.random()*37,i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r;if(!je(i,a,1.1))return e.x=i,e.z=a,e.group.position.set(i,Fr(i,a)-.04,a),e.state=`hidden`,e.t=0,e.hideT=Math.random()*e.hideMax,e.ext=0,e.stabs.visible=!1,e.warn.visible=!1,!0}return!1};for(let t=0;t<16;t++){let t=new Z,n=new Z,r=4+Math.floor(Math.random()*3);for(let e=0;e<r;e++){let t=new Y(Vn,Hn);if(e===0)t.scale.set(1.1,1+Math.random()*.25,1.1);else{let n=e/(r-1)*Math.PI*2+Math.random()*.6,i=.28+Math.random()*.14;t.position.set(Math.cos(n)*i,0,Math.sin(n)*i),t.rotation.set(Math.sin(n)*.3,0,-Math.cos(n)*.3);let a=.5+Math.random()*.35;t.scale.set(.85,a,.85)}n.add(t)}let i=new Z,a=new Y(Un,Wn);a.rotation.x=-Math.PI/2,a.position.y=.05,i.add(a),t.add(i,n),e.add(t);let o={group:t,stabs:n,warn:i,x:0,z:0,state:`hidden`,t:0,hideMin:1+Math.random()*1.5,hideMax:2.5+Math.random()*4.5,hideT:1,warnT:.4+Math.random()*.4,holdT:.5+Math.random()*1,ext:0,hit:!1};o.hideMax=Math.max(o.hideMax,o.hideMin+.5),Kn(o),Gn.push(o)}let qn=0,Jn=()=>{qn=0;for(let e of Gn)e.state=`hidden`,e.t=0,e.hideT=.5+Math.random()*e.hideMax,e.ext=0,e.hit=!1,e.stabs.visible=!1,e.warn.visible=!1},Yn=(e,t)=>{let n=F.mesh.position,r=F.getJumpHeight?F.getJumpHeight():0;qn>0&&(qn-=e);for(let t of Gn){t.t+=e;let i=0;if(t.state===`hidden`)Math.hypot(t.x-n.x,t.z-n.z)>60?Kn(t):t.t>=t.hideT&&(t.state=`warn`,t.t=0,t.hit=!1);else if(t.state===`warn`)i=.1+.05*Math.sin(t.t*40),t.t>=t.warnT&&(t.state=`up`,t.t=0);else if(t.state===`up`){let e=Math.min(1,t.t/.1);i=1-(1-e)*(1-e),e>=1&&(t.state=`hold`,t.t=0)}else if(t.state===`hold`)i=1,t.t>=t.holdT&&(t.state=`down`,t.t=0);else if(t.state===`down`){let e=Math.min(1,t.t/.35);i=1-e,e>=1&&(t.state=`hidden`,t.t=0,t.hideT=t.hideMin+Math.random()*(t.hideMax-t.hideMin))}if(t.ext=i,t.stabs.visible=i>.01,t.stabs.scale.y=Math.max(.001,i),t.warn.visible=t.state!==`hidden`,t.warn.visible){let e=t.state===`warn`?.8+.25*Math.sin(t.t*24):1;t.warn.scale.set(e,1,e)}!ce&&!t.hit&&i>.55&&qn<=0&&r<.8&&Math.hypot(t.x-n.x,t.z-n.z)<1&&(t.hit=!0,qn=.5,An(5))}},Xn=()=>{if(st!==null&&ut!==null){oe=100,ce=!1,xn=!1,ue=!1,_e(!1),ye();for(let e of be)i(e.group);be.length=0;for(let t of ze)e.remove(t.group);ze.length=0,Sn=0,F.clearDeathPose?.(),Jn(),nn(),$e=240,et=!1,tt=`fly`,nt=0,rt=1.4,at=0,pn=0,mn=!1,yn(),ot=!1,wt.visible=!0,wt.scale.setScalar(1),wt.position.copy(It),Mt.intensity=3.2,pt(!0),ft(!1),$t(),Lt.forEach(t=>e.remove(t.group)),Lt.length=0,Rt.forEach(sn),Rt.length=0,Kt.forEach(t=>{e.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose()}),Kt.length=0}},Zn=e=>{if(e.code===`Escape`){if(!En)return;e.preventDefault(),e.stopPropagation(),de()}else(e.code===`KeyZ`||e.code===`KeyJ`)&&(ue=!0,!En||ce||or.auto||W.busy||Qe())},Qn=e=>{(e.code===`KeyZ`||e.code===`KeyJ`)&&(ue=!1)},$n=e=>{e.pointerType===`mouse`&&e.button===0&&(!En||ce||or.auto||W.busy||e.target?.closest?.(`button, a, input, textarea`)||Tr()&&Er(e)||(R=!0,Qe()))},er=e=>{e.button===0&&(R=!1)},tr=()=>{R=!1};window.addEventListener(`keydown`,Zn),window.addEventListener(`keyup`,Qn),window.addEventListener(`pointerdown`,$n),window.addEventListener(`pointerup`,er),window.addEventListener(`pointercancel`,tr),window.addEventListener(`blur`,tr);let nr=new U,rr=new U,ir=new U,ar=!0,or={scene:e,wiz:F,auto:!1,autoPos:new U,autoLook:new U,groundY:(e,t)=>Fr(e,t),isDead:()=>ce,isFree(e,t,n){for(let r of te){let i=Math.abs(e-r.x),a=Math.abs(t-r.z);if(r.rect){if(i<r.rx+n&&a<r.rz+n)return!1}else{let e=r.rx+n,t=r.rz+n;if(i*i/(e*e)+a*a/(t*t)<1)return!1}}return!0},enter(){or.auto=!1,F.cancelWalkTo(),ar=!0,N=1e9,e.visible=!0,Xn(),ge(!0),u()},exit(){or.auto=!1,F.cancelWalkTo(),ue=!1,R=!1,_e(!1),ge(!1),pt(!1),ft(!1),d(),Zi.forward=Zi.backward=Zi.left=Zi.right=Zi.jump=!1,e.visible=!1},nearestPortal(e,t){let n=null,r=1/0;return Ir.forEach((i,a)=>{let o=180*Math.round((e-i.x)/180),s=180*Math.round((t-i.z)/180),c=Math.hypot(i.x+o-e,i.z+s-t);c<r&&(r=c,n={group:(O.find(e=>Math.abs(e.position.x-o)<1&&Math.abs(e.position.z-s)<1)||O[4]).getObjectByName(`portal`+a),center:new U(i.x+o,Fr(i.x,i.z)+3.6,i.z+s)})}),n},update(t,r){let a=F.mesh.position,o=Math.round(a.x/180),s=Math.round(a.z/180);(o!==N||s!==ee)&&ne(o,s),!or.auto&&!ce&&F.step(t),ae(t),ce&&!or.auto&&(Sn=Math.min(1,Sn+t*1.6),F.setDeathPose?.(Sn,wn,Tn),Sn>=1&&!xn&&(Cn-=t,Cn<=0&&Dn()));let c=fe.querySelectorAll(`[data-key]`),l=new Map;if(c.forEach(e=>{let t=e.dataset.key;(t===`forward`||t===`backward`||t===`left`||t===`right`||t===`jump`||t===`z`)&&l.set(t,t)}),fe.style.display===`block`){if(!fe.__clickBound){fe.__clickBound=!0;let e=e=>{let t={key:`z`,code:`KeyZ`,keyCode:90,which:90,bubbles:!0,cancelable:!0};window.dispatchEvent(new KeyboardEvent(e,t)),document.dispatchEvent(new KeyboardEvent(e,t))},t=(t,n)=>{if(t===`z`){let t=ue;if(ue=n,n&&!t){e(`keydown`);let t=window,n=[t.triggerFrostAttack,t.triggerAttack,t.shootFrostBolt,t.castAttack,t.fireProjectile,or?.attack,or?.shoot];for(let e of n)if(typeof e==`function`){e();break}}else!n&&t&&e(`keyup`)}else Zi[t]=n},n=(e,n)=>{let r=r=>{r.stopPropagation(),r.cancelable&&r.preventDefault(),e.setPointerCapture?.(r.pointerId),t(n,!0),e.classList.add(`is-pressed`)},i=r=>{r.stopPropagation(),e.hasPointerCapture?.(r.pointerId)&&e.releasePointerCapture(r.pointerId),t(n,!1),e.classList.remove(`is-pressed`)};e.addEventListener(`pointerdown`,r),e.addEventListener(`pointerup`,i),e.addEventListener(`pointercancel`,i),e.addEventListener(`lostpointercapture`,()=>{t(n,!1),e.classList.remove(`is-pressed`)})};c.forEach(e=>{let t=e.dataset.key;t&&l.has(t)&&n(e,l.get(t))})}c.forEach(e=>{e.style.pointerEvents=`auto`})}le>0&&(le=Math.max(0,le-t)),R&&(ce?R=!1:Qe()),et||(xe-=t,xe<=0&&(Re(),xe=1.65));for(let r=ze.length-1;r>=0;r--){let i=ze[r],a=i.vx*t,o=i.vz*t;i.group.position.x+=a,i.group.position.z+=o,i.phase+=t*18,i.group.position.y+=Math.sin(i.phase)*.012,Ze(i,t),i.traveled+=Math.hypot(a,o);let s=!1,c=Math.hypot(i.group.position.x-wt.position.x,i.group.position.z-wt.position.z);!et&&tt===`recover`&&c<2.8&&Math.abs(i.group.position.y-wt.position.y)<4.2&&(cn(12),s=!0,ve(25),n.select?.());for(let e of be){if(s)break;if(e.phase!==`sink`&&Math.hypot(i.group.position.x-e.x,i.group.position.z-e.z)<e.hitR){Fe(e),e.phase=`hit`,e.timer=0,s=!0,ve(10),n.select?.();break}}(s||i.traveled>=i.maxRange)&&(e.remove(i.group),ze.splice(r,1))}for(let e=be.length-1;e>=0&&!et;e--){let n=be[e];if(Le(n,t),n.timer+=t,n.atkCd>0&&(n.atkCd-=t),n.phase===`hit`)n.timer>=.2&&(n.phase=`sink`,n.timer=0);else if(n.phase===`emerge`){let e=Math.min(1,n.timer/.65);n.body.position.y=-2.2*(1-e),e>=1&&(n.phase=`chase`,n.timer=0)}else if(n.phase===`chase`){let r=a.x-n.x,o=a.z-n.z,s=Math.hypot(r,o)||1;!n.chasing&&s<5&&!ce?n.chasing=!0:n.chasing&&(s>11||ce)&&(n.chasing=!1,n.homeX=n.x,n.homeZ=n.z,n.hasTarget=!1,n.wWait=.6+Math.random()*1.6);let c=!ce&&n.chasing,l=0,u=0,d=0;if(c){if(s>2.15){let e=dn.clamp((8-s)/5,0,1),t=a.x+Math.sin(n.slotAng)*1.9*e,r=a.z+Math.cos(n.slotAng)*1.9*e;l=t-n.x,u=r-n.z,d=P*n.speedMul}}else if(n.hasTarget){let e=n.wx-n.x,t=n.wz-n.z;Math.hypot(e,t)<.5?(n.hasTarget=!1,n.wWait=1.2+Math.random()*3.2):(l=e,u=t,d=P*.45*n.speedMul)}else if(n.wWait-=t,n.wWait<=0){let e=Math.random()*Math.PI*2,t=3+Math.random()*6,r=n.homeX+Math.cos(e)*t,i=n.homeZ+Math.sin(e)*t;je(r,i,n.radius)?n.wWait=.3:(n.wx=r,n.wz=i,n.hasTarget=!0)}let f=!1;if(d>0){let e=0,r=0;for(let t of be){if(t===n||t.phase===`sink`)continue;let i=n.x-t.x,a=n.z-t.z,o=Math.hypot(i,a),s=n.radius+t.radius+.35;o>1e-4&&o<s&&(e+=i/o*(1-o/s),r+=a/o*(1-o/s))}let i=Math.hypot(l,u)||1;f=Ne(n,l/i+e*1.1,u/i+r*1.1,d*t),f?n.stuck=Math.max(0,n.stuck-t*2):(n.stuck+=t,n.stuck>1.2&&(n.steerBias=-n.steerBias,n.stuck=0,c||(n.hasTarget=!1,n.wWait=.4)))}if(Pe(n),f){n.walkCycle+=t*(d>P*.6?9:6);let e=Math.sin(n.walkCycle);n.legL.rotation.x=e*.62,n.legR.rotation.x=-e*.62,n.armL.rotation.x=-e*.42-.25,n.armR.rotation.x=e*.42-.25,n.headGroup.rotation.z=e*.06,n.body.position.y=Math.abs(Math.cos(n.walkCycle))*.06}else n.legL.rotation.x*=.8,n.legR.rotation.x*=.8,n.armL.rotation.x=-.35,n.armR.rotation.x=-.35,n.headGroup.rotation.z=0,n.body.position.y=0;c&&s<=2.15&&n.atkCd<=0&&(n.atkCd=.9,An(12));let p=f?Math.atan2(n.faceX,n.faceZ):c||s<12?Math.atan2(r,o):n.group.rotation.y,m=Math.atan2(Math.sin(p-n.group.rotation.y),Math.cos(p-n.group.rotation.y));if(n.group.rotation.y+=m*Math.min(1,t*9),n.baseY=Fr(n.x,n.z),n.group.position.set(n.x,n.baseY,n.z),s>60){i(n.group),be.splice(e,1);continue}}else n.phase===`sink`&&(n.body.position.y=-n.timer*3.8,n.body.rotation.x+=t*6,n.timer>=.85&&(i(n.group),be.splice(e,1)))}if(bn(t,r),fn.visible=!et&&tt===`laser`,fn.visible){let e=wt.rotation.y;fn.position.set(wt.position.x+Math.sin(e)*15,wt.position.y+.1,wt.position.z+Math.cos(e)*15),fn.rotation.y=e,fn.scale.z=.72+Math.sin(nt*18)*.08}if(Bn(t,r),et||Yn(t,r),or.auto)S.position.copy(or.autoPos),S.lookAt(or.autoLook);else{let e=En,n=Math.PI*.35,r=e?_a.yaw:dn.clamp(_a.yaw,-n,n),i=F.mesh.rotation.y,o=Math.sin(i),s=Math.cos(i),c=e?dn.clamp(_a.pitch,-1.15,.65):dn.clamp(_a.pitch,-.35,.35),l=e?.28-c*1.35:.08,u=e?13.5:15,d=e?dn.clamp(5.2-c*3.8,2.2,11.5):6.5+_a.pitch*8;nr.set(a.x+o*1.5,Fr(a.x,a.z)+1.2+l*10,a.z+s*1.5);let f=-o*Math.cos(r)+s*Math.sin(r),p=-s*Math.cos(r)-o*Math.sin(r);rr.set(a.x+f*u,Fr(a.x,a.z)+d,a.z+p*u),rr.y=Math.max(rr.y,Fr(rr.x,rr.z)+1.6),ar?(S.position.copy(rr),ir.copy(nr),ar=!1):(S.position.lerp(rr,1-Math.exp(-t*5)),ir.lerp(nr,1-Math.exp(-t*8))),S.lookAt(ir)}S.updateMatrixWorld();for(let e of O)e.visible=Math.hypot(e.position.x-S.position.x,e.position.z-S.position.z)<300;f.position.copy(S.position);for(let e of k){let t=r*e.speed+e.ph;e.s.position.x=e.baseX+Math.cos(t*.9)*e.driftR+Math.sin(t*1.7)*(e.driftR*.35),e.s.position.z=e.baseZ+Math.sin(t*.8)*e.driftR+Math.cos(t*1.5)*(e.driftR*.35),e.s.position.y=e.baseY+Math.sin(t*1.4)*e.vertAmp;let n=.9+Math.sin(t*2.1)*.1;e.s.scale.setScalar(n)}for(let e of A){let t=r*e.speed+e.ph,n=e.baseX+Math.cos(t*.75)*e.radiusX,i=e.baseZ+Math.sin(t*.95)*e.radiusZ,a=-Math.sin(t*.75)*e.radiusX*.75,o=Math.cos(t*.95)*e.radiusZ*.95;e.group.position.set(n,Fr(n,i)+.04,i),e.group.rotation.y=Math.atan2(-o,a);for(let n=1;n<e.group.children.length;n++){let r=e.group.children[n],i=Math.sin(t*(e.isWorm?5.5:7)-n*.9);r.position.z=i*(e.isWorm?.05:.08),e.isWorm&&(r.position.y=.09+Math.max(0,Math.sin(t*5-n*1.1))*.05)}}for(let e of j){let t=r*e.speed+e.ph;e.mesh.position.x=e.baseX+Math.cos(t*.7)*.35,e.mesh.position.z=e.baseZ+Math.sin(t*.85)*.35,e.mesh.material.opacity=.45+(Math.sin(t*2.4)*.5+.5)*.45;let n=.85+(Math.sin(t*2)*.5+.5)*.3;e.mesh.scale.set(n,1,n)}for(let e of M){let t=(r*e.speed+e.ph)%5.2;e.mesh.position.y=e.baseY-t*.75,e.mesh.material.opacity=Math.max(0,.8-t*.15)}y.emissiveIntensity=1.1+Math.sin(r*2.2)*.25},dispose(){window.removeEventListener(`keydown`,Zn),window.removeEventListener(`keyup`,Qn),window.removeEventListener(`pointerdown`,$n),window.removeEventListener(`pointerup`,er),window.removeEventListener(`pointercancel`,tr),window.removeEventListener(`blur`,tr),R=!1,fe.remove(),d(),c!==null&&(cancelAnimationFrame(c),c=null),r&&=(r.pause(),r.currentTime=0,r.src=``,r.load(),null),On!==null&&(window.clearTimeout(On),On=null),Lt.splice(0).forEach(t=>e.remove(t.group)),Rt.splice(0).forEach(sn),en!==null&&(window.clearTimeout(en),en=null),st!==null&&st.remove(),ut!==null&&ut.remove(),fn.geometry.dispose(),fn.material.dispose(),Wt.dispose(),Gt.dispose(),Jt.dispose(),_n.dispose(),Xt.forEach(e=>e.dispose()),[gn,Yt,qt,ht,gt,_t,vt,yt,bt,xt,St,Ct,Bt,Vt,Ht,Ut,ln].forEach(e=>e.dispose()),Se.dispose(),Ce.dispose(),we.dispose(),Te.dispose(),Ee.dispose(),jn.dispose(),Fn.dispose(),Mn.dispose(),Nn.dispose(),Pn.dispose(),In.dispose(),Vn.dispose(),Un.dispose(),Hn.dispose(),Wn.dispose(),Be.dispose(),Ve.dispose(),Je.dispose(),He.dispose(),Ue.dispose(),We.dispose(),Ge.dispose(),qe.dispose(),Ye.material.dispose(),De.forEach(e=>{e.bone.dispose(),e.hi.dispose(),e.eye?.dispose()}),V.forEach(e=>e.dispose());let t=new Set;e.traverse(e=>{e.geometry&&!t.has(e.geometry)&&(t.add(e.geometry),e.geometry.dispose()),(Array.isArray(e.material)?e.material:e.material?[e.material]:[]).forEach(e=>{t.has(e)||(t.add(e),e.dispose())})}),e.clear()}};return or}function Br(e){let t=5.4,n=4.8,r=12/(Math.PI/2),i=new aa;i.background=new q(460806),i.fog=new ia(460806,7,44);let a=(()=>{let e=1337;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)})(),o=(e,t=128)=>{let n=document.createElement(`canvas`);n.width=n.height=t,e(Kg(n),t);let r=new Ya(n);return r.wrapS=r.wrapT=me,r.magFilter=ge,r.minFilter=ge,r.generateMipmaps=!1,r.colorSpace=kt,r},s=(e,t)=>{let n=Math.max(0,Math.min(255,e[0]*t)),r=Math.max(0,Math.min(255,e[1]*t)),i=Math.max(0,Math.min(255,e[2]*t));return`rgb(${n|0},${r|0},${i|0})`},c=o((e,t)=>{e.fillStyle=`#25271f`,e.fillRect(0,0,t,t);let n=t/2;for(let r=0;r<2;r++){let i=t/2,o=r%2*i/2;for(let t=-1;t<3;t++){let c=t*i+o,l=r*n,u=.88+a()*.24,d=[128*u,134*u,118*u];e.fillStyle=s(d,.9),e.fillRect(c+2,l+2,i-4,n-4),e.fillStyle=s(d,1.18),e.fillRect(c+2,l+2,i-4,4),e.fillRect(c+2,l+2,4,n-4),e.fillStyle=s(d,.62),e.fillRect(c+2,l+n-6,i-4,4),e.fillRect(c+i-6,l+2,4,n-4);for(let t=0;t<26;t++)e.fillStyle=s(d,.7+a()*.6),e.fillRect(c+6+a()*(i-14),l+6+a()*(n-14),2,2)}}}),l=o((e,t)=>{e.fillStyle=`#1e201a`,e.fillRect(0,0,t,t);let n=t/4,r=t/2;for(let t=-1;t<=4;t++){let i=t%2==0?0:r/2;for(let o=-1;o<3;o++){let c=o*r+i+r/2,l=t*n+n/2,u=.82+a()*.3,d=[118*u,126*u,110*u];e.fillStyle=s(d,.8),e.beginPath(),e.ellipse(c,l,r/2-2,n/2+4,0,0,Math.PI*2),e.fill(),e.fillStyle=s(d,1.12),e.beginPath(),e.ellipse(c-1,l-3,r/2-6,n/2-1,0,0,Math.PI*2),e.fill(),e.fillStyle=s(d,.9),e.beginPath(),e.ellipse(c,l+2,r/2-9,n/2-5,0,0,Math.PI*2),e.fill()}}}),u=new As({map:c,vertexColors:!0}),d=new As({map:l,vertexColors:!0}),f=new As({vertexColors:!0}),p=new J({color:16757575}),m=new X(.22,.4,.22);i.add(new Js(11122858,2435878,.9)),i.add(new sc(9083532,.5));let h=new rc(15920864,48,26,1.7);i.add(h);let g=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=Kg(e),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new Ya(t.canvas)})(),_={S:{id:`S`,sigma:0,dir:0,curved:!1},TL:{id:`TL`,sigma:1,dir:0,curved:!0},TR:{id:`TR`,sigma:-1,dir:0,curved:!0},UL:{id:`UL`,sigma:1,dir:1,curved:!0},UR:{id:`UR`,sigma:-1,dir:1,curved:!0},DL:{id:`DL`,sigma:1,dir:-1,curved:!0},DR:{id:`DR`,sigma:-1,dir:-1,curved:!0}};function v(e,t,n){if(!e.curved)return n.x=0,n.y=0,n.z=-t,n.psi=0,n.k=0,n;let i=t/r;return n.x=-e.sigma*r*(1-Math.cos(i)),n.z=-r*Math.sin(i),n.psi=e.sigma*i,n.k=e.dir*3/12,n.y=n.k*t,n}class y{pos=[];nor=[];uv=[];col=[];idx=[];v(e,t,n,r,i,a,o,s,c){let l=this.pos.length/3;return this.pos.push(e,t,n),this.nor.push(r,i,a),this.uv.push(o,s),this.col.push(c.r,c.g,c.b),l}tri(e,t,n){let r=this.pos,i=this.nor,a=r[t*3]-r[e*3],o=r[t*3+1]-r[e*3+1],s=r[t*3+2]-r[e*3+2],c=r[n*3]-r[e*3],l=r[n*3+1]-r[e*3+1],u=r[n*3+2]-r[e*3+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=i[e*3]+i[t*3]+i[n*3],h=i[e*3+1]+i[t*3+1]+i[n*3+1],g=i[e*3+2]+i[t*3+2]+i[n*3+2];d*m+f*h+p*g>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,r){this.tri(e,t,n),this.tri(e,n,r)}box(e,t,n,r,i,a=1,o=1){let s=new X(e,t,n);s.applyMatrix4(r);let c=s.attributes.position,l=s.attributes.normal,u=s.attributes.uv,d=s.index,f=this.pos.length/3;for(let e=0;e<c.count;e++)this.pos.push(c.getX(e),c.getY(e),c.getZ(e)),this.nor.push(l.getX(e),l.getY(e),l.getZ(e)),this.uv.push(u.getX(e)*a,u.getY(e)*o),this.col.push(i.r,i.g,i.b);for(let e=0;e<d.count;e++)this.idx.push(f+d.getX(e));s.dispose()}build(){let e=new Ci;return e.setAttribute(`position`,new hi(this.pos,3)),e.setAttribute(`normal`,new hi(this.nor,3)),e.setAttribute(`uv`,new hi(this.uv,2)),e.setAttribute(`color`,new hi(this.col,3)),e.setIndex(this.idx),e.computeBoundingSphere(),e.computeBoundingBox(),e}}let b=new q(13884623),x=new q(12569021),S=new q(13817539),C=new q(10133644),w=new q(4934976),T=new q(3750705),E=new q(2828847),D={};function O(e){let i=new y,a=new y,o=new y,s={x:0,y:0,z:0,psi:0,k:0},c=e.dir===0?0:-.5,l=e.curved?24:3,u=(e,t,n)=>({x:e.x+Math.cos(e.psi)*t,y:n,z:e.z-Math.sin(e.psi)*t}),d=(t,n)=>e.curved?t*(r+e.sigma*n)/r:t;for(let r of[-1,1]){let a=r*t/2,o=-1,f=-1;for(let t=0;t<=l;t++){let p=12*t/l;v(e,p,s);let m=u(s,a,s.y+c),h=u(s,a,s.y+n),g=-r*Math.cos(s.psi),_=r*Math.sin(s.psi),y=d(p,a)/2,x=i.v(m.x,m.y,m.z,g,0,_,y,m.y/2,b),S=i.v(h.x,h.y,h.z,g,0,_,y,h.y/2,b);t>0&&i.quad(o,x,S,f),o=x,f=S}}{let r=-1,i=-1;for(let o=0;o<=l;o++){let c=12*o/l;v(e,c,s);let d=Math.cos(s.psi),f=-Math.sin(s.psi),p=-Math.sin(s.psi),m=-Math.cos(s.psi),h=-f*s.k,g=f*p-d*m,_=d*s.k,y=Math.hypot(h,g,_)||1;h=-h/y,g=-g/y,_=-_/y;let b=u(s,-5.4/2,s.y+n),x=u(s,t/2,s.y+n),S=a.v(b.x,b.y,b.z,h,g,_,0,c/2,C),w=a.v(x.x,x.y,x.z,h,g,_,t/2,c/2,C);o>0&&a.quad(r,i,w,S),r=S,i=w}}if(e.dir===0){let n=-1,r=-1;for(let i=0;i<=l;i++){let o=12*i/l;v(e,o,s);let c=u(s,-5.4/2,0),d=u(s,t/2,0),f=a.v(c.x,0,c.z,0,1,0,0,o/2,S),p=a.v(d.x,0,d.z,0,1,0,t/2,o/2,S);i>0&&a.quad(n,r,p,f),n=f,r=p}}else for(let n=0;n<12;n++){let r=n*1,i=(n+1)*1,o=e.dir*3*n/12,s=e.dir*3*(n+1)/12,c={x:0,y:0,z:0,psi:0,k:0},l={x:0,y:0,z:0,psi:0,k:0};v(e,r,c),v(e,i,l);let d=u(c,-5.4/2,s),f=u(c,t/2,s),p=u(l,t/2,s),m=u(l,-5.4/2,s),h=a.v(d.x,s,d.z,0,1,0,0,r/2,S),g=a.v(f.x,s,f.z,0,1,0,t/2,r/2,S),_=a.v(p.x,s,p.z,0,1,0,t/2,i/2,S),y=a.v(m.x,s,m.z,0,1,0,0,i/2,S);a.quad(h,g,_,y);let b=e.dir*Math.sin(c.psi),x=e.dir*Math.cos(c.psi),C=Math.min(o,s),w=Math.max(o,s),T=u(c,-5.4/2,C),E=u(c,t/2,C),D=a.v(T.x,C,T.z,b,0,x,0,0,S),O=a.v(E.x,C,E.z,b,0,x,t/2,0,S),k=a.v(E.x,w,E.z,b,0,x,t/2,(w-C)/2,S),A=a.v(T.x,w,T.z,b,0,x,0,(w-C)/2,S);a.quad(D,O,k,A)}let f=new hr,p=new hr,m=new hr,h=n-c;for(let r=0;r<11.99;r+=4){v(e,r,s);for(let e of[-1,1]){let r=n=>u(s,e*(t/2-n),0),a=r(.31);f.makeRotationY(s.psi).setPosition(a.x,s.y+c+h/2,a.z),i.box(.62,h,.95,f,x,.5,h/2),a=r(.43),f.makeRotationY(s.psi).setPosition(a.x,s.y+n-.17,a.z),o.box(.86,.34,1.2,f,w),f.makeRotationY(s.psi).setPosition(a.x,s.y+.25,a.z),o.box(.86,.5,1.2,f,w)}let a=u(s,0,s.y+n-.21);p.makeRotationY(s.psi),m.makeRotationX(Math.atan(s.k)),f.copy(p).multiply(m).setPosition(a.x,a.y,a.z),o.box(t,.42,.7,f,T)}let g=[];[[2,-1],[8,1]].forEach(([n,r])=>{v(e,n,s);let i=r*(t/2-.62),a=u(s,i,0);f.makeRotationY(s.psi).setPosition(a.x,s.y+2.5,a.z),o.box(.26,.5,.26,f,E),f.makeRotationY(s.psi).setPosition(a.x,s.y+2.85,a.z),o.box(.46,.2,.46,f,E),g.push({x:a.x,y:s.y+3.15,z:a.z})});let _=[];for(let t=0;t<=12.01;t+=3)v(e,t,s),_.push(new U(s.x,s.y,s.z));return{stone:i.build(),flag:a.build(),trim:o.build(),torches:g,samples:_}}let k=e=>D[e.id]||(D[e.id]=O(e)),A=0;function j(){let e=new Z,t=new Y(void 0,u),n=new Y(void 0,d),r=new Y(void 0,f);e.add(t,n,r);let a=[0,1].map(()=>{let t=new Y(m,p),n=new Ca(new la({map:g,color:16755018,transparent:!0,opacity:.8,depthWrite:!1,blending:2,fog:!0}));return n.scale.setScalar(2.6),e.add(t,n),{flame:t,glow:n,phase:A+=1.7}});return e.visible=!1,i.add(e),{group:e,stone:t,flag:n,trim:r,flames:a,tp:_.S,s0:0,org:new U,yaw0:0}}let M=[];for(let e=0;e<7;e++)M.push(j());let N=[];function ee(e,t){let n=k(t);e.tp=t,e.stone.geometry=n.stone,e.flag.geometry=n.flag,e.trim.geometry=n.trim,e.flames.forEach((e,t)=>{let r=n.torches[t];e.flame.position.set(r.x,r.y,r.z),e.glow.position.set(r.x,r.y+.05,r.z+.05)}),e.group.visible=!0}function te(e){e.group.position.copy(e.org),e.group.rotation.y=e.yaw0,e.group.updateMatrix(),e.group.matrixWorldNeedsUpdate=!0}let ne=[],P=``,F=(e,t)=>e+Math.floor(Math.random()*(t-e+1));function re(){let e=[[`straight`,3],[`turn`,3],[`up`,2],[`down`,2]].filter(([e])=>e!==P||e===`straight`),t=e.reduce((e,[,t])=>e+t,0),n=Math.random()*t,r=`straight`;for(let[t,i]of e)if(n-=i,n<=0){r=t;break}P=r;let i=Math.random()<.5;if(r===`straight`)ne=Array(F(1,3)).fill(`S`);else if(r===`turn`){let e=Math.random();ne=e<.5?[i?`TL`:`TR`]:e<.75?i?[`TL`,`TL`]:[`TR`,`TR`]:i?[`TL`,`S`,`TR`]:[`TR`,`S`,`TL`]}else ne=r===`up`?Array(F(2,4)).fill(i?`UL`:`UR`):Array(F(2,4)).fill(i?`DL`:`DR`);r!==`straight`&&ne.push(`S`)}let I={x:0,y:0,z:0,psi:0,k:0};function ie(e,t,n,r){v(e,12,I);let i=Math.cos(n),a=Math.sin(n);return r.set(t.x+i*I.x+a*I.z,t.y+I.y,t.z-a*I.x+i*I.z),n+I.psi}let ae=new U,L=new U;function oe(e,t,n,r){let i=Math.cos(r),a=Math.sin(r);return e.set(n.x+i*t.x+a*t.z,n.y+t.y,n.z-a*t.x+i*t.z)}function se(e,t,n){let r=k(e).samples;for(let e=0;e<N.length-1;e++){let i=N[e],a=k(i.tp).samples;for(let e of r){oe(ae,e,t,n);for(let e of a)if(oe(L,e,i.org,i.yaw0),Math.abs(ae.y-L.y)<6.199999999999999&&Math.hypot(ae.x-L.x,ae.z-L.z)<7)return!0}}return!1}new U;function ce(e){let t=N[N.length-1],n=new U,r=t?ie(t.tp,t.org,t.yaw0,n):0,i=t?t.s0+12:0,a=e;a||=(ne.length||re(),ne.shift()),t&&se(_[a],n,r)&&(ne=[],a=[`S`,...[`TL`,`TR`,`UL`,`UR`,`DL`,`DR`].sort(()=>Math.random()-.5)].find(e=>!se(_[e],n,r))||`S`);let o=M.find(e=>!N.includes(e));o.org.copy(n),o.yaw0=r,o.s0=i,ee(o,_[a]),te(o),N.push(o)}function le(){let e=N[0].org.clone();e.lengthSq()<16e4||N.forEach(t=>{t.org.sub(e),te(t)})}let ue={x:0,y:0,z:0,psi:0,k:0};function R(e,t){let n=N[0];for(let t=N.length-1;t>=0;t--)if(e>=N[t].s0){n=N[t];break}let r=dn.clamp(e-n.s0,0,12);v(n.tp,r,ue);let i=Math.cos(n.yaw0),a=Math.sin(n.yaw0);return t.pos.set(n.org.x+i*ue.x+a*ue.z,n.org.y+ue.y,n.org.z-a*ue.x+i*ue.z),t.psi=n.yaw0+ue.psi,t.k=ue.k,t.right.set(Math.cos(t.psi),0,-Math.sin(t.psi)),t}let de={pos:new U,psi:0,k:0,right:new U},fe={pos:new U,psi:0,k:0,right:new U},pe={pos:new U,psi:0,k:0,right:new U},z=[];for(let t=0;t<8;t++){let t=e();t.group.scale.setScalar(1.25),t.group.visible=!1,t.legs.visible=!1,i.add(t.group),z.push({c:t,active:!1,vz:0,x:0,y:0,sc:0,phase:Math.random()*6,wob:0,wobSpeed:1,delay:0})}let B=2.4,he=e=>{let t=1+Math.floor(Math.random()*3),n=(Math.random()-.5)*2.6,r=1.7+Math.random()*1.4,i=7+Math.random()*5,a=N[N.length-1].s0+12-1;for(let o=0;o<t;o++){let t=z.find(e=>!e.active);if(!t)return;t.active=!0,t.delay=o*(.18+Math.random()*.35),t.vz=i*(.9+Math.random()*.25),t.x=dn.clamp(n+(Math.random()-.5)*1.6,-2,2),t.y=dn.clamp(r+(Math.random()-.5)*1,1,3.8),t.sc=Math.min(e+54,a),t.phase=Math.random()*6,t.wob=Math.random()*6,t.wobSpeed=.8+Math.random()*1.2,t.c.group.visible=!1}},_e=0,ve=0,ye=!1,be=!1,xe=0,Se=0,Ce=0,we=!1;return{scene:i,get active(){return ye},get paused(){return be},pause(){be=!0},resume(){ye&&(be=!1)},start(){for(ye=!0,be=!1,ve=0,B=2,z.forEach(e=>{e.active=!1,e.c.group.visible=!1}),N.forEach(e=>{e.group.visible=!1}),N=[],ne=[],P=`straight`,ce(`S`),ce(`S`);N.length<7;)ce();_e=4,we=!1},stop(){ye=!1},update(e,t,n){if(!ye||be)return;ve+=e;let r=Math.min(1,ve/1.2);for(_e+=3.4*e*(.35+.65*r);N.length>2&&_e>=N[2].s0;){let e=N.shift();e.group.visible=!1,ce(),le()}R(_e,de),R(_e+3.2,fe);let i=fe.psi,a=Math.atan(fe.k)*.45,o=dn.clamp(Va(de.psi,fe.psi)/3.2,-.3,.3);we||=(xe=i,Se=a,Ce=0,!0);let s=1-Math.exp(-e*4.5);xe+=Va(xe,i)*s,Se+=(a-Se)*s,Ce+=(o*.09-Ce)*s;let c=Math.sin(t*6.4)*.035,l=Math.sin(t*.7)*.1;n.position.set(de.pos.x+de.right.x*l,de.pos.y+2+c,de.pos.z+de.right.z*l),n.rotation.set(Se+Math.sin(t*.9)*.012-.01,xe+Math.sin(t*.45)*.03,Ce+Math.sin(t*6.4*.5)*.004,`YXZ`),R(_e+3.5,fe),h.position.set(fe.pos.x,fe.pos.y+3,fe.pos.z),h.intensity=48+Math.sin(t*9)*4+Math.sin(t*5.3)*3;for(let e=0;e<N.length;e++){let n=N[e].flames;for(let e=0;e<n.length;e++){let r=n[e],i=.85+.15*Math.sin(t*11+r.phase)*Math.sin(t*6.1+r.phase*2);r.flame.scale.set(1,.8+.5*i,1),r.glow.material.opacity=.55+.35*i}}B-=e,B<=0&&(he(_e),B=3.2+Math.random()*5.5),z.forEach(t=>{if(!t.active)return;if(t.delay>0){t.delay-=e;return}let n=t.c.group;if(n.visible=!0,t.sc-=t.vz*e,t.phase+=e*13,t.wob+=e*t.wobSpeed,t.sc<_e-5){t.active=!1,n.visible=!1;return}R(t.sc,pe);let r=-1.3+(Math.sin(t.phase)*.85+.15+1.3);t.c.wingR.rotation.z=r,t.c.wingL.rotation.z=-r,t.c.tail.rotation.x=.08,t.c.head.rotation.set(0,Math.sin(t.wob*2)*.2,0);let i=t.x+Math.sin(t.wob)*.55;n.position.set(pe.pos.x+pe.right.x*i,pe.pos.y+t.y+Math.sin(t.phase)*.1+Math.sin(t.wob*.7)*.25,pe.pos.z+pe.right.z*i),n.rotation.set(0,pe.psi+Math.cos(t.wob)*.18,Math.cos(t.wob)*.12)})},dispose(){Object.values(D).forEach(e=>{e.stone.dispose(),e.flag.dispose(),e.trim.dispose()}),M.forEach(e=>e.flames.forEach(e=>e.glow.material.dispose())),m.dispose(),p.dispose(),u.dispose(),d.dispose(),f.dispose(),c.dispose(),l.dispose(),g.dispose(),z.forEach(e=>e.c.group.traverse(e=>{e.geometry?.dispose?.();let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(e=>{e.map?.dispose?.(),e.dispose?.()})}))}}}let Hr=[],Ur=!1,Wr=null,Gr=null,Kr=null,qr=null,Jr=null,Yr=!1,Xr=!1;function Zr(){if(!Gr){if(Gr=document.querySelector(`#blog-archive`),!Gr)throw Error(`Blog archive element #blog-archive was not found.`);Kr=Gr.querySelector(`[data-archive-list]`),qr=Gr.querySelector(`.archive-article-plane`),Gr.querySelector(`.archive-status`),Gr.querySelector(`[data-archive-back]`)?.addEventListener(`click`,e=>{e.stopPropagation(),ri()}),Gr.addEventListener(`pointerdown`,e=>{e.stopPropagation()}),Gr.addEventListener(`wheel`,e=>{e.stopPropagation()},{passive:!0}),Gr.addEventListener(`click`,e=>{e.stopPropagation()})}}function Qr(e){let t=new Date(e.replace(` `,`T`));return Number.isNaN(t.getTime())?e.slice(0,10):new Intl.DateTimeFormat(void 0,{year:`numeric`,month:`short`,day:`2-digit`}).format(t)}async function $r(){if(!Ur)return Wr||(Wr=(async()=>{try{let e=window.postsData||`/data/posts.json`,t=e.startsWith(`/`)?e:`/${e.replace(/^\.?\//,``)}`,n=await fetch(t);if(!n.ok)throw Error(`HTTP ${n.status}`);let r=await n.json();if(!Array.isArray(r))throw Error(`posts.json must contain an array`);Hr=r.filter(e=>e&&typeof e.title==`string`&&typeof e.content==`string`).sort((e,t)=>new Date(t.date).getTime()-new Date(e.date).getTime()),Ur=!0,ei()}catch(e){console.error(`[archive] Failed to load data/posts.json`,e),Kr&&(Kr.innerHTML=`
                    <p class="archive-status">
                        THE ARCHIVE COULD NOT BE OPENED.
                        <br>
                        Check the data/posts.json path.
                    </p>
                `)}finally{Wr=null}})(),Wr)}function ei(){if(!Kr||!Gr)return;Kr.replaceChildren(),Hr.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.className=`archive-entry`,t.innerHTML=`
            <span class="archive-title"></span>
            <time class="archive-date"></time>
        `;let n=t.querySelector(`.archive-title`),r=t.querySelector(`.archive-date`);n.textContent=e.title,r.textContent=Qr(e.date),t.addEventListener(`click`,()=>{ni(e,t)}),Kr.appendChild(t)});let e=Gr.querySelector(`[data-archive-count]`);e&&(e.textContent=`${Hr.length} ENTRIES`)}function ti(){if(!Gr||Xr)return;Xr=!0,Yr=!1,Gr.classList.add(`is-visible`);let e=Gr.querySelector(`.archive-list-plane`),t=qr;e.style.visibility=`visible`,t.style.visibility=`hidden`,Hg.killTweensOf([e,t]),Hg.set(e,{opacity:0,z:-680,scale:.34,filter:`blur(5px)`}),Hg.to(e,{opacity:1,z:0,scale:1,filter:`blur(0px)`,duration:1.35,ease:`power3.out`,delay:.35}),$r(),ai=!1,mi(1.4)}function ni(e,t){if(!Gr||Yr||Jr)return;Yr=!0,Jr=e,n.select();let r=Gr.querySelector(`.archive-list-plane`),i=qr,a=Gr.querySelector(`[data-article-title]`),o=Gr.querySelector(`[data-article-content]`),s=Gr.querySelector(`[data-article-date]`),c=Gr.querySelector(`[data-article-cat]`),l=Gr.querySelector(`[data-article-author]`);a.textContent=e.title,s.textContent=Qr(e.date),c.textContent=e.categories?.filter(Boolean).join(`, `)??``,l.textContent=e.author??``,o.innerHTML=e.content,Hg.killTweensOf([r,i]),Hg.set(i,{opacity:0,z:-850,scale:.28,filter:`blur(8px)`}),Hg.to(r,{z:950,scale:2.15,opacity:0,filter:`blur(12px)`,duration:.82,ease:`power3.in`,onComplete:()=>{r.style.visibility=`hidden`}}),Hg.to(i,{z:0,scale:1,opacity:1,filter:`blur(0px)`,duration:1.18,delay:.24,ease:`power3.out`,onStart:()=>{i.style.visibility=`visible`},onComplete:()=>{Yr=!1,o.scrollTop=0}})}function ri(){if(!Gr||Yr||!Jr)return;Yr=!0;let e=Gr.querySelector(`.archive-list-plane`),t=qr;Hg.killTweensOf([e,t]),Hg.to(t,{z:850,scale:2,opacity:0,filter:`blur(12px)`,duration:.72,ease:`power3.in`,onComplete:()=>{t.style.visibility=`hidden`,Jr=null}}),Hg.set(e,{visibility:`visible`,opacity:0,z:-850,scale:.28,filter:`blur(8px)`}),Hg.to(e,{z:0,scale:1,opacity:1,filter:`blur(0px)`,duration:1.05,delay:.2,ease:`power3.out`,onComplete:()=>{Yr=!1}})}function ii(){Gr&&Xr&&(Xr=!1,Yr=!1,Jr=null,Hg.killTweensOf(Gr.querySelectorAll(`.archive-plane`)),Gr.classList.remove(`is-visible`),Hg.set(Gr.querySelectorAll(`.archive-plane`),{clearProps:`all`}),vi(),yi&&yi.resume())}let ai=!1,oi=`right`,si=null,ci=null,li=null;function ui(){if(!si)return;let e=oi===`right`;si.classList.toggle(`is-right`,e),si.classList.toggle(`is-left`,!e),si.classList.toggle(`is-docked`,ai),ci&&(ci.textContent=ai?e?`<`:`>`:e?`>`:`<`),li&&(li.textContent=ai?Gg().siteConfig.archiveDocked[0]:Gg().siteConfig.archiveDocked[1]),si.title=ai?Gg().siteConfig.archiveDocked[2]:Gg().siteConfig.archiveDocked[3],si.setAttribute(`aria-label`,ai?Gg().siteConfig.archiveDocked[4]:Gg().siteConfig.archiveDocked[5]),si.setAttribute(`aria-expanded`,ai?`false`:`true`)}function di(){if(si)return si;let e=document.createElement(`button`);e.type=`button`,e.className=`archive-tab`;let t=document.createElement(`span`);t.className=`archive-tab-arrow`;let r=document.createElement(`span`);return r.className=`archive-tab-label`,e.append(t,r),ci=t,li=r,e.addEventListener(`pointerdown`,e=>e.stopPropagation()),e.addEventListener(`click`,e=>{e.stopPropagation(),n.blip(),_i()}),document.body.appendChild(e),si=e,ui(),e}let pi=null;function mi(e=0){let t=di();ui(),pi?.kill(),pi=Hg.delayedCall(e,()=>{Xr&&t.classList.add(`is-shown`)})}function gi(){pi?.kill(),pi=null,si?.classList.remove(`is-shown`)}function _i(){if(!Gr||!Xr)return;let e=!ai;if(Hg.killTweensOf(Gr),ai=e,e){let e=Gr.querySelector(`.archive-panel`)?.getBoundingClientRect(),t=e&&e.width>40?e.left+e.width/2:window.innerWidth;oi=Math.abs(t-window.innerWidth/2)>40&&t<window.innerWidth/2?`left`:`right`;let n=oi===`right`?1:-1;Gr.style.pointerEvents=`none`,Gr.setAttribute(`inert`,``),ui(),Hg.to(Gr,{x:n*(window.innerWidth+80),duration:.75,ease:`power3.inOut`,onComplete:()=>{ai&&Gr&&(Gr.style.visibility=`hidden`)}})}else{let e=oi===`right`?1:-1;Gr.style.visibility=``,Gr.style.pointerEvents=``,Gr.removeAttribute(`inert`),ui(),Hg.fromTo(Gr,{x:e*(window.innerWidth+80)},{x:0,duration:.8,ease:`power3.out`,onComplete:()=>{Gr&&Hg.set(Gr,{clearProps:`transform`})}})}}function vi(){ai=!1,Gr&&(Hg.killTweensOf(Gr),Hg.set(Gr,{clearProps:`transform`}),Gr.style.visibility=``,Gr.style.pointerEvents=``,Gr.removeAttribute(`inert`)),gi()}let yi=null,bi=!1,xi=null,Si=document.getElementById(`blog-castle-back-btn`),wi=e=>{e?Si?.classList.add(`shown`):Si?.classList.remove(`shown`)},Ti=e=>{e.stopPropagation(),ki()};Si.addEventListener(`click`,Ti);let Ei=(e,t,n)=>{let r=Ie;return new U(r.position.x+e,V.position.y+r.position.y+t,r.position.z+n)},Di=!1;function Oi(){if(W.active&&qn(),fa||da!==`exterior`||!Le.ready)return;fa=!0,rt=!0,n.warp(),wa.classList.remove(`visible`),Di=parseFloat(getComputedStyle(Ta).opacity||`0`)>.5,Hg.to(Ta,{opacity:0,y:24,duration:.35,pointerEvents:`none`}),za?.classList.add(`hidden-in-interior`),Hg.killTweensOf(ga),va=0,ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,pa.copy(S.position),ma.copy(w);let e=S.position.clone(),t=V.rotation.y,r=t+Va(t,0),i={p:0},a=()=>{let t=new uo([e,Ei(0,9,62),Ei(0,5,24),Ei(0,3.1,8),Ei(0,2.7,2.4)],!1,`centripetal`),n=new uo([w.clone(),Ei(0,3.4,0),Ei(0,2.9,0),Ei(0,2.7,-8),Ei(0,2.6,-12)],!1,`centripetal`);pa.copy(t.getPoint(i.p)),ma.copy(n.getPoint(i.p))},o=()=>{yi||=Br(pe),yi.start(),bi=!0,da=`dungeon`,Le.hover=!1,S.fov=62,S.updateProjectionMatrix(),v.uniforms.uWarp.value=0};Hg.timeline({onComplete:()=>{fa=!1,u.style.cursor=`default`,wi(!0)}}).to(V.rotation,{y:r,duration:1.7,ease:`sine.inOut`},0).to(i,{p:1,duration:3.5,ease:`power2.inOut`,onUpdate:a},0).to(S,{fov:64,duration:2.6,ease:`sine.inOut`,onUpdate:()=>S.updateProjectionMatrix()},.3).to(Le,{enter:1,duration:1.3,ease:`power2.out`},1.2).to(v.uniforms.uWarp,{value:.4,duration:1.8,ease:`sine.inOut`},.5).to(v.uniforms.uFade,{value:1,duration:.7,ease:`power2.in`},2.85).add(()=>{o(),Le.enter=0},3.55).to(v.uniforms.uFade,{value:0,duration:1.1,ease:`power2.out`},3.7).add(()=>{Zr(),ti()},4.85)}function ki(){if(fa||!bi)return;fa=!0,wi(!1),ii(),n.warp();let e=Ei(0,3.1,8),t=Ei(0,2.9,0),r=Hg.timeline();r.to(v.uniforms.uFade,{value:1,duration:.6,ease:`power2.in`},0).add(()=>{yi.stop(),bi=!1,pa.copy(Ei(0,2.7,2.4)),ma.copy(Ei(0,2.6,-12)),S.position.copy(pa),Le.enter=1,S.fov=64,S.updateProjectionMatrix()},.65).to(v.uniforms.uFade,{value:0,duration:.8,ease:`power2.out`},.7);let i={p:0},a=Ei(0,2.7,2.4),o=Ei(0,4.6,24),s=Ei(0,5,58);r.to(i,{p:1,duration:3.2,ease:`power2.inOut`,onUpdate:()=>{let n=new uo([a,e,o,s,C.clone()],!1,`centripetal`),r=new uo([Ei(0,2.6,-12),t,Ei(0,3.4,0),Ei(0,6,0),w.clone()],!1,`centripetal`);pa.copy(n.getPoint(i.p)),ma.copy(r.getPoint(i.p))}},.7).to(S,{fov:45,duration:2.4,ease:`sine.inOut`,onUpdate:()=>S.updateProjectionMatrix()},.9).to(Le,{enter:0,duration:1.6,ease:`power2.inOut`},2.2).add(()=>{da=`exterior`,rt=!1,fa=!1,va=0,ya=0,ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,Di&&Hg.to(Ta,{opacity:1,y:0,duration:.45,pointerEvents:`auto`})},3.95).eventCallback(`onComplete`,()=>{za?.classList.remove(`hidden-in-interior`)})}function Ai(e=`about`){if(W.active&&qn(),fa)return;fa=!0,rt=!0,n.warp(),Hg.to(Ta,{opacity:0,y:24,duration:.35,pointerEvents:`none`}),Hg.killTweensOf(ga),va=0,pa.copy(S.position),ma.copy(w);let t=V.rotation.y,r=t+Va(t,0),i=Na[e],a=nt.doorZ,o=(e,t,n)=>new U(e,t,n),s=new uo([pa.clone(),o(0,-4,a+24),o(0,-3.4,a+4),o(0,-3,a-14),o(...i.camPos)],!1,`centripetal`),c=new uo([ma.clone(),o(0,-3.2,8),o(0,-3,-3),o(0,-2.9,-7),o(...i.lookAt)],!1,`centripetal`),l=2.25,d={p:0},f=()=>{pa.copy(s.getPoint(d.p)),ma.copy(c.getPoint(d.p))};ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,Hg.timeline({onComplete:()=>{V.rotation.y=0,da=e,Ro=null,u.style.cursor=`grab`,fa=!1,Ba(e),e===`works`&&(rn(),Gt()),Hg.to(Ea,{opacity:1,y:0,duration:.45,ease:`back.out(1.4)`})}}).to(V.rotation,{y:r,duration:1.8,ease:`sine.inOut`},0).to(d,{p:.47058823529411764,duration:2,ease:`power1.in`,onUpdate:f},0).to(d,{p:1,duration:l,ease:`sine.out`,onUpdate:f},2).to(S,{fov:66,duration:1.8,ease:`sine.inOut`,onUpdate:()=>S.updateProjectionMatrix()},.2).to(S,{fov:46,duration:l*.85,ease:`sine.out`,onUpdate:()=>S.updateProjectionMatrix()},2).to(v.uniforms.uWarp,{value:.45,duration:1.6,ease:`sine.inOut`},.3).to(v.uniforms.uWarp,{value:0,duration:l*.75,ease:`sine.out`},2)}function ji(e){if(fa||e===da)return;if(e===`exterior`){Mi();return}fa=!0,n.select(),nn(),da=e,Ro&&Ro.scale.setScalar(1),Ro=null,u.style.cursor=`grab`,Ba(e),Hg.killTweensOf(ga),pa.copy(S.position),ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,e===`about`&&wt&&wt.pts.forEach(e=>{e.cur.set(e.base.x+(Math.random()-.5)*11,e.base.y+(Math.random()-.5)*7,e.base.z+(Math.random()-.5)*7)});let t=Na[e],r=e===`works`?-.48:e===`about`?.48:.32;Hg.timeline({onComplete:()=>{V.rotation.y=0,fa=!1,e===`works`&&(rn(),Gt()),e===`works`&&ln()}}).to(v.uniforms.uWarp,{value:.32,duration:.35,yoyo:!0,repeat:1},0).to(V.rotation,{y:r,duration:.48,ease:`power2.in`},0).to(V.rotation,{y:0,duration:.55,ease:`power2.out`},.48).to(pa,{x:t.camPos[0],y:t.camPos[1],z:t.camPos[2],duration:1.03,ease:`power3.inOut`},0).to(ma,{x:t.lookAt[0],y:t.lookAt[1],z:t.lookAt[2],duration:1.03,ease:`power3.inOut`},0)}function Mi(){if(fa)return;fa=!0,n.warp(),Hg.to(Ea,{opacity:0,y:120,duration:.35}),Hg.killTweensOf(ga),pa.copy(S.position),ga.yaw=0,ga.pitch=0,_a.yaw=0,_a.pitch=0,Ba(`exterior`);let e=nt.doorZ,t=(e,t,n)=>new U(e,t,n),r=new uo([pa.clone(),t(0,-2.8,e-11),t(0,-3.4,e),t(0,-4.2,e+18),C.clone()],!1,`centripetal`),i=new uo([ma.clone(),t(0,-2.8,-8),t(0,-3,-4),t(0,-2,0),w.clone()],!1,`centripetal`),a={p:0},o=()=>{pa.copy(r.getPoint(a.p)),ma.copy(i.getPoint(a.p))};Hg.to(v.uniforms.uWarp,{value:.85,duration:.4,delay:.9,yoyo:!0,repeat:1}),Hg.to(S,{fov:45,duration:1.2,delay:.9,onUpdate:()=>S.updateProjectionMatrix()}),Hg.to(V.rotation,{y:0,duration:1.25,ease:`power3.inOut`}),Hg.timeline({onComplete:()=>{da=`exterior`,fa=!1,rt=!1,va=0,ya=0,za?.classList.remove(`hidden-in-interior`),Hg.to(Ta,{opacity:1,y:0,duration:.45,pointerEvents:`auto`})}}).to(a,{p:.5,duration:1.15,ease:`power1.in`,onUpdate:o}).to(a,{p:1,duration:1.3,ease:`power2.out`,onUpdate:o})}let Ni=document.getElementById(`explore-btn`),Pi=()=>{Ai(`about`),za?.classList.add(`hidden-in-interior`)};Ni?.addEventListener(`click`,Pi);let Fi=[];document.querySelectorAll(`.top-nav-btn`).forEach(e=>{let t=()=>{let t=e.dataset.zone;if(!fa&&t){if(wa.classList.remove(`visible`),t===`warp-gate`){if(da!==`exterior`)return;Hg.killTweensOf(ga),Hg.to(ga,{yaw:0,pitch:.3,duration:.8,ease:`power2.out`}),va=.85}else if(t===`blog`){if(da!==`exterior`)return;if(!Le.ready){console.warn(`[blog] Castle door is not ready yet.`);return}Oi()}else za&&za.classList.add(`hidden-in-interior`),da===`exterior`?Ai(t):ji(t)}};e.addEventListener(`click`,t),Fi.push({btn:e,handler:t})});let Ii=[];document.querySelectorAll(`.nav-btn`).forEach(e=>{let t=()=>ji(e.dataset.zone??``);e.addEventListener(`click`,t),Ii.push({btn:e,handler:t})});let Li={robe:3754897,robeEmissive:1055560,robeTrim:6452930,robeTrimEmissive:1582676,cloak:3420255,cloakEmissive:1051948,dark:2433852,darkEmissive:526104,gold:14726747,goldEmissive:3744519,gem:10289151,eye:7600383,faceVoid:131850},Ri={robe:5672379,robeEmissive:1847371,robeTrim:13137317,robeTrimEmissive:4727614,cloak:4217745,cloakEmissive:1647680,dark:2634575,darkEmissive:1120299,gem:15305419,eye:16113649},zi={robe:1478143,robeEmissive:6819867,robeTrim:14085375,robeTrimEmissive:1478143,cloak:8072383,cloakEmissive:4721432,dark:6558499,darkEmissive:2820369,gem:14085375,eye:16770524},Bi={minX:-18.5,maxX:16.5,minZ:-17,maxZ:7.5},Vi=[`My creator is a huge gamer, which is why the site is styled like this!`,`Got a project or request in mind? Feel free to email me at uiuxlab@gmail.com!`,`If you like my work, don't forget to bookmark this site!`,`This is the author's personal sandbox—doing whatever I love here.`,`No rules or limits here, feel free to explore!`,`I'm super excited that my little corner of the internet is finally live!`,`Since you're already here, stick around and play for a bit! Hope you like the site.`,`We focus on creative design and development—pretty awesome, right?`],Hi=[`This bridge looks a little unstable... but the volcano is worth the trip!`,`I wonder what secrets are hiding inside that volcano.`,`The pocket watch keeps ticking. I should keep moving!`,`Careful with those gaps. One wrong step and it's a long fall!`,`I take this route every day. The view never gets old.`,`Almost there! I can feel the heat from the crater.`],Ui=[],Gi=(e,t)=>{e.width=e.height=24;let n=Kg(e);if(!n)return;let r=t===`bridge`?{hood:`#8b542f`,hoodLight:`#c18a4d`,hoodDark:`#422b28`,shadow:`#241e25`,eye:`#f4c95d`,eyeGlow:`#fff1a8`}:{hood:`#60458f`,hoodLight:`#9876c5`,hoodDark:`#34284f`,shadow:`#1c1930`,eye:`#77e6df`,eyeGlow:`#d1fffa`},i=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};n.clearRect(0,0,24,24),i(7,1,10,2,r.hoodDark),i(5,3,14,3,r.hoodDark),i(3,6,18,5,r.hoodDark),i(2,10,20,8,r.hoodDark),i(3,18,18,4,r.hoodDark),i(5,22,14,2,r.hoodDark),i(8,2,8,2,r.hoodLight),i(6,4,12,3,r.hood),i(4,7,16,5,r.hood),i(4,12,16,7,r.hood),i(5,19,14,3,r.hood),i(6,5,3,2,r.hoodLight),i(4,8,2,6,r.hoodLight),i(6,16,2,4,r.hoodDark),i(7,8,10,10,r.shadow),i(5,11,14,4,r.shadow),i(7,11,3,2,r.eye),i(14,11,3,2,r.eye),i(8,11,1,1,r.eyeGlow),i(15,11,1,1,r.eyeGlow),i(8,15,8,3,r.hoodDark),i(5,18,14,3,r.hoodDark)},Ki=e=>{let t=Gg().siteConfig||{},n=e===`bridge`&&t.bridgeChat||t.chat,r=e===`bridge`?Hi:Vi;return(Array.isArray(n)?n:r).filter(e=>typeof e==`string`&&e.trim())},qi=e=>{if(!En||!G)return!1;for(let t=e;t;t=t.parent)if(t===G.scene)return!1;return!0},Ji=(e,t,n)=>{if(qi(t))return;let r=Ki(e);if(!r.length)return;let i=Ui.find(t=>t.key===e)?.node;if(!i){i=document.createElement(`div`),i.className=`wizard-dialogue`;let n=document.createElement(`canvas`);Gi(n,e);let r=document.createElement(`span`);i.append(n,r),document.body.appendChild(i),Ui.push({root:t,node:i,expires:0,key:e})}let a=Ui.find(t=>t.key===e);a.root=t,a.expires=performance.now()+5200;let o=i.querySelector(`span`);o&&(o.textContent=r[Math.floor(Math.random()*r.length)]),i.classList.remove(`is-visible`),i.offsetWidth,setTimeout(()=>{i.classList.add(`is-visible`)},2500)},Xi=e=>{let t=new U;Ui.forEach(n=>{e>=n.expires||da!==`exterior`&&da!==`far`||fa||qi(n.root)?n.node.classList.remove(`is-visible`):(n.root.getWorldPosition(t),t.project(S),t.z<-1||t.z>1||Math.abs(t.x)>1.25||Math.abs(t.y)>1.25?n.node.classList.remove(`is-visible`):(n.node.style.left=`${(t.x*.5+.5)*window.innerWidth}px`,n.node.style.top=`${(-t.y*.5+.5)*window.innerHeight}px`))})},Zi={forward:!1,backward:!1,left:!1,right:!1,jump:!1},Qi=(e,t)=>{switch(e){case`KeyW`:case`ArrowUp`:return Zi.forward=t,!0;case`KeyS`:case`ArrowDown`:return Zi.backward=t,!0;case`KeyA`:case`ArrowLeft`:return Zi.left=t,!0;case`KeyD`:case`ArrowRight`:return Zi.right=t,!0;case`Space`:return Zi.jump=t,!0;default:return!1}},$i=e=>{let t=e.target;(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&Qi(e.code,!0)&&e.code.startsWith(`Arrow`)&&e.preventDefault()},ea=e=>{Qi(e.code,!1)},ta=()=>{Zi.forward=!1,Zi.backward=!1,Zi.left=!1,Zi.right=!1};window.addEventListener(`keydown`,$i,{passive:!1}),window.addEventListener(`keyup`,ea),window.addEventListener(`blur`,ta);function na(e={}){let t=new Z,n=e.groundY??-.25,r=.24,i=e.scale??1.2,a={...Bi,...e.bounds||{}},o=e.patrol??null,s=o?null:e.wander??null,c=.52,l=e.contactVisitChance??.38,u=e.conveyors??[{x:-19.5,z:-2,width:3.2,depth:15},{x:-11.5,z:-2,width:3.2,depth:15},{x:11.5,z:-2,width:3.2,depth:15},{x:19.5,z:-2,width:3.2,depth:15}],d=e.obstacles??[{x:-22,z:6.5,radius:1.55,type:`candle`},{x:-15.5,z:-5.5,radius:1.65,type:`candle`},{x:15.5,z:-5.5,radius:1.65,type:`candle`},{x:-22.5,z:3.5,radius:1.35,type:`pylon`},{x:-8,z:13.5,radius:1.35,type:`pylon`},{x:8.2,z:13,radius:1.35,type:`pylon`},{x:22.5,z:3.5,radius:1.35,type:`pylon`},{x:-7,z:-19.5,radius:1.35,type:`pylon`},{x:7,z:-19.5,radius:1.35,type:`pylon`}],f=4.2,p=0,m=!1,h=0,g=0,_=e.pauseWhenWarpGateVisible??!0,v=()=>{if(!_)return!1;try{let e=Jn===void 0?null:Jn;if(e)return typeof e.visible==`boolean`?e.visible:e.mesh&&typeof e.mesh.visible==`boolean`?e.mesh.visible:e.group&&typeof e.group.visible==`boolean`?e.group.visible:!0}catch{}return!1},y=null,b=[],x=0,C=()=>!1,w=()=>!1,T=()=>!1,E=()=>{b=[],x=0};if(e.keyboardControl){let i=new U,o=c*.8,l=c*.5,_=r-n,v=[],O=new U,k=new U,A=new U,N=(e,t,n,r)=>Math.abs(t-e.x)<=e.width*.5+r&&Math.abs(n-e.z)<=e.depth*.5+r,ee=()=>{if(v.length=0,yn===void 0||!yn.length||ot===void 0)return;ot.getWorldScale(A);let e=Math.max(1e-4,A.x);for(let t of yn){let n=t.root||t.holder;if(!n)continue;n.updateWorldMatrix(!0,!1),n.getWorldPosition(O),n.getWorldScale(k);let r=ot.worldToLocal(O);v.push({x:r.x,z:r.z,r:1*Math.max(k.x,k.z)/e})}},te=(e,t,n)=>{if(!s){if(!(e>=a.minX&&e<=a.maxX&&t>=a.minZ&&t<=a.maxZ))return!0;for(let n of d)if(Math.hypot(e-n.x,t-n.z)<n.radius+o)return!0;for(let n of v)if(Math.hypot(e-n.x,t-n.z)<n.r+o)return!0;if(n<_-.05){for(let n of u)if(N(n,e,t,o))return!0}return!1}if(!Et.isWalkable(e,t))return!0;for(let r of Et.obstacles)if(Mt(r,e,t,o)&&(r.height>At||n<r.height-.05))return!0;return!1},ne=(e,t)=>{if(!s){for(let n of u)if(N(n,e,t,l))return _;return 0}let n=0;for(let r of Et.obstacles)r.height>At||Mt(r,e,t,l)&&(n=Math.max(n,r.height));return n},P=()=>{let e=new U;return S.getWorldDirection(e),e.y=0,e.lengthSq()<1e-6?e.set(0,0,-1):e.normalize(),{fwd:e,right:new U(-e.z,0,e.x)}},F=.6,re=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],I={x:0,z:0},ie=0,ae=0,L=0,oe=0,se=1/0,ce=(e,t)=>te(e,t,0),le=(e,t)=>{let n=Math.max(1,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)/.25));for(let r=1;r<=n;r++){let i=r/n;if(ce(e.x+(t.x-e.x)*i,e.z+(t.z-e.z)*i))return!1}return!0},ue=(e,t,n,r)=>{let i=Math.min(e,n)-12,a=Math.min(t,r)-12,o=Math.ceil((Math.max(e,n)+12-i)/F)+1,s=Math.ceil((Math.max(t,r)+12-a)/F)+1;if(o*s>16e4)return{path:[],reached:!1};let c=e=>dn.clamp(Math.round((e-i)/F),0,o-1),l=e=>dn.clamp(Math.round((e-a)/F),0,s-1),u=l(t)*o+c(e),d=l(r)*o+c(n),f=d%o,p=Math.floor(d/o),m=new Uint8Array(o*s),h=e=>{if(e===u||e===d)return!0;let t=m[e];if(t===0){let n=e%o,r=Math.floor(e/o);t=ce(i+n*F,a+r*F)?2:1,m[e]=t}return t===1},g=e=>Math.hypot((e%o-f)*F,(Math.floor(e/o)-p)*F),_=[],v=[],y=(e,t)=>{let n=_.length;for(_.push(e),v.push(t);n>0;){let t=n-1>>1;if(_[t]<=e)break;_[n]=_[t],v[n]=v[t],n=t}_[n]=e,v[n]=t},b=()=>{let e=v[0],t=_.pop(),n=v.pop(),r=_.length;if(r>0){let e=0;for(;;){let n=e*2+1;if(n>=r||(n+1<r&&_[n+1]<_[n]&&n++,_[n]>=t))break;_[e]=_[n],v[e]=v[n],e=n}_[e]=t,v[e]=n}return e},x=new Float32Array(o*s).fill(1/0),S=new Int32Array(o*s).fill(-1),C=new Uint8Array(o*s);x[u]=0,y(g(u),u);let w=u,T=g(u),E=!1,D=0;for(;v.length>0&&D<6e4;){let e=b();if(C[e])continue;if(C[e]=1,D++,e===d){E=!0,w=e;break}let t=g(e);t<T&&(T=t,w=e);let n=e%o,r=Math.floor(e/o);for(let[t,i]of re){let a=n+t,c=r+i;if(a<0||c<0||a>=o||c>=s)continue;let l=c*o+a;if(C[l]||!h(l)||t!==0&&i!==0&&(!h(r*o+a)||!h(c*o+n)))continue;let u=x[e]+(t!==0&&i!==0?Math.SQRT2:1)*F;u<x[l]&&(x[l]=u,S[l]=e,y(u+g(l),l))}}let O=[];for(let e=w;e!==-1;e=S[e])O.push({x:i+e%o*F,z:a+Math.floor(e/o)*F});O.reverse(),O[0]={x:e,z:t},E&&(O[O.length-1]={x:n,z:r});let k=[O[0]],A=0;for(;A<O.length-1;){let e=Math.min(O.length-1,A+30);for(;e>A+1&&!le(O[A],O[e]);)e--;k.push(O[e]),A=e}return{path:k,reached:E}};C=(n,r)=>{if(e.keyboardEnabled&&!e.keyboardEnabled()||(s||ee(),ce(n,r)))return!1;let i=t.position.x,a=t.position.z;if(Math.hypot(n-i,r-a)>110)return!1;let o=ue(i,a,n,r);return o.path.length===0||!o.reached&&o.path.length<2?!1:(b=o.path,x=0,I.x=n,I.z=r,ie=0,ae=0,L=i,oe=a,!0)},w=(e,t)=>(s||ee(),!ce(e,t)),T=(e,t,n)=>{if(!s)return!1;for(let r of Et.obstacles)if(Mt(r,e,n,0)&&t<Et.groundY(r.x,r.z)+Math.min(r.height,24))return!0;return!1};let R=n=>{let r=t.position.x,a=t.position.z;for(;x<b.length;){let t=b[x],o=Math.hypot(t.x-r,t.z-a),s=x===b.length-1;if(o<=(s?.05:.4))x++;else{if(ae+=n,ae>=.5){let t=Math.hypot(r-L,a-oe);if(ae=0,L=r,oe=a,t<(e.keyboardSpeed??f)*.5*.2){if(ie>=2)return E(),!1;ie++;let e=ue(r,a,I.x,I.z);if(e.path.length<2)return E(),!1;b=e.path,x=0;continue}}return i.set((t.x-r)/o,0,(t.z-a)/o),se=s?o:1/0,!0}}return E(),!1};y=r=>{let a=Math.min(Math.max(r||.016,0),.05),o=!e.keyboardEnabled||e.keyboardEnabled(),c=o?+!!Zi.right-!!Zi.left:0,l=o?+!!Zi.forward-!!Zi.backward:0,u=c!==0||l!==0,d=o&&!!Zi.jump;b.length>0&&(!o||u)&&E();let _=b.length>0;u||d||_?p=3.5:p>0&&(p=Math.max(0,p-a));let v=p<=0&&h>.02,y=p>0||v;if(y&&!m&&(j.rotation.y=0,h=It===`jump`?Math.max(0,Ne):0,g=0,It===`jump`&&(It=`walk`),Ne=0,!s&&Me>n+.01&&(h+=Me-n,Me=n)),!y&&m&&(h=0,g=0,Pt=t.rotation.y,Ft=Pt,It=`walk`,Lt=`walk`,Rt=0,zt=3.5+Math.random()*3.5,Bt=1,Vt=0,Jt=0,Yt=t.position.x,Xt=t.position.z),m=y,!y)return!1;let x=u;se=1/0;let S=_&&R(a);if(S)x=!0;else if(u){let{fwd:e,right:t}=P();i.set(0,0,0).addScaledVector(e,l).addScaledVector(t,c),i.lengthSq()>1e-6&&i.normalize()}else v&&(i.set(Math.sin(t.rotation.y),0,Math.cos(t.rotation.y)),x=!0);if(x){s||ee();let n=t.position.x,r=t.position.z,o=e.keyboardSpeed??f,u=Math.min(o*a,se),d=i.x*u,p=i.z*u;if(te(n,r,h)||!te(n+d,r+p,h)?(t.position.x=n+d,t.position.z=r+p):te(n+d,r,h)?te(n,r+p,h)||(t.position.z=r+p):t.position.x=n+d,!(e.keyboardKeepFacingOnBackward&&!S&&l<0&&c===0)){let e=Math.atan2(i.x,i.z),n=Math.atan2(Math.sin(e-t.rotation.y),Math.cos(e-t.rotation.y));t.rotation.y+=n*Math.min(1,a*14),Pt=t.rotation.y}}s&&Zt(a);let C=ne(t.position.x,t.position.z),w=h<=C+.001&&g<=0;return d&&w&&(g=Math.sqrt(2*Dt*1.6)),g-=Dt*a,h+=g*a,h<=C&&(h=C,g<0&&(g=0)),h>C+.02?sn():x?e.keyboardRun?st(a):at(a):(ke.rotation.x*=.7,Ae.rotation.x*=.7,Ce.rotation.x*=.7,De.rotation.x*=.7,_e.rotation.x*=.7,be.rotation.x*=.7,M.position.y=D*3),j.rotation.y=0,Ne=h,j.position.y=Me+h,it(),!0}}let D=.065*i,O=(e,t=0,n=.72,r=.1)=>new Q({color:e,emissive:t,emissiveIntensity:t?.32:0,roughness:n,metalness:r,flatShading:!0}),k=new J({color:526618,transparent:!0,opacity:.38,depthWrite:!1}),A=new Y(new Za(D*12,24),k);A.rotation.x=-Math.PI/2,A.position.y=n+.012,t.add(A);let j=new Z;j.position.y=n,t.add(j);let M=new Z;M.position.y=D*3,j.add(M);let N={...Li,...e.palette||{}},ee=(e,t)=>{let n=new q(e);return t>=0?n.lerp(new q(16777215),t).getHex():n.multiplyScalar(1+t).getHex()},te=O(N.dark,N.darkEmissive,.85),ne=O(N.robe,N.robeEmissive,.76,.12),P=O(N.robeTrim,N.robeTrimEmissive,.7,.14),F=O(ee(N.cloak,.24),ee(N.cloak,-.58),.72,.12),re=O(N.cloak,N.cloakEmissive,.8,.1),I=O(ee(N.cloak,-.32),ee(N.cloak,-.72),.88,.08),ie=O(ee(N.gold,.4),ee(N.gold,-.55),.38,.32),ae=O(N.gold,N.goldEmissive,.46,.3),L=O(ee(N.gold,-.42),ee(N.gold,-.7),.6,.25);O(15397119,1712182,.35,.3),O(11188440,1383216,.45,.3),O(7110056,922660,.55,.25);let oe=O(5978658,1182213,.85,.05),se=new J({color:N.faceVoid}),ce=new J({color:N.eye}),le=new J({color:N.gem}),ue=new J({color:16777215}),R=Ke(N.gem,D*9,.5),de=Ke(N.gem,D*6,.4),fe=()=>{let e=(e,t,n)=>{e.color.setHex(t),e.emissive.setHex(n)};e(F,ee(N.cloak,.24),ee(N.cloak,-.58)),e(re,N.cloak,N.cloakEmissive),e(I,ee(N.cloak,-.32),ee(N.cloak,-.72)),e(te,N.dark,N.darkEmissive),e(ne,N.robe,N.robeEmissive),e(P,N.robeTrim,N.robeTrimEmissive),e(ae,N.gold,N.goldEmissive),e(ie,ee(N.gold,.4),ee(N.gold,-.55)),e(L,ee(N.gold,-.42),ee(N.gold,-.7)),se.color.setHex(N.faceVoid),ce.color.setHex(N.eye),le.color.setHex(N.gem),R.material.color.setHex(N.gem),de.material.color.setHex(N.gem)},pe=e=>{Object.assign(N,e),fe()},z=D*.5,me=new Map,B=(e,t,n,r,i,a,o,s)=>{let c=new X(i*z,a*z,o*z);c.translate((t+i/2)*z,(n+a/2)*z,(r+o/2)*z);let l=me.get(e);l||(l=new Map,me.set(e,l));let u=l.get(s)??[];u.push(c),l.set(s,u)},he=()=>{me.forEach((e,t)=>{e.forEach((e,n)=>{let r=Ug(e,!1);e.forEach(e=>e.dispose()),r&&t.add(new Y(r,n))})}),me.clear()},ge=e=>e+1.5-6,_e=new Z;M.add(_e);let ve=2.5;for(let e=0;e<22;e++){let t=(1-e/21)**1.25,n=7.8+14.4*t,r=6.6+11.2*t,i=ve+e*1.1590909090909092,a=e<5?I:e>16?F:re;if(B(_e,-n/2,ge(i),-r/2,n,1.2790909090909093,r,a),e>=4&&e<=18){let t=Math.max(1.2,n*.14),a=e%2==0?F:I;B(_e,-n*.34-t/2,ge(i),r/2-.15,t,1.2790909090909093,.35,a),B(_e,n*.34-t/2,ge(i),r/2-.15,t,1.2790909090909093,.35,a),B(_e,-n*.25,ge(i),-r/2-.2,n*.5,1.2790909090909093,.35,I)}}B(_e,-11.15,ge(ve),-8.95,22.3,1,17.9,P);let ye=new Z;ye.position.set(0,ge(27.5)*z,0),_e.add(ye),B(ye,-4.8,-.5,-4.8,9.6,7.2,9.6,re),B(ye,-4.4,6.7,-4.4,8.8,1.1,8.8,F),B(ye,-3.9,7.8,-3.9,7.8,.9,7.8,F),B(ye,-4.6,-.5,-5,9.2,4.5,1,I),B(ye,-4.8,-.5,-4.8,9.6,1.4,9.6,I),B(ye,-5.2,-.5,2.8,1.7,7.8,2.4,re),B(ye,3.5,-.5,2.8,1.7,7.8,2.4,re),B(ye,-5,6.6,2.8,10,1.5,2.5,F),B(ye,-3.8,-.5,3.5,7.6,1.4,1.4,I),B(ye,-3.5,.9,3.5,7,5.7,1,se),B(ye,-2.3,3.2,4.6,1.4,1.6,.5,ce),B(ye,.9,3.2,4.6,1.4,1.6,.5,ce);let be=new Z;be.position.set(0,8.2*z,-1*z),ye.add(be);for(let e=0;e<11;e++){let t=e/10,n=6.8*(1-t*.78)**1.15,r=6.8*(1-t*.72)**1.15,i=e*.78-Math.max(0,t-.45)**1.7*5.2,a=-(t**1.15)*9.5,o=t<.35?F:t<.72?re:I;B(be,-n/2,i,-r/2+a,n,1.05,r,o)}let xe=new Vr;xe.position.set(0,8.5*z,0),be.add(xe);let Se=e=>{for(let t=0;t<8;t++){let n=4.4-t/7*1.2,r=-9+t*1.15,i=t<2?I:t>5?F:re;B(e,-n/2,r,-n/2,n,1.25,n,i)}B(e,-2.25,-9,-2.25,4.5,.9,4.5,P),B(e,-1.5,-9.7,-1.5,3,.9,3,se)},Ce=new Z;Ce.position.set(-5*z,ge(24)*z,.4*z),_e.add(Ce),Se(Ce);let we=new Z;we.position.set(0,-9.5*z,1.8*z),Ce.add(we);let Te=29*z;B(we,-.8,-12,-.8,1.6,39,1.6,oe),B(we,-1.3,25,-1.3,2.6,1.5,2.6,ae);let Ee=new Z;Ee.position.set(0,Te,0),we.add(Ee),B(Ee,-1.5,-1.5,-1.5,3,3,3,le),B(Ee,-.6,-.6,-.6,1.2,1.2,1.2,ue),Ee.add(R);let De=new Z;De.position.set(5*z,ge(24)*z,.4*z),_e.add(De),Se(De);let V=new Z;V.position.set(0,-9.5*z,3.8*z),De.add(V),B(V,-1.1,-1.1,-1.1,2.2,2.2,2.2,le),B(V,-.5,-.5,-.5,1,1,1,ue),V.add(de);let Oe=e=>{B(e,-1.8,-7.5,-1.8,3.6,6,3.6,te),B(e,-2,-9.5,-2,4,2,4.6,se)},ke=new Z;ke.position.set(-2.4*z,8*z,0),j.add(ke),Oe(ke);let Ae=new Z;Ae.position.set(2.4*z,8*z,0),j.add(Ae),Oe(Ae),he();let je=o?{x:o.route[0].x,z:o.route[0].z}:e.start??{x:-6,z:1.5};t.position.set(je.x,0,je.z);let Me=n,Ne=0,Pe=0,Fe=n,Ie=null,Le=(e,t)=>e>=a.minX&&e<=a.maxX&&t>=a.minZ&&t<=a.maxZ,Re=(e,t)=>u.find(n=>Math.abs(e-n.x)<=n.width*.5-c*.25&&Math.abs(t-n.z)<=n.depth*.5-c*.25)??null,ze=(e,t,n,r)=>{for(let i=1;i<=8;i++){let a=i/8,o=e+(n-e)*a,s=t+(r-t)*a,c=Re(o,s);if(c)return c}return null},Be=(e,t,n=0)=>{for(let r of d)if(Math.hypot(e-r.x,t-r.z)<r.radius+c+.45+n)return!0;return!1},Ve=()=>yn===void 0||!yn.length||vn===void 0||ot===void 0?[]:(ot.updateMatrixWorld(!0),yn.map(e=>{let t=e.root||e.holder;if(!t)return null;let n=new U;t.getWorldPosition(n);let r=ot.worldToLocal(n);return{x:r.x,z:r.z}}).filter(e=>e!==null)),He=()=>{let e=Ve();if(!e.length)return null;for(let t=0;t<36;t++){let t=e[Math.floor(Math.random()*e.length)];if(!t)continue;let n=Math.random()*Math.PI*2,r=2+Math.random()*1.2999999999999998,i=t.x+Math.cos(n)*r,a=t.z+Math.sin(n)*r;if(!(!Le(i,a)||Be(i,a)||Re(i,a)))return new U(i,0,a)}return null},Ue=(e,t,n=2)=>{let r=[];for(let i=0;i<24;i++){let i=Math.random()*Math.PI*2,o=n+Math.random()*5,s=dn.clamp(e+Math.cos(i)*o,a.minX+.8,a.maxX-.8),c=dn.clamp(t+Math.sin(i)*o,a.minZ+.8,a.maxZ-.8);!Be(s,c)&&Le(s,c)&&r.push({x:s,z:c,score:Math.hypot(s-e,c-t)})}if(r.length)return r[Math.floor(Math.random()*r.length)];let i=null,o=-1/0;for(let n=0;n<32;n++){let r=n/32*Math.PI*2,a=3.5,s=e+Math.cos(r)*a,c=t+Math.sin(r)*a;if(!Le(s,c)||Be(s,c))continue;let l=1/0;for(let e of d)l=Math.min(l,Math.hypot(s-e.x,c-e.z)-e.radius);l>o&&(o=l,i={x:s,z:c})}return i??{x:0,z:-2}},We=(e,t)=>{for(let n=0;n<20;n++){let n=Ue(e,t,3);if(Math.hypot(n.x-e,n.z-t)>3)return new U(n.x,0,n.z)}return new U(0,0,-2)},Ge=(e,t)=>{if(Math.random()<l){let n=He();if(n&&Math.hypot(n.x-e,n.z-t)>2.5)return n}return We(e,t)},qe=o||s?new U(je.x,0,je.z):Ge(t.position.x,t.position.z),Je=`walk`,Ye=0,Xe=3,Ze=0,Qe=!1,$e=(e,t,n,r=!1)=>{Je=`jump`,Ye=0,Xe=1.15,Pe=r?5:4.6+Math.random()*.8,Ne=0,Fe=e,Ie=new U(t,0,n),Qe=r},et=e=>{if(Je=e,Ye=0,Je===`walk`)Xe=2.2+Math.random()*2,qe.copy(Ge(t.position.x,t.position.z));else if(Je===`run`)Xe=1.4+Math.random()*1.5,qe.copy(Ge(t.position.x,t.position.z));else if(Je===`jump`){let e=Ue(t.position.x,t.position.z,2);$e(Me,e.x,e.z,!1)}else Je===`rest`&&(Xe=2+Math.random()*2.5,Pe=0,Ne=0,Ie=null,Qe=!1)},tt=()=>{let e=Math.random(),t;t=e<.38?`walk`:e<.65?`run`:e<.82?`rest`:`jump`,t===Je&&(t=`walk`),et(t)},nt=(e,i,a)=>{let o=Math.hypot(e,i);if(o<1e-4||a<=0)return!1;let s=t.position.x+e/o*a,l=t.position.z+i/o*a;if(!Le(s,l)||Be(s,l))return!1;if(Me<.19){let e=ze(t.position.x,t.position.z,s,l);if(e){let t=dn.clamp(e.x,e.x-e.width*.5+c,e.x+e.width*.5-c),n=dn.clamp(e.z,e.z-e.depth*.5+c,e.z+e.depth*.5-c);if(!Be(t,n))return $e(r,t,n,!0),!0}}return Me>n&&!Re(s,l)&&(Me=n,j.position.y=n),t.position.x=s,t.position.z=l,!0},rt=(e,n)=>{let r=qe.x-t.position.x,i=qe.z-t.position.z,a=Math.hypot(r,i);if(a<.12)return!0;let o=Math.min(a,e*n);if(nt(r,i,o))return!1;let s=Math.atan2(r,i),c=[Math.PI/4,-Math.PI/4,Math.PI/2,-Math.PI/2,Math.PI*.75,-Math.PI*.75,Math.PI];for(let e of c){let n=s+e,r=Math.sin(n),i=Math.cos(n),a=t.position.x+r*o,c=t.position.z+i*o;if(Le(a,c)&&!Be(a,c)&&!(Me<.19&&Re(a,c)))return t.position.x=a,t.position.z=c,!1}let l=Ue(t.position.x,t.position.z,3);return qe.set(l.x,0,l.z),!1},it=()=>{let e=Math.max(0,Ne),t=Math.max(.4,1-e*.24);A.position.y=Me+.012,A.scale.set(t,t,1),k.opacity=Math.max(.12,.38-e*.12)},at=e=>{Ze+=e*8.5;let t=Math.sin(Ze)*.55;ke.rotation.x=t,Ae.rotation.x=-t,Ce.rotation.x=-t*.65,De.rotation.x=t*.75,M.position.y=D*3+Math.abs(Math.cos(Ze))*D*.75,_e.rotation.x=.06,be.rotation.x=-.06+Math.sin(Ze*2)*.04},st=e=>{Ze+=e*15;let t=Math.sin(Ze)*.95;ke.rotation.x=t,Ae.rotation.x=-t,Ce.rotation.x=-t*.85,De.rotation.x=t*.95,M.position.y=D*3+Math.abs(Math.cos(Ze))*D*1.4,_e.rotation.x=.16,be.rotation.x=-.16+Math.sin(Ze*2)*.06},ct=e=>{j.position.y=Me;let t=Math.sin(e*3.2);ke.rotation.x*=.85,Ae.rotation.x*=.85,Ce.rotation.x=-.35+t*.08,De.rotation.x=-t*.08,M.position.y=D*3+t*D*.35,_e.rotation.x=0,ye.rotation.y=Math.sin(e*1.4)*.35,be.rotation.x=-.04+t*.03},lt=o?o.route:[],ut=[0];for(let e=1;e<lt.length;e++)ut.push(ut[e-1]+Math.hypot(lt[e].x-lt[e-1].x,lt[e].y-lt[e-1].y,lt[e].z-lt[e-1].z));let dt=ut[ut.length-1]||0,ft=o?.speed??2.6,pt=o?.restSeconds??8,mt=o?.hopHeight??.42,ht=o?.hopRate??1.8,gt={x:0,y:0,z:0,gap:0,dx:0,dz:1},_t=e=>{let t=dn.clamp(e,0,dt),n=0,r=lt.length-1;for(;r-n>1;){let e=n+r>>1;ut[e]<=t?n=e:r=e}let i=lt[n],a=lt[r],o=(t-ut[n])/Math.max(1e-6,ut[r]-ut[n]);return gt.x=i.x+(a.x-i.x)*o,gt.y=i.y+(a.y-i.y)*o,gt.z=i.z+(a.z-i.z)*o,gt.gap=i.gap+(a.gap-i.gap)*o,gt.dx=a.x-i.x,gt.dz=a.z-i.z,gt},vt=0,yt=1,bt=!1,xt=!1,St=0,Ct=0,wt=(e,n,r)=>{if(Math.hypot(e,n)<.05)return;let i=Math.atan2(e,n),a=Math.atan2(Math.sin(i-t.rotation.y),Math.cos(i-t.rotation.y));t.rotation.y+=a*Math.min(1,r*9)},Tt=n=>{if(bt){St+=n;let e=xt?o.faceAtEnd:o.faceAtStart;e&&wt(e.x-t.position.x,e.z-t.position.z,n),ct(St),it(),A.visible=!0,St>=pt&&(bt=!1,yt=xt?-1:1,Ct=0,ye.rotation.y=0);return}vt+=yt*ft*n;let r=_t(vt);Ct+=n*ht;let i=Ct-Math.floor(Ct),a=4*i*(1-i),s=a*mt*(1+r.gap*1.2)+r.gap*.12;t.position.x=r.x,t.position.z=r.z,Me=r.y,Ne=s,j.position.y=r.y+s,wt(r.dx*yt,r.dz*yt,n),ke.rotation.x=-.55*a,Ae.rotation.x=.4*a,Ce.rotation.x=-.25-.9*a,De.rotation.x=-.2-.8*a,M.position.y=D*3-D*.6*(1-a)*(1-a),_e.rotation.x=.1-.12*a,be.rotation.x=-.1+.25*a,it(),A.visible=r.gap<.6,yt>0&&vt>=dt?(vt=dt,bt=!0,xt=!0,St=0,e.chatKey&&Ji(e.chatKey,xe,N)):yt<0&&vt<=0&&(vt=0,bt=!0,xt=!1,St=0,e.chatKey&&Ji(e.chatKey,xe,N))};if(o){let e=_t(0);Me=e.y,j.position.y=e.y,t.rotation.y=Math.atan2(e.dx,e.dz)}let Et=s,Dt=13.5,Ot=Et?.walkSpeed??2,kt=Et?.runSpeed??3.6,At=Et?.jumpLimit??1.05,jt=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),Mt=(e,t,n,r)=>{let i=Math.abs(t-e.x),a=Math.abs(n-e.z);if(e.rect)return i<e.rx+r&&a<e.rz+r;let o=e.rx+r,s=e.rz+r;return i*i/(o*o)+a*a/(s*s)<1},Nt=(e,t,n=c)=>{if(!Et.isWalkable(e,t))return{kind:`edge`};let r=null;for(let i of Et.obstacles)if(Mt(i,e,t,n)){if(i.height>At)return{kind:`solid`};r=i}return r?{kind:`low`,o:r}:{kind:`free`}},Pt=Math.random()*Math.PI*2,Ft=Pt,It=`walk`,Lt=`walk`,Rt=0,zt=4,Bt=1,Vt=0,Ht=0,Ut=.8,Wt=5,Gt=3,Kt=0,qt=1,Jt=0,Yt=0,Xt=0,Zt=(e,n=!1)=>{let r=Et.groundY(t.position.x,t.position.z);n||r>Me?Me=r:Me+=(r-Me)*Math.min(1,e*14)},Qt=(e,n,r)=>{let i=Math.random()<.5?1:-1,a=[0,.45,.9,1.35,1.8,2.3,2.8].filter(e=>e>=r);for(let r of a)for(let a of[i,-i]){let i=e+r*a;if(Nt(t.position.x+Math.sin(i)*n,t.position.z+Math.cos(i)*n).kind===`free`)return i}return null},$t=()=>{let e=Pt+Math.PI+(Math.random()-.5)*.9;Ft=Qt(e,2.4,0)??Math.atan2(-t.position.x,-(t.position.z-2)),Vt=1.6,Bt=1.8},en=()=>{Ft=Qt(Pt,2.2,.45)??Pt+Math.PI,Vt=.9,Bt=1.2},tn=()=>{let e=Math.sin(Pt),n=Math.cos(Pt),r=t.position.x,i=t.position.z,a=-1,o=-1,s=0;for(let t=.1;t<=6;t+=.1){let l=Nt(r+e*t,i+n*t,c*.55);if(a<0){if(t>3.4)return null;if(l.kind===`low`)a=t,s=l.o.height;else if(l.kind!==`free`)return null}else if(l.kind===`low`)s=Math.max(s,l.o.height);else if(l.kind===`free`){o=t;break}else return null}if(a<0||o<0)return null;let l=o+.45;return Nt(r+e*l,i+n*l).kind===`free`?{entry:a,exit:o,landT:l,maxH:s}:null},nn=e=>{let t=c*.45,n=(e.entry+t)/e.landT,r=(e.exit-t)/e.landT,i=Math.max(.05,Math.min(4*n*(1-n),4*r*(1-r))),a=Math.max(e.maxH+.4,(e.maxH+.12)/i);if(a>2.4)return!1;let o=Math.sqrt(2*Dt*a),s=2*o/Dt,l=e.landT/s;return l>6.5?!1:(Lt=It===`run`?`run`:`walk`,It=`jump`,Ht=0,Wt=o,Ut=s,Gt=l,Kt=Math.sin(Pt),qt=Math.cos(Pt),!0)},rn=0,an=(t=`rest`)=>{!e.chatKey||rn>0||(rn=t===`rest`?11+Math.random()*5:8+Math.random()*5,Ji(e.chatKey,xe,N))},on=()=>{let e=Math.random(),t=It===`jump`?Lt:It,n;n=t===`rest`?e<.7?`walk`:`run`:e<.4?`walk`:e<.6?`run`:`rest`,It=n,Rt=0,n===`rest`&&an(`rest`),ye.rotation.y=0,zt=n===`walk`?3.5+Math.random()*3.5:n===`run`?2+Math.random()*2:3+Math.random()*3},sn=()=>{ke.rotation.x=-.45,Ae.rotation.x=.35,Ce.rotation.x=-.9,De.rotation.x=-.8,M.position.y=D*3+D*.6,_e.rotation.x=-.05,be.rotation.x=.12},cn=e=>{Ht+=e;let n=Math.min(Ht,Ut),r=Math.max(0,Wt*n-.5*Dt*n*n);t.position.x+=Kt*Gt*e,t.position.z+=qt*Gt*e,Zt(e),Ne=r,j.position.y=Me+r,wt(Math.sin(Pt),Math.cos(Pt),e),sn(),it(),Ht>=Ut&&(Ne=0,It=Lt,Jt=0,Yt=t.position.x,Xt=t.position.z,Vt=0)},ln=e=>{if(Rt+=e,rn=Math.max(0,rn-e),It===`jump`){cn(e);return}if(It===`rest`){Zt(e),Ne=0,ct(Rt),it(),Rt>=zt&&on();return}let n=It===`run`?kt:Ot,r=Math.sin(Pt),i=Math.cos(Pt);if(Vt>0)Vt-=e;else{let a=1+n*.5,o=Nt(t.position.x+r*a,t.position.z+i*a);if(o.kind===`edge`)an(`edge`),$t();else if(o.kind===`solid`)an(`obstacle`),en();else if(o.kind===`low`){let e=tn();if(!e)an(`obstacle`),en();else if(e.entry<=.9+n*.25&&nn(e))return}else Bt-=e,Bt<=0&&(Ft=Pt+(Math.random()-.5)*1.6,Bt=1.5+Math.random()*2.5)}let a=jt(Ft,Pt);Pt+=dn.clamp(a,-4.5*e,4.5*e);let o=Math.cos(jt(Ft,Pt)),s=o>.5?n*e*o:0;if(s>0){let e=t.position.x+Math.sin(Pt)*s,n=t.position.z+Math.cos(Pt)*s,r=Nt(e,n);if(r.kind===`free`)t.position.x=e,t.position.z=n;else if(r.kind===`edge`)an(`edge`),$t();else if(r.kind===`solid`)an(`obstacle`),en();else{let e=tn();if(e&&nn(e))return;an(`obstacle`),en()}}Jt+=e,Jt>=1.5&&(Math.hypot(t.position.x-Yt,t.position.z-Xt)<.3&&(an(`edge`),$t()),Jt=0,Yt=t.position.x,Xt=t.position.z),Zt(e),Ne=0,j.position.y=Me,wt(Math.sin(Pt),Math.cos(Pt),e),It===`run`?st(e):at(e),it(),Rt>=zt&&on()};if(s){let n=(e,t)=>Nt(e,t,1.32).kind===`free`,r=e.start?.x??t.position.x,i=e.start?.z??t.position.z,a=r,o=i;if(!n(a,o)){let e=!1;for(let t=2;t<=30&&!e;t+=1.5)for(let s=0;s<16&&!e;s++){let c=s/16*Math.PI*2,l=r+Math.cos(c)*t,u=i+Math.sin(c)*t;n(l,u)&&(a=l,o=u,e=!0)}}t.position.set(a,0,o),Zt(0,!0),j.position.y=Me,t.rotation.y=Pt,Yt=a,Xt=o,zt=3.5+Math.random()*3.5}let un=e=>{let r=Math.min(Math.max(e||.016,0),.1);if(Ye+=r,Ee.position.y=Te+Math.sin(Ye*5+Ze)*z*1.2,we.rotation.x=-Ce.rotation.x*.9,V.rotation.y+=r*2.4,V.rotation.x+=r*1.3,!(y&&y(r))){if(v())ct(Ye),it();else if(o)Tt(r);else if(s)ln(r);else{if(Je===`walk`||Je===`run`||Je===`jump`){let e=qe.x-t.position.x,n=qe.z-t.position.z;if(Math.hypot(e,n)>.08){let i=Math.atan2(e,n),a=Math.atan2(Math.sin(i-t.rotation.y),Math.cos(i-t.rotation.y));t.rotation.y+=a*Math.min(1,r*9)}}if(Je===`walk`){let e=rt(2.1,r);at(r),(e||Ye>=Xe)&&tt()}else if(Je===`run`){let e=rt(4,r);st(r),(e||Ye>=Xe)&&tt()}else if(Je===`jump`){if(Ie){let e=Ie.x-t.position.x,n=Ie.z-t.position.z,i=Math.hypot(e,n);if(i>.08){let a=Math.min(i,2.8*r),o=t.position.x+e/i*a,s=t.position.z+n/i*a;Le(o,s)&&!Be(o,s)&&(t.position.x=o,t.position.z=s)}}Pe-=13.5*r,Ne+=Pe*r;let e=Fe-Me;Pe<0&&Ne<=e&&(!Qe||Re(t.position.x,t.position.z))?(Ne=0,Pe=0,Me=Fe,j.position.y=Me,Ie=null,Qe=!1,(Ye>=Xe||Me!==n)&&tt()):j.position.y=Me+Ne,ke.rotation.x=-.45,Ae.rotation.x=.35,Ce.rotation.x=-.9,De.rotation.x=-.8,M.position.y=D*3+D*.6,_e.rotation.x=-.05,be.rotation.x=.12,Ye>2&&Pe<=0&&Ne<=0&&(Ne=0,Pe=0,Me=n,j.position.y=n,Ie=null,Qe=!1,tt())}else Je===`rest`&&(ct(Ye),Ye>=Xe&&(ye.rotation.y=0,tt()));it()}}};it();let H=e=>{Object.assign(a,e),o||s||(t.position.x=dn.clamp(t.position.x,a.minX+.8,a.maxX-.8),t.position.z=dn.clamp(t.position.z,a.minZ+.8,a.maxZ-.8),et(`walk`))},fn=(e,t)=>s&&typeof Et.groundY==`function`?Et.groundY(e,t):Me,pn=7.5*z,mn=null,hn=0,gn=new Hn,_n=new U,bn=new U;return{mesh:t,step:un,setDeathPose:(e,t=Math.PI,n=Math.PI/2)=>{if(!mn){let e=j.position.y-h;mn={charY:j.position.y,pivotY:M.position.y,parts:[Ce,De,ke,Ae,ye,be,_e].map(e=>[e,e.rotation.clone()])},h=0,g=0,j.position.y=e,mn.charY=e}let r=dn.clamp(e,0,1),i=r*r*(3-2*r),a=n*i;bn.set(Math.cos(t),0,-Math.sin(t)),j.quaternion.setFromAxisAngle(bn,a),j.position.y=mn.charY+pn*Math.sin(a),M.position.y=D*3,Ce.rotation.set(-.2*i,0,-1.15*i),De.rotation.set(.15*i,0,1.05*i),ke.rotation.set(.12*i,0,-.22*i),Ae.rotation.set(-.08*i,0,.26*i),_e.rotation.x=0,ye.rotation.set(-.25*i,.2*i,0),be.rotation.x=-.5*i},clearDeathPose:()=>{if(mn){j.quaternion.identity(),j.position.y=mn.charY,M.position.y=mn.pivotY;for(let[e,t]of mn.parts)e.rotation.copy(t);mn=null}},getBodyLength:()=>{if(hn>0)return hn;let e=j.quaternion.clone();return j.quaternion.identity(),t.updateWorldMatrix(!0,!0),gn.setFromObject(j).getSize(_n),j.quaternion.copy(e),t.updateWorldMatrix(!0,!0),hn=Math.max(2.5,_n.y),hn},getJumpHeight:()=>h,walkTo:(e,t)=>C(e,t),cancelWalkTo:E,isWalkingTo:()=>b.length>0,canStandAt:(e,t)=>w(e,t),isOccludedAt:(e,t,n)=>T(e,t,n),setPalette:pe,setBounds:H,palette:N,getGroundYAt:fn}}let oa=na({keyboardControl:!0,keyboardEnabled:()=>!En&&!bi&&!W.busy&&!fa&&(da===`about`||da===`works`||da===`contact`)});ot.add(oa.mesh);let sa=vt();{let e=sa[0],t=new Y(new Qa(1.6,1.95,.7,10),new Q({color:3813933,emissive:591622,roughness:.9,metalness:.1,flatShading:!0}));t.position.set(e.x,e.y-.35,e.z),ot.add(t)}let ca=na({palette:Ri,chatKey:`bridge`,patrol:{route:sa,speed:2.6,restSeconds:8,hopHeight:.42,hopRate:1.8,faceAtStart:{x:-21.6,z:20.3},faceAtEnd:{x:-58,z:14}}});ot.add(ca.mesh);let ua=na({keyboardControl:!0,keyboardEnabled:()=>!En&&!bi&&!W.busy&&da===`exterior`,scale:2.3,palette:zi,chatKey:`upper`,start:{x:2,z:17},wander:{groundY:Ye,isWalkable:(e,t)=>Xe(e,t),obstacles:ze,walkSpeed:2,runSpeed:3.6}});V.add(ua.mesh);let da=`exterior`,fa=!1,pa=C.clone(),ma=w.clone(),ha={cameraPos:new U,lookAt:new U,zoomTarget:0,zoomCurrent:0,yaw:0,pitch:0,smoothYaw:0,smoothPitch:0,islandRotationY:0,valid:!1,gateValid:!1,gatePos:new U,gateQuat:new fn},ga={yaw:0,pitch:0,dragging:!1,lx:0,ly:0},_a={yaw:0,pitch:0},va=0,ya=0,ba=.95,xa=new U,Sa=C.clone().lerp(w,.82),wa=document.getElementById(`context-hint`),Ta=document.getElementById(`intro-cta`),Ea=document.getElementById(`stage-nav`),Da=document.getElementById(`works-hud`),Oa=document.getElementById(`contact-hud`),ka=document.getElementById(`kb-hint`);{let e={};ka.querySelectorAll(`[data-k]`).forEach(t=>{e[t.dataset.k]=t});let t={};Ne.push(()=>{let n={up:Zi.forward,down:Zi.backward,left:Zi.left,right:Zi.right,jump:Zi.jump};for(let r in n)t[r]!==n[r]&&(t[r]=n[r],e[r]?.classList.toggle(`on`,n[r]))})}let Aa=(e,t)=>{let n=(e,t)=>{let n=Math.sin(e*23.17+t*53.91)*43758.5453;return n-Math.floor(n)},r=2*Math.round(e/Oe/2),i=2*Math.round(t/Oe/2),a=Math.atan2(i,r),o=Math.sin(a*5)*14+Math.cos(a*9)*8,s=Math.sqrt(r*r+i*i*1.12)+o,c=0;[[-46,24,9.5,2.2],[42,18,8.5,1.9],[-26,-22,10.5,2.4],[54,-18,20,1.7]].forEach(([e,t,n,a])=>{let o=Math.hypot(r-e,i-t);if(o<n){let e=1-o/n;c=Math.max(c,e*e*a)}});let l=Math.max(4,Math.floor(Math.max(0,1-s/176)**.7*64+n(r*.5,i*.5)*20));return qe(r,i)-c-l*Oe},ja=[];{let e=.11,t=new X(1,1,1),n=new Q({color:16777215,emissive:662032,roughness:.85,metalness:0,flatShading:!0}),r=[1788228,2251344,2779989],i=[3112254,3837763],a=[5221963,6077520],o=[9429098,10939516];function s(s,c){let l=e=>{let t=Math.sin(c*91.7+e*12.9898)*43758.5453;return t-Math.floor(t)},u=Math.max(10,Math.round(s/e)),d=[],f=(e,t,n,r,i=1)=>d.push({x:e,y:t,z:n,c:r,sc:i}),p=0;for(let t=0;t<u;t++){t%6==0&&(p=Math.max(-2,Math.min(2,p+Math.round((l(t)-.5)*2))));let n=p*e*.6;if(f(n,-t*e,0,r[(t+(l(t+50)*3|0))%3]),t<3&&(f(n-e,-t*e,0,1719603),f(n+e,-t*e,0,1719603)),t>5&&t%7==3){let r=Math.floor(t/7)%2==0?1:-1,s=(l(t+9)>.5?.5:-.5)*e*.5,c=l(t+3)*2|0;[[1,0,i],[2,1,a],[3,1,a],[3,2,o]].forEach(([i,a,o])=>{f(n+r*i*e,-t*e+a*e,s,o[c])}),[[1,-1,i],[2,0,a],[2,1,o]].forEach(([i,a,o])=>{f(n-r*i*e,-(t+3)*e+a*e,-s,o[c])})}}let m=p*e*.6;f(m,-u*e,0,o[0]),f(m-e,-u*e+e,0,a[0]),f(m+e,-u*e+e,0,a[1]);let h=new Pa(t,n,d.length),g=new hr,_=new q;return d.forEach((t,n)=>{g.makeScale(e*1.04*t.sc,e*1.04*t.sc,e*1.04*t.sc),g.setPosition(t.x,t.y,t.z),h.setMatrixAt(n,g),h.setColorAt(n,_.setHex(t.c))}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}let c=0,l=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},u=(e,t,n,r)=>{let i=Aa(e,t)+.45,a=i-(n+(r-n)*l(++c*3.7));if(a<1.2)return;let o=new Z;o.position.set(e,i,t),o.add(s(a,++c)),V.add(o),ja.push({g:o,ph:l(c*1.9)*6.28,amp:.02+l(c*2.3)*.025})},d=(e,t,n,r)=>{for(let i=0;i<n;i++){let n=e+(l(++c*5.1)-.5)*1.6,i=t+(l(++c*4.3)-.5)*1.6,[a,o]=r(n,i);u(n,i,a,o)}},f=(e,t)=>t>2.2&&t<6?[-.2,1.2]:t>=6?[-.4,.8]:[-4.2,-1.8];[[-23.5,-2.5],[-9.5,-2.8],[-22,6.8],[-17,7.5],[-13.5,7],[-9,6.5],[-20,3.5],[-11,3]].forEach(([e,t])=>d(e,t,2+(l(e*3.3+t)*3|0),f));let p=(e,t)=>Math.abs(e-12.2)<6.8&&Math.abs(t-1.2)<6.8?[1.6,3.4]:t>=6?[-.4,.8]:[-4,-1.5];[[5,-2.5],[19.5,-1],[5.5,3],[19,4],[7.5,7],[12,7.5],[17,7],[10,1],[15,2]].forEach(([e,t])=>d(e,t,2+(l(e*2.9+t)*3|0),p)),Ne.push(e=>{ja.forEach(t=>{t.g.rotation.z=Math.sin(e*.7+t.ph)*t.amp,t.g.rotation.x=Math.cos(e*.5+t.ph*1.3)*t.amp*.7})})}let Ma=[];{let e=new Q({color:3880272,emissive:854554,roughness:.85,metalness:.15,flatShading:!0}),t=new Q({color:5919346,emissive:1183268,roughness:.8,metalness:.2,flatShading:!0}),n=new Q({color:15326390,emissive:4864538,roughness:.8,flatShading:!0}),r=new Q({color:16050896,emissive:5917218,roughness:.8,flatShading:!0}),i=new J({color:1708554}),a=new J({color:16747039}),o=new J({color:16769162}),s=(e,t,n,r,i,a,o,s)=>{let c=new Y(new X(e,t,n),r);return c.position.set(i,a,o),s.add(c),c};function c(c,l,u,d,f=1){let p=new Z;p.position.set(c,-6.8,l),s(1.5,.5,1.5,e,0,.25,0,p),s(.9,3.4,.9,e,0,2.2,0,p),s(1.05,.18,1.05,t,0,1.2,0,p),s(1.05,.18,1.05,t,0,2.9,0,p),s(1.6,.35,1.6,t,0,4.05,0,p),s(1.9,.14,1.9,e,0,4.29,0,p);let m=4.36,h=[];[[-.42,.12,.85],[.34,-.3,1.2],[.06,.42,.58],[-.18,-.4,.4]].forEach(([e,t,c],l)=>{s(.27,c,.27,n,e,m+c/2,t,p),s(.09,.3,.09,r,e+.15,m+c-.15,t,p),s(.06,.1,.06,i,e,m+c+.05,t,p);let u=new Z;u.position.set(e,m+c+.1,t),s(.17,.27,.17,a,0,.14,0,u),s(.09,.17,.09,o,0,.1,.02,u),s(.07,.1,.07,a,0,.32,0,u);let f=Ke(16752704,1.9,.5);f.position.y=.2,u.add(f),p.add(u),h.push({f:u,halo:f,ph:d+l*1.9})});let g=Ke(16751164,9.5,.2);g.position.set(0,5.260000000000001,0),p.add(g);let _=null;u&&(_=new rc(16751946,8*f,30*Math.sqrt(f),.7),_.position.set(0,5.460000000000001,0),p.add(_)),V.add(p),Ma.push({flames:h,bloom:g,light:_,ph:d,power:f})}[[-22,6.5,!0],[-15.5,-5.5,!0,1.5],[15.5,-5.5,!0,1.5]].forEach(([e,t,n,r],i)=>c(e,t,n,i*1.37,r)),Ne.push(e=>{Ma.forEach(t=>{let n=0;t.flames.forEach(t=>{let r=.85+.22*Math.sin(e*11+t.ph)+.1*Math.sin(e*23+t.ph*2.1);t.f.scale.set(1,r,1),t.halo.material.opacity=.38+.16*r,n+=r}),n/=t.flames.length,t.bloom.material.opacity=.15+.07*n,t.light&&(t.light.intensity=8*t.power*(.88+.16*n+.05*Math.sin(e*3.1+t.ph)))})})}{let e=st.filter(e=>e.type===`gear`),t=[];[[e[0],e[1]],[e[2],e[3]]].forEach(([e,n])=>{[[e,1,2.6],[n,.6,1.7]].forEach(([e,n,r])=>{if(!e)return;let i=new Set;e.mesh.traverse(e=>{e.isMesh&&i.add(e.material)}),i.forEach(e=>{e.emissive=new q(16742946),e.emissiveIntensity=0,e.roughness=.38,e.needsUpdate=!0});let a=Ke(16752704,r*4.4,0);a.position.set(0,0,-.45),e.mesh.add(a),t.push({mats:[...i],halo:a,k:n})})}),Ne.push(e=>{let n=.88+.12*Math.sin(e*9)+.06*Math.sin(e*21+1.3);t.forEach(e=>{e.mats.forEach(t=>{t.emissiveIntensity=.2*e.k*n}),e.halo.material.opacity=.3*e.k*n})})}let Na={about:{sector:`// ABOUT`,hint:()=>Gg().siteConfig.aboutHint,camPos:[-15.5,-1.6,13.5],lookAt:[-15.5,-2,4]},works:{sector:`// WORKS`,hint:()=>Gg().siteConfig.worksHint,camPos:[13.2,-.8,11.4],lookAt:[13.2,-.6,1.2]},contact:{sector:`// CONTACT`,hint:()=>Gg().siteConfig.contactHint,camPos:[0,-2,-.5],lookAt:[0,-2.8,-11.5]}},Fa=document.querySelector(`.stage-badge`),Ia=document.getElementById(`hud-logo`),La=document.getElementById(`hud-sector-text`),za=document.getElementById(`top-quick-nav`);function Ba(e){Da.classList.toggle(`visible`,e===`works`),e!==`works`&&(cn=!1,nn()),Oa.classList.toggle(`visible`,e===`contact`),document.querySelectorAll(`.nav-btn`).forEach(t=>t.classList.toggle(`active`,t.dataset.zone===e)),za&&(za.classList.toggle(`hidden-in-interior`,e!==`exterior`||fa),za.querySelectorAll(`.top-nav-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.zone===e)})),e===`works`?ln():sn();let t=e===`exterior`;Fa&&Fa.classList.toggle(`has-svg`,t),t?(Ia&&(Ia.style.display=`inline-flex`),La&&(La.style.display=`none`),wa.classList.remove(`visible`)):(Ia&&(Ia.style.display=`none`),La&&(La.style.display=`inline`,La.textContent=Na[e].sector),wa.textContent=Na[e].hint(),wa.classList.add(`visible`))}function Va(e,t){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}let Ua=new H(-99,-99),Wa=new wc,Ga=e=>{e.target?.closest(`button, a, #works-hud, #contact-hud, #stage-nav, #top-right-controls`)||(ga.dragging=!0,ga.lx=e.clientX,ga.ly=e.clientY)},Ka=e=>{if(Ua.x=e.clientX/window.innerWidth*2-1,Ua.y=-(e.clientY/window.innerHeight)*2+1,!ga.dragging&&!fa&&da!==`exterior`){Wa.setFromCamera(Ua,S);let e=null;if(da===`works`){let t=Wa.intersectObjects(Mt)[0];t&&(e=t.object);let n=!!e;n!==cn&&(cn=n,cn?sn():ln())}else if(da===`contact`){let t=Wa.intersectObjects(yn.map(e=>e.cube),!1)[0];t&&(e=t.object)}Ro&&Ro!==e&&Ro.scale.setScalar(1),Ro=e,Ro&&Ro.scale.setScalar(da===`contact`?1.14:1.00002),u.style.cursor=Ro?`pointer`:`grab`}else if(da===`exterior`){zo=!1,Bo=!1;let e=!1;ga.dragging||fa||W.active||(Wa.setFromCamera(Ua,S),zo=Wa.intersectObject(nt.hitBox,!1).length>0,!zo&&Le.ready&&Le.hit&&(e=Wa.intersectObject(Le.hit,!1).length>0),!zo&&!e&&Pe!==void 0&&Pe.length&&(Bo=Wa.intersectObjects(Pe,!0).length>0)),fa||(Le.hover=e);let t=zo||Bo||e;u.style.cursor=t?`pointer`:ga.dragging?`grabbing`:`grab`,zo?(wa.textContent=Gg().siteConfig.hint.isHoveringGate,wa.classList.add(`visible`)):e?(wa.textContent=Gg().siteConfig.hint.overCastleDoor,wa.classList.add(`visible`)):(wa.textContent===Gg().siteConfig.hint.isHoveringGate||wa.textContent===Gg().siteConfig.hint.overCastleDoor)&&wa.classList.remove(`visible`),Bo&&le.done&&!Ho.active&&Ho.cooldown<=0&&(Ho.active=!0,Ho.phase=`falling`,Ho.yOffset=0,Ho.vy=-1.2,Ho.rotZ=0,Ho.vRotZ=.35,n.blip())}else zo=!1,Bo=!1,fa||(Le.hover=!1);if(ga.dragging&&!fa){let t=e.clientX-ga.lx,n=e.clientY-ga.ly;ga.lx=e.clientX,ga.ly=e.clientY;let r=da===`far`?1/0:Math.PI*.35,i=da===`far`?-1.15:da===`exterior`?-.72:-.35,a=da===`far`?.65:da===`exterior`?.72:.35,o=da===`exterior`?t:-t,s=ga.yaw+o*.0042;ga.yaw=Number.isFinite(r)?dn.clamp(s,-r,r):s,ga.pitch=dn.clamp(ga.pitch+n*.0042,i,a)}},Ja=()=>{ga.dragging=!1},Xa=e=>{if(!fa){if(Ua.x=e.clientX/window.innerWidth*2-1,Ua.y=-(e.clientY/window.innerHeight)*2+1,Wa.setFromCamera(Ua,S),da===`exterior`){if(Wa.intersectObject(nt.hitBox,!1).length>0){wa.classList.remove(`visible`),Ai(`about`);return}if(Le.ready&&Le.hit&&Wa.intersectObject(Le.hit,!1).length>0){wa.classList.remove(`visible`),Oi();return}}else if(da===`about`){if(wt){let e=new Ra(new U(0,0,1),-2.5),t=new U;Wa.ray.intersectPlane(e,t)&&(Ct.worldToLocal(t),Lo={x:t.x,y:t.y,time:Po.elapsedTime-is},n.select())}}else if(da===`works`){let e=Wa.intersectObjects(Mt);if(e.length){let{idx:t,url:r}=e[0].object.userData;t===jt?(n.select(),window.open(r,`_blank`,`noopener`)):pn(t-jt>0?1:-1)}}else if(da===`contact`){let e=Wa.intersectObjects(yn.map(e=>e.cube));e.length&&(n.select(),window.open(e[0].object.userData.url,`_blank`,`noopener`))}}},eo=.35,ro=new wc,io=new H,ao=new hr,oo=new U,so=new U,co=(()=>{let e=new Z;e.visible=!1,e.renderOrder=999;let t=()=>new J({color:9436415,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1,side:2,toneMapped:!1}),n=t(),r=t(),i=t(),a=new Cs(.62,.8,40),o=new Cs(.28,.36,32),s=new Za(.15,20),c=new Y(a,n),l=new Y(o,r),u=new Y(s,i);for(let t of[c,l,u])t.rotation.x=-Math.PI/2,t.renderOrder=999,e.add(t);let d={p:0},f=null,p=e=>{c.scale.setScalar(.5+e*.95),n.opacity=1-e,l.scale.setScalar(1.7-e*.9),r.opacity=.75*(1-e),u.scale.setScalar(1+e*.4),i.opacity=1-e*e};return{flash(t,n,r,i,a){e.parent!==t&&t.add(e),e.position.set(n,r+.08,i),e.scale.setScalar(a),e.visible=!0,f?.kill(),d.p=0,p(0),f=Hg.to(d,{p:1,duration:.7,ease:`power2.out`,onUpdate:()=>p(d.p),onComplete:()=>{e.visible=!1}})},dispose(){f?.kill(),f=null,e.removeFromParent(),a.dispose(),o.dispose(),s.dispose(),n.dispose(),r.dispose(),i.dispose()}}})(),lo=()=>W.busy||Zn?null:En?G&&!G.auto?G.wiz:null:ss||bi||fa?null:da===`exterior`?ua:null,fo=e=>{let t=u.getBoundingClientRect();return io.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),En?Tr()&&Er(e):(ro.setFromCamera(io,S),!!(ro.intersectObject(nt.hitBox,!1).length>0||Le.ready&&Le.hit&&ro.intersectObject(Le.hit,!1).length>0||Jn&&Jn.group.visible&&(Jn.group.updateWorldMatrix(!0,!0),ro.intersectObjects(Jn.group.children,!0).length>0)))},po=(e,t,n)=>{let r=e.mesh.parent;if(!r)return null;let i=u.getBoundingClientRect();io.set((t-i.left)/i.width*2-1,-((n-i.top)/i.height)*2+1),ro.setFromCamera(io,S),r.updateWorldMatrix(!0,!1),ao.copy(r.matrixWorld).invert(),oo.copy(ro.ray.origin).applyMatrix4(ao),so.copy(ro.ray.direction).transformDirection(ao);let a=(t,n)=>e.getGroundYAt(t,n),o=(e,t)=>t.copy(oo).addScaledVector(so,e),s=new U;if(oo.y<=a(oo.x,oo.z))return null;let c=0;for(let t=eo;t<=450;t+=eo){if(o(t,s),e.isOccludedAt(s.x,s.y,s.z))return null;if(s.y<=a(s.x,s.z)){let n=c,r=t;for(let e=0;e<10;e++){let e=(n+r)*.5;o(e,s),s.y>a(s.x,s.z)?n=e:r=e}return o(r,s),s.y=a(s.x,s.z),e.canStandAt(s.x,s.z)?s:null}c=t}return null},mo=e=>{let t=lo();if(!t||fo(e))return;let r=po(t,e.clientX,e.clientY);if(!r||!t.walkTo(r.x,r.z))return;let i=t.mesh.parent;i&&co.flash(i,r.x,r.y,r.z,1.1),n.blip()},ho=null,go=e=>{ho=!e.isPrimary||e.pointerType===`mouse`&&e.button!==0||En&&e.pointerType===`mouse`?null:{id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}},_o=e=>{let t=ho;ho=null,t&&t.id===e.pointerId&&(Math.hypot(e.clientX-t.x,e.clientY-t.y)>8||performance.now()-t.t>600||mo(e))},vo=()=>{ho=null};u.addEventListener(`pointerdown`,go),u.addEventListener(`pointerup`,_o),u.addEventListener(`pointercancel`,vo);function yo(){if(da!==`about`||fa)return;let e=Na.about;pa.set(e.camPos[0]+Et.camXOffset,e.camPos[1],e.camPos[2]+Et.camZOffset),ma.set(e.lookAt[0]+Et.lookXOffset,e.lookAt[1],e.lookAt[2])}let bo=(e,t=.035)=>{if(!(fa||En||bi)&&da===`exterior`){if(W.active){W.busy||(W.kick+=e*t*1.4);return}va=dn.clamp(va+e*t,0,ba)}},xo=(e,t=.045)=>{if(fa||bi)return;let n=da===`far`?1/0:Math.PI*.35,r=da===`exterior`?e:-e,i=ga.yaw+r*t;ga.yaw=Number.isFinite(n)?dn.clamp(i,-n,n):i},So=document.querySelector(`#mobile-exterior-controls`),Co=So.querySelectorAll(`[data-control]`),wo={"zoom-in":{step:()=>bo(1,.04),repeat:()=>bo(1,.025)},"zoom-out":{step:()=>bo(-1,.04),repeat:()=>bo(-1,.025)},"rotate-left":{step:()=>xo(-1,.05),repeat:()=>xo(-1,.035)},"rotate-right":{step:()=>xo(1,.05),repeat:()=>xo(1,.035)}},To=[];Co.forEach(e=>{let t=wo[e.dataset.control??``];if(!t)return;let n=null,r=t=>{t?.stopPropagation(),e.classList.remove(`is-pressed`),n!==null&&(window.clearInterval(n),n=null)},i=r=>{r.stopPropagation(),r.cancelable&&r.preventDefault(),e.setPointerCapture?.(r.pointerId),e.classList.add(`is-pressed`),t.step(),n!==null&&window.clearInterval(n),n=window.setInterval(()=>{t.repeat()},40)},a=()=>{r()};e.addEventListener(`pointerdown`,i),e.addEventListener(`pointerup`,r),e.addEventListener(`pointerleave`,r),e.addEventListener(`pointercancel`,r),e.addEventListener(`lostpointercapture`,a),To.push(()=>{r(),e.removeEventListener(`pointerdown`,i),e.removeEventListener(`pointerup`,r),e.removeEventListener(`pointerleave`,r),e.removeEventListener(`pointercancel`,r),e.removeEventListener(`lostpointercapture`,a)})});let Eo=()=>{let e=window.innerWidth<=768;!ss&&e&&!En&&!bi&&da===`exterior`&&!fa?So?.classList.add(`shown`):So?.classList.remove(`shown`)};Ne.push(()=>{Eo()});let Do=0,Oo=e=>{if(fa)return;if(da===`exterior`){e.preventDefault();let t=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(W.active){!W.busy&&Math.abs(t)>1&&(W.kick+=-t*.0025);return}Math.abs(t)>1&&(va=dn.clamp(va-t*.0013,0,ba));return}if(da!==`works`)return;e.preventDefault();let t=performance.now();t-Do<250||(Do=t,(Math.abs(e.deltaY)>8||Math.abs(e.deltaX)>8)&&pn(e.deltaY+e.deltaX>0?1:-1))},ko=e=>{e.key===`Escape`&&bi&&ki(),e.key!==`h`&&e.key!==`H`||!bi||fa||!Xr||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.(`input, textarea, [contenteditable="true"]`)||_i(),da===`works`&&(e.key===`ArrowRight`&&pn(1),e.key===`ArrowLeft`&&pn(-1))},Ao=()=>{let e=window.innerWidth,t=window.innerHeight;S.aspect=e/t,S.updateProjectionMatrix(),d.setSize(e,t),p=Math.max(640,Math.floor(e/f)),m=Math.max(360,Math.floor(t/f)),h.setSize(p,m),Et=Tt(),Ct&&Ct.scale.setScalar(Et.scale),yo(),Sn(),Gt()},No=()=>{document.hidden?sn():da===`works`&&!fa&&ln()};window.addEventListener(`pointerdown`,Ga),window.addEventListener(`pointermove`,Ka),window.addEventListener(`pointerup`,Ja),window.addEventListener(`wheel`,Oo,{passive:!1}),window.addEventListener(`keydown`,ko),window.addEventListener(`resize`,Ao),document.addEventListener(`visibilitychange`,No),u?.addEventListener(`click`,Xa);let Po=new lc,Fo=new Ra(new U(0,0,1),-2.5),Io=new U(999,999,999),Lo=null,Ro=null,zo=!1,Bo=!1,Vo={x:0,vx:0,ax:0,p:0,vp:0,ap:0,prevYaw:0,prevPitch:0,hist:[]},Ho={active:!1,phase:`idle`,yOffset:0,vy:0,rotZ:0,vRotZ:0,cooldown:0},Uo=new U,Wo=new Ra,Go=new U,Ko=new U,qo=new U,Jo=new fn,Yo=0;function Xo(e){let t=da===`exterior`&&!fa&&!rt&&!W.active&&Math.abs(Ua.x)<=1&&Math.abs(Ua.y)<=1;Yo>0&&(Yo-=e),t&&(S.updateMatrixWorld(),Wa.setFromCamera(Ua,S),S.getWorldDirection(Uo),Jo.copy(V.quaternion).invert()),xt.forEach(r=>{let i=1/0;t&&(Go.copy(r.home),V.localToWorld(Go),Wo.setFromNormalAndCoplanarPoint(Uo,Go),Wa.ray.intersectPlane(Wo,Ko)&&(Ko.sub(Go),i=Ko.length())),r.active?t&&i<r.leaveR||(r.active=!1):t&&!ga.dragging&&i<r.enterR&&Wa.intersectObject(r.hit,!1).length>0&&(r.active=!0,r.justActivated=!0,Yo<=0&&(n.playTone(70,`sawtooth`,.45,38,.07),n.schedule(()=>n.playTone(180,`square`,.2,60,.04),60),Yo=.8)),r.active?(r.target.copy(Ko).applyQuaternion(Jo).multiplyScalar(.55),r.target.length()>r.maxOff&&r.target.setLength(r.maxOff)):r.target.set(0,0,0),qo.copy(r.target).sub(r.off).multiplyScalar(40).addScaledVector(r.vel,-7.5),r.vel.addScaledVector(qo,e),r.off.addScaledVector(r.vel,e)})}let Zo=e=>{Ua.x=e.clientX/window.innerWidth*2-1,Ua.y=-(e.clientY/window.innerHeight)*2+1},Qo=()=>Ua.set(-99,-99),$o=e=>{e.relatedTarget||(Qo(),fa||(Le.hover=!1))},es=e=>{e.pointerType&&e.pointerType!==`mouse`&&Qo()};window.addEventListener(`pointerdown`,Zo),window.addEventListener(`mouseout`,$o),window.addEventListener(`pointerup`,es),window.addEventListener(`pointercancel`,es);let ts=null,ns=!1,rs=-1,is=0,as=!1,os=1,ss=!0;function cs(){if(ns)return;ts=requestAnimationFrame(cs);let e=Math.min(Po.getDelta(),.05),t=Po.elapsedTime;if(v.uniforms.uTime.value=t,En){rs<0&&(rs=t),_a.yaw=dn.lerp(_a.yaw,ga.yaw,.1),_a.pitch=dn.lerp(_a.pitch,ga.pitch,.1),G.update(e,t),Cr(e),Xi(performance.now()),d.setRenderTarget(h),d.render(G.scene,S),d.setRenderTarget(null),d.render(g,_);return}if(bi){if(rs<0&&(rs=t),_a.yaw=dn.lerp(_a.yaw,ga.yaw,.1),_a.pitch=dn.lerp(_a.pitch,ga.pitch,.1),yi.paused&&!fa&&(as=!as))return;yi.update(e,t,S),S.rotation.y+=-_a.yaw*.9,S.rotation.x+=_a.pitch*.6,S.updateMatrixWorld(),Xi(performance.now()),d.setRenderTarget(h),d.render(yi.scene,S),d.setRenderTarget(null),d.render(g,_);return}rs>=0&&(is+=t-rs,rs=-1);let n=t-is,r=!fa&&(da===`about`||da===`works`||da===`contact`);if(ie.uScanTime.value=n,O.uniforms.uTime.value=n,wn.update(n),oa.step(e),ca.step(e),r||ua.step(e),ss&&Tn.update(n),le.ready&&!le.done){let e=Tn.getElapsed(),t=e<0?0:dn.clamp((e-.25)/3.3,0,1);le.uniforms.uBuild.value=t,t>=1&&B()}if(le.done&&le.lateK<1){le.lateK=Math.min(1,le.lateK+e/.6);let t=Math.max(.001,1-(1-le.lateK)**3);le.lateObjs.forEach(({obj:e,scalable:n})=>{n&&e.scale.setScalar(t)})}et.update(e),V.position.y=Math.sin(n*1.05)*.75,D.position.y=72+Math.sin(n*.6)*1.2,Ho.cooldown>0&&(Ho.cooldown=Math.max(0,Ho.cooldown-e)),He!==void 0&&He&&(Ho.active&&(Ho.phase===`falling`?(Ho.vy-=26*e,Ho.yOffset+=Ho.vy*e,Ho.rotZ+=Ho.vRotZ*e,Ho.yOffset<-26&&(Ho.phase=`droppingIn`,Ho.yOffset=22,Ho.vy=-2,Ho.rotZ=-.18)):Ho.phase===`droppingIn`&&(Ho.vy-=28*e,Ho.yOffset+=Ho.vy*e,Ho.rotZ=dn.lerp(Ho.rotZ,0,1-Math.exp(-e*8)),Ho.yOffset<=0&&(Ho.yOffset=0,Ho.rotZ=0,Ho.vy=0,Ho.active=!1,Ho.phase=`idle`,Ho.cooldown=.8))),He.position.y=Ue+Ho.yOffset,He.rotation.z=Ho.rotZ);let i=Math.sin(n*1.05)*.75;V.position.y=i,At.position.y=Ot-i,r||je.forEach(t=>{t.group.position.y=t.baseY+Math.sin(n*t.bobSpeed+t.phase)*t.bobAmp,t.group.rotation.x+=t.rotSpeedX*e,t.group.rotation.y+=t.rotSpeedY*e}),r||Me.forEach(e=>{let t=.5+.5*Math.sin(n*1.35+e.phase);e.water.material.opacity=.34+t*.16,e.core.material.opacity=.09+t*.11,e.bubbles.forEach(t=>{t.mesh.position.z=t.baseZ+Math.sin(n*1.6+t.phase+e.phase)*.09,t.mesh.scale.setScalar(.82+(.5+.5*Math.sin(n*2.1+t.phase))*.48)})}),_a.yaw=dn.lerp(_a.yaw,ga.yaw,.1),_a.pitch=dn.lerp(_a.pitch,ga.pitch,.1);{let t=Vo,r=(_a.yaw-t.prevYaw)/Math.max(e,.001),i=(_a.pitch-t.prevPitch)/Math.max(e,.001);t.prevYaw=_a.yaw,t.prevPitch=_a.pitch;let a=le.done&&da===`exterior`&&!fa,o=a?dn.clamp(r*.55,-1.6,1.6):0,s=a?dn.clamp(i*.9,-1.2,1.2):0,c=Math.max(1,Math.ceil(e/.008)),l=e/c;for(let e=0;e<c;e++)t.ax=85*(o-t.x)-4.2*t.vx,t.vx+=t.ax*l,t.x+=t.vx*l,t.ap=85*(s-t.p)-4.2*t.vp,t.vp+=t.ap*l,t.p+=t.vp*l;for(t.hist.push({t:n,x:t.x,p:t.p});t.hist.length>2&&n-t.hist[1].t>.14;)t.hist.shift();let u=t.hist[0];le.uniforms.uFling.value.set(t.x,t.p,u.x,u.p),le.uniforms.uFlingK.value=a||Math.abs(t.x)+Math.abs(t.p)+Math.abs(t.vx)>.005?1:0}if(le.done&&!G&&!On&&(On=setTimeout(()=>{if(ns||G)return;let e=()=>{!ns&&!G&&Lr()};window.requestIdleCallback?window.requestIdleCallback(e,{timeout:2500}):e()},1500)),da===`exterior`&&!fa&&!rt&&le.done&&(mr(e),gr(e)),W.active&&da===`exterior`&&!fa)vr(n,e);else if(da===`exterior`&&!fa&&!rt){let t=Math.sin(n*.28)*.06+_a.yaw;os<1?(os=Math.min(1,os+e/1.1),V.rotation.y+=(t-V.rotation.y)*(1-Math.exp(-e*5))):V.rotation.y=t,ya=dn.lerp(ya,va,.085),xa.lerpVectors(C,Sa,ya),S.position.set(xa.x,xa.y+_a.pitch*(68-ya*24),xa.z)}else fa?(os=0,S.position.copy(pa)):(os=0,S.position.set(pa.x-_a.yaw*12,pa.y+_a.pitch*11,pa.z));if(nt.update(n,e,rt?S.position:null,da===`exterior`&&zo),j.forEach(e=>{e.uniforms.uTime.value=n}),M.forEach(e=>{e.mesh.position.x=e.baseX+Math.sin(n*e.speed+e.phase)*e.amp,e.mesh.position.y=e.baseY+Math.sin(n*.17+e.phase)*e.drift}),r||Xo(e),Ne.forEach(t=>t(n,e)),ct.forEach(e=>{e.group.position.y=-6.8+Math.sin(n*1.65+e.phase)*.12,e.rune.rotation.y=n*.85+e.phase,e.rune.scale.setScalar(1+Math.sin(n*3.2+e.phase)*.12)}),st.forEach(t=>{if(t.type===`conveyor`)t.tex.offset.y-=1.45*e*t.dir;else if(t.type===`gear`)t.mesh.rotation.z+=t.speed*1.32*e;else if(t.type===`portal`)t.outer.rotation.z=n*1.1,t.inner.rotation.z=-n*1.9,t.disc.scale.setScalar(1+Math.sin(n*4.5)*.06);else if(t.type===`lightning`){let e=Math.max(0,Math.sin(n*3.8+t.phase))**6;t.mesh.visible=e>.15,t.mesh.scale.x=.7+e*.8}else if(t.type===`fireball`){let e=t.angle+n*1.35;t.mesh.position.set(Math.cos(e)*t.radius,t.yBase+Math.sin(n*3.5+t.angle)*.45,Math.sin(e)*t.radius),t.mesh.rotation.y=n*4}else t.type===`scythe`&&(t.mesh.position.x=t.baseX+Math.sin(n*1.4+t.phase)*2.5,t.mesh.position.y=t.baseY+Math.cos(n*2.2+t.phase)*.5,t.mesh.rotation.z=Math.sin(n*3+t.phase)*.42)}),da===`about`&&wt){Wa.setFromCamera(Ua,S),Wa.ray.intersectPlane(Fo,Io),Ct.worldToLocal(Io);let{inst:e,pts:t,dummy:r}=wt,i=Et.hoverRadiusSq,a=Et.hoverForce;for(let o=0;o<t.length;o++){let s=t[o],c=s.base.x,l=s.base.y+Math.cos(n*1.2+s.phase)*.01,u=s.base.z+Math.sin(n*1.4+s.phase)*.025,d=s.cur.x-Io.x,f=s.cur.y-Io.y,p=d*d+f*f;if(p<i&&p>1e-4){let e=(i-p)*(a/Math.max(.01,i));s.vel.x+=d/Math.sqrt(p)*e,s.vel.y+=f/Math.sqrt(p)*e,s.vel.z+=e*.4}if(Lo){let e=s.cur.x-Lo.x,t=s.cur.y-Lo.y,r=Math.hypot(e,t),i=n-Lo.time,a=Math.abs(r-i*8.5);if(i<.72&&a<1.8&&r>.001){let n=(1-a/1.8)*(1-i/.72)*.22;s.vel.x+=e/r*n,s.vel.y+=t/r*n,s.vel.z+=n*.4}}s.vel.x+=(c-s.cur.x)*.18,s.vel.y+=(l-s.cur.y)*.18,s.vel.z+=(u-s.cur.z)*.18,s.vel.multiplyScalar(.65),s.cur.add(s.vel),r.position.copy(s.cur),r.rotation.set(n*.15+s.phase,n*.1,0),r.updateMatrix(),e.setMatrixAt(o,r.matrix)}e.instanceMatrix.needsUpdate=!0,Lo&&n-Lo.time>.72&&(Lo=null)}da===`contact`&&yn.forEach(e=>{e.holder.position.y=(e.baseY||0)+Math.sin(n*2.4+e.phase)*.22,e.cube.rotation.y=Math.sin(n*1.2+e.phase)*.22}),S.lookAt(ma),S.updateMatrixWorld(),Xi(performance.now()),M.forEach(e=>e.mesh.quaternion.copy(S.quaternion)),da===`works`&&(At.updateMatrixWorld(),Qt()),d.setRenderTarget(h),d.render(y,S),d.setRenderTarget(null),d.render(g,_)}let ls=0,us=null,ds=null,fs=setInterval(()=>{ls+=.125,ls>=1?(l(1,`Loading complete`),clearInterval(fs),us=setTimeout(()=>{ns||(document.getElementById(`loader-screen`)?.classList.add(`hidden`),ds=setTimeout(()=>{ns||(Tn.trigger(),n.playIntro(),ss=!0)},0))},280)):l(ls,`Loading...`)},60);return cs(),()=>{ns=!0,ts!==null&&(cancelAnimationFrame(ts),ts=null),clearInterval(fs),On&&clearTimeout(On),us!==null&&clearTimeout(us),ds!==null&&clearTimeout(ds),sn(),n.dispose(),Gr?.remove(),document.getElementById(`blog-archive-styles`)?.remove(),Ui.forEach(e=>e.node.remove()),Ui.length=0,Hg.globalTimeline.clear(),Si.removeEventListener(`click`,Ti),Rn.removeEventListener(`click`,Un),u.removeEventListener(`pointermove`,dr),u.removeEventListener(`click`,pr),u.removeEventListener(`pointermove`,Dr),u.removeEventListener(`click`,Or),xr(),ir(),window.removeEventListener(`keydown`,$i),window.removeEventListener(`keydown`,Gn),Nn.remove(),G?.dispose?.(),window.removeEventListener(`keyup`,ea),window.removeEventListener(`blur`,ta),window.removeEventListener(`pointerdown`,Ga),window.removeEventListener(`pointermove`,Ka),window.removeEventListener(`pointerup`,Ja),window.removeEventListener(`wheel`,Oo,{passive:!1}),window.removeEventListener(`keydown`,ko),window.removeEventListener(`resize`,Ao),document.removeEventListener(`visibilitychange`,No),u?.removeEventListener(`click`,Xa),u.removeEventListener(`pointerdown`,go),u.removeEventListener(`pointerup`,_o),u.removeEventListener(`pointercancel`,vo),ua.cancelWalkTo(),co.dispose(),window.removeEventListener(`pointerdown`,Zo),window.removeEventListener(`mouseout`,$o),window.removeEventListener(`pointerup`,es),window.removeEventListener(`pointercancel`,es),i?.removeEventListener(`click`,a),Ni?.removeEventListener(`click`,Pi),mn?.removeEventListener(`click`,gn),hn?.removeEventListener(`click`,_n),Ii.forEach(({btn:e,handler:t})=>{e.removeEventListener(`click`,t)}),Ii.length=0,Fi.forEach(({btn:e,handler:t})=>{e.removeEventListener(`click`,t)}),Fi.length=0,To.forEach(e=>e()),To.length=0,Tn?.dispose?.(),yi?.dispose?.(),xi?.remove(),si?.remove(),si=null,xi=null,x?.dispose?.(),We?.dispose?.(),We=null,h?.dispose?.();let e=new Set,t=new Set,r=new Set,o=e=>{e&&!r.has(e)&&(r.add(e),e.dispose())},s=e=>{if(e&&!t.has(e)){t.add(e);for(let t of Object.keys(e)){let n=e[t];n&&n.isTexture&&o(n)}if(e.uniforms)for(let t of Object.values(e.uniforms))t&&t.value&&t.value.isTexture&&o(t.value);e.dispose()}};[y,g].forEach(t=>{t.traverse(t=>{t.geometry&&!e.has(t.geometry)&&(e.add(t.geometry),t.geometry.dispose()),t.material&&(Array.isArray(t.material)?t.material.forEach(s):s(t.material))}),t.clear()}),Pe.length=0,je.length=0,Me.length=0,Ne.length=0,st.length=0,Mt.length=0,yn.length=0,j.length=0,M.length=0,d?.dispose?.()}}de(z.name,oe,qg);var Jg=`modulepreload`,Yg=function(e,t){return new URL(e,t).href},Xg={},Zg=function(e){return e.pathname.endsWith(`.css`)},Qg=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i};(function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Yg(t,n);let r=s(t),i=Zg(r);return Qg(Xg,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Jg,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})})(()=>import(`./chunks/_virtual_auto-entry.js`),[],import.meta.url);export{se as n,pe as t};