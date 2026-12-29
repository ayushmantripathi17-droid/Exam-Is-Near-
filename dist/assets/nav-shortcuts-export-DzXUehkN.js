const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index.esm-CA4FuksO.js","assets/index.esm2017-Cz_6fMH0.js","assets/index.esm-DeUKrKZ1.js","assets/index.esm-CgFu7cgu.js","assets/index.esm-OO2AT7Sz.js"])))=>i.map(i=>d[i]);
import{a as e,n as t}from"./app-config-zo_V-UkP.js";import{A as n,C as r,D as i,E as a,F as o,M as s,N as c,O as l,P as u,T as d,_ as f,a as p,b as m,c as h,d as g,f as _,g as v,h as y,i as ee,j as b,k as te,l as ne,m as x,p as re,s as ie,t as ae,u as oe,v as S,w as se,x as ce,y as C}from"./pwa-install-DqgeyvJl.js";import{a as w,n as le,o as T,t as E}from"./helpers-BtAdplBI.js";function ue(e,t){this.v=e,this.k=t}function de(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function fe(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function pe(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function me(e,t){return fe(e,t)||he(e,t)||pe()}function he(e,t){if(e){if(typeof e==`string`)return de(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?de(e,t):void 0}}function ge(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof ue;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}ge.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},ge.prototype.next=function(e){return this._invoke(`next`,e)},ge.prototype.throw=function(e){return this._invoke(`throw`,e)},ge.prototype.return=function(e){return this._invoke(`return`,e)};var _e=Object.entries,ve=Object.keys,D=Object.setPrototypeOf,ye=Object.isFrozen,be=Object.getPrototypeOf,xe=Object.getOwnPropertyDescriptor,O=Object.freeze,k=Object.seal,Se=Object.create,Ce=typeof Reflect<`u`&&Reflect,we=Ce.apply,Te=Ce.construct;O||=function(e){return e},k||=function(e){return e},we||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},Te||=function(e){return new e(...[...arguments].slice(1))};var Ee=N(Array.prototype.forEach),De=N(Array.prototype.lastIndexOf),Oe=N(Array.prototype.pop),ke=N(Array.prototype.push),Ae=N(Array.prototype.slice),je=N(Array.prototype.splice),Me=Array.isArray,Ne=Qe(Set),Pe=N(Set.prototype.add),Fe=N(Set.prototype.has),Ie=N(Set.prototype.delete),Le=Qe(Map),Re=N(Map.prototype.get),ze=N(Map.prototype.set),Be=N(String.prototype.toLowerCase),Ve=N(String.prototype.toString),He=N(String.prototype.match),Ue=N(String.prototype.replace),We=N(String.prototype.indexOf),Ge=N(String.prototype.trim),Ke=N(Number.prototype.toString),qe=N(Boolean.prototype.toString),Je=typeof BigInt>`u`?null:N(BigInt.prototype.toString),A=typeof Symbol>`u`?null:N(Symbol.prototype.toString),Ye=N(Object.prototype.hasOwnProperty),Xe=N(Object.prototype.toString),j=RegExp.prototype.test,M=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),we(j,e,[t])},Ze=Qe(TypeError);function N(e){return function(t){var n=[...arguments].slice(1);return we(e,t,n)}}function Qe(e){return function(){return Te(e,[...arguments])}}function P(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Be;if(D&&D(e,null),!Me(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(ye(t)||(t[r]=e),i=e)}e[i]=!0}return e}function $e(e){for(let t=0;t<e.length;t++)Ye(e,t)||(e[t]=null);return e}function et(e){let t=Se(null);for(let r of _e(e)){var n=me(r,2);let i=n[0],a=n[1];Ye(e,i)&&(t[i]=Me(a)?$e(a):a&&typeof a==`object`&&a.constructor===Object?et(a):a)}return t}function tt(e){let t=Se(null),n=ve(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function nt(e){switch(typeof e){case`string`:return e;case`number`:return Ke(e);case`boolean`:return qe(e);case`bigint`:return Je?Je(e):`0`;case`symbol`:return A?A(e):`Symbol()`;case`undefined`:return Xe(e);case`function`:case`object`:{if(e===null)return Xe(e);let t=e,n=rt(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Xe(e)}return Xe(e)}default:return Xe(e)}}function rt(e,t){for(;e!==null;){let n=xe(e,t);if(n){if(n.get)return N(n.get);if(typeof n.value==`function`)return N(n.value)}e=be(e)}function n(){return null}return n}function it(e,t){for(;e!==null;){let n=xe(e,t);if(n)return n.get?N(n.get):null;e=be(e)}return null}function at(e){if(!e)return!1;try{return M(e,``),!0}catch{return!1}}var ot=O(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),st=O(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),ct=O([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),lt=O([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),ut=O(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),dt=O([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),ft=O([`#text`]),pt=O(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),mt=O(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),ht=O(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),gt=O([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),_t=k(/{{[\w\W]*|^[\w\W]*}}/g),vt=k(/<%[\w\W]*|^[\w\W]*%>/g),yt=k(/\${[\w\W]*/g),bt=k(/{{|}}|\${|<%|%>/),xt=k(/[^\t\n\f\r ]/),St=k(/\u0000/g),Ct=k(/^data-[\-\w.\u00B7-\uFFFF]+$/),wt=k(/^aria-[\-\w]+$/),Tt=k(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Et=k(/^(?:\w+script|data):/i),Dt=k(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Ot=k(/^html$/i),kt=k(/^[a-z][.\w]*(-[.\w]+)+$/i),At=k(/<[/\w!]/g),jt=k(/<[/\w]/g),Mt=k(/<[/\w]|^-?>|--!?>|<!-$/g),Nt=k(/<\/no(script|embed|frames)/i),Pt=k(/\/>/i),Ft=k(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),It=k(/^[\r\n\t ]+/),F={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Lt=O(P({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),Rt=O(P({},[`textarea`,`title`])),zt=O(P({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),Bt=function(){return typeof window>`u`?null:window},Vt=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},Ht=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Ut=function(e,t,n,r){return Ye(e,t)&&Me(e[t])?P(r.base?tt(r.base):{},e[t],r.transform):n},Wt=function(e,t,n){let r=Ye(e,t)?e[t]:void 0;return r&&typeof r==`object`?et(r):n};function Gt(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Bt(),t=e=>Gt(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==F.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=rt(f,`remove`),m=rt(f,`removeChild`),h=rt(f,`removeAttributeNode`),g=rt(f,`nextSibling`),_=rt(f,`childNodes`),v=rt(f,`parentNode`),y=rt(f,`shadowRoot`),ee=rt(f,`attributes`),b=o&&o.prototype?rt(o.prototype,`nodeType`):null,te=o&&o.prototype?rt(o.prototype,`nodeName`):null,ne=o&&o.prototype?rt(o.prototype,`ownerDocument`):null,x=function(e){return b?b(e):e.nodeType},re=function(e){return te?te(e):e.nodeName},ie=it(f,`namespaceURI`),ae=function(e){return ie?ie(e):e.namespaceURI},oe=function(e){return x(e)===F.element?ee(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let S,se=``,ce,C=!1,w=0,le=function(){if(w>0)throw Ze(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},T=function(e){le(),w++;try{return S.createHTML(e)}finally{w--}},E=function(e){return S&&cn?T(e):e},ue=function(e){le(),w++;try{return S.createScriptURL(e)}finally{w--}},de=function(){return C||=(ce=Vt(d,i),!0),ce},fe=n,pe=fe.implementation,me=fe.createNodeIterator,he=fe.createDocumentFragment,ge=fe.getElementsByTagName,ve=r.importNode,D=Ht();t.isSupported=typeof _e==`function`&&typeof v==`function`&&pe&&pe.createHTMLDocument!==void 0;let ye=_t,be=vt,xe=yt,Ce=Ct,we=wt,Te=Et,Ke=Dt,qe=kt,Je=Tt,A=null,Xe=P({},[...ot,...st,...ct,...ut,...ft]),j=null,N=P({},[...pt,...mt,...ht,...gt]),Qe=null,$e=null,Kt=null,qt=Object.seal(Se(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),Jt=!0,Yt=!0,Xt=!1,Zt=!0,Qt=!1,$t=!0,en=!1,tn=!1,nn=null,rn=null,an=!1,on=!1,sn=!1,cn=!1,ln=!0,un=!1,dn=`user-content-`,fn=!0,pn=!1,mn=null,hn=null,gn=!1,_n=null,vn=P({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),yn=null,bn=P({},[`audio`,`video`,`img`,`source`,`image`,`track`]),xn=null,Sn=P({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),Cn=`http://www.w3.org/1998/Math/MathML`,wn=`http://www.w3.org/2000/svg`,Tn=`http://www.w3.org/1999/xhtml`,En=Tn,Dn=!1,On=null,kn=P({},[Cn,wn,Tn],Ve),An=O(P({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),jn=null,Mn=O(P({},[`annotation-xml`])),Nn=null,Pn=O(Se(null)),Fn=P({},[`title`,`style`,`font`,`a`,`script`]),In=null,Ln=[`application/xhtml+xml`,`text/html`],I=null,Rn=null,zn=null,Bn=n.createElement(`form`),L=function(e){return e instanceof RegExp||e instanceof Function},Vn=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!e||typeof e!=`object`)&&(e={}),e=et(e),In=Ln.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,I=In===`application/xhtml+xml`?Ve:Be,A=Ut(e,`ALLOWED_TAGS`,Xe,{transform:I}),j=Ut(e,`ALLOWED_ATTR`,N,{transform:I}),On=Ut(e,`ALLOWED_NAMESPACES`,kn,{transform:Ve}),xn=Ut(e,`ADD_URI_SAFE_ATTR`,Sn,{transform:I,base:Sn}),yn=Ut(e,`ADD_DATA_URI_TAGS`,bn,{transform:I,base:bn}),_n=Ut(e,`FORBID_CONTENTS`,vn,{transform:I}),$e=Ut(e,`FORBID_TAGS`,Se(null),{transform:I}),Kt=Ut(e,`FORBID_ATTR`,Se(null),{transform:I}),gn=Ye(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?et(e.USE_PROFILES):e.USE_PROFILES:!1,Jt=e.ALLOW_ARIA_ATTR!==!1,Yt=e.ALLOW_DATA_ATTR!==!1,Xt=e.ALLOW_UNKNOWN_PROTOCOLS||!1,Zt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Qt=e.SAFE_FOR_TEMPLATES||!1,$t=e.SAFE_FOR_XML!==!1,en=e.WHOLE_DOCUMENT||!1,on=e.RETURN_DOM||!1,sn=e.RETURN_DOM_FRAGMENT||!1,cn=e.RETURN_TRUSTED_TYPE||!1,an=e.FORCE_BODY||!1,ln=e.SANITIZE_DOM!==!1,un=e.SANITIZE_NAMED_PROPS||!1,fn=e.KEEP_CONTENT!==!1,pn=e.IN_PLACE||!1,Je=at(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Tt,En=typeof e.NAMESPACE==`string`?e.NAMESPACE:Tn,jn=Wt(e,`MATHML_TEXT_INTEGRATION_POINTS`,An),Nn=Wt(e,`HTML_INTEGRATION_POINTS`,Mn);let t=Wt(e,`CUSTOM_ELEMENT_HANDLING`,Pn);if(Qe=Se(null),Ye(t,`tagNameCheck`)&&L(t.tagNameCheck)&&(Qe.tagNameCheck=t.tagNameCheck),Ye(t,`attributeNameCheck`)&&L(t.attributeNameCheck)&&(Qe.attributeNameCheck=t.attributeNameCheck),Ye(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(Qe.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),k(Qe),Qt&&(Yt=!1),sn&&(on=!0),gn&&((Ye(e,`ALLOWED_TAGS`)||Ye(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),A=P({},ft),j=Se(null),gn.html===!0&&(P(A,ot),P(j,pt)),gn.svg===!0&&(P(A,st),P(j,mt),P(j,gt)),gn.svgFilters===!0&&(P(A,ct),P(j,mt),P(j,gt)),gn.mathMl===!0&&(P(A,ut),P(j,ht),P(j,gt))),qt.tagCheck=null,qt.attributeCheck=null,Ye(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?qt.tagCheck=e.ADD_TAGS:Me(e.ADD_TAGS)&&(A===Xe&&(A=tt(A)),P(A,e.ADD_TAGS,I))),Ye(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?qt.attributeCheck=e.ADD_ATTR:Me(e.ADD_ATTR)&&(j===N&&(j=tt(j)),P(j,e.ADD_ATTR,I))),Ye(e,`ADD_FORBID_CONTENTS`)&&Me(e.ADD_FORBID_CONTENTS)&&(_n===vn&&(_n=tt(_n)),P(_n,e.ADD_FORBID_CONTENTS,I)),fn&&(A[`#text`]=!0),en&&P(A,[`html`,`head`,`body`]),A.table&&(A.tbody=!0,delete $e.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw Ze(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw Ze(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=S;S=e.TRUSTED_TYPES_POLICY;try{se=T(``)}catch(e){throw S=t,e}}else e.TRUSTED_TYPES_POLICY===null?(S=void 0,se=``):(S===void 0&&(S=de()),S&&typeof se==`string`&&(se=T(``)));Rn=O(e)},Hn=P({},[...st,...ct,...lt]),Un=P({},[...ut,...dt]),Wn=function(e,t,n){return t===Tn?e===`svg`:t===Cn?e===`svg`&&(n===`annotation-xml`||jn[n]):!!Hn[e]},Gn=function(e,t,n){return t===Tn?e===`math`:t===wn?e===`math`&&Nn[n]:!!Un[e]},Kn=function(e,t,n){return t===wn&&!Nn[n]||t===Cn&&!jn[n]?!1:!Un[e]&&(Fn[e]||!Hn[e])},qn=function(e){let t=ae(e),n=Be(re(e)),r=v(e),i=En,a=`template`;return r&&x(r)===F.element&&(i=ae(r),a=Be(re(r))),On[t]?t===wn?Wn(n,i,a):t===Cn?Gn(n,i,a):t===Tn?Kn(n,i,a):In===`application/xhtml+xml`:!1},Jn=function(e){ke(t.removed,{element:e}),ur(e);try{v(e).removeChild(e)}catch{if(p(e),!v(e))throw Ze(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Yn=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Xn=function(e){er(e);let t=_(e);t&&Ee(Ae(t),t=>{try{m(e,t)}catch{}}),x(e)===F.element&&Qn(e,!1)},Zn=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(ke(t.removed,{attribute:r||null,from:n}),r)Yn(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(on||sn)try{Jn(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Qn=function(e,t){let n=ee(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&j[I(a)])&&Yn(e,i,a)}},$n=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&x(e)===F.element){let t=y(e);xr(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},er=function(e){$n(e,e=>{x(e)===F.element&&Qn(e,!0)})},tr=function(e){let t=[];return $n(e,e=>{t.push(e)},!0),t},nr=function(e){let t=null;return u&&Ee(e,e=>{x(e)===F.element&&I(re(e))===`selectedcontent`&&(t||=new u(()=>void 0),t.observe(e,{childList:!0}))}),t},rr=function(e){Ee(e.takeRecords(),e=>{Ee(e.addedNodes,er),Ee(e.removedNodes,er)}),e.disconnect()},ir=function(e,t){let n=Ne();Ee(tr(e),e=>{x(e)===F.element&&Pe(n,e)}),Ee(t,e=>{x(e)===F.element&&!Fe(n,e)&&Qn(e,!0)})},ar=function(e,n){let r=!1;return Ee(t.removed,t=>{t.element&&(r||=t.element===e,er(t.element))}),ir(e,n),r},or=function(e,t){Xn(e),ar(e,t)},sr=function(e,t){let n=mn,r=null,i=()=>(r||(r=Ne(),Ee(t,e=>{Pe(r,e)})),r);for(let t=0;;t++){let r=tr(e),a=[e],o=!1;if(Ee(r,e=>{x(e)===F.documentFragment?ke(a,e):!o&&!Fe(n,e)&&(o=Fe(i(),e))}),!o)return;if(t>=8)throw Ze(`the tree kept changing during in-place sanitization; refusing to return it`);Ee(a,(t,n)=>{cr(t,n>0,e,i())})}},cr=function(e,t,n,r){let i=mr(e),a;for(;a=i.nextNode();)Fe(r,a)&&!Fe(mn,a)&&(t&&Cr(D.uponSanitizeShadowNode,a,null),Rr(a,n))},lr=function(e){if(!mn)return;Pe(mn,e);let t=Re(hn,e);if(t!==void 0){if(t>=8)throw Ze(`the tree kept changing during in-place sanitization; refusing to return it`);ze(hn,e,t+1)}},ur=function(e){mn&&(Ie(mn,e),Re(hn,e)===void 0&&ze(hn,e,0))},dr=function(e,t){return $t?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},fr=function(e){$t&&$n(e,e=>{let t=x(e);if(t===F.processingInstruction||t===F.comment&&M(jt,e.data)){try{p(e)}catch{}return!1}if(t===F.element){let t=e,n=I(re(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&dr(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},pr=function(e){let t=null,r=null;if(an)e=`<remove></remove>`+e;else{let t=He(e,It);r=t&&t[0]}In===`application/xhtml+xml`&&En===Tn&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=S?T(e):e;if(En===Tn)try{t=new l().parseFromString(i,In)}catch{}if(!t||!t.documentElement){t=pe.createDocument(En,`template`,null);try{t.documentElement.innerHTML=Dn?se:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),En===Tn?ge.call(t,en?`html`:`body`)[0]:en?t.documentElement:a},mr=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ne?ne(e):e.ownerDocument;return me.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},hr=function(e){return e=Ue(e,ye,` `),e=Ue(e,be,` `),e=Ue(e,xe,` `),e},gr=function(e){vr(e);let t=e.querySelectorAll?.call(e,`template`);t&&Ee(t,e=>{xr(e.content)&&gr(e.content)})},_r=P({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),R=function(e){if(In===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&Ee(t,t=>{Ee(Ae(_(t)),n=>{let r=x(n);if(!(r===F.text?M(xt,n.data):r===F.element&&!_r[Be(re(n))]))return;let i=t;for(;i&&Be(re(i))!==`table`;)i=i===e?null:v(i);let a=i&&i!==e?v(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},vr=function(e){R(e),e.normalize();let t=mr(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(M(St,e)&&(e=Ue(e,St,``),r.data=e),M(bt,e)&&(e=hr(e),r.data=e),e&&x(r)===F.text){if(n){let t=n.data;M(bt,t[t.length-1]+e[0])&&(n.data=hr(t+e[0]))}n=r}r=t.nextNode()}},yr=function(e){let t=te?te(e):null;return typeof t!=`string`||I(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==ee(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==b(e)||e.childNodes!==_(e)},br=function(e){if(!b||typeof e!=`object`||!e)return null;try{let t=b(e);return typeof t==`number`?t:null}catch{return null}},xr=function(e){return br(e)===F.documentFragment},Sr=function(e){return br(e)!==null};function Cr(e,n,r){e.length!==0&&Ee(e,e=>{e.call(t,n,r,Rn)})}let wr=function(e,t){let n=!!zt[t],r=!!Lt[t];return!n&&!r&&!Rt[t]||ae(e)!==Tn?!1:n?e.hasChildNodes():Sr(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&M(At,e.textContent)},Tr=function(e,t,n,r){return!!($t&&n===F.element&&(t!==`body`||v(e)!==r)&&e.hasChildNodes()&&!Sr(e.firstElementChild)&&M(At,e.textContent)&&M(At,e.innerHTML)||$t&&n===F.element&&wr(e,t)||n===F.processingInstruction||$t&&n===F.comment&&M(Mt,e.data))},Er=function(e,t){return e instanceof RegExp?M(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},Dr=function(e,t,n){if(!$e[t]&&Nr(t)&&Er(Qe.tagNameCheck,t))return!1;if(fn&&!_n[t]&&!_n[Be(t)]){let t=v(e),r=_(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],g(e))}}return Jn(e),!0},Or=function(e,t,n,r){return e.length===0?t:t===n||t===r?tt(t):t},kr=function(e,t){return e===t||v(e)!==null?!1:(pn&&er(e),ur(e),!0)},Ar=function(e,n){if(lr(e),Cr(D.beforeSanitizeElements,e,null),kr(e,n))return!0;if(yr(e))return Jn(e),!0;let r=I(re(e)),i=x(e);if(A=Or(D.uponSanitizeElement,A,Xe,nn),Cr(D.uponSanitizeElement,e,{tagName:r,allowedTags:A}),kr(e,n))return!0;if(Tr(e,r,i,n))return Jn(e),!0;if(($e[r]||!(qt.tagCheck instanceof Function&&qt.tagCheck(r))&&!A[r])&&Dr(e,r,n))return!0;if(i===F.element&&!qn(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&M(Nt,e.innerHTML))return Jn(e),!0;if(Qt&&i===F.text){let n=e.textContent,r=hr(n);n!==r&&(ke(t.removed,{element:e.cloneNode()}),e.textContent=r)}return Cr(D.afterSanitizeElements,e,null),kr(e,n)},jr=function(e,t,r){if(Kt[t]||dr(t,e)||ln&&(t===`id`||t===`name`)&&(r in n||r in Bn))return!1;let i=j[t]||qt.attributeCheck instanceof Function&&qt.attributeCheck(t,e);if(Yt&&M(Ce,t)||Jt&&M(we,t))return!0;if(!i)return Nr(e)&&Er(Qe.tagNameCheck,e)&&Er(Qe.attributeNameCheck,t,e)||t===`is`&&Qe.allowCustomizedBuiltInElements&&Er(Qe.tagNameCheck,r);if(xn[t])return!0;let a=Ue(r,Ke,``);return M(Je,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&We(r,`data:`)===0&&yn[e]||Xt&&!M(Te,a)?!0:!r},Mr=P({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),Nr=function(e){return!Mr[Be(e)]&&M(qe,e)},Pr=function(e,t,n,r){if(S&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return T(r);case`TrustedScriptURL`:return ue(r)}return r},Fr=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!yr(e)||(Jn(e),!1)}catch{return Zn(t,e),!1}},Ir=function(e,t){return $t&&M(Ft,t)?!0:Be(e)===`attributename`&&We(t,`href`)!==-1},Lr=function(e,n){if(Cr(D.beforeSanitizeAttributes,e,null),kr(e,n))return;let r=oe(e);if(!r||yr(e))return;j=Or(D.uponSanitizeAttribute,j,N,rn);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:j,forceKeepAttr:void 0},a=r.length,o=I(re(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=I(s),d=l,f=s===`value`?d:Ge(d),p=!1;if(i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,Cr(D.uponSanitizeAttribute,e,i),f=i.attrValue,un&&(u===`id`||u===`name`)&&We(f,dn)!==0&&(Zn(s,e,n),f=dn+f,p=!0),Ir(s,f)){Zn(s,e,n);continue}if(!i.forceKeepAttr){if(!i.keepAttr){Zn(s,e,n);continue}if(!Zt&&M(Pt,f)){Zn(s,e,n);continue}if(Qt&&(f=hr(f)),!jr(o,u,f)){Zn(s,e,n);continue}f=Pr(o,u,c,f),f!==d&&Fr(e,s,c,f)&&p&&Oe(t.removed)}}Cr(D.afterSanitizeAttributes,e,null),kr(e,n)},Rr=function(e,t){Ar(e,t),Lr(e,t),xr(e.content)&&zr(e.content)},zr=function(e){let t=null,n=mr(e);for(Cr(D.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(Cr(D.uponSanitizeShadowNode,t,null),Rr(t,e),x(t)===F.element){let e=y(t);xr(e)&&(Br(e),zr(e))}Qt&&vr(e),Cr(D.afterSanitizeShadowDOM,e,null)},Br=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){zr(e.shadow);continue}let n=e.node,r=x(n)===F.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=te?te(n):null;if(typeof e==`string`&&I(e)===`template`){let e=n.content;xr(e)&&t.push({node:e,shadow:null})}}if(r){let e=y(n);xr(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},Vr=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(Dn=!e,Dn&&(e=`<!-->`),typeof e!=`string`&&!Sr(e)&&(e=nt(e),typeof e!=`string`))throw Ze(`dirty is not a string, aborting`);if(!t.isSupported)return e;tn?(A=nn,j=rn):Vn(n),zn=Rn,t.removed=[];let c=pn&&typeof e!=`string`&&Sr(e),l=[],u=mn,d=hn;if(c){fr(e),l=tr(e);let t=re(e);if(typeof t==`string`){let n=I(t);if(!A[n]||$e[n])throw or(e,l),Ze(`root node is forbidden and cannot be sanitized in-place`)}if(yr(e))throw or(e,l),Ze(`root node is clobbered and cannot be sanitized in-place`);mn=Ne(),hn=Le()}else if(Sr(e)){i=pr(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===F.element&&ae(a)===Tn;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),Br(i)}else{if(!on&&!Qt&&!en&&e.indexOf(`<`)===-1)return E(e);if(i=pr(e),!i)return on?null:cn?se:``}i&&an&&Jn(i.firstChild);let f=c?e:i,p=null;try{c&&(p=nr(l),Br(e));let t=mr(f);for(;o=t.nextNode();)Rr(o,f);c&&sr(e,l)}catch(t){throw c&&or(e,l),t}finally{p&&rr(p),mn=u,hn=d}if(c){if(ar(e,l))throw Ze(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return Qt&&gr(e),e}if(on){if(Qt&&gr(i),sn)for(s=he.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(j.shadowroot||j.shadowrootmode)&&(s=ve.call(r,s,!0)),s}Qt&&vr(i);let m=en?i.outerHTML:i.innerHTML;return en&&A[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&M(Ot,i.ownerDocument.doctype.name)&&(m=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+m),E(m)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=zn,i=A,a=j,o=t.removed;zn=null;try{return Vr(e,n)}finally{zn=r,r&&(tn||Vn(r),A=i,j=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};Vn(e),tn=!0,nn=A,rn=j},t.clearConfig=function(){Rn=null,tn=!1,nn=null,rn=null,S=ce,se=``},t.isValidAttribute=function(e,t,n){Rn||Vn({});let r=I(e),i=I(t);return typeof n==`string`&&(Ir(t,n)||!Zt&&M(Pt,n))?!1:jr(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&Ye(D,e)&&ke(D[e],t)},t.removeHook=function(e,t){if(Ye(D,e)){if(t!==void 0){let n=De(D[e],t);return n===-1?void 0:je(D[e],n,1)[0]}return Oe(D[e])}},t.removeHooks=function(e){Ye(D,e)&&(D[e]=[])},t.removeAllHooks=function(){D=Ht()},t}var Kt=Gt(),qt={ALLOWED_TAGS:[`strong`,`em`,`pre`,`code`,`div`,`br`,`span`,`p`,`ul`,`ol`,`li`,`blockquote`],ALLOWED_ATTR:[`class`]},Jt=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Yt(e){try{let t=new DOMParser().parseFromString(String(e),`text/html`);return Jt(t.body&&t.body.textContent||``)}catch{return Jt(String(e).replace(/<[^>]*>/g,``))}}function Xt(e,t){try{if(Kt&&Kt.isSupported)return Kt.sanitize(String(e),t)}catch{}return Yt(e)}var Zt=e=>Xt(e,qt),Qt=e=>Xt(e,{USE_PROFILES:{html:!0}});function $t(e,t){if(!e&&!t)return`📄`;let n=(t||``).split(`.`).pop().toLowerCase();return e===`drive-folder`?`📁`:e===`drive-link`?`📎`:e.includes(`pdf`)||n===`pdf`?`📕`:e.includes(`image`)||[`jpg`,`jpeg`,`png`,`gif`,`webp`].includes(n)?`🖼️`:e.includes(`spreadsheet`)||[`xlsx`,`xls`,`csv`].includes(n)?`📊`:e.includes(`word`)||n===`docx`?`📘`:e.includes(`presentation`)||n===`pptx`?`📙`:e.includes(`text`)||n===`txt`?`📄`:e.includes(`video`)||[`mp4`,`mov`].includes(n)?`🎬`:e.includes(`audio`)||[`mp3`,`wav`].includes(n)?`🎵`:n===`zip`||n===`rar`?`🗜️`:`📁`}function en(e){return e<1024?e+`B`:e<1048576?(e/1024).toFixed(1)+`KB`:(e/1048576).toFixed(1)+`MB`}function tn(){try{return(u.files.reduce((e,t)=>e+(t.size||0),0)/1048576).toFixed(1)}catch{return 0}}async function nn(){if(s.db)try{let{collection:t,getDocs:n,query:r,orderBy:i}=await e(async()=>{let{collection:e,getDocs:t,query:n,orderBy:r}=await import(`./index.esm-CA4FuksO.js`);return{collection:e,getDocs:t,query:n,orderBy:r}},__vite__mapDeps([0,1])),a=y.activeCourse||null;if(!a)return;let o=await n(r(t(s.db,`study-materials`),i(`createdAt`,`desc`))),c=[],l=typeof v==`function`?v():[],d=(e,t)=>{let n=(e||``).trim();if(!n)return t;let r=l.find(e=>e.id===n||(e.name||``).trim().toLowerCase()===n.toLowerCase());return r?r.id:n};o.forEach(e=>{let t=e.data(),n=(t.course||``).toLowerCase();(n===a||n===`general`)&&c.push({id:`admin_`+e.id,name:t.title||t.fileName||`Untitled`,fileName:t.fileName||``,type:t.type||``,size:0,created:t.createdAt?new Date(t.createdAt).toLocaleDateString():``,downloadURL:t.url||null,subjectId:d(t.subject,t.course||`general`),course:t.course||``,note:t.description||``,proOnly:!!t.proOnly,isQuestionPaper:!!t.isQuestionPaper,shared:!0,adminMaterial:!0})}),u.files=u.files.filter(e=>!e.adminMaterial),u.files=[...c,...u.files]}catch(e){console.warn(`loadAdminMaterials error:`,e)}}async function rn(){if(s.db)try{let{doc:t,getDoc:n}=await e(async()=>{let{doc:e,getDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,getDoc:t}},__vite__mapDeps([0,1])),r=await n(t(s.db,`app_config`,`theme`));if(r.exists()){let e=r.data();e.primaryColor&&document.documentElement.style.setProperty(`--accent`,e.primaryColor),e.accentColor&&document.documentElement.style.setProperty(`--gold`,e.accentColor)}}catch(e){console.warn(`loadTheme error:`,e)}}async function an(){if(s.db)try{let{doc:t,getDoc:n}=await e(async()=>{let{doc:e,getDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,getDoc:t}},__vite__mapDeps([0,1])),r=await n(t(s.db,`app_config`,`maintenance`));if(r.exists()&&r.data().enabled){let e=document.getElementById(`maintenance-overlay`),t=document.getElementById(`maintenance-msg`);e&&(t&&r.data().message&&(t.textContent=r.data().message),e.style.display=`flex`)}}catch(e){console.warn(`checkMaintenance error:`,e)}}async function on(){if(s.db)try{let{doc:t,getDoc:n}=await e(async()=>{let{doc:e,getDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,getDoc:t}},__vite__mapDeps([0,1])),r=await n(t(s.db,`app_config`,`announcement`));if(!r.exists())return;let i=r.data();if(!i.active)return;let a=document.getElementById(`announce-banner`),o=document.getElementById(`announce-banner-text`);if(a&&o&&i.bannerText&&(o.textContent=i.bannerText,a.style.display=`flex`),i.popupTitle&&!sessionStorage.getItem(`ann_seen_`+i.id)){let e=document.getElementById(`announce-popup`),t=document.getElementById(`announce-popup-title`),n=document.getElementById(`announce-popup-body`);e&&t&&n&&(t.textContent=i.popupTitle,n.textContent=i.popupBody||``,e.style.display=`flex`,i.id&&sessionStorage.setItem(`ann_seen_`+i.id,`1`))}}catch(e){console.warn(`loadAnnouncement error:`,e)}}async function sn(){if(s.db)try{let{collection:t,getDocs:n,query:r,orderBy:i}=await e(async()=>{let{collection:e,getDocs:t,query:n,orderBy:r}=await import(`./index.esm-CA4FuksO.js`);return{collection:e,getDocs:t,query:n,orderBy:r}},__vite__mapDeps([0,1])),a=await n(r(t(s.db,`exam_schedule`),i(`date`,`asc`))),o=[];a.forEach(e=>o.push({id:e.id,...e.data()})),o.length&&(u.examSchedule=o,Y())}catch(e){console.warn(`loadExamSchedule error:`,e)}}async function cn(){if(s.db)try{let{collection:t,getDocs:n,query:r,orderBy:i}=await e(async()=>{let{collection:e,getDocs:t,query:n,orderBy:r}=await import(`./index.esm-CA4FuksO.js`);return{collection:e,getDocs:t,query:n,orderBy:r}},__vite__mapDeps([0,1])),a=await n(r(t(s.db,`shared-files`),i(`created`,`desc`))),o=[];a.forEach(e=>{let t=e.data();if(!u.files.find(t=>t.id===e.id&&t.shared)){let n={...t,id:e.id,shared:!0};n.type===`drive-folder`&&(n.isDriveLink=!0,n.driveLink=n.driveLink||n.downloadURL||n.url||``),o.push(n)}}),o.length>0&&(u.files=[...o,...u.files.filter(e=>!e.shared)])}catch(e){console.warn(`loadSharedFiles error:`,e)}}async function ln(){if(s.db&&s.currentUser)try{let{collection:t,getDocs:n,query:r,orderBy:i}=await e(async()=>{let{collection:e,getDocs:t,query:n,orderBy:r}=await import(`./index.esm-CA4FuksO.js`);return{collection:e,getDocs:t,query:n,orderBy:r}},__vite__mapDeps([0,1])),a=await n(r(t(s.db,`user-files`,s.currentUser.uid,`files`),i(`created`,`desc`))),o=[];a.forEach(e=>{o.push({...e.data(),id:e.id,synced:!0})});let c=u.files.filter(e=>!e.shared&&!e.adminMaterial&&!o.find(t=>t.id===e.id)),l=u.files.filter(e=>e.shared||e.adminMaterial);u.files=[...l,...o,...c],se(`files`,u.files.map(e=>({...e,data:null}))).catch(()=>{}),S(`files`,u.files.map(e=>({...e,data:null})))}catch(e){console.warn(`loadUserFiles error:`,e)}}async function un(t){if(s.db&&s.currentUser)try{let{doc:n,deleteDoc:r}=await e(async()=>{let{doc:e,deleteDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,deleteDoc:t}},__vite__mapDeps([0,1]));await r(n(s.db,`user-files`,s.currentUser.uid,`files`,t))}catch(e){console.warn(`deleteUserFile error:`,e)}}async function dn(t){let n=document.getElementById(`file-sub-select`)?.value||`cpp`,r=await Q(),i=null;r&&(i=await bn(),i||w(`ℹ️ Couldn't connect to Google Drive (allow pop-ups for this site). Saving on this device for now.`,`info`));for(let a of Array.from(t)){if(a.size>16106127360){w(`⚠️ `+a.name+` exceeds 15GB limit`,`alarm`);continue}if(!r&&u.files.filter(e=>!e.adminFile&&!e.shared).length>=5){w(`⭐ Free plan allows up to 5 files. Upgrade to Pro for Google Drive storage!`,`alarm`),bc();break}let t={id:le(),name:a.name,size:a.size,type:a.type,subjectId:n,created:T(),note:``,uploadedBy:s.currentUser?.displayName||`You`,ownerId:s.currentUser?.uid||null,shared:!1};if(r&&i){w(`☁️ Uploading `+a.name+` to Google Drive…`,`info`);try{let n=i,r={name:a.name,mimeType:a.type||`application/octet-stream`},o=new FormData;o.append(`metadata`,new Blob([JSON.stringify(r)],{type:`application/json`})),o.append(`file`,a);let c=await fetch(`https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink,webContentLink`,{method:`POST`,headers:{Authorization:`Bearer `+n},body:o});if(c.status===401&&(yn=null),!c.ok)throw Error(`Drive upload failed: `+c.status);let l=await c.json();if(await fetch(`https://www.googleapis.com/drive/v3/files/${l.id}/permissions`,{method:`POST`,headers:{Authorization:`Bearer `+n,"Content-Type":`application/json`},body:JSON.stringify({role:`reader`,type:`anyone`})}),t.downloadURL=`https://drive.google.com/uc?export=download&id=${l.id}`,t.driveId=l.id,t.driveViewURL=l.webViewLink,t.storage=`gdrive`,s.db&&s.currentUser){let{doc:n,setDoc:r}=await e(async()=>{let{doc:e,setDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,setDoc:t}},__vite__mapDeps([0,1]));await r(n(s.db,`user-files`,s.currentUser.uid,`files`,t.id),t)}u.files.unshift(t),S(`files`,u.files.map(e=>({...e,data:null}))),se(`files`,u.files.map(e=>({...e,data:null}))).catch(()=>{}),w(`✅ `+a.name+` uploaded to Google Drive 🚗`,`success`),X(),Y();continue}catch(e){console.warn(`Google Drive upload failed:`,e),w(`⚠️ Couldn't upload `+a.name+` to Google Drive. Saved on this device instead.`,`alarm`)}}let o=new FileReader;o.onload=e=>{t.data=e.target.result,u.files.unshift(t);try{C(`files`,u.files)}catch{u.files[0].data=null,u.files[0].note=`⚠️ File too large to store offline.`;try{C(`files`,u.files)}catch{u.files.shift()}w(`⚠️ Storage full — metadata only`,`alarm`),Y();return}w(`📁 `+a.name+` saved on this device. `+(r?``:`Add a Drive link to keep it synced.`),`info`),X(),Y()},o.readAsDataURL(a)}}function fn(e){let t=Array.from(e).filter(e=>!(e.name||``).startsWith(`.`));if(t.length===0){w(`⚠️ No valid files found in folder`,`alarm`);return}w(`📂 Loading `+t.length+` file(s) from folder…`,`info`),dn(t)}function pn(e){if(!confirm(`Delete this file?`))return;let t=u.files.find(t=>t.id===e);u.files=u.files.filter(t=>t.id!==e),C(`files`,u.files),t&&t.synced&&!t.shared&&un(e),w(`🗑️ File deleted`,`info`),Y()}async function mn(){let e=u.files.filter(e=>!e.adminMaterial);if(e.length===0){w(`No files to delete`,`info`);return}if(confirm(`Delete all ${e.length} file(s)? This cannot be undone.`)){for(let t of e)if(t.synced&&!t.shared)try{await un(t.id)}catch{}u.files=u.files.filter(e=>e.adminMaterial),C(`files`,u.files),w(`🗑️ Deleted ${e.length} file(s)`,`info`),Y()}}function hn(e,t){let n=u.files.find(t=>t.id===e);n&&(n.note=t,C(`files`,u.files))}function gn(e,t){let n=u.files.find(t=>t.id===e);n&&(n.subjectId=t,C(`files`,u.files),Y())}function _n(e){let t=u.files.find(t=>t.id===e);if(!t)return;if(!t.data&&!t.downloadURL){w(`⚠️ File data not available`,`alarm`);return}if(t.downloadURL||t.driveViewURL){let e=t.driveViewURL||t.downloadURL;window.open(e,`_blank`);return}let n=document.getElementById(`preview-overlay`);document.getElementById(`preview-name`).textContent=t.name,document.getElementById(`preview-meta`).textContent=en(t.size)+` · Uploaded `+t.created;let r=document.getElementById(`preview-body`);v().find(e=>e.id===t.subjectId);let i=document.getElementById(`preview-download`),a=t.downloadURL||t.data;i.onclick=()=>{let e=document.createElement(`a`);e.href=a,e.download=t.name,e.target=`_blank`,e.click()};let o=t.fileName||t.name,s=t.downloadURL?(t.downloadURL.split(`?`)[0].split(`.`).pop()||``).toLowerCase():``,c=[o.split(`.`).pop()||``].map(e=>e.toLowerCase())[0]===`notes`||!o.includes(`.`)?s:(o.split(`.`).pop()||``).toLowerCase(),l=[`pdf`,`pyq`].includes(t.type),d=t.type===`notes`;if(t.type.includes(`image`)||[`jpg`,`jpeg`,`png`,`gif`,`webp`].includes(c))r.innerHTML=`<img src="${a}" style="max-width:100%;max-height:65vh;border-radius:8px;object-fit:contain"/>`;else if(t.type.includes(`pdf`)||c===`pdf`||l||s===`pdf`)r.innerHTML=`
      <div id="pdf-loading" style="text-align:center;padding:40px;color:#888">
        <div style="font-size:32px;margin-bottom:12px">⏳</div>
        <div>Loading PDF...</div>
      </div>
      <div id="pdf-canvas-container" style="overflow-y:auto;max-height:65vh;background:#1a1a2e;border-radius:8px;display:none;padding:8px"></div>
      <div id="pdf-error" style="display:none;text-align:center;padding:32px">
        <div style="font-size:48px;margin-bottom:12px">📄</div>
        <div style="color:#ccc;font-weight:bold;margin-bottom:8px">${E(t.name)}</div>
        <div style="color:#888;font-size:13px;margin-bottom:16px">Preview unavailable in browser.</div>
        <button onclick="window.open('${a}','_blank')" style="background:#4ECDC4;color:#000;border:none;padding:10px 20px;border-radius:8px;font-weight:bold;cursor:pointer;margin-right:8px">↗ Open in New Tab</button>
      </div>`,Cn(a,t.name);else if(t.type.includes(`text`)||t.name.endsWith(`.txt`)||t.name.endsWith(`.csv`))try{let e=t.data.split(`,`)[1],n=atob(e);r.innerHTML=`<pre style="font-size:12px;color:#aaa;text-align:left;white-space:pre-wrap;max-height:65vh;overflow:auto;padding:16px;background:#0a0a12;border-radius:8px;width:100%">${E(n.slice(0,8e3))}${n.length>8e3?`...(truncated)`:``}</pre>`}catch{r.innerHTML=`<div style="color:#888">Cannot preview this file type.<br>Click Download to open it.</div>`}else{let e=$t(t.type,t.name),n=c,i=[`doc`,`docx`,`ppt`,`pptx`,`xls`,`xlsx`];if((n===`docx`||s===`docx`||d)&&t.downloadURL)r.innerHTML=`<div id="docx-loading" style="text-align:center;padding:40px;color:#888">
        <div style="font-size:32px;margin-bottom:12px">⏳</div>
        <div>Loading document...</div>
      </div>
      <div id="docx-content" style="display:none;text-align:left;max-height:65vh;overflow:auto;background:#fff;color:#222;padding:24px 28px;border-radius:8px;font-size:14px;line-height:1.6"></div>
      <div id="docx-error" style="display:none;text-align:center;padding:32px">
        <div style="font-size:48px;margin-bottom:12px">${e}</div>
        <div style="color:#ccc;font-weight:bold;margin-bottom:8px">${E(t.name)}</div>
        <div style="color:#888;font-size:13px;margin-bottom:16px">Couldn't render this document.</div>
        <button onclick="window.open('${a}','_blank')" style="background:#4ECDC4;color:#000;border:none;padding:10px 20px;border-radius:8px;font-weight:bold;cursor:pointer">↗ Open in New Tab</button>
      </div>`,Sn(a);else if(([`pptx`,`ppt`,`xlsx`,`xls`].includes(n)||[`pptx`,`ppt`,`xlsx`,`xls`].includes(s))&&t.downloadURL)r.innerHTML=`<div style="text-align:center">
        <iframe src="https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(t.downloadURL)}" style="width:100%;height:65vh;border:none;border-radius:8px;background:#fff" frameborder="0"></iframe>
      </div>`;else{let o=a,s=`↗ Open in New Tab`;i.includes(n)&&t.downloadURL&&(o=`https://docs.google.com/viewer?url=${encodeURIComponent(t.downloadURL)}&embedded=true`,s=`↗ Open in Viewer`),r.innerHTML=`<div style="text-align:center;padding:32px">
        <div style="font-size:80px;margin-bottom:16px">${e}</div>
        <div style="font-size:16px;font-weight:bold;color:#ccc;margin-bottom:8px">${E(t.name)}</div>
        <div style="font-size:13px;color:#555;margin-bottom:20px">${en(t.size)} · ${t.type||`Unknown type`}</div>
        <div style="font-size:12px;color:#444;margin-bottom:16px">Preview not available in browser.</div>
        <button onclick="window.open('${o}','_blank')" style="background:#4ECDC4;color:#000;border:none;padding:10px 20px;border-radius:8px;font-weight:bold;cursor:pointer">${s}</button>
      </div>`}}n.classList.add(`show`)}function vn(){document.getElementById(`preview-overlay`).classList.remove(`show`),document.getElementById(`preview-body`).innerHTML=``}var yn=null;async function bn(){if(yn&&Date.now()<yn.exp)return yn.token;try{let{GoogleAuthProvider:t,signInWithPopup:n}=await e(async()=>{let{GoogleAuthProvider:e,signInWithPopup:t}=await import(`./index.esm-DeUKrKZ1.js`);return{GoogleAuthProvider:e,signInWithPopup:t}},__vite__mapDeps([2,1])),r=new t;r.addScope(`https://www.googleapis.com/auth/drive.file`);let i=await n(s.auth,r),a=t.credentialFromResult(i)?.accessToken||null;return a&&(yn={token:a,exp:Date.now()+3e6}),a}catch(e){return console.warn(`Google Drive auth failed:`,e),yn=null,null}}function xn(){try{if(yn&&Date.now()<yn.exp)return;s.currentUser&&Z&&Z.isPro&&bn()}catch{}}async function Sn(e){let t=document.getElementById(`docx-loading`),n=document.getElementById(`docx-content`),r=document.getElementById(`docx-error`);try{window.mammoth||await new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js`,n.onload=e,n.onerror=t,document.head.appendChild(n)});let r;if(e.startsWith(`data:`)){let t=e.split(`,`)[1],n=atob(t),i=new Uint8Array(n.length);for(let e=0;e<n.length;e++)i[e]=n.charCodeAt(e);r=i.buffer}else{let t=await fetch(e);if(!t.ok)throw Error(`fetch failed`);r=await t.arrayBuffer()}n.innerHTML=Qt((await window.mammoth.convertToHtml({arrayBuffer:r})).value||`<p style='color:#888'>No content found.</p>`),t.style.display=`none`,n.style.display=`block`}catch{t.style.display=`none`,r.style.display=`block`}}async function Cn(e,t){window.pdfjsLib||await new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js`,n.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`,e()},n.onerror=t,document.head.appendChild(n)});try{window.pdfjsLib||(await new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js`,n.onload=e,n.onerror=t,document.head.appendChild(n)}),window.pdfjsLib.GlobalWorkerOptions.workerSrc=`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`);let t;if(e.startsWith(`http`))try{let n=await fetch(e,{mode:`cors`});t=n.ok?{data:await n.arrayBuffer()}:{url:e}}catch{t={url:e}}else{let n=e.split(`,`)[1],r=atob(n),i=new Uint8Array(r.length);for(let e=0;e<r.length;e++)i[e]=r.charCodeAt(e);t={data:i}}let n=await window.pdfjsLib.getDocument(t).promise,r=document.getElementById(`pdf-canvas-container`),i=document.getElementById(`pdf-loading`);if(!r||!i)return;i.style.display=`none`,r.style.display=`block`,r.innerHTML=`<div style="font-size:11px;color:#555;text-align:right;margin-bottom:6px;padding:0 4px">${n.numPages} page${n.numPages>1?`s`:``}</div>`;let a=Math.min(n.numPages,20);for(let e=1;e<=a;e++){let t=await n.getPage(e),i=t.getViewport({scale:1.4}),a=document.createElement(`canvas`);a.width=i.width,a.height=i.height,a.style.cssText=`display:block;width:100%;margin-bottom:6px;border-radius:4px;background:#fff`,r.appendChild(a),await t.render({canvasContext:a.getContext(`2d`),viewport:i}).promise}if(n.numPages>20){let e=document.createElement(`div`);e.style.cssText=`text-align:center;color:#888;font-size:12px;padding:12px`,e.textContent=`Showing first 20 of ${n.numPages} pages. Click Open in New Tab to view all.`,r.appendChild(e)}let o=document.createElement(`div`);o.style.cssText=`text-align:center;padding:12px 0`,o.innerHTML=`<button onclick="window.open('${e}','_blank')" style="background:none;border:1px solid #4ECDC433;color:#4ECDC4;padding:8px 18px;border-radius:8px;font-family:inherit;font-size:12px;cursor:pointer">↗ Open in New Tab</button>`,r.appendChild(o)}catch(e){let t=document.getElementById(`pdf-loading`),n=document.getElementById(`pdf-error`);t&&(t.style.display=`none`),n&&(n.style.display=`block`),console.warn(`PDF render error:`,e)}}async function wn(){let e=await Q(),t=v(),n=u.files.filter(e=>{if(u.fileSubFilter!==`all`&&e.subjectId!==u.fileSubFilter||u.fileQPOnly&&!e.isQuestionPaper)return!1;if(u.fileSearch){let t=u.fileSearch.toLowerCase();if(!e.name.toLowerCase().includes(t)&&!(e.note||``).toLowerCase().includes(t))return!1}return!0}),r=u.files.reduce((e,t)=>e+(t.size||0),0),i=(r/1048576).toFixed(1),a=e?Math.min(100,Math.round(r/(1048576*(e?25600:200))*100)):Math.min(100,Math.round(u.files.filter(e=>!e.adminMaterial).length/5*100)),o=a>80?`#FF6B35`:a>60?`#FFE66D`:`#06D6A0`,c=u.files.filter(e=>!e.adminMaterial).length,l=u.files.filter(e=>e.isQuestionPaper).length,d=e=>`<svg class="fm-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,f={up:d(`<path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>`),folder:d(`<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`),search:d(`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`),link:d(`<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>`),eye:d(`<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`),ext:d(`<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>`),trash:d(`<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12"/><path d="M9 7V4h6v3"/>`),cloud:d(`<path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.5 4.5 0 0 1-.5 8.5z"/>`),chev:d(`<path d="m6 9 6 6 6-6"/>`)},p=e=>e.isDriveLink||e.type===`drive-folder`?{c:`#4ECDC4`,t:`Google Drive`}:e.shared&&e.downloadURL?{c:`#06D6A0`,t:`Shared`}:e.downloadURL&&e.synced?{c:`#06D6A0`,t:`Synced`}:e.downloadURL?{c:`#06D6A0`,t:`Cloud`}:e.data?{c:`#FF6B35`,t:`This device only`}:{c:`var(--text-7,#666)`,t:`—`},m=`
    <button class="fm-chip ${u.fileSubFilter===`all`?`on`:``}" onclick="state.fileSubFilter='all';render()">All <b>${u.files.length}</b></button>
    ${t.map(e=>{let t=u.files.filter(t=>t.subjectId===e.id).length;return`<button class="fm-chip ${e.id===u.fileSubFilter?`on`:``}" style="--c:${e.color}" onclick="state.fileSubFilter='${e.id}';render()"><span class="fm-dot"></span>${e.icon} ${E(e.name)}${t?` <b>${t}</b>`:``}</button>`}).join(``)}`,h=n.length===0?`
    <div class="fm-empty">
      <div class="fm-empty-ic">📂</div>
      <div class="fm-empty-t">${u.files.length?`No matching files`:`Your library is empty`}</div>
      <div class="fm-empty-s">${u.files.length?`Try a different search or filter.`:`Upload PDFs, notes, images or add a Google Drive link.`}</div>
      ${u.files.length?``:`<button class="fm-btn fm-primary" onclick="prepareDriveUpload();document.getElementById('file-input').click()">${f.up} Upload your first file</button>`}
    </div>`:`<div class="fm-grid">${n.map((e,n)=>{let r=$t(e.type,e.name),i=t.find(t=>t.id===e.subjectId),a=i?.color||`#7C6CF0`,o=e.type&&e.type.includes(`image`)&&e.data,s=e.isDriveLink||e.type===`drive-folder`,c=p(e),l=(e.name||``).split(`.`).pop().toUpperCase(),u=s?e.type===`drive-folder`?`FOLDER`:`DRIVE`:l&&l.length<=5&&l!==(e.name||``).toUpperCase()?l:`FILE`,d=E(e.driveLink||e.downloadURL||e.url||``);return`<div class="fm-card" style="--c:${a};animation-delay:${Math.min(n,12)*.03}s">
        <div class="fm-thumb" onclick="${s?`window.open('${d}','_blank')`:`openPreview('${e.id}')`}">
          ${o?`<img src="${e.data}" alt="${E(e.name)}"/>`:`<span class="fm-thumb-ic">${r}</span>`}
          <span class="fm-ext">${u}</span>
          ${e.isQuestionPaper?`<span class="fm-qp">Question Paper</span>`:``}
          ${e.proOnly?`<span class="fm-pro">PRO</span>`:``}
        </div>
        <div class="fm-body">
          <div class="fm-name" title="${E(e.name)}">${E(e.name)}</div>
          <div class="fm-sub"><span class="fm-dot"></span>${E(i?.name||`General`)}</div>
          <div class="fm-meta">${e.size?en(e.size)+` · `:``}${e.created||``}</div>
          <div class="fm-status" style="color:${c.c}"><span class="fm-pulse" style="background:${c.c}"></span>${c.t}</div>
          <div class="fm-actions">
            ${s?`<a class="fm-btn fm-sm fm-primary" href="${d}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${f.ext} Open</a>`:`<button class="fm-btn fm-sm fm-primary" onclick="openPreview('${e.id}')">${f.eye} View</button>`}
            ${!s&&e.downloadURL?`<a class="fm-btn fm-sm fm-icon" href="${E(e.downloadURL)}" target="_blank" rel="noopener" title="Open in new tab" onclick="event.stopPropagation()">${f.ext}</a>`:``}
            ${e.adminMaterial?``:`<button class="fm-btn fm-sm fm-icon fm-danger" title="Delete" onclick="deleteFile('${e.id}')">${f.trash}</button>`}
          </div>
        </div>
      </div>`}).join(``)}</div>`;return`<style>
.fm{--fm-r:16px;--fm-line:var(--border-2,#2a2a3a);--fm-surf:var(--surface,#0f0f18);--fm-txt:var(--text-2,#ccc);--fm-mute:var(--text-5,#777);--fm-acc:var(--gold,#FFE66D);max-width:1100px;margin:0 auto}
.fm *{box-sizing:border-box}
.fm-i{width:16px;height:16px;flex-shrink:0}
.fm-hero{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:18px}
.fm-title{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--text,#eee);line-height:1.1}
.fm-sub-h{font-size:13px;color:var(--fm-mute);margin-top:6px}
.fm-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--fm-line);background:var(--fm-surf);color:var(--fm-txt);padding:10px 16px;border-radius:12px;font-weight:600;font-size:13px;line-height:1;font-family:inherit;cursor:pointer;text-decoration:none;transition:transform .15s,border-color .2s,background .2s,box-shadow .2s}
.fm-btn:hover{border-color:var(--fm-acc);transform:translateY(-1px)}
.fm-primary{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088}
.fm-primary:hover{box-shadow:0 10px 24px -6px #FFB700aa;border-color:transparent}
.fm-sm{padding:8px 12px;font-size:12px;border-radius:10px}
.fm-icon{padding:8px;width:34px;flex:0 0 34px}
.fm-danger:hover{color:#ff5c5c;border-color:#ff5c5c66;background:#ff5c5c14}
.fm-row{display:flex;gap:8px;flex-wrap:wrap}
.fm-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.fm-stat{background:var(--glass-bg,var(--fm-surf));border:1px solid var(--fm-line);border-radius:var(--fm-r);padding:14px 16px}
.fm-stat b{display:block;font-size:22px;font-weight:800;color:var(--text,#eee);letter-spacing:-.5px}
.fm-stat span{font-size:11px;color:var(--fm-mute);letter-spacing:.4px}
.fm-store{grid-column:span 2}
@media(max-width:520px){.fm-store{grid-column:span 1}}
.fm-bar{height:6px;border-radius:99px;background:var(--surface-3,#1c1c28);overflow:hidden;margin-top:10px}
.fm-bar i{display:block;height:100%;border-radius:99px;transition:width .6s ease}
.fm-store a{color:var(--fm-acc);cursor:pointer;font-weight:700}
.fm-drop{border:1.5px dashed var(--fm-line);border-radius:var(--fm-r);padding:22px 18px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:var(--bg-alt,transparent);cursor:pointer;transition:.25s;margin-bottom:12px}
.fm-drop:hover,.fm-drop.drag-over{border-color:var(--fm-acc);background:color-mix(in srgb,var(--fm-acc) 8%,var(--fm-surf));box-shadow:0 0 0 4px color-mix(in srgb,var(--fm-acc) 10%,transparent)}
.fm-drop-ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--fm-acc) 16%,transparent);color:var(--fm-acc)}
.fm-drop-ic .fm-i{width:22px;height:22px}
.fm-drop-t{font-weight:700;color:var(--text,#eee);font-size:14px}
.fm-drop-s{font-size:12px;color:var(--fm-mute);margin-top:3px}
.fm-drop-r{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.fm select,.fm input{background:var(--fm-surf);color:var(--fm-txt);border:1px solid var(--fm-line);border-radius:10px;padding:9px 12px;font:inherit;font-size:12.5px;outline:none;margin:0;width:auto;transition:border-color .2s}
.fm select:focus,.fm input:focus{border-color:var(--fm-acc)}
.fm details{border:1px solid var(--fm-line);border-radius:var(--fm-r);background:var(--glass-bg,var(--fm-surf));margin-bottom:18px;overflow:hidden}
.fm summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:13px 16px;font-weight:700;font-size:13px;color:var(--fm-txt)}
.fm summary::-webkit-details-marker{display:none}
.fm summary .fm-i:last-child{margin-left:auto;transition:transform .2s}
.fm details[open] summary .fm-i:last-child{transform:rotate(180deg)}
.fm-drive{padding:0 16px 16px;display:grid;gap:8px}
.fm-drive .fm-r2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.fm-drive .fm-r3{display:flex;gap:8px}
.fm-drive input,.fm-drive select{width:100%}
@media(max-width:520px){.fm-drive .fm-r2{grid-template-columns:1fr}.fm-drive .fm-r3{flex-direction:column}}
.fm-tools{padding:8px 0 10px;display:grid;gap:10px}
.fm-search{position:relative}
.fm-search .fm-i{position:absolute;left:13px;top:50%;transform:translateY(-50%);color:var(--fm-mute)}
.fm-search input{width:100%;padding:12px 14px 12px 38px;border-radius:14px;font-size:13.5px}
.fm-chips{display:flex;flex-wrap:wrap;gap:8px}
.fm-chip{--c:var(--fm-acc);flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--fm-line);background:var(--fm-surf);color:var(--fm-mute);padding:8px 13px;border-radius:99px;font-weight:600;font-size:12px;line-height:1;font-family:inherit;cursor:pointer;transition:.2s;white-space:nowrap}
.fm-chip b{font-size:10px;opacity:.7;background:color-mix(in srgb,currentColor 14%,transparent);padding:2px 6px;border-radius:99px}
.fm-chip:hover{color:var(--fm-txt);border-color:var(--c)}
.fm-chip.on{background:color-mix(in srgb,var(--c) 18%,var(--fm-surf));color:var(--c);border-color:var(--c)}
.fm-chip .fm-dot{display:none}
.fm-qp-btn.on{--c:#FF6B35}
.fm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px;margin-top:6px}
@media(max-width:520px){.fm-grid{grid-template-columns:1fr 1fr;gap:10px}}
.fm-card{--c:#7C6CF0;background:var(--glass-bg,var(--fm-surf));border:1px solid var(--fm-line);border-radius:var(--fm-r);overflow:hidden;display:flex;flex-direction:column;transition:transform .2s,border-color .2s,box-shadow .2s;animation:fmIn .35s ease both}
.fm-card:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--c) 60%,var(--fm-line));box-shadow:0 14px 30px -14px color-mix(in srgb,var(--c) 55%,transparent)}
@keyframes fmIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.fm-thumb{position:relative;height:118px;display:grid;place-items:center;cursor:pointer;overflow:hidden;background:radial-gradient(circle at 30% 20%,color-mix(in srgb,var(--c) 28%,transparent),transparent 70%),linear-gradient(160deg,color-mix(in srgb,var(--c) 10%,var(--fm-surf)),var(--fm-surf))}
.fm-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fm-thumb-ic{font-size:46px;filter:drop-shadow(0 6px 10px #0006);transition:transform .25s}
.fm-card:hover .fm-thumb-ic{transform:scale(1.08) rotate(-3deg)}
.fm-ext{position:absolute;left:10px;bottom:10px;font-size:9.5px;font-weight:800;letter-spacing:.8px;padding:3px 7px;border-radius:6px;background:#000a;color:#fff;backdrop-filter:blur(6px)}
.fm-qp,.fm-pro{position:absolute;top:10px;right:10px;font-size:9px;font-weight:800;letter-spacing:.5px;padding:3px 8px;border-radius:99px;text-transform:uppercase}
.fm-qp{background:#FF6B35;color:#fff}
.fm-pro{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#1a1300;top:auto;bottom:10px;right:10px}
.fm-body{padding:12px 13px 13px;display:flex;flex-direction:column;gap:5px;flex:1}
.fm-name{font-size:13px;font-weight:700;color:var(--text,#eee);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.3;min-height:2.6em}
.fm-sub{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--c);font-weight:600}
.fm-dot{width:7px;height:7px;border-radius:50%;background:var(--c,currentColor);display:inline-block}
.fm-meta{font-size:10.5px;color:var(--fm-mute)}
.fm-status{display:flex;align-items:center;gap:6px;font-size:10.5px;font-weight:600}
.fm-pulse{width:6px;height:6px;border-radius:50%}
.fm-actions{display:flex;gap:6px;margin-top:auto;padding-top:8px}
.fm-actions .fm-primary{flex:1}
.fm-empty{text-align:center;padding:56px 16px;border:1.5px dashed var(--fm-line);border-radius:var(--fm-r);margin-top:8px}
.fm-empty-ic{font-size:52px;margin-bottom:10px}
.fm-empty-t{font-size:16px;font-weight:700;color:var(--text,#eee)}
.fm-empty-s{font-size:12.5px;color:var(--fm-mute);margin:6px 0 16px}
.fm-sync{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:22px;padding:14px 16px;border:1px solid var(--fm-line);border-radius:var(--fm-r);background:var(--glass-bg,var(--fm-surf));font-size:12px;color:var(--fm-mute);line-height:1.6}
.fm-sync .fm-i{width:20px;height:20px}
.fm-sync button{margin-left:auto;background:linear-gradient(135deg,#4285F4,#34A853);border:none;color:#fff;padding:9px 16px;border-radius:10px;font-weight:700;font-size:12px;font-family:inherit;cursor:pointer}
</style><div class="fm fade-in">
    <div class="fm-hero">
      <div>
        <div class="fm-title">Study Material</div>
        <div class="fm-sub-h">Notes, PDFs and question papers — all in one place.</div>
      </div>
      <div class="fm-row">
        <button class="fm-btn fm-primary" onclick="prepareDriveUpload();document.getElementById('file-input').click()">${f.up} Upload</button>
        <button class="fm-btn" onclick="prepareDriveUpload();document.getElementById('folder-input').click()">${f.folder} Folder</button>
        ${c>0?`<button class="fm-btn fm-danger" onclick="deleteAllUserFiles()">${f.trash} Delete all</button>`:``}
      </div>
    </div>

    <div class="fm-stats">
      <div class="fm-stat"><b>${u.files.length}</b><span>TOTAL FILES</span></div>
      <div class="fm-stat"><b>${l}</b><span>QUESTION PAPERS</span></div>
      <div class="fm-stat fm-store" ${e?``:`onclick="openProModal()" style="cursor:pointer"`}>
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
          <b style="font-size:15px">${e?`☁️ 25 GB Cloud · PRO`:`📁 Free · local storage`}</b>
          <span>${e?`${i} MB used`:`${c}/5 files`}</span>
        </div>
        <div class="fm-bar"><i style="width:${Math.max(a,2)}%;background:${o}"></i></div>
        ${e?``:`<span style="display:block;margin-top:8px"><a>Upgrade for 25 GB cloud sync →</a></span>`}
      </div>
    </div>

    <div class="fm-drop" id="drop-zone"
      onclick="prepareDriveUpload();document.getElementById('file-input').click()"
      ondragover="event.preventDefault();this.classList.add('drag-over')"
      ondragleave="this.classList.remove('drag-over')"
      ondrop="event.preventDefault();this.classList.remove('drag-over');handleFileSelect(event.dataTransfer.files)">
      <div class="fm-drop-ic">${f.up}</div>
      <div>
        <div class="fm-drop-t">Drop files here or click to browse</div>
        <div class="fm-drop-s">PDF, images, Word, Excel, PPT, TXT · ${e?`Synced to cloud ☁️`:`Saved on this device`}</div>
      </div>
      <div class="fm-drop-r" onclick="event.stopPropagation()">
        <span style="font-size:11.5px;color:var(--fm-mute)">Add to</span>
        <select id="file-sub-select">${t.map(e=>`<option value="${e.id}">${e.icon} ${E(e.name)}</option>`).join(``)}</select>
      </div>
    </div>

    <details>
      <summary><span style="color:#4ECDC4;display:flex">${f.link}</span> Import from Google Drive ${f.chev}</summary>
      <div class="fm-drive">
        <div style="font-size:12px;color:var(--fm-mute)">Paste a Drive share link — works on any device.</div>
        <div class="fm-r2">
          <input id="drive-link-name" placeholder="File name (e.g. C++ Notes.pdf)"/>
          <select id="drive-link-sub">${t.map(e=>`<option value="${e.id}">${e.icon} ${E(e.name)}</option>`).join(``)}</select>
        </div>
        <div class="fm-r3">
          <input id="drive-link-input" placeholder="https://drive.google.com/file/d/..." style="flex:1"/>
          <button class="fm-btn fm-primary" onclick="addDriveLink()">+ Add link</button>
        </div>
      </div>
    </details>

    <div class="fm-tools">
      <div class="fm-search">${f.search}<input id="file-search" placeholder="Search files and notes…" value="${E(u.fileSearch||``)}"
        oninput="state.fileSearch=this.value;render();setTimeout(()=>{const e=document.getElementById('file-search');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}},60)"/></div>
      <div class="fm-chips">
        <button class="fm-chip fm-qp-btn ${u.fileQPOnly?`on`:``}" onclick="state.fileQPOnly=!state.fileQPOnly;render()">📋 Question Papers</button>
        ${m}
      </div>
    </div>

    ${h}

    <div class="fm-sync">
      ${s.currentUser?`<span style="color:#06D6A0;display:flex">${f.cloud}</span><div>Signed in — your uploads sync to your account and appear on every device.</div>`:`<span style="color:#FF6B35;display:flex">${f.cloud}</span><div>Files are stored on this device only. Sign in to sync them across devices.</div><button onclick="googleSignIn()">Sign in with Google</button>`}
    </div>
  </div>`}function Tn(){let e={progress:u.progress,studyLog:u.studyLog,mood:u.mood,hoursToday:u.hoursToday,subjectNotes:u.subjectNotes,materials:u.materials,alarms:u.alarms,exportedAt:new Date().toISOString()},t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`studytracker_backup_${T()}.json`,r.click(),URL.revokeObjectURL(n),w(`✅ Data exported!`,`success`)}function En(e){let t=e.files[0];if(!t)return;let n=new FileReader;n.onload=e=>{try{Dn(JSON.parse(e.target.result))}catch{w(`⚠️ Invalid backup file`,`alarm`)}},n.readAsText(t),e.value=``}function Dn(e){e.progress&&(u.progress=e.progress),e.studyLog&&(u.studyLog=e.studyLog),e.mood!==void 0&&(u.mood=e.mood),e.hoursToday!==void 0&&(u.hoursToday=e.hoursToday),e.subjectNotes&&(u.subjectNotes=e.subjectNotes),e.materials&&(u.materials=e.materials),e.alarms&&(u.alarms=e.alarms),e.subjectSections&&(u.subjectSections=e.subjectSections),e.appConfig&&(u.appConfig=e.appConfig),[`progress`,`studyLog`,`mood`,`hoursToday`,`subjectNotes`,`materials`,`alarms`,`subjectSections`,`appConfig`].forEach(e=>S(e,u[e])),a(),ce(),w(`✅ Data imported successfully!`,`success`),X(),Y()}function On(){try{let e={progress:u.progress,studyLog:u.studyLog,mood:u.mood,hoursToday:u.hoursToday,subjectNotes:u.subjectNotes,materials:u.materials,alarms:u.alarms,subjectSections:u.subjectSections,appConfig:u.appConfig||{},sharedBy:s.currentUser?.displayName||`A friend`,sharedAt:new Date().toISOString(),version:14},t=JSON.stringify(e),n=btoa(unescape(encodeURIComponent(t))),r=window.location.href.split(`?`)[0]+`?import=`+n;if(r.length>2e3){e.materials=e.materials.slice(0,20);let t=JSON.stringify(e),n=btoa(unescape(encodeURIComponent(t)));kn(window.location.href.split(`?`)[0]+`?import=`+n),w(`🔗 Share link copied! (materials trimmed for URL limit)`,`success`)}else kn(r),w(`🔗 Share link copied to clipboard!`,`success`)}catch(e){w(`⚠️ Could not generate share link: `+e.message,`alarm`)}}function kn(e){if(navigator.clipboard)navigator.clipboard.writeText(e).catch(()=>{let t=document.createElement(`textarea`);t.value=e,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()});else{let t=document.createElement(`textarea`);t.value=e,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}let t=document.getElementById(`share-link-display`);t&&(t.value=e,t.style.display=`block`)}function An(e){try{let t=decodeURIComponent(escape(atob(e))),n=JSON.parse(t);confirm(`Import study data shared by "${n.sharedBy||`Someone`}" on ${n.sharedAt?new Date(n.sharedAt).toLocaleDateString():`unknown date`}?\n\nThis will merge with your existing data.`)&&(Dn(n),window.history.replaceState({},``,window.location.pathname))}catch{w(`⚠️ Invalid share link`,`alarm`)}}function jn(){let e=new URLSearchParams(window.location.search).get(`import`);e&&setTimeout(()=>An(e),800)}function Mn(){let e=document.getElementById(`share-link-paste`);if(!e)return;let t=e.value.trim(),n=t.match(/[?&]import=([^&]+)/);if(n&&(t=n[1]),!t){w(`⚠️ Paste a valid share link`,`alarm`);return}An(t)}function Nn(){let e=document.getElementById(`cfg-name`)?.value.trim()||`Exam Is Near by ArkSetu`,t=document.getElementById(`cfg-subtitle`)?.value.trim()||`Study Smart`;u.appConfig={name:e,subtitle:t},C(`appConfig`,u.appConfig),ce(),w(`✅ App config saved!`,`success`),Y()}typeof window<`u`&&Object.assign(window,{prepareDriveUpload:xn,checkMaintenance:an,checkShareLinkOnLoad:jn,closePreview:vn,copyToClipboard:kn,deleteAllUserFiles:mn,deleteFile:pn,deleteUserFileFromCloud:un,exportData:Tn,formatSize:en,generateShareLink:On,getFileIcon:$t,getGoogleAccessToken:bn,getStorageUsedMB:tn,handleFileSelect:dn,handleFolderSelect:fn,handlePastedShareLink:Mn,importData:En,importFromShareLink:An,loadAdminMaterials:nn,loadAnnouncement:on,loadExamSchedule:sn,loadSharedFiles:cn,loadTheme:rn,loadUserFiles:ln,mergeImportData:Dn,openPreview:_n,renderDocxPreview:Sn,renderFiles:wn,renderPDFPreview:Cn,saveAppConfig:Nn,updateFileNote:hn,updateFileSubject:gn});function Pn(){return`<style>
.ab{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:760px;margin:0 auto}
.ab *{box-sizing:border-box}
.ab-hero{position:relative;overflow:hidden;text-align:center;padding:38px 20px 30px;margin-bottom:14px;border-radius:24px;border:1px solid var(--line);background:radial-gradient(circle at 50% 0%,color-mix(in srgb,#FF6B35 20%,transparent),transparent 65%),radial-gradient(circle at 0% 100%,color-mix(in srgb,#4ECDC4 14%,transparent),transparent 55%),var(--glass-bg,var(--surf))}
.ab-hero:before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#FFE66D,#ff6b35,#4ECDC4)}
.ab-logo{width:92px;height:92px;margin:0 auto 14px;display:grid;place-items:center;font-size:44px}
.ab-t{font-size:30px;font-weight:800;letter-spacing:-1px;background:linear-gradient(90deg,#FFE66D,#ff6b35);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;line-height:1.1}
.ab-by{font-size:11px;color:var(--mute);letter-spacing:3px;text-transform:uppercase;margin:8px 0 12px;font-weight:700}
.ab-d{font-size:13.5px;color:var(--text-3,#aaa);line-height:1.8;max-width:440px;margin:0 auto}
.ab-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:14px}
.ab-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute);margin-bottom:12px}
.ab-p{font-size:12.5px;color:var(--mute);line-height:1.8;margin:0 0 14px}
.ab-cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(max-width:560px){.ab-cg{grid-template-columns:1fr}}
.ab-c{--c:#4ECDC4;display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:15px;text-decoration:none;background:color-mix(in srgb,var(--txt) 3%,transparent);transition:.2s}
.ab-c:hover{border-color:var(--c);transform:translateY(-2px);box-shadow:0 10px 24px -14px var(--c)}
.ab-c .i{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:18px;background:color-mix(in srgb,var(--c) 14%,transparent);flex-shrink:0}
.ab-c b{display:block;font-size:10px;color:var(--mute);letter-spacing:1px;text-transform:uppercase;font-weight:700}
.ab-c span{display:block;font-size:12px;color:var(--c);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.ab-c em{margin-left:auto;font-style:normal;color:var(--mute)}
.ab-pv{font-size:12.5px;color:var(--mute);line-height:2}
.ab-pv a{color:#4ECDC4}
.ab-v{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.ab-v b{display:block;font-size:14px;color:var(--acc)}
.ab-v span{font-size:11px;color:var(--mute)}
.ab-btn{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:10px 16px;border-radius:12px;font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer;transition:.2s}
.ab-btn:hover{border-color:var(--acc)}
.ab-pro{border-color:color-mix(in srgb,var(--acc) 35%,var(--line));background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--acc) 14%,transparent),transparent 60%),var(--glass-bg,var(--surf))}
.ab-pro-h{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:16px}
.ab-pro-h b{display:block;font-size:17px;color:var(--acc);margin-bottom:6px}
.ab-pro-h p{margin:0;font-size:12.5px;color:var(--mute);line-height:1.8;max-width:340px}
.ab-price{text-align:center;flex-shrink:0}
.ab-price .n{font-size:32px;font-weight:800;color:var(--acc);font-family:'JetBrains Mono',monospace;letter-spacing:-1.5px;line-height:1}
.ab-price .n small{font-size:12px;color:var(--mute);font-weight:500;font-family:inherit;letter-spacing:0}
.ab-price .d{font-size:10.5px;color:var(--mute);margin:3px 0 12px}
.ab-go{border:none;background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;padding:11px 24px;border-radius:12px;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;box-shadow:0 8px 20px -8px #FFB700aa;transition:.2s}
.ab-go:hover{transform:translateY(-2px)}
.ab-f{display:grid;grid-template-columns:1fr 1fr;gap:2px 10px}
@media(max-width:480px){.ab-f{grid-template-columns:1fr}}
.ab-f div{display:flex;align-items:center;gap:9px;font-size:12px;color:var(--text-3,#aaa);padding:7px 2px}
.ab-f i{font-style:normal;color:#06D6A0;font-weight:800}
.ab-foot{text-align:center;margin-top:18px;font-size:11.5px}
.ab-foot a{color:var(--mute);text-decoration:none}
.ab-foot a:hover{color:var(--txt)}
.ab-foot span{color:var(--line);margin:0 8px}
</style><div class="ab fade-in">
    <div class="ab-hero">
      <div class="ab-logo">${(()=>{let e=document.querySelector(`.header img`);return e&&e.src?`<img src="${e.src}" alt="Exam Is Near logo"/>`:`📚`})()}</div>
      <div class="ab-t">Exam Is Near</div>
      <div class="ab-by">by ArkSetu</div>
      <div class="ab-d">A free AI-powered study companion for JEE, NEET, CBSE, UPSC, CLAT students.</div>
    </div>

    <div class="ab-card">
      <div class="ab-lbl">📬 CONTACT US</div>
      <p class="ab-p">Found a bug or want to suggest a feature? Reach out — we reply fast.</p>
      <div class="ab-cg">
        ${[{icon:`🌐`,label:`Website`,val:`exam-is-near.web.app`,href:`https://exam-is-near.web.app`,color:`#4ECDC4`},{icon:`📧`,label:`Email`,val:`arksetu@gmail.com`,href:`mailto:arksetu@gmail.com`,color:`#06D6A0`},{icon:`🐛`,label:`Bug Report`,val:`arksetu@gmail.com`,href:`mailto:arksetu@gmail.com?subject=Bug Report — Exam Is Near`,color:`#ff6b35`},{icon:`💡`,label:`Feature Request`,val:`arksetu@gmail.com`,href:`mailto:arksetu@gmail.com?subject=Feature Request — Exam Is Near`,color:`#a78bfa`}].map(e=>`<a class="ab-c" style="--c:${e.color}" href="${e.href}" target="_blank" rel="noopener">
          <span class="i">${e.icon}</span>
          <div style="flex:1;min-width:0"><b>${e.label}</b><span>${e.val}</span></div>
          <em>→</em>
        </a>`).join(``)}
      </div>
    </div>

    <div class="ab-card ab-pro">
      <div class="ab-lbl">⭐ UPGRADE TO PRO</div>
      <div class="ab-pro-h">
        <div>
          <b>Exam Is Near Pro</b>
          <p>Unlock AI chat history, unlimited flashcards, cloud backup, advanced analytics, ad-free experience and PDF exports — for less than a cup of chai per day.</p>
        </div>
        <div class="ab-price">
          <div class="n">₹149<small>/mo</small></div>
          <div class="d">≈ ₹5/day</div>
          <button class="ab-go" onclick="openProModal()">⭐ Go Pro</button>
        </div>
      </div>
      <div class="ab-f">${[`🤖 AI Chat History`,`📚 Unlimited Flashcards`,`☁️ 25GB Cloud Backup`,`📈 Advanced Analytics`,`🚫 Ad-Free Experience`,`📤 Export as PDF`,`⚡ Priority AI Tutor`,`🔔 Early Feature Access`].map(e=>`<div><i>✓</i>${e}</div>`).join(``)}</div>
    </div>

    <div class="ab-card">
      <div class="ab-lbl">🔒 PRIVACY &amp; ADS</div>
      <div class="ab-pv">
        • Study data is stored locally on your device or in your Google account via Firebase.<br>
        • We do not sell or share your personal data with third parties.<br>
        • This app uses <b style="color:var(--text-3,#aaa)">Google AdSense</b> to keep it free for everyone.<br>
        • <a href="https://policies.google.com/privacy" target="_blank">Google's Privacy Policy</a> &nbsp;·&nbsp; <a href="https://adssettings.google.com" target="_blank">Manage Ad Settings</a>
      </div>
    </div>

    <div class="ab-card">
      <div class="ab-v">
        <div><b>Exam Is Near · Study Smart v16</b><span>© 2025–2026 ArkSetu. All rights reserved.</span></div>
        <button class="ab-btn" onclick="switchView('sync')">🔄 Sync Settings</button>
      </div>
    </div>

    <div class="ab-foot">
      <a href="privacy.html" target="_blank" rel="noopener">🔒 Privacy Policy</a><span>·</span><a href="https://adssettings.google.com" target="_blank" rel="noopener">Ad Settings</a>
    </div>
  </div>`}localStorage.removeItem(`st_flashcards`),d(),jn();var Fn=localStorage.getItem(`courseChosen`);(!y.activeCourse||!Fn)&&(y.activeCourse=null,setTimeout(()=>f(),900)),`Notification`in window&&Notification.permission==="default"&&setTimeout(()=>Notification.requestPermission(),2e3),setInterval(()=>{rc(),ac()},1e3),rc(),typeof window<`u`&&Object.assign(window,{_courseChosen:Fn,renderAbout:Pn});var In={dashboard:{title:`Dashboard — Exam Is Near`,desc:`Track your study progress, syllabus completion, mood and daily hours. Your personal study overview.`},subjects:{title:`Study Subjects — Exam Is Near`,desc:`Browse and track chapter-wise progress across all your subjects for NFSU law, JEE, NEET and CBSE.`},alarms:{title:`Study Alarms & Timer — Exam Is Near`,desc:`Set smart study alarms and reminders to stay on schedule for your exam preparation.`},files:{title:`Study Material — Exam Is Near`,desc:`Manage and access your notes, PDFs and study files, saved on your device or in your Google Drive.`},pomodoro:{title:`Pomodoro Timer — Exam Is Near`,desc:`Boost focus with the Pomodoro technique. Free study timer with session tracking for JEE and NEET prep.`},flashcards:{title:`Flashcards — Exam Is Near`,desc:`Create and review flashcards with spaced repetition (SRS) for long-term retention. Free for law, JEE, NEET and CBSE students.`},quiz:{title:`Practice Mode — Exam Is Near`,desc:`Test yourself with MCQ practice mode. Instant feedback, practice logs and review cards for exam preparation.`},analytics:{title:`Study Analytics — Exam Is Near`,desc:`Visualise your study hours, mood trends and subject-wise progress with detailed analytics and rank predictor.`},ai:{title:`AI Tutor — Exam Is Near`,desc:`Get instant doubt resolution from an AI tutor. Free AI study assistant for students.`},sync:{title:`Sync & Account — Exam Is Near`,desc:`Sync your study data across devices with Firebase cloud backup. Sign in with Google.`},log:{title:`Study Log — Exam Is Near`,desc:`Log your daily study sessions, mood and hours. Build a consistent study habit with the study journal.`},about:{title:`About — Exam Is Near by ArkSetu`,desc:`Learn about Exam Is Near, a free AI-powered study app by ArkSetu built for Indian students.`},profile:{title:`Profile — Exam Is Near`,desc:`Manage your Exam Is Near profile, subscription and preferences.`},neetjee:{title:`NEET / JEE Hub — Exam Is Near`,desc:`Chapter-wise weightage, rank predictor and OMR practice for NEET UG and JEE Mains / Advanced.`},rank:{title:`Rank Predictor — Exam Is Near`,desc:`Free NEET & JEE Main rank predictor. Updated with NTA 2025 official data and JoSAA 2025 closing ranks. Predict your AIR and colleges instantly.`},"course:jee":{title:`JEE Preparation — Exam Is Near`,desc:`Free JEE Mains and Advanced study app. Track Maths, Physics and Chemistry with AI tutor, flashcards, practice mode and rank predictor.`},"course:neet":{title:`NEET UG Preparation — Exam Is Near`,desc:`Free NEET UG study app. Track Biology, Physics and Chemistry with AI tutor, flashcards, practice mode and rank predictor.`},"course:nfsu":{title:`NFSU B.Sc. LL.B. Sem II — Exam Is Near`,desc:`Study companion for NFSU B.Sc. LL.B. Semester II. Track subjects, notes, flashcards and practice mode for forensic law students.`},"course:nfsu1":{title:`NFSU B.Sc. LL.B. Sem I — Exam Is Near`,desc:`Study companion for NFSU B.Sc. LL.B. Semester I. Covers Legal Methods, Law of Tort, Computer Organization, C Programming and Discrete Mathematics.`},"course:nfsu3":{title:`NFSU B.Sc. LL.B. Sem III — Exam Is Near`,desc:`Study companion for NFSU B.Sc. LL.B. Semester III. Covers IPC, Constitutional Law, Contract Law, Family Law, Web Programming and OS Concepts.`},"course:cbse10":{title:`CBSE Class 10 Preparation — Exam Is Near`,desc:`Free CBSE Class 10 board exam study app. Track Maths, Science, English and Social Science with AI tutor and flashcards.`},"course:cbse12":{title:`CBSE Class 12 Preparation — Exam Is Near`,desc:`Free CBSE Class 12 board exam study app. AI tutor, flashcards, practice mode and syllabus tracker for all streams.`}};function Ln(e){if(!e||!e.trim())return null;let t=e.trim().split(/\s+/),n={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11},r=parseInt(t[0]),i=t[1],a=new Date;a.setHours(0,0,0,0);let o=t[2]?parseInt(t[2]):a.getFullYear();if(isNaN(r)||!n.hasOwnProperty(i))return null;let s=new Date(o,n[i],r);return!t[2]&&s<a&&(s=new Date(o+1,n[i],r)),Math.ceil((s-a)/864e5)}function I(e){let t=v().find(t=>t.id===e);if(!t)return 0;let n=0,r=0;return t.units.forEach(t=>t.topics.forEach((i,a)=>{n++,u.progress[`${e}-${t.id}-${a}`]&&r++})),n?Math.round(r/n*100):0}function Rn(){let e=0,t=0;return v().forEach(n=>n.units.forEach(r=>r.topics.forEach((i,a)=>{e++,u.progress[`${n.id}-${r.id}-${a}`]&&t++}))),e?Math.round(t/e*100):0}function zn(){return Object.values(u.studyLog).reduce((e,t)=>e+(t.hours||0),0)}function Bn(){let e=0,t=new Date;for(;e<366;){let n=t.toISOString().split(`T`)[0];if(u.studyLog[n]?.hours>0)e++,t.setDate(t.getDate()-1);else break}return e}o._examDateOverrides=JSON.parse(localStorage.getItem(`st_examDates`)||`{}`);function L(e){if(o._examDateOverrides[e])return o._examDateOverrides[e];let t=(u.examSchedule||[]).find(t=>t.id===e);return t&&t.date?t.date:v().find(t=>t.id===e)?.exam||``}var Vn=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function Hn(e){if(!e||!e.trim())return``;let t={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11},n=e.trim().split(/\s+/),r=parseInt(n[0]),i=n[1];if(isNaN(r)||!t.hasOwnProperty(i))return``;let a=new Date;a.setHours(0,0,0,0);let o=n[2]?parseInt(n[2]):a.getFullYear(),s=new Date(o,t[i],r);!n[2]&&s<a&&(s=new Date(o+1,t[i],r));let c=String(s.getMonth()+1).padStart(2,`0`),l=String(s.getDate()).padStart(2,`0`);return`${s.getFullYear()}-${c}-${l}`}function Un(e){if(!e)return``;let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?``:`${r} ${Vn[n-1]} ${t}`}function Wn(e,t){o._examDateOverrides[e]=t,localStorage.setItem(`st_examDates`,JSON.stringify(o._examDateOverrides)),Y(),w(`✅ Exam date updated!`,`success`)}var Gn=In;function Kn(e){let t=Gn[e]||Gn[`course:`+e]||Gn.dashboard;document.title=sessionStorage.getItem(`siteNfsu`)===`1`?t.title.replace(/Exam Is Near/g,`ArkSetu NFSU`):t.title;let n=document.querySelector(`meta[name="description"]`);n&&n.setAttribute(`content`,t.desc);let r=document.querySelector(`meta[property="og:title"]`);r&&r.setAttribute(`content`,t.title);let i=document.querySelector(`meta[property="og:description"]`);i&&i.setAttribute(`content`,t.desc);let a=document.querySelector(`meta[property="og:url"]`),o=e===`dashboard`?``:`/`+e;a&&a.setAttribute(`content`,`https://exam-is-near.web.app`+o);let s=document.querySelector(`meta[name="twitter:title"]`);s&&s.setAttribute(`content`,t.title);let c=document.querySelector(`meta[name="twitter:description"]`);c&&c.setAttribute(`content`,t.desc);let l=document.querySelector(`link[rel="canonical"]`),u=e.startsWith(`course:`)?`/course/`+e.split(`:`)[1]:o;l&&l.setAttribute(`href`,`https://exam-is-near.web.app`+u),a&&e.startsWith(`course:`)&&a.setAttribute(`content`,`https://exam-is-near.web.app`+u)}function qn(e,t=!0){if(e===`neetjee`&&(e=`dashboard`),String(e).startsWith(`rank`)&&(e=`dashboard`),e!==`pomodoro`&&typeof Mr==`function`&&Mr(),t){let t=e===`dashboard`?`/`:`/`+e;history.pushState({view:e},``,t)}Kn(e),u.view=e,u.showAddForm=!1,u.editingMatId=null,document.body.classList.toggle(`ai-fullscreen-view`,e===`ai`),e===`files`&&s.db&&s.currentUser&&nn().then(()=>Y()),document.querySelectorAll(`.nav-pill`).forEach(t=>{let n=t.getAttribute(`onclick`)||``;t.classList.toggle(`active`,n.includes(`switchView('`+e+`')`))}),Y()}function Jn(e,t,n){let r=`${e}-${t}-${n}`;u.progress[r]=!u.progress[r],C(`progress`,u.progress),u.progress[r]&&X(),Y()}function Yn(e){u.activeSubject=e,Y()}function Xn(e){u.mood=e,C(`mood`,e),Y()}function Zn(e){u.hoursToday=parseFloat(e);var t=y.activeCourse?`hoursToday_`+y.activeCourse:`hoursToday`;C(t,e);let n=document.getElementById(`hours-display`);n&&(n.textContent=u.hoursToday+`h`)}function Qn(e,t){u.subjectNotes[e]=t,C(`subjectNotes`,u.subjectNotes)}function $n(){u.studyLog[T()]={hours:u.hoursToday,mood:u.mood,subject:u.activeSubject};var e=y.activeCourse?`studyLog_`+y.activeCourse:`studyLog`;C(e,u.studyLog),w(`✅ Day logged!`,`success`),X(),Y()}function er(e,t){e===`sub`?u.matSubFilter=u.matSubFilter===t?`all`:t:u.matTypeFilter=u.matTypeFilter===t?`all`:t,Y()}function tr(e){u.matSearch=e,Y()}function nr(){u.showAddForm=!0,u.editingMatId=null,u.newMat={subjectId:`cpp`,type:`📝 Note`,title:``,content:``,tags:``},Y()}function rr(){u.showAddForm=!1,Y()}function ir(e,t){u.newMat[e]=t}function ar(){let e=u.newMat,t=document.getElementById(`new-title`)?.value||e.title,n=document.getElementById(`new-content`)?.value||e.content,r=document.getElementById(`new-tags`)?.value||e.tags,i=document.getElementById(`new-sub`)?.value||e.subjectId,a=document.getElementById(`new-type`)?.value||e.type;if(!t.trim()||!n.trim()){w(`⚠️ Fill title and content`,`alarm`);return}let o={id:le(),subjectId:i,type:a,title:t,content:n,tags:r.split(`,`).map(e=>e.trim()).filter(Boolean),created:T(),pinned:!1};u.materials.unshift(o),C(`materials`,u.materials),u.showAddForm=!1,w(`✅ Material saved!`,`success`),X(),Y()}function or(e){confirm(`Delete this material?`)&&(u.materials=u.materials.filter(t=>t.id!==e),C(`materials`,u.materials),w(`🗑️ Deleted`,`info`),Y())}function sr(e){let t=u.materials.find(t=>t.id===e);t&&(t.pinned=!t.pinned,C(`materials`,u.materials),Y())}function cr(e){u.editingMatId=e,u.showAddForm=!1,Y()}function lr(){u.editingMatId=null,Y()}function ur(e){let t=document.getElementById(`edit-title`)?.value||``,n=document.getElementById(`edit-content`)?.value||``,r=document.getElementById(`edit-tags`)?.value||``,i=document.getElementById(`edit-sub`)?.value||`cpp`,a=document.getElementById(`edit-type`)?.value||`📝 Note`;if(!t.trim()||!n.trim()){w(`⚠️ Fill title and content`,`alarm`);return}let o=u.materials.find(t=>t.id===e);o&&Object.assign(o,{title:t,content:n,subjectId:i,type:a,tags:r.split(`,`).map(e=>e.trim()).filter(Boolean)}),C(`materials`,u.materials),u.editingMatId=null,w(`✅ Updated!`,`success`),Y()}function dr(){let e=document.getElementById(`al-time`)?.value||`07:00`,t=document.getElementById(`al-label`)?.value||`Study Time`,n=document.getElementById(`al-repeat`)?.checked||!1,r=document.getElementById(`al-ringtone`)?.value||lc,i={id:le(),time:e,label:t,enabled:!0,repeat:n,days:[],ringtone:r};u.alarms.push(i),C(`alarms`,u.alarms),w(`⏰ Alarm set for `+e,`success`),Y()}function fr(){let e=[{time:`05:30`,label:`🌅 Early Bird Wake-up`},{time:`06:00`,label:`🌄 Morning Start`},{time:`06:30`,label:`☀️ Rise & Shine`},{time:`07:00`,label:`📚 Morning Study Block`},{time:`07:30`,label:`⏰ Study Begins`},{time:`08:00`,label:`📖 Deep Work Session`},{time:`08:30`,label:`🎯 Focus Block 1`},{time:`09:00`,label:`📝 C++ / RDBMS Time`},{time:`09:30`,label:`☕ Short Break`},{time:`10:00`,label:`📚 Study Block 2`},{time:`10:30`,label:`🧠 Concepts Review`},{time:`11:00`,label:`📊 Stats Practice`},{time:`11:30`,label:`⚖️ Law & Jurisprudence`},{time:`12:00`,label:`🍽️ Lunch Break`},{time:`12:30`,label:`😴 Afternoon Nap (20 min)`},{time:`13:00`,label:`📖 Post-Lunch Study`},{time:`13:30`,label:`🎯 Focus Block 3`},{time:`14:00`,label:`📝 Revision Session`},{time:`14:30`,label:`☕ Tea Break`},{time:`15:00`,label:`📚 Deep Dive Block`},{time:`15:30`,label:`🧮 Formula Review`},{time:`16:00`,label:`📋 Notes Compilation`},{time:`16:30`,label:`🔔 Hydration Reminder`},{time:`17:00`,label:`🏃 Exercise / Walk Break`},{time:`17:30`,label:`📖 Evening Study Start`},{time:`18:00`,label:`📚 Evening Block 1`},{time:`18:30`,label:`🎯 Focus Session`},{time:`19:00`,label:`🍽️ Dinner Time`},{time:`19:30`,label:`📖 Post-Dinner Study`},{time:`20:00`,label:`📝 Night Revision`},{time:`20:30`,label:`🧠 Weak Topics Review`},{time:`21:00`,label:`📊 Mock Questions`},{time:`21:30`,label:`☕ Break & Relax`},{time:`22:00`,label:`📖 Final Study Block`},{time:`22:30`,label:`✍️ Notes Summary`},{time:`23:00`,label:`🌙 Wind Down`},{time:`23:30`,label:`📋 Tomorrow's Plan`},{time:`00:00`,label:`🛌 Bedtime Reminder`},{time:`06:15`,label:`🧘 Morning Stretch`},{time:`08:45`,label:`🔔 Pomodoro Start`},{time:`09:15`,label:`⏸ Pomodoro Break`},{time:`10:15`,label:`🔔 Pomodoro 2 Start`},{time:`10:45`,label:`⏸ Pomodoro 2 Break`},{time:`11:15`,label:`🔔 Pomodoro 3 Start`},{time:`11:45`,label:`⏸ Pomodoro 3 Break`},{time:`14:15`,label:`🔔 Pomodoro 4 Start`},{time:`14:45`,label:`⏸ Pomodoro 4 Break`},{time:`16:15`,label:`🔔 Pomodoro 5 Start`},{time:`20:15`,label:`🔔 Pomodoro 6 Start`},{time:`07:45`,label:`📱 No Phone — Focus!`}],t=0;e.forEach(e=>{u.alarms.find(t=>t.time===e.time&&t.label===e.label)||(u.alarms.push({id:le(),time:e.time,label:e.label,enabled:!0,repeat:!0,days:[],ringtone:`classic`}),t++)}),C(`alarms`,u.alarms),w(`✅ ${t} preset alarms added!`,`success`),X(),Y()}function pr(e){u.alarms=u.alarms.filter(t=>t.id!==e),C(`alarms`,u.alarms),Y()}function mr(e){let t=u.alarms.find(t=>t.id===e);t&&(t.enabled=!t.enabled,C(`alarms`,u.alarms),Y())}function hr(e){u.timerMode=e,clearInterval(s.timerInterval),s.timerInterval=null,u.timerRunning=!1,u.timerSeconds={study:1500,short:300,long:900}[e],Y()}typeof window<`u`&&Object.assign(window,{_EXAM_MONTHS:Vn,_examDateToISO:Hn,_isoToExamDate:Un,_pageMeta:Gn,_updatePageMeta:Kn,addMaterial:ar,addPresetAlarms:fr,cancelEdit:lr,deleteAlarm:pr,deleteMaterial:or,getDaysLeft:Ln,getExamDate:L,getStreak:Bn,getSubjectPct:I,getTotalHours:zn,getTotalPct:Rn,hideAddForm:rr,logToday:$n,saveEdit:ur,saveNewAlarm:dr,saveSubjectNote:Qn,searchMats:tr,setActiveSubject:Yn,setExamDate:Wn,setHours:Zn,setMatFilter:er,setMood:Xn,setTimerMode:hr,showAddForm:nr,startEdit:cr,switchView:qn,toggleAlarm:mr,togglePin:sr,toggleTopic:Jn,updateNewMat:ir});var gr=[{label:`Classic`,work:25,short:5,long:15},{label:`Short`,work:15,short:3,long:10},{label:`Deep`,work:50,short:10,long:20},{label:`Custom`,work:25,short:5,long:15}],_r=[`Focus is the bridge between setting a goal and achieving it.`,`Small daily improvements lead to stunning long-term results.`,`The secret of getting ahead is getting started.`,`One focused session at a time. You've got this!`,`Discipline is choosing what you want most over what you want now.`,`Every expert was once a beginner. Keep going.`,`The exam is near — but so is your success!`,`Concentration is the root of all higher abilities.`],R={running:!1,mode:`work`,timeLeft:1500,sessions:0,interval:null,subject:``,subjectHours:{},breakOverlay:!1,isFullScreen:!1,workMins:25,shortBreak:5,longBreak:15,preset:0,taskName:``,soundOn:!0,sessionLog:[],quoteIdx:Math.floor(Math.random()*_r.length)};try{R.subjectHours=JSON.parse(localStorage.getItem(`pom_subHours`)||`{}`)}catch{}try{let e=JSON.parse(localStorage.getItem(`pom_settings`)||`null`);e&&(R.workMins=e.workMins||25,R.shortBreak=e.shortBreak||5,R.longBreak=e.longBreak||15,R.preset=e.preset||0,R.soundOn=e.soundOn!==!1)}catch{}try{R.sessionLog=JSON.parse(localStorage.getItem(`pom_sessionLog`)||`[]`)}catch{}document.addEventListener(`keydown`,e=>{u.view===`pomodoro`&&e.target.tagName!==`INPUT`&&e.target.tagName!==`TEXTAREA`&&(e.code===`Space`&&(e.preventDefault(),R.running?Er():wr()),e.code===`KeyR`&&!e.ctrlKey&&!e.metaKey&&(e.preventDefault(),Dr()))});function vr(){localStorage.setItem(`pom_subHours`,JSON.stringify(R.subjectHours)),C(`pomSubjectHours`,R.subjectHours)}function yr(){localStorage.setItem(`pom_settings`,JSON.stringify({workMins:R.workMins,shortBreak:R.shortBreak,longBreak:R.longBreak,preset:R.preset,soundOn:R.soundOn}))}function br(){try{localStorage.setItem(`pom_sessionLog`,JSON.stringify(R.sessionLog.slice(-50)))}catch{}}function xr(e){let t=gr[e];R.preset=e,e!==3&&(R.workMins=t.work,R.shortBreak=t.short,R.longBreak=t.long),yr(),R.running||(R.mode=`work`,R.timeLeft=R.workMins*60),Y()}function Sr(){let e=parseInt(document.getElementById(`pom-custom-work`)?.value)||25,t=parseInt(document.getElementById(`pom-custom-short`)?.value)||5,n=parseInt(document.getElementById(`pom-custom-long`)?.value)||15;R.workMins=Math.max(1,Math.min(90,e)),R.shortBreak=Math.max(1,Math.min(30,t)),R.longBreak=Math.max(1,Math.min(60,n)),R.preset=3,yr(),R.running||(R.mode=`work`,R.timeLeft=R.workMins*60),w(`✅ Custom timer set!`,`success`),Y()}function Cr(){R.soundOn=!R.soundOn,yr(),Y()}function wr(){if(R.running)return;if(!R.subject){w(`⚠️ Please select a subject first!`,`alarm`);return}R.running=!0,R.breakOverlay=!1,R.quoteIdx=Math.floor(Math.random()*_r.length);let e=R.workMins*60,t=R.shortBreak*60,n=R.longBreak*60;R.interval=setInterval(()=>{if(R.running){if(R.timeLeft--,R.mode===`work`&&R.subject&&(R.subjectHours[R.subject]=(R.subjectHours[R.subject]||0)+1,vr()),R.timeLeft<=0){if(R.running=!1,clearInterval(R.interval),R.mode===`work`){R.sessions++,R.sessionLog.push({subject:R.subject,duration:e,mode:`work`,timestamp:Date.now()}),br();let r=R.sessions%4==0;R.mode=r?`longbreak`:`break`,R.timeLeft=r?n:t,R.breakOverlay=!0,w(r?`🎉 4 sessions done! Long break time! 🏆`:`✅ Pomodoro done! Break time 🎉`,`success`),X(),R.soundOn&&Tr(),Y();return}R.sessionLog.push({subject:R.subject,duration:R.mode===`longbreak`?n:t,mode:R.mode,timestamp:Date.now()}),br(),R.mode=`work`,R.timeLeft=e,R.breakOverlay=!1,w(`⏰ Break over! Back to work 💪`,`info`),R.soundOn&&Tr(),Y();return}Rr()}},1e3),Rr()}function Tr(){try{let e=new(window.AudioContext||window.webkitAudioContext);[523,659,784,1047].forEach((t,n)=>{let r=e.createOscillator(),i=e.createGain();r.connect(i),i.connect(e.destination),r.frequency.value=t,r.type=`sine`,i.gain.setValueAtTime(0,e.currentTime+n*.18),i.gain.linearRampToValueAtTime(.18,e.currentTime+n*.18+.05),i.gain.linearRampToValueAtTime(0,e.currentTime+n*.18+.32),r.start(e.currentTime+n*.18),r.stop(e.currentTime+n*.18+.35)})}catch{}}function Er(){R.running=!1,clearInterval(R.interval),Rr()}function Dr(){R.running=!1,clearInterval(R.interval),R.mode=`work`,R.timeLeft=R.workMins*60,R.breakOverlay=!1,Rr(),Y()}function Or(){R.running=!1,clearInterval(R.interval),R.mode=`work`,R.timeLeft=R.workMins*60,R.breakOverlay=!1,w(`⏭️ Break skipped — back to work!`,`info`),Y()}function kr(){R.breakOverlay=!1,R.running=!0,(R.mode===`longbreak`?R.longBreak:R.shortBreak)*60,R.interval=setInterval(()=>{if(R.running){if(R.timeLeft--,R.timeLeft<=0){R.running=!1,clearInterval(R.interval),R.mode=`work`,R.timeLeft=R.workMins*60,R.breakOverlay=!1,w(`⏰ Break over! Back to work 💪`,`info`),R.soundOn&&Tr(),Y();return}Rr()}},1e3),Rr(),Y()}function Ar(){!document.fullscreenElement&&!document.webkitFullscreenElement?((document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||function(){}).call(document.documentElement),R.isFullScreen=!0,setTimeout(()=>{let e=document.getElementById(`pom-fs-overlay`);e||(e=document.createElement(`div`),e.id=`pom-fs-overlay`,document.body.appendChild(e)),e.style.cssText=`position:fixed;inset:0;background:#08080f;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0`,Nr(e),jr=setInterval(()=>Nr(e),500)},100)):((document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document),R.isFullScreen=!1,Mr())}var jr=null;function Mr(){clearInterval(jr);let e=document.getElementById(`pom-fs-overlay`);e&&e.remove()}function Nr(e){let t=Math.floor(R.timeLeft/60).toString().padStart(2,`0`),n=(R.timeLeft%60).toString().padStart(2,`0`),r=v().find(e=>e.id===R.subject),i=R.mode===`work`?`#FFE66D`:R.mode===`longbreak`?`#C77DFF`:`#06D6A0`;e.innerHTML=`
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;gap:0;padding:40px">
      <div style="font-size:11px;letter-spacing:4px;color:#555;text-transform:uppercase;margin-bottom:18px">${R.mode===`work`?`🍅 Focus Time`:R.mode===`longbreak`?`🏆 Long Break`:`☕ Short Break`}</div>
      <div style="font-size:min(22vw,260px);font-weight:300;color:${i};font-family:monospace;line-height:1;letter-spacing:4px;text-shadow:0 0 80px ${i}44;user-select:none">${t}:${n}</div>
      <div style="font-size:12px;color:#444;letter-spacing:3px;margin-top:14px">${R.running?`● RUNNING`:R.mode===`work`?`READY`:`PAUSED`}</div>
      ${r?`<div style="margin-top:10px;font-size:14px;color:${r.color};font-weight:bold;letter-spacing:1px">${r.icon} ${r.name}</div>`:``}
      ${R.taskName?`<div style="margin-top:6px;font-size:12px;color:#555;font-style:italic">${E(R.taskName)}</div>`:``}
      <div style="display:flex;gap:14px;margin-top:36px;flex-wrap:wrap;justify-content:center">
        ${R.running?``:`<button onclick="pomStart()" style="background:linear-gradient(135deg,#FFE66D,#ffb700);color:#08080f;border:none;padding:14px 36px;border-radius:12px;font-size:16px;cursor:pointer;font-weight:bold;letter-spacing:0.5px">&#9654; Start</button>`}
        ${R.running?`<button onclick="pomPause()" style="background:#1a1a28;border:1px solid #333;color:#ccc;padding:14px 28px;border-radius:12px;font-size:16px;cursor:pointer">&#9646;&#9646; Pause</button>`:``}
        <button onclick="pomReset()" style="background:#1a1a28;border:1px solid #333;color:#ccc;padding:14px 28px;border-radius:12px;font-size:16px;cursor:pointer">&#8635; Reset</button>
        <button onclick="pomToggleFullScreen()" style="background:#1a1a28;border:1px solid #333;color:#666;padding:14px 20px;border-radius:12px;font-size:14px;cursor:pointer">&#10005; Exit</button>
      </div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:28px">
        ${[1,2,3,4].map(e=>`<div style="width:12px;height:12px;border-radius:50%;background:${e<=R.sessions%4||R.sessions>0&&R.sessions%4==0&&e===4?`#FFE66D`:`#1e1e2e`};box-shadow:${e<=R.sessions%4||R.sessions>0&&R.sessions%4==0&&e===4?`0 0 8px #FFE66D88`:`none`}"></div>`).join(``)}
      </div>
      <div style="margin-top:20px;font-size:11px;color:#222;font-style:italic">"${_r[R.quoteIdx]}"</div>
    </div>`}window.addEventListener(`popstate`,()=>{u.view===`neetjee`&&b.tab!==`home`&&(b.tab=`home`,qn(`neetjee`))});function Pr(){!document.fullscreenElement&&!document.webkitFullscreenElement&&(R.isFullScreen=!1,Mr())}document.addEventListener(`fullscreenchange`,Pr),document.addEventListener(`webkitfullscreenchange`,Pr);function Fr(e){R.subject=e,Y()}function Ir(e){let t=R.subjectHours[e]||0,n=Math.floor(t/3600),r=Math.floor(t%3600/60);return n>0?n+`h `+r+`m`:r+`m`}function Lr(){let e=Object.values(R.subjectHours).reduce((e,t)=>e+t,0),t=Math.floor(e/3600),n=Math.floor(e%3600/60);return t>0?t+`h `+n+`m`:n+`m`}function Rr(){let e=document.getElementById(`pom-display`);if(!e)return;let t=Math.floor(R.timeLeft/60).toString().padStart(2,`0`),n=(R.timeLeft%60).toString().padStart(2,`0`);e.textContent=`${t}:${n}`;let r=document.getElementById(`pom-label`);r&&(r.textContent=R.mode===`work`?`🍅 Focus Time`:R.mode===`longbreak`?`🏆 Long Break`:`☕ Short Break`);let i=R.mode===`work`?R.workMins*60:R.mode===`longbreak`?R.longBreak*60:R.shortBreak*60,a=1-R.timeLeft/i,o=document.getElementById(`pom-ring-fill`);if(o){let e=2*Math.PI*90;o.style.strokeDasharray=e,o.style.strokeDashoffset=e*(1-a),o.style.stroke=R.mode===`work`?`#FFE66D`:R.mode===`longbreak`?`#C77DFF`:`#06D6A0`}let s=document.getElementById(`pom-status`);s&&(s.textContent=R.running?`● RUNNING`:R.mode===`work`?`READY`:`PAUSED`),R.running?document.title=`⏱ ${t}:${n} ${R.mode===`work`?`📚`:`☕`} — Exam Is Near`:document.title=`Exam Is Near — Study Smart | by ArkSetu`}function zr(){let e=Math.floor(R.timeLeft/60).toString().padStart(2,`0`),t=(R.timeLeft%60).toString().padStart(2,`0`),n=v(),r=R.mode===`work`?R.workMins*60:R.mode===`longbreak`?R.longBreak*60:R.shortBreak*60,i=1-R.timeLeft/r,a=2*Math.PI*90,o=a*(1-i),s=R.mode===`work`?`#FFE66D`:R.mode===`longbreak`?`#C77DFF`:`#06D6A0`,c=R.mode===`work`?`#ff6b35`:R.mode===`longbreak`?`#a78bfa`:`#059669`,l=n.find(e=>e.id===R.subject),u=R.mode===`longbreak`,d=R.mode===`work`?`🍅 Focus Time`:R.mode===`longbreak`?`🏆 Long Break`:`☕ Short Break`,f=R.running?`● RUNNING`:R.mode===`work`?`READY`:`PAUSED`,p=e=>e<=R.sessions%4||R.sessions>0&&R.sessions%4==0&&e===4,m=R.breakOverlay?`
    <div class="pm-ovl">
      <div class="pm-ovl-box" style="--bc:${u?`#C77DFF`:`#06D6A0`}">
        <div style="font-size:60px;margin-bottom:12px;animation:float 2s ease-in-out infinite">${u?`🏆`:`☕`}</div>
        <div style="font-size:22px;font-weight:800;color:var(--bc);margin-bottom:6px">${u?`Long Break Earned!`:`Session Complete!`}</div>
        <div style="font-size:13px;color:var(--text-4,#888);margin-bottom:4px">Session <b style="color:#FFE66D">${R.sessions}</b> done${l?` · `+E(l.icon+` `+l.name):``}</div>
        ${u?`<div style="font-size:12px;color:#C77DFF;margin-bottom:4px;font-weight:700">🎉 4 sessions completed! You've earned a long break!</div>`:``}
        <div style="font-size:13px;color:var(--text-5,#777);margin-bottom:22px;line-height:1.8">${u?`Enjoy a well-deserved `+R.longBreak+`-minute break.`:`You've earned a `+R.shortBreak+`-minute break.<br>Your brain will thank you!`}</div>
        <div style="font-size:12px;color:var(--text-5,#777);font-style:italic;margin-bottom:20px;padding:12px;background:color-mix(in srgb,var(--text,#eee) 5%,transparent);border-radius:12px">"${_r[R.quoteIdx]}"</div>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="pm-btn p" onclick="pomStartBreak()">${u?`🏆`:`☕`} Start Break (${u?R.longBreak:R.shortBreak} min)</button>
          <button class="pm-btn" onclick="pomSkipBreak()" style="color:#FF6B35;border-color:#FF6B3555">⏭ Skip Break</button>
        </div>
      </div>
    </div>`:``,h=n.filter(e=>R.subjectHours[e.id]>0).map(e=>`
    <div class="pm-row" style="--c:${e.color}">
      <span class="pm-row-ic">${e.icon}</span>
      <div style="flex:1;min-width:0">
        <div class="pm-row-n">${E(e.name)}</div>
        <div class="pm-mini"><i style="width:${Math.min(100,(R.subjectHours[e.id]||0)/3600*20)}%"></i></div>
      </div>
      <div class="pm-row-v">${Ir(e.id)}</div>
    </div>`).join(``),g=R.sessionLog.filter(e=>e.mode===`work`).slice(-5).reverse();return`${m}${`<style>
.pm{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);--rc:${s};width:100%;padding:8px 4px 40px}
.pm *{box-sizing:border-box}
.pm-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.pm-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.pm-h2{font-size:13px;color:var(--mute);margin-top:6px}
.pm-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--mute)}
.pm-tools b{font-size:15px}
.pm-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:10px 16px;border-radius:12px;font-weight:700;font-size:13px;font-family:inherit;cursor:pointer;transition:.2s}
.pm-btn:hover{border-color:var(--acc);transform:translateY(-1px)}
.pm-btn.p{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088}
.pm-btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.pm-grid{display:grid;grid-template-columns:minmax(300px,440px) 1fr;gap:18px;align-items:start}
@media(max-width:860px){.pm-grid{grid-template-columns:1fr}}
.pm-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px}
.pm-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute);margin-bottom:12px}
.pm-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px}
.pm-pre{border:1px solid var(--line);background:var(--surf);color:var(--mute);padding:9px 4px;border-radius:12px;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;transition:.2s;text-align:center}
.pm-pre small{display:block;font-size:9.5px;opacity:.7;margin-top:2px}
.pm-pre.on{border-color:var(--rc);color:var(--rc);background:color-mix(in srgb,var(--rc) 14%,var(--surf));font-weight:800}
.pm-timer{text-align:center;padding:26px 20px;border-color:color-mix(in srgb,var(--rc) 35%,var(--line));background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--rc) 14%,transparent),transparent 65%),var(--glass-bg,var(--surf))}
.pm-mode{font-size:11px;letter-spacing:3px;color:var(--text-4,#888);text-transform:uppercase;margin-bottom:14px;font-weight:700}
.pm-ringw{position:relative;display:inline-block;margin-bottom:16px;max-width:100%}
.pm-ringw svg{display:block;max-width:100%;height:auto}
.pm-ringt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
#pom-display{font-size:56px;font-weight:800;color:var(--rc);font-family:'JetBrains Mono',monospace;line-height:1;letter-spacing:-2px;text-shadow:0 0 30px color-mix(in srgb,var(--rc) 40%,transparent)}
#pom-status{font-size:10px;color:var(--mute);margin-top:8px;letter-spacing:2px;font-weight:700}
.pm-task{width:100%;text-align:center;font-size:13px;border-radius:12px;padding:11px 13px;margin:0 0 16px}
.pm-ctl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.pm-ctl .pm-btn.p{padding:12px 30px;font-size:14px}
.pm-ctl .pm-btn{padding:12px 20px;font-size:14px}
.pm-hint{font-size:10px;color:var(--text-7,#666);margin-top:12px;letter-spacing:1px}
.pm-dots{display:flex;justify-content:center;gap:8px;margin-top:18px}
.pm-dots i{width:10px;height:10px;border-radius:50%;background:color-mix(in srgb,var(--txt) 12%,transparent);transition:.4s}
.pm-dots i.on{background:#FFE66D;box-shadow:0 0 8px #FFE66D99}
.pm-cap{font-size:10px;color:var(--mute);margin-top:7px;letter-spacing:1px}
.pm-quote{margin-top:12px;padding:12px 16px;border:1px solid var(--line);border-radius:14px;text-align:center;font-size:12px;color:var(--mute);font-style:italic}
.pm-how{margin-top:14px;font-size:12.5px;color:var(--mute);line-height:2}
.pm-how b{color:var(--txt)}
.pm-side{display:flex;flex-direction:column;gap:14px}
.pm-subs{display:flex;flex-wrap:wrap;gap:8px}
.pm-sub{--c:#7C6CF0;border:1px solid var(--line);background:var(--surf);color:var(--mute);padding:9px 14px;border-radius:99px;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;transition:.2s}
.pm-sub:hover{color:var(--txt);border-color:var(--c)}
.pm-sub.on{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 16%,var(--surf));box-shadow:0 6px 16px -8px var(--c);font-weight:800}
.pm-cur{margin-top:14px;padding:12px 14px;border-radius:14px;border:1px solid color-mix(in srgb,var(--c) 30%,var(--line));background:color-mix(in srgb,var(--c) 8%,transparent);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.pm-row{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;margin-bottom:8px}
.pm-row-ic{font-size:19px}
.pm-row-n{font-size:12.5px;font-weight:700;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pm-mini{height:4px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);margin-top:6px;overflow:hidden}
.pm-mini i{display:block;height:100%;background:var(--c);border-radius:99px;transition:width .5s}
.pm-row-v{font-size:13px;font-weight:800;color:var(--c);flex-shrink:0}
.pm-empty{text-align:center;padding:30px 0;color:var(--mute)}
.pm-empty b{display:block;color:var(--txt);margin:8px 0 3px}
.pm-log{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:color-mix(in srgb,var(--txt) 4%,transparent);margin-bottom:6px}
.pm-ovl{position:fixed;inset:0;background:#000000aa;z-index:9998;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(8px)}
.pm-ovl-box{background:var(--surf);border:2px solid var(--bc);border-radius:24px;padding:36px 30px;text-align:center;max-width:400px;width:92%;animation:fadeInUp .3s ease}
</style>`}
  <div id="pom-fullscreen-wrap" style="background:var(--bg);min-height:100%">
  <div class="pm fade-in">

    <div class="pm-head">
      <div>
        <div class="pm-h1">🍅 Pomodoro</div>
        <div class="pm-h2">Focus · Flow · Succeed</div>
      </div>
      <div class="pm-tools">
        <span>Sessions <b style="color:#06D6A0">${R.sessions}</b>${R.sessions>0?` · <b style="color:var(--gold,#FFE66D)">${Lr()}</b> total`:``}</span>
        <button class="pm-btn" onclick="pomToggleSound()" title="Toggle sound" style="padding:9px 13px;color:${R.soundOn?`#FFE66D`:`var(--mute)`}">${R.soundOn?`🔔`:`🔕`}</button>
        <button class="pm-btn" onclick="pomToggleFullScreen()">⛶ Full Screen</button>
      </div>
    </div>

    <div class="pm-grid">
      <div>
        <div class="pm-presets">
          ${gr.map((e,t)=>`<button class="pm-pre ${R.preset===t?`on`:``}" onclick="pomSetPreset(${t})">${e.label}${t<3?`<small>${e.work}m</small>`:`<small>Set</small>`}</button>`).join(``)}
        </div>

        ${R.preset===3?`
        <div class="pm-card" style="margin-bottom:14px;padding:16px">
          <div class="pm-lbl">⚙️ CUSTOM DURATION</div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px">
            <div><div style="font-size:10px;color:var(--mute);margin-bottom:5px">Work (min)</div><input id="pom-custom-work" type="number" min="1" max="90" value="${R.workMins}" style="text-align:center;font-size:14px;font-weight:800;color:#FFE66D;margin:0"/></div>
            <div><div style="font-size:10px;color:var(--mute);margin-bottom:5px">Short break</div><input id="pom-custom-short" type="number" min="1" max="30" value="${R.shortBreak}" style="text-align:center;font-size:14px;font-weight:800;color:#06D6A0;margin:0"/></div>
            <div><div style="font-size:10px;color:var(--mute);margin-bottom:5px">Long break</div><input id="pom-custom-long" type="number" min="1" max="60" value="${R.longBreak}" style="text-align:center;font-size:14px;font-weight:800;color:#C77DFF;margin:0"/></div>
          </div>
          <button class="pm-btn p" onclick="pomApplyCustom()" style="width:100%">✅ Apply Custom</button>
        </div>`:``}

        <div class="pm-card pm-timer">
          <div id="pom-label" class="pm-mode">${d}</div>
          <div class="pm-ringw">
            <svg width="250" height="250" viewBox="0 0 260 260" style="transform:rotate(-90deg)">
              <defs>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:${s};stop-opacity:1"/>
                  <stop offset="100%" style="stop-color:${c};stop-opacity:1"/>
                </linearGradient>
              </defs>
              <circle cx="130" cy="130" r="90" fill="none" stroke="currentColor" style="color:color-mix(in srgb,var(--txt) 9%,transparent)" stroke-width="16"/>
              <circle id="pom-ring-fill" cx="130" cy="130" r="90" fill="none" stroke="url(#ringGrad)" stroke-width="16"
                stroke-linecap="round"
                style="stroke-dasharray:${a};stroke-dashoffset:${o};transition:stroke-dashoffset 1s linear,stroke .5s;filter:drop-shadow(0 0 8px ${s}66)"/>
            </svg>
            <div class="pm-ringt">
              <div id="pom-display">${e}:${t}</div>
              <div id="pom-status">${f}</div>
              ${l?`<div style="margin-top:8px;font-size:11.5px;color:${l.color};font-weight:700">${l.icon} ${E(l.name)}</div>`:``}
            </div>
          </div>

          <input class="pm-task" placeholder="What are you working on? (optional)" value="${E(R.taskName)}" oninput="pomState.taskName=this.value"/>

          <div class="pm-ctl">
            <button class="pm-btn p" onclick="pomStart()" ${R.running?`disabled`:``}>▶ ${R.running?`Running…`:`Start`}</button>
            <button class="pm-btn" onclick="pomPause()" title="Pause (Space)">⏸</button>
            <button class="pm-btn" onclick="pomReset()" title="Reset (R)">↺</button>
          </div>
          <div class="pm-hint">SPACE = Start/Pause &nbsp;·&nbsp; R = Reset</div>

          <div class="pm-dots">${[1,2,3,4].map(e=>`<i class="${p(e)?`on`:``}"></i>`).join(``)}</div>
          <div class="pm-cap">4 SESSIONS → LONG BREAK (${R.longBreak} min)</div>
        </div>

        ${R.running?`<div class="pm-quote">"${_r[R.quoteIdx]}"</div>`:``}

        <div class="pm-card" style="margin-top:14px">
          <div class="pm-lbl">ℹ️ HOW IT WORKS</div>
          <div class="pm-how">
            1️⃣ Pick a subject &amp; set a task<br>
            2️⃣ Hit <b>Start</b> — focus session begins<br>
            3️⃣ Break overlay appears — take it or skip it<br>
            4️⃣ Every <b style="color:#C77DFF">4 sessions</b> = ${R.longBreak}-min long break 🏆<br>
            📊 Hours tracked per subject automatically &amp; synced!
          </div>
        </div>
      </div>

      <div class="pm-side">
        <div class="pm-card" ${l?`style="border-color:color-mix(in srgb,${l.color} 40%,var(--line))"`:``}>
          <div class="pm-lbl">📚 CHOOSE SUBJECT</div>
          <div class="pm-subs">
            ${n.map(e=>`<button class="pm-sub ${R.subject===e.id?`on`:``}" style="--c:${e.color}" onclick="pomSetSubject('${e.id}')">${e.icon} ${E(e.name)}</button>`).join(``)}
          </div>
          ${l?`<div class="pm-cur" style="--c:${l.color}">
            <div style="font-size:13.5px;color:${l.color};font-weight:800">${l.icon} ${E(l.name)}</div>
            <div style="font-size:12px;color:var(--gold,#FFE66D);font-weight:800">⏱ ${Ir(l.id)} logged</div>
          </div>`:`<div style="margin-top:14px;font-size:12.5px;color:var(--mute);text-align:center">Select a subject to begin</div>`}
        </div>

        <div class="pm-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:6px">
            <div class="pm-lbl" style="margin:0">📊 STUDY HOURS BY SUBJECT</div>
            ${Object.keys(R.subjectHours).length>0?`<button class="pm-btn" style="padding:5px 11px;font-size:11px" onclick="if(confirm('Clear all study hour data?')){pomState.subjectHours={};pomSaveHours();render();}">Clear</button>`:``}
          </div>
          ${h||`<div class="pm-empty"><div style="font-size:34px">📭</div><b>No data yet</b><span style="font-size:12px">Start a session to track your hours</span></div>`}
        </div>

        ${g.length>0?`
        <div class="pm-card">
          <div class="pm-lbl">🕓 RECENT SESSIONS</div>
          ${g.map(e=>{let t=n.find(t=>t.id===e.subject),r=Math.floor(e.duration/60),i=new Date(e.timestamp),a=i.getHours().toString().padStart(2,`0`)+`:`+i.getMinutes().toString().padStart(2,`0`);return`<div class="pm-log">
              <span style="font-size:15px">${t?.icon||`📚`}</span>
              <div style="flex:1;min-width:0">
                <div style="font-size:12px;font-weight:600;color:var(--txt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${E(t?.name||e.subject)}</div>
                <div style="font-size:10.5px;color:var(--mute)">${a}</div>
              </div>
              <div style="font-size:12px;font-weight:800;color:var(--gold,#FFE66D)">${r}m</div>
            </div>`}).join(``)}
        </div>`:``}
      </div>
    </div>
  </div>
  </div>`}typeof window<`u`&&Object.assign(window,{POM_PRESETS:gr,POM_QUOTES:_r,_pomFSChange:Pr,pomApplyCustom:Sr,pomCleanupFS:Mr,pomFSInterval:jr,pomGetSubjectHoursFormatted:Ir,pomPause:Er,pomPlayChime:Tr,pomRenderFSOverlay:Nr,pomReset:Dr,pomSaveHours:vr,pomSaveLog:br,pomSaveSettings:yr,pomSetPreset:xr,pomSetSubject:Fr,pomSkipBreak:Or,pomStart:wr,pomStartBreak:kr,pomState:R,pomToggleFullScreen:Ar,pomToggleSound:Cr,pomTotalHoursFormatted:Lr,renderPomodoro:zr,updatePomDisplay:Rr});function Br(e,t){let n=t;for(let t=0;t<e.length;t++)n=Math.imul(n^e.charCodeAt(t),16777619);return String((n>>>0)%1e6).padStart(6,`0`)}function Vr(e){let t=e=>String(e??``).toLowerCase().replace(/\s+/g,` `).trim(),n=[t(e?.q),...(e?.options||[]).map(e=>t(e).replace(/^[a-d][.)]\s*/,``))].join(`|`);return Br(n,2166136261)+Br(n,84696351)}var Hr=new Set([`the`,`and`,`for`,`with`,`from`,`its`,`which`,`what`,`following`,`law`,`laws`,`type`,`types`,`concept`,`introduction`,`basic`,`formula`]),Ur=e=>String(e||``).toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(e=>e.length>=3&&!Hr.has(e)),Wr=(e,t)=>e===t||e.length>=4&&t.length>=4&&(e.startsWith(t)||t.startsWith(e));function Gr(e,t){let n=t.find(t=>t.toLowerCase()===String(e||``).trim().toLowerCase());if(n)return n;let r=Ur(e),i=t.map(e=>{let t=Ur(e),n=t.filter(e=>r.some(t=>Wr(t,e))).length;return{t:e,hit:n,share:t.length?n/t.length:0}}).filter(e=>e.hit).sort((e,t)=>t.hit-e.hit||t.share-e.share);return!i.length||i[1]&&i[1].hit===i[0].hit&&i[1].share===i[0].share?null:i[0].t}var Kr=864e5,qr=30,Jr=4,Yr=.25,Xr=5,Zr={true:{easy:.8,medium:1,hard:1.2},false:{easy:1.2,medium:1,hard:.8}};function Qr(e,t=Date.now()){let n=new Map,r=0,i=0;for(let a of e||[]){let e=Date.parse(a.date);if(Number.isFinite(e))for(let o of a.questions||[]){let s=String(o.topic||``).trim();if(!s)continue;let c=`${a.subjectName||``}|${s.toLowerCase()}`,l=o.correct===!0,u=.5**(Math.max(0,t-e)/Kr/qr),d=u*(Zr[l][String(o.difficulty).toLowerCase()]||1);n.has(c)||n.set(c,{topic:s,subject:a.subjectName||``,subjectId:a.subject,chapter:a.chapter,answers:[],right:0,wrong:0,weight:0});let f=n.get(c);f.answers.push({at:e,ok:l}),f.weight+=u,f[l?`right`:`wrong`]+=d,i+=d,l&&(r+=d)}}let a=i?r/i:.6,o=e=>e.filter(e=>e.ok).length/e.length;return[...n.values()].map(e=>{let n=e.answers.sort((e,t)=>e.at-t.at),r=n.length,i=Math.floor(r/2),s=(e.right+Jr*a)/(e.right+e.wrong+Jr),c=Math.round(Math.max(0,(s-Yr)/.75)*100),l=r>=6?o(n.slice(-i))-o(n.slice(0,i)):0,u=l>=.15?`improving`:l<=-.15?`slipping`:`steady`,d=Math.floor((t-n[r-1].at)/Kr),f=r<Xr?`Not enough data`:c<45?`Weak`:c<70?`Shaky`:d>21?`Revise`:`Strong`,p=r<Xr?0:Math.round((100-c)*(e.weight/(e.weight+Jr))*(u===`slipping`?1.2:u===`improving`?.8:1)),m=n.filter(e=>!e.ok).length,h={Weak:`Relearn the concept, then 10 easy questions`,Shaky:`Practise 10 mixed questions`,Revise:`Quick revision set`,Strong:`No action`,"Not enough data":`Answer ${Xr-r} more`}[f];return{topic:e.topic,subject:e.subject,subjectId:e.subjectId,chapter:e.chapter,answers:r,wrong:m,mastery:c,trend:u,status:f,priority:p,action:h,why:`${m} of ${r} wrong, ${u}, last tried ${d} days ago`}}).sort((e,t)=>t.priority-e.priority||t.wrong-e.wrong)}var $r=1;function ei(e,t,n=5){let r={};(e||[]).forEach(e=>{if(!e||!e.total)return;let t=(e.subject||`?`)+`|`+(e.chapter||`All Chapters`);r[t]||(r[t]={subject:e.subject,subjectName:e.subjectName||e.subject,chapter:e.chapter||`All Chapters`,attempts:0,totalQ:0,correctQ:0,lastDate:e.date});let n=r[t];n.attempts++,n.totalQ+=e.total||0,n.correctQ+=e.score||0,new Date(e.date)>new Date(n.lastDate)&&(n.lastDate=e.date)});let i={};return(t||[]).forEach(e=>{e?.sub&&(i[e.sub]=(i[e.sub]||0)+1)}),Object.values(r).filter(e=>e.attempts>=$r).map(e=>{let t=e.totalQ?Math.round(e.correctQ/e.totalQ*100):0,n=i[e.subjectName]||i[e.subject]||0,r=100-t+n*3;return{...e,accuracy:t,mistakeCount:n,weaknessScore:r}}).sort((e,t)=>t.weaknessScore-e.weaknessScore).slice(0,n)}function ti(e){return!e||!e.length?null:e.map(e=>`${e.chapter} (${e.subjectName||e.subject}) — ${e.accuracy}% accuracy over ${e.attempts} attempt${e.attempts===1?``:`s`}${e.mistakeCount?`, ${e.mistakeCount} logged mistake${e.mistakeCount===1?``:`s`}`:``}`).join(`; `)}function ni(e,t=`startWeakTopicMock()`){return!e||!e.length?`<div class="card" style="margin-bottom:16px">
      <div class="section-label" style="margin-bottom:8px">🎯 Focus Areas</div>
      <div style="font-size:12px;color:#333;text-align:center;padding:12px 0">Attempt a few quizzes first — this fills in once you have quiz history.</div>
    </div>`:`<div class="card" style="margin-bottom:16px;border-color:#FFE66D22">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
      <div class="section-label" style="margin-bottom:0">🎯 Focus Areas — Weakest Topics</div>
      <span style="font-size:9px;background:linear-gradient(135deg,#FFE66D,#ffb700);color:#08080f;border-radius:8px;padding:2px 8px;font-weight:700">PRO</span>
    </div>
    ${e.map(e=>{let t=e.accuracy>=70?`#06D6A0`:e.accuracy>=50?`#FFE66D`:`#FF6B35`;return`<div style="margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#ccc;margin-bottom:4px">
          <span>${e.chapter} <span style="color:#555">· ${e.subjectName||e.subject}</span></span>
          <span style="color:${t};font-weight:700">${e.accuracy}%</span>
        </div>
        <div class="pbar"><div class="pfill" style="width:${e.accuracy}%;background:${t}"></div></div>
      </div>`}).join(``)}
    <button class="btn-gold" onclick="${t}" style="width:100%;padding:10px;margin-top:8px;font-size:13px">🧠 Generate Weak-Topic Mock Test</button>
  </div>`}var ri=5,ii=70,ai=2;function oi(e){let t={};return(e||[]).forEach(e=>{if(!e||!e.total)return;let n=e.subject||`?`,r=t[n]||(t[n]={id:n,name:e.subjectName||n,total:0,correct:0,chapters:{},topics:{}});r.total+=e.total,r.correct+=e.score||0;let i=e.chapter||`All Chapters`,a=r.chapters[i]||(r.chapters[i]={name:i,total:0,correct:0});a.total+=e.total,a.correct+=e.score||0,(e.questions||[]).forEach(e=>{let t=e&&typeof e.topic==`string`?e.topic.trim():``;if(!t)return;let n=i+`||`+t.toLowerCase(),a=r.topics[n]||(r.topics[n]={name:t,chapter:i,total:0,correct:0});a.total+=1,e.correct&&(a.correct+=1)})}),Object.values(t).map(e=>{let t=Object.values(e.chapters).map(t=>({...t,subject:e.id,subjectName:e.name,accuracy:Math.round(t.correct/t.total*100)})),n=Object.values(e.topics).map(t=>({...t,subject:e.id,subjectName:e.name,accuracy:Math.round(t.correct/t.total*100)}));return{...e,accuracy:Math.round(e.correct/e.total*100),chapters:t,topics:n}})}function si(e,t=3,n=[]){let r=Qr(n.filter(e=>e&&e.total));if(r.length)return r.filter(e=>e.status!==`Strong`&&e.status!==`Not enough data`).slice(0,t).map(e=>({kind:`topic`,name:e.topic,chapter:e.chapter||`All Chapters`,subject:e.subjectId,subjectName:e.subject,accuracy:e.mastery,note:`${e.status} · ${e.why}. ${e.action}.`}));let i=(e,t)=>e.accuracy-t.accuracy||t.total-e.total,a=[];if(e.forEach(e=>e.topics.forEach(e=>{e.total>=ai&&e.accuracy<ii&&a.push({...e,kind:`topic`})})),a.length)return a.sort(i).slice(0,t);let o=[];return e.forEach(e=>e.chapters.forEach(e=>{e.total>=ri&&e.accuracy<ii&&o.push({...e,chapter:e.name,kind:`chapter`})})),o.sort(i).slice(0,t)}function ci(e){let t=oi(e);if(!t.length)return`<div class="qz-card" style="margin-top:22px">
      <div class="qz-sec" style="margin-bottom:6px"><h3>🎯 Focus Areas</h3></div>
      <div style="font-size:12.5px;color:var(--mute)">Complete a few practice sets — this will show which subjects and topics need more work.</div>
    </div>`;let n=e=>e>=70?`#06D6A0`:e>=50?`#FFE66D`:`#FF6B35`,r=e=>e===`All Chapters`?`Mixed chapters`:e,i=si(t,5,e);return typeof window<`u`&&(window.__focusTopics=i),t.some(e=>e.topics.length),`<div class="qz-card" style="margin-top:22px">
    <div class="qz-sec" style="margin-bottom:10px"><h3>🎯 Focus Areas</h3></div>
    <div class="qz-grp" style="margin-top:0">Focus on these first</div>
    ${i.length?i.map((e,t)=>{let i=e.kind===`topic`?e.name:r(e.name),a=e.kind===`topic`?e.subjectName+` · `+r(e.chapter):e.subjectName;return`
    <div class="qz-log" style="margin-bottom:8px"><div class="qz-log-r">
      <div class="qz-log-c" style="color:${n(e.accuracy)};border-color:${n(e.accuracy)}">${e.accuracy}%</div>
      <div style="flex:1;min-width:0">
        <b>${E(i)}</b>
        <span class="s">${E(a)} · ${E(e.note||`${e.correct}/${e.total} correct`)}</span>
      </div>
      <button class="qz-btn" style="padding:7px 12px;font-size:11.5px;color:var(--acc)" onclick="startFocusPractice(${t})">Practice →</button>
    </div></div>`}).join(``):`<div style="font-size:12.5px;color:var(--mute);margin-bottom:6px">No weak topics found yet. A topic is judged after 5 answers.</div>`}
    <div class="qz-grp">Subject-wise accuracy</div>
    ${t.slice().sort((e,t)=>e.accuracy-t.accuracy).map(e=>{let t=e.total>=ri,r=e.topics.filter(e=>e.total>=ai).sort((e,t)=>e.accuracy-t.accuracy)[0],i=e.chapters.filter(e=>e.name!==`All Chapters`&&e.total>=ri).sort((e,t)=>e.accuracy-t.accuracy)[0],a=r||i;return`<div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--txt);margin-bottom:4px">
        <span><b>${E(e.name)}</b> <span style="color:var(--mute)">· ${e.total} questions</span></span>
        <span style="color:${t?n(e.accuracy):`var(--mute)`};font-weight:800">${t?e.accuracy+`%`:`Need more data`}</span>
      </div>
      <div class="qz-bar" style="margin-bottom:4px"><i style="width:${e.accuracy}%;background:${n(e.accuracy)}"></i></div>
      ${a&&a.accuracy<ii?`<div style="font-size:11.5px;color:var(--mute)">Weakest: ${E(a.name)} (${a.accuracy}%)</div>`:``}
    </div>`}).join(``)}
    <div style="font-size:10.5px;color:var(--mute)">Topic scores need 5 answers, favour recent practice and discount lucky guesses.</div>
  </div>`}function li(e){let t=(window.__focusTopics||[])[e];t&&window.quizState&&(window.quizState.subSel=t.subject,window.quizState.unitSel=t.chapter===`All Chapters`?``:t.chapter,window.quizState.focusTopic=t.kind===`topic`?t.name:``,window.startQuiz(window.quizState.unitSel||null,window.quizState.countSel||15))}typeof window<`u`&&Object.assign(window,{getWeakTopics:ei,buildWeakTopicContext:ti,renderWeakTopicsCard:ni,analyzePractice:oi,getFocusTopics:si,renderFocusAnalysis:ci,startFocusPractice:li});var ui=e=>rl(typeof e==`string`?e:String(e??``)),di=e=>ui(e).replace(/^\s*[A-Da-d][.)]\s+/,``),z={questions:[],current:0,selected:null,score:0,done:!1,generating:!1,subSel:``,unitSel:``,countSel:`15`,showHistory:!1,doneFilter:`All`,reviewFilter:`All`,reviewId:null,openReviewId:null};o._proStatusCache=!1,o.quizLog=JSON.parse(localStorage.getItem(`ein_quiz_log`)||`[]`),o.flashLog=JSON.parse(localStorage.getItem(`ein_flash_log`)||`[]`);var fi=100,pi=100;function mi(e){z.openReviewId=z.openReviewId===e?null:e,z.reviewFilter=`All`,Y()}function hi(){localStorage.setItem(`ein_quiz_log`,JSON.stringify(o.quizLog.slice(0,100))),localStorage.setItem(`ein_quiz_owner`,`${s.syncUserId||``}|${y.activeCourse}`),m||(clearTimeout(C._timer),C._timer=setTimeout(a,1200))}function gi(){confirm(`Clear all practice logs?`)&&(o.quizLog=[],localStorage.setItem(`ein_quiz_cleared_at`,Date.now()),hi(),Y())}function _i(){confirm(`Clear flashcard logs?`)&&(o.flashLog=[],vi(),Y())}function vi(){localStorage.setItem(`ein_flash_log`,JSON.stringify(o.flashLog.slice(0,100))),m||(clearTimeout(C._timer),C._timer=setTimeout(a,1200))}function yi(){let e=z.questions[z.current];if(!e)return;let t=(e.options||[]).map((e,t)=>String.fromCharCode(65+t)+`) `+e).join(` | `),n=`Question ID: `+Vr(e)+`
`+String(e.q||``).slice(0,600)+`
Options: `+t.slice(0,400)+`
Marked correct: `+String.fromCharCode(65+(e.answer||0));typeof window.openQuestionReport==`function`&&window.openQuestionReport(`quiz-`+(z.current+1),z.subSel||``,n)}async function bi(t,n){let r=z.subSel||``;if(!r){w(`⚠️ Please select a subject first`,`alarm`);return}if(!await Q()){if($.freeQuizCount>=3){w(`⭐ Free limit reached (3 practice sessions). Upgrade to Pro for unlimited practice!`,`alarm`),bc();return}$.freeQuizCount=Uc(`ein_free_quiz_day`)}let i=await Q(),a=parseInt(n)||15,o=i?a:Math.min(a,20);!i&&a>20&&(w(`⭐ 50-question practice sets are Pro only. Generating 20 Qs instead — upgrade to Pro!`,`alarm`),bc());let c=v().find(e=>e.id===r)?.name||r,l=(t?t+` (`+c+`)`:c)+(z.focusTopic?` — focus especially on the sub-topic: `+z.focusTopic:``);z.focusTopic=``,z.generating=!0,Y();let u=[];try{let{doc:n,getDoc:i}=await e(async()=>{let{doc:e,getDoc:t}=await import(`./index.esm-CA4FuksO.js`);return{doc:e,getDoc:t}},__vite__mapDeps([0,1]));u=((await i(n(s.db,`app_config`,`qb_${y.activeCourse}_${r}`))).data()?.items||[]).filter(e=>!t||!e.unit||e.unit===t).sort(()=>Math.random()-.5).slice(0,o)}catch{}let d=(v().find(e=>e.id===r)?.units||[]).filter(e=>!t||e.name===t).flatMap(e=>e.topics||[]).filter(e=>typeof e==`string`),f=u.length<o?await al(l,o-u.length,d.length<=80?d:[]):[],p=u.concat(f||[]);if(p.forEach(e=>{e.topic=Gr(e.topic||e.q,d)||e.topic}),!p.length){z.generating=!1,Y();return}z.questions=p,z.current=0,z.selected=null,z.score=0,z.done=!1,z.showDoneReview=!1,z.generating=!1,z.userAnswers=[];try{window.trackEvent&&window.trackEvent(`quiz_start`,{questions:o})}catch{}Y(),w(`🧠 `+o+`-Q practice ready`+(t?` · `+t:``)+`! Good luck!`,`success`)}function xi(e){z.selected===null&&(z.selected=e,z.questions[z.current]&&(e===z.questions[z.current].answer&&z.score++,z.userAnswers||=[],z.userAnswers[z.current]=e,Y()))}function Si(){z.current<z.questions.length-1?(z.current++,z.selected=null,Y()):(z.done=!0,Y(),z.score===z.questions.length&&X(),Q().then(()=>{let e=z.subSel||``,t=v().find(t=>t.id===e)?.name||e;o.quizLog.unshift({id:Date.now(),subject:e,subjectName:t,chapter:z.unitSel||`All Chapters`,score:z.score,total:z.questions.length,pct:Math.round(z.score/z.questions.length*100),date:new Date().toISOString(),questions:z.questions.map((e,t)=>({q:e.q,options:e.options,answer:e.answer,userAnswer:(z.userAnswers||[])[t]??null,correct:(z.userAnswers||[])[t]===e.answer,difficulty:e.difficulty||null,explanation:e.explanation||``,topic:e.topic||null}))}),hi(),Y()}))}function Ci(){let e=z.questions[z.current],t=`<style>
.qz{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:860px;margin:0 auto}
.qz *{box-sizing:border-box}
.qz-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.qz-h2{font-size:13px;color:var(--mute);margin:6px 0 16px}
.qz-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px}
.qz-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:10px 16px;border-radius:12px;font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer;transition:.2s}
.qz-btn:hover{border-color:var(--acc);transform:translateY(-1px)}
.qz-btn.p{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088}
.qz-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.qz-setup{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;align-items:end;margin-bottom:18px}
.qz-setup label{display:block;font-size:10px;font-weight:800;letter-spacing:1.4px;color:var(--mute);margin-bottom:6px}
.qz-setup select{width:100%;margin:0;border-radius:12px;padding:11px 12px;font-size:12.5px}
.qz-setup .qz-btn{padding:12px 18px;font-size:13.5px}
.qz-empty{text-align:center;padding:48px 16px;border:1.5px dashed var(--line);border-radius:20px}
.qz-empty .e{font-size:50px;margin-bottom:8px}
.qz-empty b{display:block;font-size:16px;color:var(--txt);margin-bottom:5px}
.qz-empty p{font-size:12.5px;color:var(--mute);margin:0}
.qz-free{margin-top:14px;font-size:11.5px;color:var(--acc);background:color-mix(in srgb,var(--acc) 10%,transparent);border:1px solid color-mix(in srgb,var(--acc) 25%,transparent);border-radius:99px;padding:6px 14px;display:inline-block}
.qz-free span{font-weight:800;cursor:pointer}
.qz-prog{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--mute);font-weight:600;margin-bottom:8px}
.qz-prog b{color:var(--txt)}
.qz-bar{height:6px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden;margin-bottom:18px}
.qz-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#FFE66D,#FF6B35);transition:width .4s}
.qz-q{font-size:18px;font-weight:700;line-height:1.55;color:var(--txt);margin-bottom:18px}
.qz-opts{display:grid;gap:10px;margin-bottom:18px}
.qz-opt{display:flex;align-items:flex-start;gap:12px;text-align:left;border:1.5px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:13px 15px;border-radius:14px;font-family:inherit;font-size:13.5px;line-height:1.45;cursor:pointer;transition:.18s}
.qz-opt:hover:not(:disabled){border-color:var(--acc);transform:translateX(2px)}
.qz-opt .l{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex-shrink:0;font-size:12px;font-weight:800;background:color-mix(in srgb,var(--txt) 8%,transparent);color:var(--mute)}
.qz-opt.ok{border-color:#06D6A0;background:color-mix(in srgb,#06D6A0 12%,var(--surf));color:#06D6A0}
.qz-opt.ok .l{background:#06D6A0;color:#08120e}
.qz-opt.bad{border-color:#FF6B35;background:color-mix(in srgb,#FF6B35 12%,var(--surf));color:#FF6B35}
.qz-opt.bad .l{background:#FF6B35;color:#fff}
.qz-fb{padding:14px 16px;border-radius:14px;margin-bottom:16px;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 8%,transparent)}
.qz-fb b{display:block;color:var(--c);font-size:13.5px;margin-bottom:6px}
.qz-fb p{margin:0 0 6px;font-size:12.5px;color:var(--text-3,#aaa);line-height:1.6}
.qz-diff{font-size:10px;font-weight:800;padding:3px 10px;border-radius:99px;border:1px solid;display:inline-block}
.qz-score{text-align:center;padding:30px 22px;margin-bottom:18px}
.qz-score .big{font-size:52px;font-weight:800;letter-spacing:-2px;color:var(--txt);line-height:1}
.qz-score .big small{font-size:22px;color:var(--mute);letter-spacing:0}
.qz-pills{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0}
.qz-pill{font-size:11.5px;font-weight:700;border-radius:99px;padding:5px 13px;border:1px solid;background:transparent}
.qz-sec{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 12px}
.qz-sec h3{margin:0;font-size:16px;font-weight:800;color:var(--txt);letter-spacing:-.3px}
.qz-tabs{display:flex;gap:6px}
.qz-tab{font-size:11.5px;font-weight:700;padding:6px 13px;border-radius:99px;border:1px solid var(--line);background:transparent;color:var(--mute);cursor:pointer;font-family:inherit;transition:.2s}
.qz-tab.on{border-color:var(--acc);color:var(--acc);background:color-mix(in srgb,var(--acc) 12%,transparent)}
.qz-rv{border:1px solid;border-radius:16px;padding:15px 16px;margin-bottom:10px}
.qz-rv-h{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.qz-tag{font-size:10.5px;font-weight:800;background:color-mix(in srgb,var(--txt) 8%,transparent);color:var(--mute);padding:2px 9px;border-radius:99px}
.qz-rv-q{font-size:13.5px;color:var(--txt);line-height:1.6;margin-bottom:12px;font-weight:600}
.qz-ro{padding:9px 12px;border-radius:10px;font-size:12.5px;line-height:1.45;margin-bottom:6px;border:1px solid var(--line);color:var(--mute)}
.qz-ro.ok{border-color:#06D6A0;background:color-mix(in srgb,#06D6A0 12%,transparent);color:#06D6A0}
.qz-ro.bad{border-color:#FF6B35;background:color-mix(in srgb,#FF6B35 12%,transparent);color:#FF6B35}
.qz-ex{margin-top:10px;padding:10px 13px;border-left:3px solid color-mix(in srgb,var(--acc) 50%,transparent);border-radius:0 10px 10px 0;background:color-mix(in srgb,var(--txt) 4%,transparent);font-size:12.5px;color:var(--text-4,#888);line-height:1.6}
.qz-grp{font-size:11px;font-weight:800;color:var(--acc);letter-spacing:1.4px;text-transform:uppercase;margin:16px 0 8px 2px}
.qz-log{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin-bottom:8px}
.qz-log-r{display:flex;align-items:center;gap:12px}
.qz-log-c{width:44px;height:44px;border-radius:50%;border:2.5px solid;display:grid;place-items:center;font-size:11px;font-weight:800;flex-shrink:0}
.qz-log b{display:block;font-size:13px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qz-log span.s{font-size:11px;color:var(--mute)}
.qz-mini{height:3px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);margin-top:6px;overflow:hidden}
.qz-mini i{display:block;height:100%;border-radius:99px}
@media(max-width:520px){.qz-q{font-size:16px}.qz-score .big{font-size:42px}}
</style>`,n=e=>e===`hard`?`#FF6B35`:e===`medium`?`#FFE66D`:`#06D6A0`,r=(e,t)=>e===`hard`?`🔴 Hard`:e===`medium`?t?`🟡 Med`:`🟡 Medium`:`🟢 Easy`,i=e=>e>=70?`#06D6A0`:e>=50?`#FFE66D`:`#FF6B35`,a=e=>[`All`,`Correct`,`Wrong`].map(t=>`<button class="qz-tab ${(z[e]||`All`)===t?`on`:``}" onclick="quizState.${e}='${t}';render()">${t}</button>`).join(``),s=(e,t,i,a)=>{let o=a?`#06D6A0`:`#FF6B35`,s=(e.options||[]).length>0?(e.options||[]).map((t,n)=>{let r=n===e.answer,a=n===i;return`<div class="qz-ro ${r?`ok`:a?`bad`:``}">${r?`✓ `:a?`✗ `:``}<b>${n+1} (${String.fromCharCode(65+n)}).</b> ${E(di(t))}</div>`}).join(``):`<div style="font-size:11.5px;color:var(--mute);font-style:italic">Options not stored for this entry — only new practice sessions log full options</div>`;return`<div class="qz-rv" style="border-color:color-mix(in srgb,${o} 35%,var(--line));background:color-mix(in srgb,${o} 6%,transparent)">
      <div class="qz-rv-h">
        <span class="qz-tag">Q${t+1}</span><span style="font-size:10.5px;color:var(--mute)">ID ${Vr(e)}</span>
        ${e.difficulty?`<span style="font-size:10.5px;font-weight:800;color:${n(e.difficulty)}">${r(e.difficulty)}</span>`:``}
        <span style="margin-left:auto;font-size:14px">${a?`✅`:`❌`}</span>
      </div>
      <div class="qz-rv-q">${E(ui(e.q))}</div>
      ${s}
      <div style="font-size:11.5px;color:var(--mute)">Correct option: ${Number(e.answer)+1} · Your option: ${i==null?`not answered`:i+1}</div>
      ${e.explanation?`<div class="qz-ex">💡 ${E(ui(e.explanation))}</div>`:``}
    </div>`};if(z.reviewId){let e=o.quizLog.find(e=>e.id===z.reviewId)||null;if(e){let n=e.questions||[],r=n.filter(e=>e.correct).length,o=n.filter(e=>!e.correct&&e.userAnswer!==null).length,c=n.filter(e=>e.userAnswer===null).length,l=i(e.pct);return`${t}<div class="qz fade-in">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap">
          <button class="qz-btn" onclick="quizState.reviewId=null;render()">← Logs</button>
          <div>
            <div style="font-size:17px;font-weight:800;color:var(--txt)">${E(e.subjectName)} — ${E(e.chapter)}</div>
            <div style="font-size:11.5px;color:var(--mute)">${new Date(e.date).toLocaleDateString(`en-IN`,{weekday:`short`,day:`numeric`,month:`short`,year:`numeric`,hour:`2-digit`,minute:`2-digit`})}</div>
          </div>
        </div>
        <div class="qz-card" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <div style="font-size:34px;font-weight:800;letter-spacing:-1px;color:${l}">${e.pct}%</div>
            <div style="text-align:right">
              <div style="font-size:13.5px;color:var(--text-2,#ccc);font-weight:700">${e.score}/${e.total} correct</div>
              <div style="font-size:11.5px;color:var(--mute)">${e.total}-question practice</div>
            </div>
          </div>
          <div class="qz-bar" style="margin-bottom:12px"><i style="width:${e.pct}%;background:${l}"></i></div>
          <div class="qz-pills" style="justify-content:flex-start;margin:0">
            <span class="qz-pill" style="color:#06D6A0;border-color:#06D6A055">✅ ${r} Correct</span>
            <span class="qz-pill" style="color:#FF6B35;border-color:#FF6B3555">❌ ${o} Wrong</span>
            ${c?`<span class="qz-pill" style="color:var(--mute);border-color:var(--line)">⬜ ${c} Skipped</span>`:``}
          </div>
        </div>
        <div class="qz-tabs" style="margin-bottom:14px">${a(`reviewFilter`)}</div>
        ${n.filter(e=>{let t=z.reviewFilter||`All`;return t===`Correct`?e.correct:t!==`Wrong`||!e.correct}).map(e=>s(e,n.indexOf(e),e.userAnswer,e.correct)).join(``)}
      </div>`}}let c=z.questions.length,l=v().map(e=>`<option value="${e.id}" ${z.subSel===e.id?`selected`:``}>${e.icon} ${e.name}</option>`).join(``),u=(v().find(e=>e.id===z.subSel)?.units||[]).map(e=>`<option value="${E(e.name)}" ${z.unitSel===E(e.name)?`selected`:``}>${E(e.name)}</option>`).join(``),d=[`10`,`15`,`20`,`50`].map(e=>`<option value="${e}" ${(z.countSel||`15`)===e?`selected`:``}>${e} Questions${e===`50`?` ⭐ Pro`:``}</option>`).join(``),f=``;if(c===0)f=`<div class="qz-empty">
        <div class="e">🧠</div><b>AI-Powered Practice</b>
        <p>Select a subject and click "Start Practice" to test yourself!</p>
        ${o._proStatusCache?``:`<div class='qz-free'>Free: `+Math.max(0,3-$.freeQuizCount)+` practice attempts left this session · <span onclick='openProModal()'>Go Pro for unlimited ⭐</span></div>`}
      </div>`;else if(z.done){let e=z.score/c,t=Math.round(e*100),n=z.questions,r=n.filter(e=>e.difficulty===`hard`).length,i=n.filter(e=>e.difficulty===`medium`).length,o=n.filter(e=>e.difficulty===`easy`).length;f=`<div>
        <div class="qz-card qz-score">
          <div style="font-size:50px;margin-bottom:8px">${z.score===c?`🏆`:e>=.7?`🎯`:`📊`}</div>
          <div style="font-size:20px;font-weight:800;color:var(--acc);margin-bottom:8px">Practice Complete!</div>
          <div class="big">${z.score}<small>/${c}</small></div>
          <div style="font-size:13px;color:var(--mute);margin:4px 0 14px">${t}% accuracy</div>
          <div class="qz-bar" style="margin-bottom:14px"><i style="width:${t}%;background:${e>=.7?`#06D6A0`:e>=.5?`#FFE66D`:`#FF6B35`}"></i></div>
          <div class="qz-pills">
            <span class="qz-pill" style="color:#06D6A0;border-color:#06D6A055">✅ ${z.score} Correct</span>
            <span class="qz-pill" style="color:#FF6B35;border-color:#FF6B3555">❌ ${c-z.score} Wrong</span>
            ${o?`<span class="qz-pill" style="color:#06D6A0;border-color:#06D6A033">🟢 ${o} Easy</span>`:``}
            ${i?`<span class="qz-pill" style="color:#FFE66D;border-color:#FFE66D44">🟡 ${i} Med</span>`:``}
            ${r?`<span class="qz-pill" style="color:#FF6B35;border-color:#FF6B3544">🔴 ${r} Hard</span>`:``}
          </div>
          <div style="font-size:13.5px;color:var(--text-4,#888);margin-bottom:20px">${z.score===c?`Perfect score! You're exam-ready 🌟`:z.score>=Math.ceil(c*.7)?`Good job! Review the ones you missed 💪`:z.score>=Math.ceil(c*.5)?`Keep going — revise the concepts and retry 📚`:`Focus on fundamentals and reattempt 🔁`}</div>
          <button class="qz-btn p" onclick="startQuiz(quizState.unitSel||null, quizState.countSel||15)" style="padding:12px 32px;font-size:14px">🔁 Try Again</button>
        </div>
        ${z.showDoneReview?`<div class="qz-sec"><h3>Question Review</h3><div class="qz-tabs">${a(`doneFilter`)}</div></div>`:`<div style="text-align:center;margin-top:14px"><button class="qz-btn" onclick="quizState.showDoneReview=true;render()">📝 Review Questions</button></div>`}
        ${z.showDoneReview?n.filter((e,t)=>{let n=(z.userAnswers||[])[t]===e.answer,r=z.doneFilter||`All`;return r===`Correct`?n:r!==`Wrong`||!n}).map(e=>{let t=n.indexOf(e),r=(z.userAnswers||[])[t];return s(e,t,r,r===e.answer)}).join(``):``}
      </div>`}else{let t=e.difficulty?n(e.difficulty):``,i=z.selected!==null,a=z.selected===e.answer;f=`<div class="qz-card">
        <div class="qz-prog"><span>Question <b>${z.current+1}</b> / ${c} · ID ${Vr(e)}</span><span style="color:#06D6A0">Score: ${z.score}<button onclick="reportQuizQuestion()" aria-label="Report this question" title="Report a problem with this question" style="background:none;border:0;color:var(--mute);cursor:pointer;margin-left:10px;font-size:13px">⚑</button></span></div>
        <div class="qz-bar"><i style="width:${Math.round((z.current+ +!!i)/c*100)}%"></i></div>
        ${e.difficulty?`<div style="margin-bottom:12px"><span class="qz-diff" style="color:${t};border-color:${t}55;background:${t}14">${r(e.difficulty)}</span></div>`:``}
        <div class="qz-q">${E(ui(e.q))}</div>
        <div class="qz-opts">
          ${e.options.map((t,n)=>{let r=``;return i&&(n===e.answer?r=`ok`:n===z.selected&&(r=`bad`)),`<button class="qz-opt ${r}" onclick="selectAnswer(${n})" ${i?`disabled`:``}><span class="l">${String.fromCharCode(65+n)}</span><span>${E(di(t))}</span></button>`}).join(``)}
        </div>
        ${i?`
          <div class="qz-fb" style="--c:${a?`#06D6A0`:`#FF6B35`}">
            <b>${a?`✅ Correct!`:`❌ Incorrect — Correct: `+String.fromCharCode(65+e.answer)+`. `+E(di(e.options[e.answer]))}</b>
            ${e.explanation?`<p>💡 <b>Explanation:</b> ${E(ui(e.explanation))}</p>`:``}
          </div>
          <button class="qz-btn p" onclick="nextQuestion()" style="width:100%;padding:13px;font-size:14px">${z.current<c-1?`Next Question →`:`See Results 🏆`}</button>`:``}
      </div>`}let p=``;if(o._proStatusCache&&o.quizLog.length>0){let e=new Set(v().map(e=>e.id)),t=o.quizLog.filter(t=>e.has(t.subject)),n=``;if(t.length===0)n=y.activeCourse===`cbse11`&&!y.cbse11Stream?`<div style="font-size:12.5px;color:var(--acc);padding:8px 0">Select your Class 11 stream first to see practice logs.</div>`:y.activeCourse===`cbse12`&&!y.cbse12Stream?`<div style="font-size:12.5px;color:var(--acc);padding:8px 0">Select your Class 12 stream first to see practice logs.</div>`:`<div style="font-size:12.5px;color:var(--mute);font-style:italic;padding:8px 0">No practice logs for this course yet.</div>`;else{let e={};t.forEach(t=>{let n=t.subjectName||t.subject||`Unknown`;e[n]||(e[n]=[]),e[n].push(t)}),n=Object.entries(e).map(([e,t])=>`
        <div class="qz-grp">${E(e)}</div>
        ${t.map(e=>{let t=i(e.pct),n=(e.questions||[]).length>0,r=z.openReviewId===e.id;return`<div class="qz-log">
            <div class="qz-log-r">
              <div class="qz-log-c" style="color:${t};border-color:${t}">${e.pct}%</div>
              <div style="flex:1;min-width:0">
                <b>${E(e.chapter)}</b>
                <span class="s"><span style="color:#06D6A0;font-weight:700">${e.score}</span>/${e.total} · ${new Date(e.date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`})}</span>
                <div class="qz-mini"><i style="width:${e.pct}%;background:${t}"></i></div>
              </div>
              ${n?`<button class="qz-btn" style="padding:7px 12px;font-size:11.5px;color:var(--acc)" onclick="toggleQuizReview(${e.id})">${r?`▲ Close`:`Review →`}</button>`:``}
            </div>
            ${r?`
            <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px">
              <div style="font-size:11px;color:var(--mute);margin-bottom:6px">Set ID ${e.id}</div>
              <div class="qz-tabs" style="margin-bottom:10px">${a(`reviewFilter`)}</div>
              ${(e.questions||[]).filter(e=>{let t=z.reviewFilter||`All`;return t===`Correct`?e.correct:t!==`Wrong`||!e.correct}).map(t=>s(t,(e.questions||[]).indexOf(t),t.userAnswer,t.correct)).join(``)}
            </div>`:``}
          </div>`}).join(``)}
      `).join(``)}p=`<div style="margin-top:26px">
      <div class="qz-sec">
        <h3>📋 Practice Logs</h3>
        <button class="qz-btn" style="padding:6px 12px;font-size:11.5px" onclick="clearQuizLog()">🗑️ Clear</button>
      </div>
      ${n}
    </div>`}Q().then(e=>{!!e!=!!o._proStatusCache&&(o._proStatusCache=!!e,Y())});let m=``;if(c===0||z.done){if(o._proStatusCache){let e=new Set(v().map(e=>e.id));m=ci(o.quizLog.filter(t=>e.has(t.subject)))}else m=`<div class="qz-card" style="margin-top:22px"><div class="qz-sec" style="margin-bottom:6px"><h3>🎯 Focus Areas <span class="qz-tag">PRO</span></h3></div><div style="font-size:12.5px;color:var(--mute);margin-bottom:12px">See which subjects and topics need more focus, based on your practice.</div><button class="qz-btn p" onclick="openProModal()">Unlock with Pro ⭐</button></div>`}return`${t}<div class="qz fade-in">
    <div class="qz-h1">🧠 AI Practice</div>
    <div class="qz-h2">Test yourself chapter by chapter with AI-generated questions.</div>
    <div class="qz-setup">
      <div><label>SUBJECT</label><select onchange="quizState.subSel=this.value;quizState.unitSel='';render()"><option value="">— Select Subject —</option>${l}</select></div>
      <div><label>CHAPTER</label><select onchange="quizState.unitSel=this.value"><option value="">All Chapters</option>${u}</select></div>
      <div><label>QUESTIONS</label><select onchange="quizState.countSel=this.value">${d}</select></div>
      <button class="qz-btn p" onclick="startQuiz(quizState.unitSel||null, quizState.countSel||15)" ${z.generating||!z.subSel?`disabled`:``}>${z.generating?`⏳ Generating…`:`✨ Start Practice`}</button>
    </div>
    ${f}
    ${m}
    ${p}
  </div>`}typeof window<`u`&&Object.assign(window,{reportQuizQuestion:yi,FLASH_LOG_MAX:100,QUIZ_LOG_MAX:100,nextQuestion:Si,quizState:z,renderQuiz:Ci,saveFlashLog:vi,clearQuizLog:gi,clearFlashLog:_i,saveQuizLog:hi,selectAnswer:xi,startQuiz:bi,toggleQuizReview:mi});var wi=JSON.parse(localStorage.getItem(`st_flash_decks`)||`{}`),B={activeSub:``,current:0,flipped:!1,generating:!1,mode:`select`,showHistory:!1};function Ti(){localStorage.setItem(`st_flash_decks`,JSON.stringify(wi)),m||(clearTimeout(C._timer),C._timer=setTimeout(a,1200))}function Ei(){return wi[B.activeSub]||[]}function Di(e){e&&(B.activeSub=e,B.current=0,B.flipped=!1,B.mode=`deck`,Y())}function Oi(){B.mode=`select`,B.activeSub=``,Y()}function ki(){let e=document.getElementById(`chapter-picker-overlay`);e&&e.remove();let t=v().find(e=>e.id===B.activeSub);if(!t)return;let n=document.createElement(`div`);n.id=`chapter-picker-overlay`,n.style.cssText=`position:fixed;inset:0;background:#00000088;z-index:9999;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(4px)`,n.innerHTML=`
    <div style="background:#0f0f18;border-radius:20px 20px 0 0;width:100%;max-width:560px;padding:24px;border:1px solid #2a2a3a;border-bottom:none;animation:slideUp 0.25s ease">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px">
        <div>
          <div style="font-size:15px;font-weight:bold;color:#EDE8E0">📖 Choose Chapter</div>
          <div style="font-size:11px;color:#555;margin-top:2px">${E(t.name)} · AI generates 12 cards per chapter</div>
        </div>
        <button onclick="document.getElementById('chapter-picker-overlay').remove()" style="background:none;border:1px solid #2a2a3a;color:#555;padding:6px 12px;border-radius:8px;font-family:inherit;cursor:pointer;font-size:12px">✕ Close</button>
      </div>
      <button onclick="document.getElementById('chapter-picker-overlay').remove();generateFlashcards()" style="display:flex;align-items:center;gap:12px;width:100%;background:#1a1200;border:1px solid #FFE66D33;border-radius:12px;padding:14px 16px;cursor:pointer;font-family:inherit;margin-bottom:10px;transition:all 0.2s" onmouseover="this.style.borderColor='#FFE66D88'" onmouseout="this.style.borderColor='#FFE66D33'">
        <span style="font-size:22px">📚</span>
        <div style="text-align:left">
          <div style="font-size:13px;font-weight:bold;color:#FFE66D">All Chapters (Mixed)</div>
          <div style="font-size:10px;color:#555;margin-top:2px">Random mix from all units</div>
        </div>
        <span style="margin-left:auto;color:#FFE66D;font-size:14px">→</span>
      </button>
      ${(t.units||[]).map((e,n)=>`
      <button onclick="document.getElementById('chapter-picker-overlay').remove();generateFlashcards('`+E(e.name)+`')" style="display:flex;align-items:center;gap:12px;width:100%;background:#0f0f18;border:1px solid #${[`FF6B35`,`4ECDC4`,`FFE66D`,`06D6A0`][n%4]}22;border-radius:12px;padding:14px 16px;cursor:pointer;font-family:inherit;margin-bottom:8px;transition:all 0.2s" onmouseover="this.style.borderColor='#${[`FF6B35`,`4ECDC4`,`FFE66D`,`06D6A0`][n%4]}66'" onmouseout="this.style.borderColor='#${[`FF6B35`,`4ECDC4`,`FFE66D`,`06D6A0`][n%4]}22'">
        <span style="font-size:20px">${t.icon}</span>
        <div style="text-align:left;flex:1;min-width:0">
          <div style="font-size:12px;font-weight:bold;color:#ccc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Chapter ${n+1}: `+E(e.name)+`</div>
          <div style="font-size:10px;color:#555;margin-top:2px">`+(e.topics||[]).slice(0,2).map(e=>E(e)).join(` · `)+`</div>
        </div>
        <span style="color:#555;font-size:12px;flex-shrink:0">→</span>
      </button>`).join(``)}
    </div>`,n.addEventListener(`click`,e=>{e.target===n&&n.remove()}),document.body.appendChild(n)}async function Ai(e){let t=B.activeSub||document.getElementById(`flash-sub-select`)?.value||``;if(!t){w(`Please select a subject first`,`alarm`);return}if(!await Q()&&Object.values(wi).reduce((e,t)=>e+(t||[]).length,0)>=50){w(`⭐ Free limit reached (50 cards). Upgrade to Pro for unlimited flashcards!`,`alarm`),bc();return}let n=v().find(e=>e.id===t)?.name||t,r=e?e+` (`+n+`)`:n;B.generating=!0,B.activeSub=t,B.mode=`deck`,Y(),w(`Generating flashcards for `+r+`…`,`info`);let i=[`key definitions`,`important formulas`,`core concepts`,`exam traps`,`theory vs application`,`worked examples`],a=i[Math.floor(Math.random()*i.length)],s=await Zc(`Create `+(await Q()?20:12)+` unique flashcards for `+r+` covering `+a+` for university exam revision. Format as JSON array: [{"front":"term or question","back":"definition or answer"}]. Return ONLY the raw JSON array, no markdown, no backticks.`,!0);try{let i=s.match(/\[[\s\S]*\]/),a=i?JSON.parse(i[0]):null;if(!a)throw Error(`fail`);wi[t]=a,B.current=0,B.flipped=!1,Ti(),await Q()&&(o.flashLog.unshift({id:Date.now(),subject:t,subjectName:n,chapter:e||`All Chapters`,cards:a.length,date:new Date().toISOString()}),vi()),w(a.length+` fresh cards generated for `+r+`!`,`success`),X()}catch{w(`Could not generate flashcards`,`alarm`)}B.generating=!1,Y()}function ji(){B.activeSub&&confirm(`Clear all cards for this subject?`)&&(delete wi[B.activeSub],Ti(),B.current=0,B.flipped=!1,Y())}function Mi(){B.flipped=!B.flipped,Y()}function Ni(){let e=Ei();B.current=(B.current+1)%e.length,B.flipped=!1,Y()}function Pi(){let e=Ei();B.current=(B.current-1+e.length)%e.length,B.flipped=!1,Y()}function Fi(){let e=Ei();e.splice(B.current,1),wi[B.activeSub]=e,Ti(),B.current=Math.min(B.current,e.length-1),B.flipped=!1,Y()}function Ii(){let e=v(),t=`<style>
.fc{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:900px;margin:0 auto}
.fc *{box-sizing:border-box}
.fc-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.fc-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.fc-h2{font-size:13px;color:var(--mute);margin-top:6px}
.fc-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:10px 16px;border-radius:12px;font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer;transition:.2s}
.fc-btn:hover{border-color:var(--acc);transform:translateY(-1px)}
.fc-btn.p{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088}
.fc-btn.d:hover{color:#ff5c5c;border-color:#ff5c5c66;background:#ff5c5c14}
.fc-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.fc-sub{--c:#7C6CF0;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:18px;padding:16px;cursor:pointer;transition:transform .2s,border-color .2s,box-shadow .2s;animation:fcIn .35s ease both}
.fc-sub:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--c) 60%,var(--line));box-shadow:0 14px 30px -14px color-mix(in srgb,var(--c) 60%,transparent)}
@keyframes fcIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.fc-sub-top{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.fc-ic{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px;background:color-mix(in srgb,var(--c) 16%,transparent);flex-shrink:0}
.fc-sub b{display:block;font-size:14px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc-sub span{font-size:11.5px;color:var(--mute)}
.fc-cnt{margin-left:auto;font-size:22px;font-weight:800;color:var(--c);letter-spacing:-1px}
.fc-bar{height:5px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.fc-bar i{display:block;height:100%;border-radius:99px;background:var(--c);transition:width .5s}
.fc-bar.big{height:6px;margin-bottom:18px}
.fc-bar.big i{background:linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,transparent),var(--c))}
.fc-bar-t{display:flex;justify-content:space-between;font-size:11.5px;color:var(--mute);margin-bottom:8px;font-weight:600}
.fc-bar-t b{color:var(--txt)}
.fc-back{display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}
.fc-back .n{flex:1;min-width:120px}
.fc-back .n b{display:block;font-size:17px;color:var(--txt);font-weight:800}
.fc-back .n span{font-size:11.5px;color:var(--mute)}
.fc-card{--c:#FFE66D;position:relative;min-height:280px;display:flex;align-items:center;justify-content:center;text-align:center;padding:36px 28px;border-radius:24px;cursor:pointer;margin-bottom:18px;
  border:1.5px solid color-mix(in srgb,var(--c) 45%,var(--line));
  background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 14%,transparent),transparent 70%),var(--glass-bg,var(--surf));
  box-shadow:0 20px 40px -24px color-mix(in srgb,var(--c) 50%,transparent);animation:fcFlip .35s ease both;transition:border-color .3s}
.fc-card.a{--c:#06D6A0}
@keyframes fcFlip{from{opacity:.4;transform:rotateX(-14deg) scale(.97)}to{opacity:1;transform:none}}
.fc-tag{position:absolute;top:16px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:800;letter-spacing:2px;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);padding:4px 12px;border-radius:99px;white-space:nowrap}
.fc-txt{font-size:20px;line-height:1.65;color:var(--txt);font-weight:600;margin-top:14px}
.fc-nav{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.fc-nav .fc-btn{padding:12px 22px;font-size:13.5px}
.fc-hint{text-align:center;margin-top:14px;font-size:11px;color:var(--mute)}
.fc-empty{text-align:center;padding:52px 16px;border:1.5px dashed var(--line);border-radius:20px}
.fc-empty .e{font-size:50px;margin-bottom:10px}
.fc-empty b{display:block;font-size:16px;color:var(--txt);margin-bottom:6px}
.fc-empty p{font-size:12.5px;color:var(--mute);margin:0 0 18px}
.fc-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:22px}
.fc-stat{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:16px;padding:14px;text-align:center}
.fc-stat b{display:block;font-size:24px;font-weight:800;letter-spacing:-.5px}
.fc-stat span{font-size:10.5px;color:var(--mute);letter-spacing:.5px}
.fc-grp{font-size:11px;font-weight:800;color:var(--acc);letter-spacing:1.4px;text-transform:uppercase;margin:0 0 10px 2px}
.fc-log{display:flex;align-items:center;gap:13px;padding:13px 15px;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:16px;margin-bottom:8px}
.fc-log-ic{width:46px;height:46px;border-radius:13px;background:color-mix(in srgb,var(--acc) 14%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;font-size:14px}
.fc-log-ic small{font-size:9.5px;color:var(--acc);font-weight:800}
.fc-log b{display:block;font-size:13.5px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fc-log span{font-size:11.5px;color:var(--mute)}
@media(max-width:520px){.fc-txt{font-size:17px}.fc-card{min-height:240px;padding:34px 18px}}
</style>`;if(B.showHistory){let e={};return o.flashLog.forEach(t=>{let n=t.subjectName||t.subject||`Unknown`;e[n]||(e[n]={subject:n,entries:[]}),e[n].entries.push(t)}),`${t}<div class="fc fade-in">
      <div class="fc-head">
        <div style="display:flex;align-items:center;gap:12px">
          <button class="fc-btn" onclick="flashState.showHistory=false;render()">← Back</button>
          <div class="fc-h1" style="font-size:22px">📋 Flashcard Logs</div>
        </div>
        ${o.flashLog.length>0?`<button class="fc-btn d" onclick="clearFlashLog()">🗑️ Clear</button>`:``}
      </div>
      ${o.flashLog.length===0?`<div class="fc-empty"><div class="e">🃏</div><b>No flashcard logs yet</b><p>Generate flashcards and your sessions will appear here</p></div>`:`
      <div class="fc-stats">
        <div class="fc-stat"><b style="color:#FFE66D">${o.flashLog.length}</b><span>SESSIONS</span></div>
        <div class="fc-stat"><b style="color:#06D6A0">${o.flashLog.reduce((e,t)=>e+(t.cards||0),0)}</b><span>TOTAL CARDS</span></div>
        <div class="fc-stat"><b style="color:#A78BFA">${Object.keys(e).length}</b><span>SUBJECTS</span></div>
      </div>
      ${Object.values(e).map(e=>`
        <div style="margin-bottom:20px">
          <div class="fc-grp">${E(e.subject)}</div>
          ${e.entries.map(e=>`
            <div class="fc-log">
              <div class="fc-log-ic">🃏<small>${e.cards}</small></div>
              <div style="flex:1;min-width:0">
                <b>${E(e.chapter)}</b>
                <span>${e.cards} cards · ${new Date(e.date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`})} · ${new Date(e.date).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})}</span>
              </div>
              <button class="fc-btn p" style="padding:8px 14px;font-size:12px" onclick="flashSelectSubject('${e.subject}');flashState.showHistory=false;">Study →</button>
            </div>`).join(``)}
        </div>`).join(``)}
      `}
    </div>`}if(B.mode===`select`||!B.activeSub)return`${t}<div class="fc fade-in">
      <div class="fc-head">
        <div>
          <div class="fc-h1">🃏 Flashcards</div>
          <div class="fc-h2">Pick a subject to review or generate AI cards.</div>
        </div>
        ${o._proStatusCache?`<button class="fc-btn" onclick="flashState.showHistory=true;render()">📋 Logs (${o.flashLog.length})</button>`:``}
      </div>
      <div class="fc-grid">
        ${e.map((e,t)=>{let n=(wi[e.id]||[]).length;return`<div class="fc-sub" style="--c:${e.color};animation-delay:${Math.min(t,12)*.04}s" onclick="flashSelectSubject('${e.id}')">
            <div class="fc-sub-top">
              <div class="fc-ic">${e.icon}</div>
              <div style="min-width:0;flex:1"><b>${E(e.name)}</b><span>${n>0?n+` cards`:`No cards yet`}</span></div>
              ${n>0?`<div class="fc-cnt">${n}</div>`:``}
            </div>
            <div class="fc-bar"><i style="width:${n>0?Math.min(100,n*8):0}%"></i></div>
          </div>`}).join(``)}
      </div>
    </div>`;let n=e.find(e=>e.id===B.activeSub),r=Ei(),i=r[B.current],a=r.length?Math.round((B.current+1)/r.length*100):0,s=n?.color||`#FFE66D`;return`${t}<div class="fc fade-in" style="--c:${s}">
    <div class="fc-back">
      <button class="fc-btn" onclick="flashBack()">← All</button>
      <div class="fc-ic" style="--c:${s}">${n?.icon||`🃏`}</div>
      <div class="n"><b>${E(n?.name||``)}</b><span>${r.length} cards total</span></div>
      <button class="fc-btn p" onclick="openChapterPicker()" ${B.generating?`disabled`:``}>${B.generating?`⏳ Generating…`:`✨ Choose Chapter`}</button>
      ${r.length>0?`<button class="fc-btn d" onclick="clearSubjectDeck()">🗑️ Clear</button>`:``}
    </div>

    ${r.length===0?`
      <div class="fc-empty">
        <div class="e">🃏</div>
        <b>No cards for ${E(n?.name||``)} yet</b>
        <p>Generate 12 AI flashcards instantly — all chapters or chapter-wise</p>
        <button class="fc-btn p" onclick="openChapterPicker()" ${B.generating?`disabled`:``} style="padding:12px 24px;font-size:13.5px">${B.generating?`⏳ Generating…`:`✨ Choose Chapter to Generate`}</button>
      </div>`:`
      <div class="fc-bar-t"><span>Card <b>${B.current+1}</b> / ${r.length}</span><span>${a}% through deck</span></div>
      <div class="fc-bar big" style="--c:${s}"><i style="width:${a}%"></i></div>
      <div class="fc-card ${B.flipped?`a`:``}" style="${B.flipped?`--c:`+s:``}" onclick="flipCard()">
        <div class="fc-tag">${B.flipped?`✅ ANSWER`:`❓ QUESTION · TAP TO FLIP`}</div>
        <div class="fc-txt">${E(i?B.flipped?i.back:i.front:``)}</div>
      </div>
      <div class="fc-nav">
        <button class="fc-btn" onclick="prevCard()">← Prev</button>
        <button class="fc-btn d" onclick="deleteFlashcard()" title="Delete card">🗑️</button>
        <button class="fc-btn p" onclick="nextCard()">Next →</button>
      </div>
      <div class="fc-hint">Tap the card to flip · delete removes this card</div>
    `}
  </div>`}typeof window<`u`&&Object.assign(window,{clearSubjectDeck:ji,deleteFlashcard:Fi,flashBack:Oi,flashDecks:wi,flashSelectSubject:Di,flashState:B,flipCard:Mi,generateFlashcards:Ai,getActiveDeck:Ei,nextCard:Ni,openChapterPicker:ki,prevCard:Pi,renderFlashcards:Ii,saveFlashDecks:Ti});async function Li(){let e=zn(),t=Bn(),n=v(),r={};n.forEach(e=>{r[e.id]=0}),Object.values(u.studyLog).forEach(e=>{e.subject&&r[e.subject]!==void 0&&(r[e.subject]+=e.hours||0)});let i=Math.max(...Object.values(r),1),a=(()=>{let e=[];for(let t=29;t>=0;t--){let n=new Date;n.setDate(n.getDate()-t);let r=n.toISOString().split(`T`)[0],i=u.studyLog[r]?.hours||0,a=Math.min(1,i/4),o=r===T();e.push(`<div class="an-cell ${i>0?`on`:``} ${o?`now`:``}" title="${r}: ${i}h studied" style="${i>0?`background:rgba(255,230,109,${.25+a*.75})`:``}">${i>0?i+`h`:n.getDate()}</div>`)}return e.join(``)})(),s=await Q(),c=`<span class="an-pro">PRO</span>`,l=``;if(s){let e=Object.entries(u.studyLog).sort((e,t)=>e[0].localeCompare(t[0])),r=[{label:`This week`,h:0},{label:`Last week`,h:0},{label:`2 weeks ago`,h:0},{label:`3 weeks ago`,h:0}],i=new Date;e.forEach(([e,t])=>{let n=new Date(e),a=Math.floor((i-n)/864e5),o=Math.floor(a/7);o>=0&&o<4&&(r[o].h+=t.hours||0)});let a=Math.max(...r.map(e=>e.h),1),s=`
    <div class="an-card">
      <div class="an-ch"><div class="an-lbl">📅 WEEKLY REPORT</div>${c}</div>
      <div class="an-bars">
        ${r.slice().reverse().map(e=>{let t=Math.round(e.h/a*100);return`<div class="an-bcol">
            <div class="an-bv">${Math.round(e.h*10)/10}h</div>
            <div class="an-btrack"><i style="height:${Math.max(t,4)}%"></i></div>
            <div class="an-bl">${e.label}</div>
          </div>`}).join(``)}
      </div>
    </div>`,d=[{days:3,icon:`🌱`,label:`Getting Started`,color:`#06D6A0`},{days:7,icon:`🔥`,label:`One Week Warrior`,color:`#FF6B35`},{days:14,icon:`⚡`,label:`Fortnight Focus`,color:`#FFE66D`},{days:30,icon:`🏆`,label:`Monthly Master`,color:`#C77DFF`},{days:60,icon:`👑`,label:`Study King`,color:`#4ECDC4`}],f=d.filter(e=>t>=e.days),p=d.find(e=>t<e.days),m=`
    <div class="an-card">
      <div class="an-ch"><div class="an-lbl">🏅 STREAK AWARDS</div>${c}</div>
      ${f.length===0?`<div class="an-muted" style="text-align:center;padding:12px 0">Keep studying! First award at a 3-day streak 🌱</div>`:`<div class="an-awards">${f.map(e=>`<div class="an-award" style="--c:${e.color}">
            <span style="font-size:22px">${e.icon}</span>
            <div><b>${e.label}</b><span>${e.days}+ day streak</span></div>
          </div>`).join(``)}</div>`}
      ${p?`<div class="an-muted" style="margin-top:12px">Next: ${p.icon} ${p.label} at ${p.days} days — <b style="color:var(--txt)">${p.days-t}</b> to go</div>`:``}
    </div>`,h=Qr(o.quizLog).filter(e=>e.status!==`Not enough data`),g=n.map(e=>{let t=h.filter(t=>t.subjectId===e.id),n=t.reduce((e,t)=>e+t.answers,0);return{s:e,mastery:n?Math.round(t.reduce((e,t)=>e+t.mastery*t.answers,0)/n):null,covered:I(e.id)}}).sort((e,t)=>(e.mastery??101)-(t.mastery??101)),_=e=>e===null?`var(--mute)`:e<45?`#FF6B35`:e<70?`#FFB700`:`#06D6A0`,v=h.filter(e=>e.status!==`Strong`&&n.some(t=>t.id===e.subjectId)).slice(0,3),y=Qr(o.quizLog),ee=(e,t)=>o.quizLog.filter(t=>t.subject===e).flatMap(e=>e.questions||[]).filter(e=>!e.correct&&String(e.topic||``).trim().toLowerCase()===t.toLowerCase()).slice(0,3),b=e=>y.filter(t=>t.subjectId===e).map(t=>`<div style="margin:10px 0 0 10px"><div class="an-row-h"><span>${E(t.topic)}</span><b style="color:${t.status===`Not enough data`?`var(--mute)`:_(t.mastery)}">${t.status===`Not enough data`?t.status:t.status+` `+t.mastery+`%`}</b></div><div class="an-muted">${E(t.why)}. ${E(t.action)}.</div>${ee(e,t.topic).map(e=>`<div class="an-muted" style="margin-top:6px">✗ ${E(e.q)}<br>Correct: ${E(e.options?.[e.answer]??``)}${e.difficulty?` · ${E(e.difficulty)}`:``}</div>`).join(``)}</div>`).join(``)||`<div class="an-muted" style="margin-top:8px">No practice recorded for this subject yet.</div>`;l=`<div class="an-two">${s}${m}</div>${`
    <div class="an-card">
      <div class="an-ch"><div class="an-lbl">🔍 SUBJECT MASTERY · WEAKEST FIRST</div>${c}</div>
      <div class="an-muted" style="margin-bottom:10px">Tap a subject to see what is weakening it.</div>
      ${g.map(e=>`<details class="an-row" style="--c:${_(e.mastery)}"><summary style="cursor:pointer;list-style:none"><div class="an-row-h"><span>${e.s.icon} ${E(e.s.name)} ▾</span><b>${e.mastery===null?`Not enough practice`:e.mastery+`%`}</b></div><div class="an-bar"><i style="width:${e.mastery??0}%"></i></div><div class="an-muted">Syllabus covered: ${e.covered}%</div></summary>${b(e.s.id)}</details>`).join(``)}
      ${v.length?`<div class="an-lbl" style="margin:16px 0 8px">WORK ON NEXT</div>${v.map(e=>`<div class="an-eff"><span>${E(e.topic)}<div class="an-muted">${E(e.why)}. ${E(e.action)}.</div></span><b style="color:${_(e.mastery)}">${e.status}</b></div>`).join(``)}`:``}
    </div>`}`}let d=s?``:`
  <div class="an-lock" onclick="openProModal()">
    <div style="font-size:34px">📊</div>
    <div style="flex:1;min-width:0">
      <b>Advanced Analytics</b>
      <span>Weekly reports · Streak awards · Subject mastery · Topics to work on</span>
    </div>
    <div class="an-up">Upgrade ⭐</div>
  </div>`,f=Math.round(e/Math.max(Object.keys(u.studyLog).length,1)*10)/10;return`<style>
.an{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:1000px;margin:0 auto}
.an *{box-sizing:border-box}
.an-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.an-h2{font-size:13px;color:var(--mute);margin:6px 0 18px}
.an-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
@media(max-width:560px){.an-stats{gap:8px}}
.an-stat{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:18px;padding:16px;position:relative;overflow:hidden}
.an-stat:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--c) 18%,transparent),transparent 60%)}
.an-stat>*{position:relative}
.an-stat .ic{font-size:22px}
.an-stat b{display:block;font-size:26px;font-weight:800;letter-spacing:-1px;color:var(--c);margin:6px 0 2px;line-height:1}
.an-stat span{font-size:10.5px;color:var(--mute);letter-spacing:.6px;font-weight:600}
.an-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:14px}
.an-ch{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px;flex-wrap:wrap}
.an-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute)}
.an-pro{font-size:9px;font-weight:800;background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-radius:99px;padding:3px 10px}
.an-muted{font-size:12px;color:var(--mute)}
.an-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:760px){.an-two{grid-template-columns:1fr;gap:0}}
.an-two .an-card{margin-bottom:14px}
.an-bars{display:flex;align-items:flex-end;gap:12px;height:130px}
.an-bcol{flex:1;height:100%;display:flex;flex-direction:column;align-items:center;gap:6px}
.an-bv{font-size:11px;font-weight:800;color:var(--acc)}
.an-btrack{flex:1;width:100%;border-radius:10px;background:color-mix(in srgb,var(--txt) 7%,transparent);display:flex;align-items:flex-end;overflow:hidden}
.an-btrack i{display:block;width:100%;border-radius:10px;background:linear-gradient(0deg,#FF6B35,#FFE66D);transition:height .6s}
.an-bl{font-size:9.5px;color:var(--mute);text-align:center;font-weight:600}
.an-awards{display:flex;flex-wrap:wrap;gap:8px}
.an-award{display:flex;align-items:center;gap:10px;padding:9px 13px;border-radius:14px;border:1px solid color-mix(in srgb,var(--c) 35%,var(--line));background:color-mix(in srgb,var(--c) 10%,transparent)}
.an-award b{display:block;font-size:12px;color:var(--c)}
.an-award span{font-size:10px;color:var(--mute)}
.an-ins{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.an-in{--c:#06D6A0;text-align:center;padding:14px;border-radius:16px;border:1px solid color-mix(in srgb,var(--c) 30%,var(--line));background:color-mix(in srgb,var(--c) 8%,transparent)}
.an-in .ic{font-size:24px;display:block}
.an-in em{display:block;font-style:normal;font-size:11.5px;font-weight:800;color:var(--c);margin-top:5px}
.an-in small{display:block;font-size:11px;color:var(--mute);margin:2px 0 4px}
.an-in b{font-size:22px;font-weight:800;color:var(--c);letter-spacing:-.5px}
.an-eff{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;padding:7px 0;border-bottom:1px solid var(--line);color:var(--text-3,#aaa)}
.an-eff:last-child{border:none}
.an-eff b{font-family:'JetBrains Mono',monospace}
.an-lock{display:flex;align-items:center;gap:14px;padding:18px 20px;margin-bottom:14px;border-radius:20px;cursor:pointer;border:1px solid color-mix(in srgb,var(--acc) 35%,var(--line));background:radial-gradient(circle at 0% 0%,color-mix(in srgb,var(--acc) 14%,transparent),transparent 60%),var(--glass-bg,var(--surf));transition:.2s}
.an-lock:hover{transform:translateY(-2px)}
.an-lock b{display:block;font-size:14px;color:var(--acc);margin-bottom:3px}
.an-lock span{font-size:11.5px;color:var(--mute);line-height:1.6}
.an-up{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-radius:11px;padding:8px 15px;font-size:12px;font-weight:800;flex-shrink:0;box-shadow:0 6px 16px -6px #FFB70088}
.an-row{margin-bottom:14px}
.an-row:last-child{margin:0}
.an-row-h{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:7px;color:var(--text-2,#ccc);font-weight:600}
.an-row-h b{color:var(--c);font-weight:800}
.an-bar{height:7px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.an-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,transparent),var(--c));transition:width .8s}
.an-grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:760px){.an-grid2{grid-template-columns:1fr;gap:0}}
.an-heat{display:grid;grid-template-columns:repeat(10,1fr);gap:5px}
@media(max-width:480px){.an-heat{grid-template-columns:repeat(6,1fr)}}
.an-cell{aspect-ratio:1;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--text-7,#666);background:color-mix(in srgb,var(--txt) 6%,transparent);border:1px solid transparent}
.an-cell.on{color:#1a1200}
.an-cell.now{border-color:var(--acc)}
</style><div class="an fade-in">
    <div class="an-h1">📈 Study Analytics</div>
    <div class="an-h2">Hours, streaks and progress across your subjects.</div>

    <div class="an-stats">
      ${[[`⏱️`,e+`h`,`TOTAL HOURS`,`#FFE66D`],[`🔥`,t+` days`,`CURRENT STREAK`,`#FF6B35`],[`📊`,f+`h`,`DAILY AVG`,`#06D6A0`]].map(([e,t,n,r])=>`
      <div class="an-stat" style="--c:${r}"><span class="ic">${e}</span><b>${t}</b><span>${n}</span></div>`).join(``)}
    </div>

    ${l}
    ${d}

    <div class="an-grid2">
      <div class="an-card">
        <div class="an-lbl" style="margin-bottom:14px">HOURS PER SUBJECT</div>
        ${n.map(e=>{let t=r[e.id]||0,n=Math.round(t/i*100);return`<div class="an-row" style="--c:${e.color}">
            <div class="an-row-h"><span>${e.icon} ${E(e.name)}</span><b>${Math.round(t*10)/10}h</b></div>
            <div class="an-bar"><i style="width:${n}%"></i></div>
          </div>`}).join(``)}
      </div>
      <div class="an-card">
        <div class="an-lbl" style="margin-bottom:14px">OVERALL PROGRESS</div>
        ${n.map(e=>{let t=I(e.id);return`<div class="an-row" style="--c:${e.color}">
            <div class="an-row-h"><span>${e.icon} ${E(e.name)}</span><b>${t}%</b></div>
            <div class="an-bar"><i style="width:${t}%"></i></div>
          </div>`}).join(``)}
      </div>
    </div>

    <div class="an-card">
      <div class="an-ch"><div class="an-lbl" style="margin:0">LAST 30 DAYS</div><div class="an-muted">Each cell = 1 day · colour = hours studied</div></div>
      <div class="an-heat">${a}</div>
    </div>
  </div>`}typeof window<`u`&&Object.assign(window,{renderAnalytics:Li});var V={};o.aiTyping=!1;function Ri(){return y.activeCourse===`neet`?[{icon:`🧬`,label:`Cell Biology`,prompt:`Explain the cell cycle, mitosis vs meiosis with key NCERT points`},{icon:`🫀`,label:`Human Physiology`,prompt:`Explain the cardiac cycle and blood pressure regulation for NEET`},{icon:`⚛️`,label:`Physical Chemistry`,prompt:`Explain chemical equilibrium, Le Chatelier's principle with examples`},{icon:`🌿`,label:`Plant Kingdom`,prompt:`Compare Bryophyta, Pteridophyta, Gymnosperms and Angiosperms`},{icon:`🔬`,label:`Genetics`,prompt:`Explain Mendel's laws, codominance and sex-linked inheritance`},{icon:`💊`,label:`Biomolecules`,prompt:`List key enzymes, cofactors and metabolic pathways for NEET`},{icon:`🌡️`,label:`Thermodynamics`,prompt:`Explain Hess's law, enthalpy and entropy with numerical examples`},{icon:`⚡`,label:`Revision Plan`,prompt:`Create a 3-hour NEET revision plan covering Biology, Physics and Chemistry`}]:y.activeCourse===`jee`?[{icon:`⚛️`,label:`Mechanics`,prompt:`Explain Newton's laws, circular motion and work-energy theorem for JEE`},{icon:`🔌`,label:`Electrostatics`,prompt:`Explain Coulomb's law, Gauss's theorem and capacitors for JEE`},{icon:`📐`,label:`Calculus`,prompt:`Explain differentiation and integration techniques for JEE Mains`},{icon:`🧪`,label:`Organic Chemistry`,prompt:`Explain reaction mechanisms: SN1, SN2, addition and elimination`},{icon:`📊`,label:`Probability`,prompt:`Explain probability, Bayes theorem and binomial distribution for JEE`},{icon:`🌊`,label:`Waves & Optics`,prompt:`Explain interference, diffraction and polarization of light for JEE`},{icon:`⚗️`,label:`Equilibrium`,prompt:`Explain chemical equilibrium, Kp, Kc and Le Chatelier's principle`},{icon:`⚡`,label:`Revision Plan`,prompt:`Create a 3-hour JEE revision plan focusing on weak topics`}]:y.activeCourse===`cbse10`?[{icon:`📐`,label:`Quadratics`,prompt:`Explain quadratic equations — factorisation, formula method, discriminant with examples for CBSE Class 10`},{icon:`🔬`,label:`Chemical Reactions`,prompt:`List and explain the 5 types of chemical reactions for CBSE Class 10 Science`},{icon:`💡`,label:`Electricity`,prompt:`Explain Ohm's Law, series and parallel circuits with formulas for CBSE Class 10`},{icon:`🌍`,label:`Nationalism`,prompt:`Summarise the rise of nationalism in Europe for CBSE Class 10 History`},{icon:`🧬`,label:`Heredity`,prompt:`Explain Mendel's laws of inheritance and sex determination for CBSE Class 10 Biology`},{icon:`📖`,label:`English Writing`,prompt:`Explain formal letter writing format for CBSE Class 10 with a sample complaint letter`},{icon:`📊`,label:`Statistics`,prompt:`Explain mean, median and mode from grouped data with examples for CBSE Class 10`},{icon:`⚡`,label:`Revision Plan`,prompt:`Create a 3-hour CBSE Class 10 revision plan for board exam preparation`}]:y.activeCourse===`cbse12`?[{icon:`📐`,label:`Integration`,prompt:`Explain integration by parts and substitution method with solved examples for CBSE Class 12`},{icon:`⚛️`,label:`Semiconductors`,prompt:`Explain p-n junction diode, transistor as amplifier and logic gates for CBSE Class 12 Physics`},{icon:`🧪`,label:`Organic Chemistry`,prompt:`Explain reaction mechanisms of alcohols, phenols and aldehydes for CBSE Class 12 Chemistry`},{icon:`🧬`,label:`Molecular Biology`,prompt:`Explain DNA replication, transcription and translation for CBSE Class 12 Biology`},{icon:`📊`,label:`Macroeconomics`,prompt:`Explain national income accounting — methods and concepts for CBSE Class 12 Economics`},{icon:`📖`,label:`English Literature`,prompt:`Summarise the themes and character analysis of 'Deep Water' and 'The Rattrap' for CBSE Class 12`},{icon:`🔢`,label:`Probability`,prompt:`Explain Bayes' theorem and binomial distribution with examples for CBSE Class 12 Maths`},{icon:`⚡`,label:`Revision Plan`,prompt:`Create a 3-hour CBSE Class 12 board exam revision plan covering key chapters`}]:y.activeCourse===`nfsu1`?[{icon:`⚖️`,label:`Legal Methods`,prompt:`Explain sources of law, precedent and statutory interpretation for Legal Methods`},{icon:`🤕`,label:`Law of Tort`,prompt:`Explain negligence, strict liability and general defenses in Law of Tort`},{icon:`🛒`,label:`Consumer Protection`,prompt:`Explain key provisions of the Consumer Protection Act with recent case examples`},{icon:`📖`,label:`Law & Literature`,prompt:`Explain the interdisciplinary approach of Law and Literature with examples`},{icon:`💻`,label:`Computer Organization`,prompt:`Explain computer organization basics: CPU, memory hierarchy, embedded systems`},{icon:`🧮`,label:`C Programming`,prompt:`Explain pointers, arrays and structures in C with code examples`},{icon:`📊`,label:`Discrete Maths`,prompt:`Explain set theory, relations and graph theory basics for Discrete Mathematics`},{icon:`📰`,label:`Legal News`,prompt:`Summarise the most important recent Indian legal news relevant to a first-year law student`}]:y.activeCourse===`nfsu3`?[{icon:`⚖️`,label:`IPC → BNS`,prompt:`Explain the key sections of Law of Crimes I (IPC) and their corresponding Bharatiya Nyaya Sanhita (BNS) sections`},{icon:`🏛️`,label:`Article 14`,prompt:`Explain Article 14 — Right to Equality, Rule of Law and Doctrine of Reasonable Classification with case law`},{icon:`📜`,label:`Offer & Acceptance`,prompt:`Explain offer, acceptance and revocation in Law of Contract I with landmark case laws`},{icon:`👨‍👩‍👧`,label:`Family Law I`,prompt:`Explain the essentials of a valid Hindu marriage and grounds for divorce under Family Law I`},{icon:`🌐`,label:`Web Programming`,prompt:`Explain how to connect PHP with MySQL and perform CRUD operations`},{icon:`🖥️`,label:`OS Concepts`,prompt:`Explain process scheduling algorithms and memory management in Operating Systems`},{icon:`📘`,label:`Latest Bare Act`,prompt:`What are the latest bare act changes I should know for Law of Crimes I, Constitutional Law and Contract Law this semester?`},{icon:`📰`,label:`Legal News`,prompt:`Summarise this week's most important Indian legal news relevant to a Sem III B.Sc. LL.B. student`}]:y.activeCourse===`nfsu`?[{icon:`⌨️`,label:`Virtual Functions`,prompt:`Explain virtual functions and polymorphism in C++ with examples`},{icon:`🗄️`,label:`Normalization`,prompt:`Explain database normalization 1NF to BCNF with examples`},{icon:`✍️`,label:`Legal Language`,prompt:`Explain common legal maxims like factum valet, mens rea, actus reus and ubi jus ibi remedium`},{icon:`📊`,label:`SQL Joins`,prompt:`Explain all types of SQL JOINs with syntax and examples`},{icon:`⚖️`,label:`Law & Society`,prompt:`Explain Durkheim, Weber and Maine's theories on law and society`},{icon:`📖`,label:`Jurisprudence`,prompt:`Explain Hohfeld's analysis of rights and duties, and the schools of jurisprudence`},{icon:`📐`,label:`Stats Formulas`,prompt:`List all key Statistics formulas for mean, SD, correlation and regression`},{icon:`📘`,label:`Bare Act & News`,prompt:`What are the latest bare act amendments and recent legal news relevant to a Sem II B.Sc. LL.B. student?`}]:[{icon:`⌨️`,label:`Virtual Functions`,prompt:`Explain virtual functions and polymorphism in C++ with examples`},{icon:`🗄️`,label:`Normalization`,prompt:`Explain database normalization 1NF to BCNF with examples`},{icon:`⚖️`,label:`Legal Maxims`,prompt:`List 10 important Latin legal maxims with meanings for exam`},{icon:`📊`,label:`SQL Joins`,prompt:`Explain all types of SQL JOINs with syntax and examples`},{icon:`📖`,label:`Jurisprudence`,prompt:`Explain Hohfeld's analysis of rights and duties`},{icon:`📐`,label:`Stats Formulas`,prompt:`List all key Statistics formulas for mean, SD, correlation and regression`},{icon:`🧮`,label:`PL/SQL Basics`,prompt:`Explain PL/SQL block structure, cursors and triggers with examples`},{icon:`⚡`,label:`Revision Plan`,prompt:`Create a 3-hour power revision plan for my upcoming exams`}]}function zi(){return y.activeCourse===`neet`?[{icon:`🧬`,title:`Biology (NCERT)`,desc:`Cell biology, genetics, ecology, human physiology`},{icon:`⚛️`,title:`Physics`,desc:`Mechanics, electrostatics, optics, modern physics`},{icon:`🧪`,title:`Chemistry`,desc:`Organic, inorganic and physical chemistry`},{icon:`🔬`,title:`Zoology & Botany`,desc:`Plant kingdom, animal kingdom, reproduction`}]:y.activeCourse===`jee`?[{icon:`⚛️`,title:`Physics`,desc:`Mechanics, electrostatics, thermodynamics, optics`},{icon:`🧮`,title:`Mathematics`,desc:`Calculus, algebra, coordinate geometry, probability`},{icon:`🧪`,title:`Chemistry`,desc:`Organic reactions, physical chemistry, periodic table`},{icon:`📐`,title:`Problem Solving`,desc:`JEE Mains & Advanced problem strategies`}]:y.activeCourse===`cbse10`?[{icon:`📐`,title:`Mathematics`,desc:`Algebra, geometry, trigonometry, statistics`},{icon:`🔬`,title:`Science`,desc:`Physics, Chemistry, Biology — NCERT based`},{icon:`🌍`,title:`Social Science`,desc:`History, Geography, Civics, Economics`},{icon:`📖`,title:`English & Hindi`,desc:`Literature, grammar, writing skills`}]:y.activeCourse===`cbse12`?[{icon:`📐`,title:`Mathematics`,desc:`Calculus, algebra, vectors, probability`},{icon:`⚛️`,title:`Physics & Chemistry`,desc:`Modern physics, organic chemistry, electrochemistry`},{icon:`🧬`,title:`Biology / Economics`,desc:`Genetics, ecology, macroeconomics, money & banking`},{icon:`📖`,title:`English Literature`,desc:`Flamingo, Vistas, writing skills`}]:y.activeCourse===`nfsu1`?[{icon:`⚖️`,title:`Legal Methods & Tort`,desc:`Sources of law, precedent, negligence, strict liability`},{icon:`🛒`,title:`Consumer Protection`,desc:`Consumer Protection Act, unfair trade practices`},{icon:`💻`,title:`Computer & C`,desc:`Computer organization, embedded systems, C programming`},{icon:`📊`,title:`Discrete Maths`,desc:`Set theory, relations, graph theory`}]:y.activeCourse===`nfsu3`?[{icon:`⚖️`,title:`Law of Crimes I`,desc:`IPC → BNS mapping, mens rea, offences against body & property`},{icon:`🏛️`,title:`Constitutional Law I`,desc:`Fundamental Rights, DPSP, writs, PIL`},{icon:`📜`,title:`Contract & Family Law`,desc:`Offer, acceptance, remedies, Hindu marriage & divorce`},{icon:`📘`,title:`Bare Act & Legal News`,desc:`Latest amendments (BNS/BNSS/BSA) and current legal developments`}]:y.activeCourse===`nfsu`?[{icon:`⌨️`,title:`C++ & OOP`,desc:`Virtual functions, inheritance, polymorphism`},{icon:`🗄️`,title:`RDBMS & SQL`,desc:`Joins, normalization, PL/SQL triggers`},{icon:`⚖️`,title:`Legal Language & Law & Society`,desc:`Legal maxims, drafting, sociology of law`},{icon:`📘`,title:`Jurisprudence & Bare Act`,desc:`Schools of jurisprudence, Statistics, latest legal news`}]:[{icon:`⌨️`,title:`C++ & OOP`,desc:`Virtual functions, inheritance, polymorphism`},{icon:`🗄️`,title:`RDBMS & SQL`,desc:`Joins, normalization, PL/SQL triggers`},{icon:`📖`,title:`Law Subjects`,desc:`Jurisprudence, legal maxims, Law & Society`},{icon:`📊`,title:`Statistics`,desc:`Hypothesis testing, correlation, regression`}]}var Bi=[],Vi=[],Hi=`ein_ai_sessions`,Ui=30,H=[];V._aiActiveSession=null;var Wi=!0;function Gi(){return`ein_ai_sessions_`+(y.activeCourse||`default`)}function Ki(){try{H=JSON.parse(localStorage.getItem(Gi())||`[]`)}catch{H=[]}}function qi(){try{localStorage.setItem(Gi(),JSON.stringify(H.slice(0,30)))}catch{}}function Ji(e){let t=String(e??``).replace(/<[^>]+>/g,` `).replace(/\s+/g,` `).trim();if(!t||/^(hi+|hello+|hey+|ok(ay)?|thanks?|thank you|test)\W*$/i.test(t))return``;let n=t,r=t.match(/differences?\s+between\s+(.+?)\s+(?:and|&|vs\.?)\s+(.+?)\s*[?.!]*$/i);if(t=r?r[1]+` vs `+r[2]:t.replace(/^(hi|hello|hey)[,!.\s]+/i,``).replace(/^(please|pls|kindly)\s+/i,``).replace(/^(can|could|would|will)\s+you\s+(please\s+)?/i,``).replace(/^i\s+(want|need|would like|wanna)\s+(you\s+)?(to\s+)?/i,``).replace(/^(explain|describe|define|summari[sz]e|teach me|tell me|give me|show me|list|write|make|create|generate|solve|help me with|help me understand|help me)\s+(me\s+)?(about\s+|on\s+)?(the\s+)?/i,``).replace(/^(what|who|which|when|where|why|how)\s+(is|are|was|were|does|do|did|can|should|would|to)\s+(the\s+|an?\s+)?/i,``).replace(/^(what|how|why)\s+/i,``),t=t.replace(/[\s?!.,;:]+$/,``).trim(),t.length<2&&(t=n),t.length>34){let e=t.slice(0,35),n=-1,r,i=/\s+(?:and|or|with|for|from|that|which|because|including)\s+|[,;:\u2014]|\s-\s/gi;for(;(r=i.exec(e))&&r.index<=34;)r.index>=12&&(n=r.index);n>0?t=t.slice(0,n).trim():(t=t.slice(0,34),t=t.slice(0,Math.max(t.lastIndexOf(` `),12)).trim()+`…`)}let i=new Set([`of`,`and`,`the`,`in`,`on`,`for`,`to`,`a`,`an`,`vs`,`or`,`at`,`by`,`with`,`from`,`about`,`into`]);return t=t.split(` `).map((e,t)=>{if(!e||/[A-Z]/.test(e.slice(1))||/\d/.test(e))return e;let n=e.toLowerCase();return t>0&&i.has(n)?n:n.charAt(0).toUpperCase()+n.slice(1)}).join(` `),t}function Yi(){let e=V.subjectCtx;if(e&&e!==`all`){let t=v().find(t=>t.id===e);if(t)return t.name}return`Untitled topic`}function Xi(e){for(let t of e||[]){if(t.role!==`user`)continue;let e=Ji(t.text);if(e)return e}return Yi()}function Zi(e){return(e.messages||[]).some(e=>e.role===`user`)?Xi(e.messages):Yi()}var Qi=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`;V.subjectCtx=`all`;function $i(){if(!H.length)return`<div class="ai-empty-sess">No conversations yet.<br>Start a new chat!</div>`;let e=new Date;e.setHours(0,0,0,0);let t=new Date(e);t.setDate(e.getDate()-1);let n=new Date(e);n.setDate(e.getDate()-7);let r={Today:[],Yesterday:[],"This week":[],Older:[]};return H.forEach(i=>{let a=new Date(i.ts);a.setHours(0,0,0,0),a>=e?r.Today.push(i):a>=t?r.Yesterday.push(i):a>=n?r[`This week`].push(i):r.Older.push(i)}),Object.entries(r).map(([e,t])=>t.length?`<div class="ai-sidebar-label">`+e+`</div>`+t.map(e=>`<div class="ai-session-item`+(V._aiActiveSession===e.id?` active`:``)+`" onclick="aiLoadSession('`+e.id+`')"><span class="ai-sess-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span><span class="ai-sess-title" title="`+E(Zi(e))+`">`+E(Zi(e))+`</span><span class="ai-sess-time">`+ma(e.ts)+`</span><button class="ai-sess-del" onclick="aiDeleteSession('`+e.id+`',event)" title="Delete">✕</button></div>`).join(``):``).join(``)}function ea(){let e=s.currentUser?.displayName?.split(` `)[0]||`there`,t=zi().map((e,t)=>`<div class="ai-welcome-card" onclick="setWelcomePrompt(`+t+`)"><div class="ai-wc-icon">`+e.icon+`</div><div class="ai-wc-title">`+E(e.title)+`</div><div class="ai-wc-desc">`+E(e.desc)+`</div></div>`).join(``);return`<div class="ai-welcome"><div class="ai-welcome-logo">`+Qi.replace(`width="16" height="16"`,`width="30" height="30"`)+`</div><div><div class="ai-welcome-h">Hello, `+E(e)+`</div><div class="ai-welcome-s">What would you like to study today?</div></div><div class="ai-welcome-grid">`+t+`</div></div>`}function ta(e){V.subjectCtx=e||`all`;let t=document.querySelector(`.ai-sessions-list`);t&&(t.innerHTML=$i())}function na(){$.aiHistory=[],la(),Y()}function ra(e){let t=$.aiHistory[e];if(!t)return;let n=()=>w(`Copied to clipboard`,`success`);try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t.text).then(n,()=>w(`Could not copy`,`alarm`));else{let e=document.createElement(`textarea`);e.value=t.text,document.body.appendChild(e),e.select(),document.execCommand(`copy`),e.remove(),n()}}catch{w(`Could not copy`,`alarm`)}}function ia(e){let t=E(String(e??``)),n=[],r=[];t=t.replace(/```[a-zA-Z0-9+#-]*\n?([\s\S]*?)```/g,(e,t)=>(n.push(`<pre><code>`+t.replace(/\n$/,``)+`</code></pre>`),`\0B`+(n.length-1)+`\0`)),t=t.replace(/`([^`\n]+)`/g,(e,t)=>(r.push(`<code>`+t+`</code>`),`\0C`+(r.length-1)+`\0`)),t=t.replace(/\*\*([^*\n]+?)\*\*/g,`<strong>$1</strong>`).replace(/(^|[^*\w])\*(?=\S)([^*\n]*?\S)\*(?!\*)/g,`$1<em>$2</em>`);let i=[],a=null,o=()=>{a&&=(i.push(`</`+a+`>`),null)};t.split(`
`).forEach(e=>{let t;/^\u0000B\d+\u0000$/.test(e.trim())?(o(),i.push(e.trim())):(t=e.match(/^\s{0,3}#{1,4}\s+(.+)$/))?(o(),i.push(`<div class="ai-h">`+t[1]+`</div>`)):(t=e.match(/^\s*[-*\u2022]\s+(.+)$/))?(a!==`ul`&&(o(),i.push(`<ul>`),a=`ul`),i.push(`<li>`+t[1]+`</li>`)):(t=e.match(/^\s*(\d+)[.)]\s+(.+)$/))?(a!==`ol`&&(o(),i.push(`<ol>`),a=`ol`),i.push(`<li>`+t[2]+`</li>`)):(t=e.match(/^&gt;\s?(.*)$/))?(o(),i.push(`<blockquote>`+t[1]+`</blockquote>`)):e.trim()?(o(),i.push(`<p>`+e+`</p>`)):o()}),o();let s=i.join(``).replace(/\u0000C(\d+)\u0000/g,(e,t)=>r[+t]).replace(/\u0000B(\d+)\u0000/g,(e,t)=>n[+t]);return s=Zt(s),s}function aa(){Ki();let e=H.filter(e=>e.messages&&e.messages.length||e.id===V._aiActiveSession);e.length!==H.length&&(H=e,qi())}function oa(){if(aa(),V._aiActiveSession&&$.aiHistory.length===0&&H.some(e=>e.id===V._aiActiveSession)){let e=document.getElementById(`ai-input`);e&&e.focus(),window.innerWidth<=700&&da();return}let e=`sess_`+Date.now();V._aiActiveSession=e,$.aiHistory=[];let t={id:e,title:Yi(),ts:Date.now(),messages:[]};H.unshift(t),qi();let n=document.getElementById(`ai-chat-box`),r=document.querySelector(`.ai-topbar-title`),i=document.querySelector(`.ai-clear-btn`);document.querySelector(`.ai-hint`),n&&(n.innerHTML=ea()),r&&(r.textContent=`AI Study Assistant`),i&&i.remove();let a=document.querySelector(`.ai-sessions-list`);a&&(a.innerHTML=$i()),window.innerWidth<=700&&da(),setTimeout(()=>{let e=document.getElementById(`ai-input`);e&&(e.value=``,e.style.height=`auto`,e.focus())},50)}function sa(e){Ki();let t=H.find(t=>t.id===e);t&&(V._aiActiveSession=e,$.aiHistory=t.messages.map(e=>({...e})),Y(),setTimeout(()=>{let e=document.getElementById(`ai-chat-box`);e&&(e.scrollTop=e.scrollHeight)},60),window.innerWidth<=700&&da())}function ca(e,t){t&&(t.stopPropagation(),t.preventDefault()),Ki(),H=H.filter(t=>t.id!==e),qi(),V._aiActiveSession===e&&(V._aiActiveSession=null,$.aiHistory=[]),Y()}function la(){if(!V._aiActiveSession)return;Ki();let e=H.findIndex(e=>e.id===V._aiActiveSession);e<0?H.unshift({id:V._aiActiveSession,title:Xi($.aiHistory),ts:Date.now(),messages:[...$.aiHistory]}):(H[e].messages=[...$.aiHistory],H[e].title=Xi($.aiHistory),H[e].ts=Date.now()),qi()}function ua(){Wi=!Wi;let e=document.getElementById(`ai-sidebar`),t=window.innerWidth<=700;e&&(t?(e.classList.toggle(`mobile-open`,Wi),e.classList.remove(`collapsed`)):e.classList.toggle(`collapsed`,!Wi));let n=document.getElementById(`ai-toggle-btn`);n&&(n.innerHTML=Wi?fa():pa());let r=document.getElementById(`ai-sidebar-overlay`);r&&t&&r.classList.toggle(`visible`,Wi)}function da(){if(window.innerWidth>700)return;Wi=!1;let e=document.getElementById(`ai-sidebar`);e&&(e.classList.remove(`mobile-open`),e.classList.add(`collapsed`));let t=document.getElementById(`ai-toggle-btn`);t&&(t.innerHTML=pa());let n=document.getElementById(`ai-sidebar-overlay`);n&&n.classList.remove(`visible`)}function fa(){return`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" stroke-width="1.5"/></svg>`}function pa(){return`<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" stroke-width="1.5" opacity="0.3"/></svg>`}function ma(e){let t=Date.now()-e;return t<6e4?`now`:t<36e5?Math.floor(t/6e4)+`m`:t<864e5?Math.floor(t/36e5)+`h`:Math.floor(t/864e5)+`d`}function ha(){$._aiSyncCourse&&$._aiSyncCourse(),aa();let e=$.aiHistory.length>0,t=!!Z?.isPro,n=!Wi,r=V.subjectCtx||`all`,i=`<select id="ai-subject-ctx" class="ai-subject-select" onchange="aiSetCtx(this.value)"><option value="all">All subjects</option>`+v().map(e=>`<option value="`+e.id+`"`+(r===e.id?` selected`:``)+`>`+E(e.name)+`</option>`).join(``)+`</select>`,a=Ri().map((e,t)=>`<button class="ai-chip" onclick="setQuickPrompt(`+t+`)">`+e.icon+` `+E(e.label)+`</button>`).join(``),s=e?$.aiHistory.map((e,t)=>ga(e,t)).join(``):ea(),c=`<button class="ai-send-btn" id="ai-send-btn" onclick="sendAIMessage()" `+(o.aiTyping||!t&&Wc>=5?`disabled`:``)+` title="Send">`+(o.aiTyping?`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity=".35"/><path d="M12 3a9 9 0 0 1 9 9"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".9s" repeatCount="indefinite"/></path></svg>`:`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>`)+`</button>`,l=t?`Enter to send · Shift+Enter for new line`:`Enter to send · <span class="ai-hint-free">`+Math.max(0,5-Wc)+` free messages left</span> · <span class="ai-hint-up" onclick="openProModal()">Upgrade</span>`;return`<div class="fade-in ai-page"><div class="ai-sidebar-overlay" id="ai-sidebar-overlay" onclick="aiToggleSidebar()"></div><div class="ai-sidebar`+(n?` collapsed`:``)+`" id="ai-sidebar"><div class="ai-sidebar-top"><button class="ai-new-chat-btn" onclick="aiNewChat()"><svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>New chat</button></div><div class="ai-sessions-list">`+$i()+`</div><div class="ai-sidebar-bottom"><div class="ai-model-badge"><div class="ai-model-dot`+(o.aiTyping?` thinking`:``)+`"></div><span>`+(t?`Claude · Pro priority`:`Claude AI · Free tier`)+`</span></div></div></div><div class="ai-main"><div class="ai-topbar"><button class="ai-back-btn" onclick="switchView('dashboard')" title="Back to Dashboard"><svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="ai-toggle-btn" id="ai-toggle-btn" onclick="aiToggleSidebar()" title="Toggle history">`+(Wi?fa():pa())+`</button><div class="ai-topbar-title">`+(e?E(Xi($.aiHistory)):`AI Study Assistant`)+`</div><div class="ai-topbar-actions">`+(t?`<span class="ai-pro-badge">PRO</span>`:``)+i+(e?`<button class="ai-clear-btn" onclick="aiClearChat()">Clear</button>`:``)+`</div></div><div class="ai-chat-wrap" id="ai-chat-box">`+s+`</div><div class="ai-input-area"><div class="ai-chips">`+a+`</div><div class="ai-input-box"><textarea id="ai-input" class="ai-textarea" placeholder="Ask your AI tutor anything…" rows="1" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendAIMessage()}" oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,150)+'px'"></textarea>`+c+`</div><div class="ai-hint">`+l+`</div></div></div></div>`}function ga(e,t){let n=e.role===`user`,r=e.text===`⏳ Thinking…`,i=e.ts?new Date(e.ts).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`}):``;if(r)return`<div class="ai-msg-row"><div class="ai-avatar bot">`+Qi+`</div><div class="ai-bubble-wrap"><div class="ai-sender-name">AI Tutor</div><div class="ai-bubble bot thinking-bubble"><div class="ai-typing"><span></span><span></span><span></span></div></div></div></div>`;let a=n?E(e.text).replace(/\n/g,`<br>`):ia(e.text),o=n?s.currentUser?.photoURL?`<img src="`+E(s.currentUser.photoURL)+`" alt="" onerror="this.parentElement.textContent=''">`:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`:Qi,c=n?s.currentUser?.displayName?.split(` `)[0]||`You`:`AI Tutor`;return`<div class="ai-msg-row `+(n?`user`:``)+`"><div class="ai-avatar `+(n?`user`:`bot`)+`">`+o+`</div><div class="ai-bubble-wrap"><div class="ai-sender-name">`+E(c)+`</div><div class="ai-bubble `+(n?`user`:`bot`)+`">`+a+`</div><div class="ai-meta">`+i+(n?``:`<button class="ai-copy" onclick="aiCopyMsg(`+t+`)" title="Copy"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy</button>`)+`</div></div></div>`}function _a(){if(!ae.deferredPrompt){w(`ℹ️ App already installed or not supported`,`info`);return}ae.deferredPrompt.prompt(),ae.deferredPrompt.userChoice.then(e=>{e.outcome===`accepted`&&w(`🎉 App installed!`,`success`),ae.deferredPrompt=null,document.getElementById(`pwa-install-btn`).style.display=`none`})}typeof window<`u`&&Object.assign(window,{AI_QUICK_PROMPTS:Bi,AI_SESSIONS_KEY:Hi,AI_SESSION_MAX:30,AI_WELCOME_CARDS:Vi,_aiLoadSessions:Ki,_aiPersistCurrentSession:la,_aiRelTime:ma,_aiSaveSessions:qi,_aiSessionTitle:Xi,_aiTopicFromText:Ji,_aiEmptyTitle:Yi,_aiDisplayTitle:Zi,_aiSessions:H,_aiSidebarOpen:Wi,_aiToggleIconClosed:pa,_aiToggleIconOpen:fa,_closeAISidebarMobile:da,aiDeleteSession:ca,aiLoadSession:sa,aiNewChat:oa,aiToggleSidebar:ua,getAIQuickPrompts:Ri,getAIWelcomeCards:zi,installPWA:_a,renderAI:ha,renderAIMsgBubble:ga,aiClearChat:na,aiSetCtx:ta,aiCopyMsg:ra,_aiSessionsHtml:$i,_aiWelcomeHtml:ea,_aiMd:ia});function va(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var ya=e=>(String(e||``).normalize(`NFKD`).replace(/[^A-Za-z]/g,``).toUpperCase()+`XX`).slice(0,2),ba=(e,t)=>`${ya(t)}${String(va(e)%1e8).padStart(8,`0`)}`;function xa(e){let t=String(e||``);return t===`nfsu`?`NFSU2`:/^(nfsu[1-8]|jee|neet|cbse1[012])$/.test(t)?t.toUpperCase():t.startsWith(`nfsu`)?`NFSU`:`GEN`}var Sa=(e,t,n)=>`ARK-${xa(n)}-${ba(e,t)}`;function Ca(e){if(!e?.uid)return``;let t=Sa(e.uid,e.displayName||e.email,localStorage.getItem(`activeCourse`));return`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid rgba(127,127,127,.35);border-radius:14px;padding:10px 14px;margin-bottom:12px">
    <span>Your ID<br><b style="font-size:17px;user-select:all">${t}</b></span>
    <button type="button" style="min-height:40px;padding:8px 14px;border-radius:10px;cursor:pointer" onclick="navigator.clipboard.writeText('${t}').then(()=>showToast('ID copied','success'))">Copy</button></div>`}function wa(e){let t=String(e||`#888`).replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16)||0,i=e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4),a=.2126*i(r>>16&255)+.7152*i(r>>8&255)+.0722*i(r&255);return 1.05/(a+.05)>(a+.05)/.05?`#ffffff`:`#0b0b12`}function Ta(e){return u.subjectSections[e]||(u.subjectSections[e]={qp:[],notes:[],materials:[],playlists:[]}),u.subjectSections[e]}function Ea(e){return u.activeSectionTab[e]||`qp`}function Da(e,t){u.activeSectionTab[e]=t,S(`activeSectionTab`,u.activeSectionTab),Y()}function Oa(e,t){u.showSectionModal={subjectId:e,tab:t},u.newSectionItem={title:``,url:``,description:``,year:``,subjectId:e,tab:t},Y()}function ka(){u.showSectionModal=null,Y()}function Aa(){let e=u.showSectionModal;if(!e)return;let t=document.getElementById(`sec-title`)?.value||``,n=document.getElementById(`sec-url`)?.value||``,r=document.getElementById(`sec-desc`)?.value||``,i=document.getElementById(`sec-year`)?.value||``;if(!t.trim()){w(`⚠️ Title is required`,`alarm`);return}let a=Ta(e.subjectId),o={id:le(),title:t,url:n,description:r,year:i,created:T()};a[e.tab].unshift(o),C(`subjectSections`,u.subjectSections),u.showSectionModal=null,w(`✅ Added!`,`success`),X(),Y()}function ja(e,t,n){if(!confirm(`Delete this item?`))return;let r=Ta(e);r[t]=r[t].filter(e=>e.id!==n),C(`subjectSections`,u.subjectSections),w(`🗑️ Deleted`,`info`),Y()}async function Ma(e){w(`⚠️ Connect Google Drive first (Sync tab)`,`alarm`)}function Na(){u.showFolderPicker=!1,u.driveFolderPickerFor=null,Y()}async function Pa(){}async function Fa(e,t){let n=u.driveFolderPickerFor;n&&(u.subjectDriveFolders[n]={folderId:e,folderName:t},S(`subjectDriveFolders`,u.subjectDriveFolders),u.showFolderPicker=!1,u.driveFolderPickerFor=null,w(`📁 "${t}" linked to ${v().find(e=>e.id===n)?.name||n}`,`success`),Y())}async function Ia(e){}function La(e){let t=e.id,n=Ea(t),r=Ta(t),i=u.subjectDriveFolders[t],a=`<div class="sub-tab-bar">
    ${[{key:`qp`,icon:`📄`,label:`Question Papers`},{key:`notes`,icon:`📝`,label:`Notes`},{key:`materials`,icon:`📦`,label:`Materials`},{key:`playlists`,icon:`▶️`,label:`YouTube`}].map(i=>`<button class="sub-tab ${n===i.key?`active`:``}"
      onclick="setActiveTab('${t}','${i.key}')"
      style="${n===i.key?`background:${e.color};color:${wa(e.color)};`:``}">
      ${i.icon} ${i.label}
      <sup style="font-size:9px;opacity:0.9">${r[i.key]?.length||0}</sup>
    </button>`).join(``)}
  </div>`,o=i?`<div class="drive-folder-chip" onclick="openFolderPicker('${t}')">📁 ${E(i.folderName)} <span style="font-size:9px;opacity:0.6">change</span></div>`:`<button class="drive-folder-chip" style="color:#555;border-color:#1e1e2e" onclick="openFolderPicker('${t}')">📁 Link Drive Folder</button>`,s=``;if(n===`qp`){let e=r.qp||[];s=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div style="font-size:13px;color:#555">${e.length} question paper${e.length===1?``:`s`}</div>
        <button class="btn-gold" style="font-size:12px;padding:8px 16px" onclick="openSectionModal('${t}','qp')">+ Add Paper</button>
      </div>
      ${e.length===0?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">📄</div><div>No question papers yet</div><div style="font-size:12px;color:#444;margin-top:4px">Add previous year papers, sample papers</div></div>`:e.map(e=>`<div class="qp-card" onclick="${e.url?`window.open('${E(e.url)}','_blank')`:`void(0)`}">
        <div style="font-size:28px">📄</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:bold;font-size:14px;color:#EDE8E0">${E(e.title)}</div>
          ${e.year?`<div style="font-size:11px;color:#555;margin-top:2px">Year: ${E(e.year)}</div>`:``}
          ${e.description?`<div style="font-size:12px;color:#666;margin-top:4px">${E(e.description)}</div>`:``}
          ${e.url?`<div style="font-size:10px;color:#4ECDC4;margin-top:4px">🔗 ${E(e.url.slice(0,50))}${e.url.length>50?`...`:``}</div>`:``}
        </div>
        <button onclick="event.stopPropagation();deleteSectionItem('${t}','qp','${e.id}')" class="icon-btn" style="color:#553333">🗑️</button>
      </div>`).join(``)}`}else if(n===`notes`){let e=r.notes||[];s=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div style="font-size:13px;color:#555">${e.length} note${e.length===1?``:`s`}</div>
        <button class="btn-gold" style="font-size:12px;padding:8px 16px" onclick="openSectionModal('${t}','notes')">+ Add Note</button>
      </div>
      ${e.length===0?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">📝</div><div>No notes yet</div></div>`:e.map(e=>`<div class="sec-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div style="flex:1">
            <div style="font-weight:bold;font-size:14px;color:#EDE8E0;margin-bottom:6px">${E(e.title)}</div>
            ${e.description?`<div style="font-size:13px;color:#888;line-height:1.7;white-space:pre-wrap">${E(e.description)}</div>`:``}
            ${e.url?`<a href="${E(e.url)}" target="_blank" style="display:inline-block;margin-top:8px;font-size:11px;color:#4ECDC4;text-decoration:none">🔗 Open Link</a>`:``}
            <div style="font-size:10px;color:#2e2e3e;margin-top:8px">${e.created}</div>
          </div>
          <button onclick="deleteSectionItem('${t}','notes','${e.id}')" class="icon-btn" style="color:#553333">🗑️</button>
        </div>
      </div>`).join(``)}`}else if(n===`materials`){let e=r.materials||[];s=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div style="font-size:13px;color:#555">${e.length} material${e.length===1?``:`s`}</div>
        <button class="btn-gold" style="font-size:12px;padding:8px 16px" onclick="openSectionModal('${t}','materials')">+ Add Material</button>
      </div>
      ${e.length===0?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">📦</div><div>No study materials yet</div><div style="font-size:12px;color:#444;margin-top:4px">Add reference books, slides, handouts</div></div>`:e.map(e=>`<div class="sec-card" onclick="${e.url?`window.open('${E(e.url)}','_blank')`:`void(0)`}" style="cursor:${e.url?`pointer`:`default`}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div style="flex:1">
            <div style="font-weight:bold;font-size:14px;color:#EDE8E0;margin-bottom:4px">${E(e.title)}</div>
            ${e.description?`<div style="font-size:12px;color:#888;margin-top:4px">${E(e.description)}</div>`:``}
            ${e.url?`<div style="font-size:10px;color:#4ECDC4;margin-top:6px">🔗 ${E(e.url.slice(0,60))}${e.url.length>60?`...`:``}</div>`:``}
            <div style="font-size:10px;color:#2e2e3e;margin-top:6px">${e.created}</div>
          </div>
          <button onclick="event.stopPropagation();deleteSectionItem('${t}','materials','${e.id}')" class="icon-btn" style="color:#553333">🗑️</button>
        </div>
      </div>`).join(``)}`}else if(n===`playlists`){let e=r.playlists||[];s=`
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
        <div style="font-size:13px;color:#555">${e.length} playlist${e.length===1?``:`s`}</div>
        <button class="btn-gold" style="font-size:12px;padding:8px 16px" onclick="openSectionModal('${t}','playlists')">+ Add Playlist</button>
      </div>
      ${e.length===0?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">▶️</div><div>No YouTube playlists yet</div><div style="font-size:12px;color:#444;margin-top:4px">Add video lectures, tutorial series</div></div>`:e.map(e=>{let n=e.url&&(e.url.match(/[?&]v=([^&]+)/)?.[1]||e.url.match(/youtu\.be\/([^?]+)/)?.[1]||e.url.match(/list=([^&]+)/)?.[1])||null,r=n?`https://img.youtube.com/vi/${n}/mqdefault.jpg`:null;return`<div class="yt-card">
          <div class="yt-thumb" onclick="${e.url?`window.open('${E(e.url)}','_blank')`:`void(0)`}">
            ${r?`<img src="${r}" alt="thumb" onerror="this.parentElement.innerHTML='▶️'"/>`:`▶️`}
          </div>
          <div style="flex:1;min-width:0">
            <div style="font-weight:bold;font-size:13px;color:#EDE8E0;margin-bottom:4px">${E(e.title)}</div>
            ${e.description?`<div style="font-size:12px;color:#888;margin-bottom:6px">${E(e.description)}</div>`:``}
            ${e.url?`<a href="${E(e.url)}" target="_blank" style="display:inline-block;background:#FF0000;color:#fff;font-size:11px;padding:4px 12px;border-radius:12px;text-decoration:none;font-weight:bold">▶ Watch on YouTube</a>`:``}
          </div>
          <button onclick="deleteSectionItem('${t}','playlists','${e.id}')" class="icon-btn" style="color:#553333">🗑️</button>
        </div>`}).join(``)}`}return`${a}
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
      ${o}
    </div>
    ${s}`}function Ra(){let e=u.showSectionModal;if(!e)return``;let t=v().find(t=>t.id===e.subjectId),n={qp:`Question Paper`,notes:`Note`,materials:`Study Material`,playlists:`YouTube Playlist`},r=e.tab===`playlists`,i=e.tab===`qp`;return`<div class="modal-overlay show" onclick="if(event.target===this)closeSectionModal()">
    <div class="modal-box fade-in">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <div>
          <div style="font-size:15px;font-weight:bold;color:#EDE8E0">Add ${n[e.tab]||`Item`}</div>
          <div style="font-size:11px;color:${t?.color||`#555`};margin-top:2px">${t?.icon||``} ${E(t?.name||``)}</div>
        </div>
        <button class="icon-btn" onclick="closeSectionModal()" style="font-size:18px;color:#666">✕</button>
      </div>
      <div style="margin-bottom:12px">
        <div class="section-label">TITLE *</div>
        <input id="sec-title" placeholder="${r?`Playlist or channel name`:i?`e.g. 2024 Exam Paper`:`Title`}"/>
      </div>
      <div style="margin-bottom:12px">
        <div class="section-label">${r?`YOUTUBE URL`:`LINK / URL`} ${r?`*`:``}</div>
        <input id="sec-url" placeholder="${r?`https://youtube.com/playlist?list=... or youtu.be/...`:`https://drive.google.com/... or any link (optional)`}"/>
      </div>
      ${i?`<div style="margin-bottom:12px"><div class="section-label">YEAR / SEMESTER</div><input id="sec-year" placeholder="e.g. 2024, Sem II"/></div>`:`<input id="sec-year" style="display:none"/>`}
      <div style="margin-bottom:20px">
        <div class="section-label">DESCRIPTION / NOTES</div>
        <textarea id="sec-desc" rows="3" placeholder="${r?`Topics covered, duration...`:`Additional notes (optional)`}"></textarea>
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn-gold" onclick="saveSectionItem()" style="flex:1">💾 Save</button>
        <button class="btn-ghost" onclick="closeSectionModal()">Cancel</button>
      </div>
    </div>
  </div>`}function za(){if(!u.showFolderPicker)return``;let e=u.driveFolderPickerFor,t=v().find(t=>t.id===e),n=u.availableDriveFolders;return`<div class="modal-overlay show" onclick="if(event.target===this)closeFolderPicker()">
    <div class="modal-box fade-in">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <div>
          <div style="font-size:15px;font-weight:bold;color:#EDE8E0">📁 Link Drive Folder</div>
          <div style="font-size:11px;color:${t?.color||`#555`};margin-top:2px">For ${t?.icon||``} ${E(t?.name||``)}</div>
        </div>
        <button class="icon-btn" onclick="closeFolderPicker()" style="font-size:18px;color:#666">✕</button>
      </div>
      <button class="add-sec-btn" onclick="createDriveFolderForSubject('${e}')">
        ✨ Auto-create "${sessionStorage.getItem(`siteNfsu`)===`1`?`NFSU`:`Study`}-${E(t?.name||e)}" folder in Drive
      </button>
      <div style="font-size:11px;color:#444;text-align:center;margin:10px 0">— or pick an existing folder —</div>
      ${n.length===0?`<div style="text-align:center;padding:24px;color:#333"><div style="font-size:30px;margin-bottom:10px">🔄</div>Loading your Drive folders…</div>`:n.map(t=>`<div class="folder-picker-item ${u.subjectDriveFolders[e]?.folderId===t.id?`selected`:``}" onclick="selectDriveFolder('${t.id}','${E(t.name)}')">
          <span style="font-size:20px">📁</span>
          <div style="flex:1"><div style="font-size:13px;color:#ccc">${E(t.name)}</div></div>
          ${u.subjectDriveFolders[e]?.folderId===t.id?`<span style="color:#06D6A0;font-size:16px">✓</span>`:``}
        </div>`).join(``)}
    </div>
  </div>`}async function Ba(){let e=await Q(),t=Rn(),n=zn(),r=Bn(),i=v().map(e=>({...e,pct:I(e.id)})),a=[];t>=100&&a.push({icon:`🏆`,name:`Perfect Score`,desc:`100% done`}),t>=75&&a.push({icon:`⭐`,name:`Star Student`,desc:`75%+ done`}),t>=50&&a.push({icon:`📚`,name:`Halfway Hero`,desc:`50%+ done`}),r>=7&&a.push({icon:`🔥`,name:`Week Warrior`,desc:`7-day streak`}),r>=3&&a.push({icon:`✨`,name:`On a Roll`,desc:`3-day streak`}),n>=20&&a.push({icon:`⏰`,name:`Time Investor`,desc:`20+ hours`}),n>=5&&a.push({icon:`💪`,name:`Getting Started`,desc:`5+ hours`}),u.files.length>=5&&a.push({icon:`📁`,name:`File Hoarder`,desc:`5+ files`}),u.materials.length>=10&&a.push({icon:`🗂️`,name:`Note Taker`,desc:`10+ notes`}),a.length===0&&a.push({icon:`🌱`,name:`Beginner`,desc:`Just started!`});let o=`🌱 Seedling`;t>=80?o=`🏆 Champion`:t>=60?o=`⭐ Scholar`:t>=40?o=`📚 Student`:t>=20&&(o=`🌿 Learner`);let c=v().filter(e=>Ln(L(e.id))!==null&&Ln(L(e.id))>=0).slice().sort((e,t)=>Ln(L(e.id))-Ln(L(t.id)))[0]||null,l=Z||{},d=l.expiresAt||0,f=l.planType||`monthly`,p=d>0?new Date(d).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`}):`—`,m=s.currentUser?.metadata?.creationTime?new Date(s.currentUser.metadata.creationTime).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`}):null,h=`<style>
.pf{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:760px;margin:0 auto}
.pf *{box-sizing:border-box}
.pf-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:14px}
.pf-card.click{cursor:pointer;transition:.2s}
.pf-card.click:hover{transform:translateY(-2px);border-color:var(--acc)}
.pf-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute)}
.pf-ch{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px}
.pf-more{font-size:11.5px;color:var(--mute);font-weight:600}
.pf-hero{position:relative;overflow:hidden;background:radial-gradient(circle at 0% 0%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 60%),var(--glass-bg,var(--surf));border-color:color-mix(in srgb,var(--acc) 25%,var(--line))}
.pf-id{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.pf-avw{position:relative;flex-shrink:0}
.pf-av{width:80px;height:80px;border-radius:50%;border:3px solid var(--acc);object-fit:cover;display:block;background:var(--surface-3,#1a1a24)}
.pf-avb{position:absolute;bottom:-3px;right:-3px;background:var(--acc);color:#12100a;border-radius:50%;width:26px;height:26px;display:grid;place-items:center;font-size:13px;border:2px solid var(--bg,#08080f)}
.pf-nm{font-size:22px;font-weight:800;letter-spacing:-.4px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-ms{font-size:10.5px;color:var(--mute);margin-top:4px;letter-spacing:.5px;font-weight:600}
.pf-rank{display:inline-block;margin-top:10px;background:color-mix(in srgb,var(--acc) 14%,transparent);border:1px solid color-mix(in srgb,var(--acc) 35%,transparent);color:var(--acc);padding:4px 12px;border-radius:99px;font-size:11px;font-weight:800}
.pf-sub{display:flex;justify-content:space-between;align-items:center;gap:12px}
.pf-sub b{display:block;font-size:17px;font-weight:800}
.pf-sub span{font-size:12px;color:var(--mute)}
.pf-sub .ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:20px;flex-shrink:0}
.pf-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:14px}
@media(max-width:520px){.pf-stats{gap:8px}}
.pf-stat{--c:#FFE66D;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:18px;padding:16px 8px;text-align:center;cursor:pointer;transition:.2s;position:relative;overflow:hidden}
.pf-stat:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 16%,transparent),transparent 70%)}
.pf-stat>*{position:relative}
.pf-stat:hover{transform:translateY(-2px)}
.pf-stat .ic{font-size:22px}
.pf-stat b{display:block;font-size:24px;font-weight:800;color:var(--c);letter-spacing:-1px;margin:6px 0 2px}
.pf-stat span{font-size:9.5px;color:var(--mute);letter-spacing:1px;font-weight:700}
.pf-ai{border-color:color-mix(in srgb,#4ECDC4 30%,var(--line))}
.pf-ai-t{font-size:12.5px;font-weight:800;color:#4ECDC4;letter-spacing:.5px;display:flex;align-items:center;gap:8px}
.pf-tag{font-size:9px;font-weight:800;background:color-mix(in srgb,var(--txt) 10%,transparent);color:var(--mute);border-radius:99px;padding:2px 8px}
.pf-ai-b{font-size:13px;color:var(--text-3,#aaa);line-height:1.75;padding:14px;background:color-mix(in srgb,var(--txt) 4%,transparent);border-radius:14px}
.pf-next{display:flex;align-items:center;gap:16px}
.pf-next .ic{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:color-mix(in srgb,#FF6B35 14%,transparent);flex-shrink:0}
.pf-next b{display:block;font-size:15.5px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pf-next span{font-size:11.5px;color:var(--mute)}
.pf-days{text-align:right;flex-shrink:0}
.pf-days b{font-size:36px;font-weight:800;color:#FF6B35;letter-spacing:-2px;line-height:1}
.pf-days small{display:block;font-size:9.5px;color:var(--mute);letter-spacing:1px;font-weight:700;margin-top:2px}
.pf-row{margin-bottom:14px}
.pf-row:last-child{margin:0}
.pf-row-h{display:flex;justify-content:space-between;font-size:13px;margin-bottom:7px;color:var(--text-2,#ccc);font-weight:600}
.pf-row-h b{color:var(--c);font-weight:800}
.pf-bar{height:7px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.pf-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,transparent),var(--c))}
.pf-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:10px}
.pf-badge{text-align:center;padding:14px 8px;border-radius:16px;border:1px solid var(--line);background:color-mix(in srgb,var(--txt) 4%,transparent)}
.pf-badge .i{font-size:28px;margin-bottom:6px}
.pf-badge b{display:block;font-size:11px;color:var(--txt);line-height:1.3}
.pf-badge span{font-size:9.5px;color:var(--mute)}
.pf-out{width:100%;padding:13px;border-radius:14px;border:1px solid #FF6B3544;background:transparent;color:#FF6B35;font-weight:800;font-size:13px;font-family:inherit;cursor:pointer;transition:.2s}
.pf-out:hover{background:#FF6B3514;border-color:#FF6B35}
.pf-g{border:none;background:linear-gradient(135deg,#4285F4,#34A853);color:#fff;padding:14px 28px;border-radius:14px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;box-shadow:0 8px 24px -8px #4285F4aa}
</style>`;return s.currentUser?`${h}<div class="pf fade-in">
    ${Ca(s.currentUser)}

    <div class="pf-card pf-hero">
      <div class="pf-id">
        <div class="pf-avw">
          <img class="pf-av" src="${E(s.currentUser.photoURL||``)}" onerror="this.style.display='none'"/>
          <div class="pf-avb">${t>=80?`🏆`:t>=50?`⭐`:`📚`}</div>
        </div>
        <div style="flex:1;min-width:0">
          <div class="pf-nm">${E(s.currentUser.displayName||`Student`)}</div>
          ${m?`<div class="pf-ms">MEMBER SINCE ${m.toUpperCase()}</div>`:``}
          <span class="pf-rank">${o}</span>
        </div>
      </div>
    </div>

    <div class="pf-card ${e?``:`click`}" onclick="${e?``:`openProModal()`}" ${e?`style="border-color:color-mix(in srgb,var(--acc) 35%,var(--line))"`:``}>
      <div class="pf-sub">
        <div>
          <div class="pf-lbl" style="margin-bottom:6px">SUBSCRIPTION</div>
          <b style="color:${e?`var(--acc)`:`var(--txt)`}">${e?`Pro Plan`:`Free Plan`}</b>
          <span>${e?`<span style="text-transform:capitalize">${E(f)}</span> · Renews ${p}`:`Tap to unlock Pro features →`}</span>
        </div>
        <div class="ic" style="${e?`background:linear-gradient(135deg,#FFE66D,#ffb700)`:`background:color-mix(in srgb,var(--txt) 8%,transparent)`}">${e?`⭐`:`🔒`}</div>
      </div>
    </div>

    <div class="pf-stats">
      ${[[`📊`,t+`%`,`COMPLETED`,`analytics`,`#FFE66D`],[`⏱️`,n+`h`,`HOURS LOGGED`,`log`,`#06D6A0`],[`🔥`,r+`d`,`DAY STREAK`,`log`,`#FF6B35`]].map(([e,t,n,r,i])=>`
      <div class="pf-stat" style="--c:${i}" onclick="switchView('${r}')"><span class="ic">${e}</span><b>${t}</b><span>${n}</span></div>`).join(``)}
    </div>

    <div class="pf-card pf-ai click" onclick="${e?`generateProfileInsight()`:`openProModal()`}">
      <div class="pf-ch" style="margin-bottom:12px">
        <div class="pf-ai-t">✨ AI STUDY INSIGHTS ${e?``:`<span class="pf-tag">PRO</span>`}</div>
        <span class="pf-more" style="color:#4ECDC4">${e?`Tap to refresh →`:`Upgrade →`}</span>
      </div>
      <div id="profile-insight" class="pf-ai-b">
        ${e?t>=80?`🔥 Excellent! You're well-prepared. Focus on weak spots and do timed mock tests.`:t>=50?`📈 Good progress! Keep consistent — daily small sessions beat cramming.`:`💪 Start with your nearest exam subject. Every topic checked builds momentum!`:`<span style="color:var(--mute)">Unlock AI-powered personalised study insights tailored to your progress and upcoming exams.</span>`}
      </div>
    </div>

    ${c?`<div class="pf-card click" onclick="switchView('subjects')" style="border-color:color-mix(in srgb,#FF6B35 30%,var(--line))">
      <div class="pf-lbl" style="margin-bottom:12px">NEXT EXAM</div>
      <div class="pf-next">
        <div class="ic">${c.icon}</div>
        <div style="flex:1;min-width:0"><b>${E(c.name)}</b><span>${E(L(c.id))}</span></div>
        ${Ln(L(c.id))===null?``:`<div class="pf-days"><b>${Ln(L(c.id))}</b><small>DAYS LEFT</small></div>`}
      </div>
    </div>`:``}

    <div class="pf-card click" onclick="switchView('subjects')">
      <div class="pf-ch"><div class="pf-lbl">SUBJECT PROGRESS</div><span class="pf-more">View all →</span></div>
      ${i.map(e=>`<div class="pf-row" style="--c:${e.color}">
        <div class="pf-row-h"><span>${e.icon} ${E(e.name)}</span><b>${e.pct}%</b></div>
        <div class="pf-bar"><i style="width:${e.pct}%"></i></div>
      </div>`).join(``)}
    </div>

    <div class="pf-card click" onclick="switchView('analytics')">
      <div class="pf-ch"><div class="pf-lbl">ACHIEVEMENTS</div><span class="pf-more">${a.length} earned</span></div>
      <div class="pf-badges">
        ${a.map(e=>`<div class="pf-badge"><div class="i">${e.icon}</div><b>${e.name}</b><span>${e.desc}</span></div>`).join(``)}
      </div>
    </div>

    <button class="pf-out" onclick="googleSignOut()">Sign Out</button>
  </div>`:`${h}<div class="pf fade-in">
    <div class="pf-card" style="text-align:center;padding:52px 20px">
      <div style="font-size:64px;margin-bottom:14px">👤</div>
      <div style="font-size:22px;font-weight:800;color:var(--txt);margin-bottom:8px">Your Study Profile</div>
      <div style="font-size:13px;color:var(--mute);margin-bottom:24px">Sign in to see personalised stats, achievements &amp; AI insights</div>
      <button class="pf-g" onclick="googleSignIn()">🔐 Sign in with Google</button>
    </div>
  </div>`}async function Va(){let e=document.getElementById(`profile-insight`);if(!e)return;if(!await Q()){w(`⭐ AI Insights require Pro — upgrade to unlock!`,`info`),bc();return}e.textContent=`⏳ Generating AI insights…`;let t=await Zc(`Student has: ${v().map(e=>e.name+`:`+I(e.id)+`%`).join(`, `)}. Total study hours: ${zn()}. Streak: ${Bn()} days. Exams start 18 May 2026. Give 2-3 short, specific, encouraging study tips. Max 60 words.`);e&&(e.textContent=t)}typeof window<`u`&&Object.assign(window,{closeFolderPicker:Na,closeSectionModal:ka,createDriveFolderForSubject:Ia,deleteSectionItem:ja,generateProfileInsight:Va,getActiveTab:Ea,getSubjectSection:Ta,loadDriveFolders:Pa,openFolderPicker:Ma,openSectionModal:Oa,renderFolderPicker:za,renderProfile:Ba,renderSectionModal:Ra,renderSubjectSectionTabs:La,saveSectionItem:Aa,selectDriveFolder:Fa,setActiveTab:Da});var Ha=null,Ua={mon:`Mon`,tue:`Tue`,wed:`Wed`,thu:`Thu`,fri:`Fri`,sat:`Sat`};function Wa(e){return new Promise((t,n)=>{let r=document.createElement(`script`);r.src=e,r.onload=t,r.onerror=()=>n(Error(`Could not load the scanner`)),document.head.appendChild(r)})}async function Ga(e){let t=await createImageBitmap(e),n=Math.min(2e3,t.width),r=Math.round(t.height*(n/t.width)),i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.drawImage(t,0,0,n,r);let o=a.getImageData(0,0,n,r),s=o.data;for(let e=0;e<s.length;e+=4){let t=s[e]*.3+s[e+1]*.59+s[e+2]*.11;s[e]=s[e+1]=s[e+2]=t}return a.putImageData(o,0,0),new Promise(e=>i.toBlob(e,`image/png`))}async function Ka(e,t){window.Tesseract||await Wa(`/ocr/tesseract.min.js`),Ha||=await window.Tesseract.createWorker(`eng`,1,{workerPath:`/ocr/worker.min.js`,corePath:`/ocr/`,langPath:`/ocr/`,workerBlobURL:!1,logger:e=>{e.status===`recognizing text`&&t&&t(Math.round(e.progress*100))}});let{data:n}=await Ha.recognize(await Ga(e));return n.text||``}var qa=e=>String(e).toLowerCase().replace(/[^a-z0-9 ]+/g,` `);function Ja(e,t){let n=Array.from({length:e.length+1},(e,t)=>[t]);for(let e=1;e<=t.length;e++)n[0][e]=e;for(let r=1;r<=e.length;r++)for(let i=1;i<=t.length;i++)n[r][i]=Math.min(n[r-1][i]+1,n[r][i-1]+1,n[r-1][i-1]+(e[r-1]===t[i-1]?0:1));return n[e.length][t.length]}function Ya(e,t){let n=qa(e).split(/\s+/).filter(Boolean),r=qa(t).split(/\s+/).filter(e=>e.length>=3);if(!r.length)return 0;let i=0;return r.forEach(e=>{n.some(t=>t===e||e.length>=6&&t.length>=5&&Ja(t,e)<=1)&&i++}),i/r.length}function Xa(e,t){return t.map(t=>({s:t,sc:Ya(e,t.name)})).filter(e=>e.sc>=.6).sort((e,t)=>t.sc-e.sc).map(e=>e.s)}function Za(e,t,n){return e=+e,n?(n=n.toLowerCase(),n===`pm`&&e<12&&(e+=12),n===`am`&&e===12&&(e=0)):e>=1&&e<=6&&(e+=12),String(e).padStart(2,`0`)+`:`+t}function Qa(e,t){let n=[],r=``,i=[];return e.split(/\n+/).forEach(e=>{let a=e.match(/\b(mon|tue|wed|thu|fri|sat)[a-z]*\b/i);a&&(r=Ua[a[1].toLowerCase()]);let o=[...e.matchAll(/\b(\d{1,2})[:.](\d{2})\s*(am|pm)?/gi)].map(e=>Za(e[1],e[2],e[3])),s=Xa(e,t);if(o.length&&!s.length){i=o;return}s.forEach((e,t)=>n.push({day:r,time:o[t]||o[0]||i[t]||``,subId:e.id,ok:!!(r&&(o[t]||o[0]||i[t]))}))}),n}function $a(e,t){let n={};return e.split(/\n+/).forEach(e=>{let r=Xa(e,t);if(!r.length)return;let i=(e.replace(/\d+(\.\d+)?\s*%/g,``).match(/\d+/g)||[]).map(Number);if(i.length<2)return;let[a,o]=i;n[r[0].id]={p:Math.min(a,o),t:Math.max(a,o)}}),Object.entries(n).map(([e,t])=>({subId:e,...t,ok:!0}))}async function eo(e){window.XLSX||await Wa(`/ocr/xlsx.full.min.js`);let t=window.XLSX.read(await e.arrayBuffer(),{type:`array`}),n=[],r=[];return t.SheetNames.forEach(e=>{let i=window.XLSX.utils.sheet_to_json(t.Sheets[e],{header:1,defval:``,raw:!1});n.push(i),i.forEach(e=>r.push(e.filter(e=>String(e).trim()).join(`   `)))}),{text:r.join(`
`),grids:n}}async function to(e,t){window.pdfjsLib||(await Wa(`/ocr/pdf.min.js`),window.pdfjsLib.GlobalWorkerOptions.workerSrc=`/ocr/pdf.worker.min.js`);let n=await window.pdfjsLib.getDocument({data:await e.arrayBuffer()}).promise,r=Math.min(n.numPages,4),i=``;for(let e=1;e<=r;e++){let t=await(await n.getPage(e)).getTextContent(),r={};t.items.forEach(e=>{let t=Math.round(e.transform[5]/4);(r[t]=r[t]||[]).push(e)}),Object.keys(r).map(Number).sort((e,t)=>t-e).forEach(e=>{i+=r[e].sort((e,t)=>e.transform[4]-t.transform[4]).map(e=>e.str).join(`   `)+`
`})}if(i.replace(/\s/g,``).length<40){i=``;for(let e=1;e<=r;e++){let r=await n.getPage(e),a=r.getViewport({scale:2}),o=document.createElement(`canvas`);o.width=a.width,o.height=a.height,await r.render({canvasContext:o.getContext(`2d`),viewport:a}).promise;let s=await new Promise(e=>o.toBlob(e,`image/png`));i+=await Ka(s,t)+`
`}}return{text:i}}async function no(e,t){let n=(e.name||``).toLowerCase();return/\.(xlsx|xls|csv)$/.test(n)?eo(e):n.endsWith(`.pdf`)||e.type===`application/pdf`?to(e,t):{text:await Ka(e,t)}}var ro=e=>/^(mon|tue|wed|thu|fri|sat)[a-z]*\.?$/i.test(String(e).trim()),io=e=>Ua[String(e).trim().slice(0,3).toLowerCase()],ao=e=>{let t=String(e).match(/(\d{1,2})[:.](\d{2})\s*(am|pm)?/i);return t?Za(t[1],t[2],t[3]):``};function oo(e,t){let n=[],r=e.length,i=-1;for(let t=0;t<r;t++)if(e[t].filter(ro).length>=2){i=t;break}if(i>=0){let a={};e[i].forEach((e,t)=>{ro(e)&&(a[t]=io(e))});let o=``;for(let s=i+1;s<r;s++){let r=e[s].map((e,n)=>!a[n]&&!Xa(String(e),t).length?ao(e):``).find(Boolean);r&&(o=r),Object.keys(a).forEach(r=>Xa(String(e[s][r]||``),t).forEach(e=>n.push({day:a[r],time:o,subId:e.id,ok:!!o})))}return n}let a=-1;for(let t=0;t<Math.max(0,...e.map(e=>e.length));t++)if(e.filter(e=>ro(e[t])).length>=2){a=t;break}if(a<0)return n;let o=-1;for(let t=0;t<r;t++)if(e[t].filter(e=>ao(e)).length>=2){o=t;break}if(o<0)return n;let s=``;for(let i=0;i<r;i++)ro(e[i][a])&&(s=io(e[i][a])),i!==o&&s&&e[i].forEach((r,i)=>{i!==a&&Xa(String(r),t).forEach(t=>{let r=ao(e[o][i]);n.push({day:s,time:r,subId:t.id,ok:!!r})})});return n}Object.assign(window,{nfsuOcr:{readText:Ka,readFile:no,parseTimetable:Qa,parseAttendance:$a,parseGrid:oo}});var so=`nfsu_campus_v1`,co={O:10,"A+":9,A:8,"B+":7,B:6,C:5,P:4,F:0},lo=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],uo=`attendance`,U=null,fo={},po=e=>e/1048576>=1?(e/1048576).toFixed(1)+` MB`:Math.max(1,Math.round(e/1024))+` KB`,mo=(e,t)=>window.showToast&&window.showToast(e,t||`info`),ho=[[`P`,4],[`C`,5],[`B`,6],[`B+`,7],[`A`,8],[`A+`,9],[`O`,10]],go=()=>{let e={};try{e=JSON.parse(localStorage.getItem(so))||{}}catch{e={}}return(typeof e!=`object`||Array.isArray(e))&&(e={}),[`att`,`tt`,`grades`,`hist`,`marks`].forEach(t=>{(!e[t]||typeof e[t]!=`object`||Array.isArray(e[t]))&&delete e[t]}),[`tasks`,`log`].forEach(t=>{Array.isArray(e[t])||delete e[t]}),e},_o=e=>{try{localStorage.setItem(so,JSON.stringify(e))}catch{}},W=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),G=()=>typeof v==`function`?v():[],vo=()=>window.render&&window.render(),K=`background:var(--n-card);border:1px solid var(--n-line);border-radius:14px;padding:14px;margin-bottom:10px`,q=`width:100%;padding:9px 10px;border-radius:10px;border:1px solid var(--n-line);background:transparent;color:inherit;font:inherit;margin-top:6px`,yo={},bo=(e,t)=>{let n=yo[e]!==void 0&&t.some(t=>t.v===yo[e])?yo[e]:t[0]&&t[0].v;return yo[e]=n,`<div class="cp-chips" data-k="${e}">${t.map(t=>`<button type="button" class="cp-chip${t.v===n?` on`:``}" onclick="campusPick('${e}','${W(t.v).replace(/'/g,`&#39;`)}',this)">${W(t.l)}</button>`).join(``)}</div>`},xo=(e,t)=>bo(e,G().map(e=>({v:t?e.name:e.id,l:e.name}))),So=`overview`,Co={y:new Date().getFullYear(),m:new Date().getMonth()},wo=null,To=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],Eo=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],Do=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,Oo=e=>{let t=Number(e.attCrit);return t>=50&&t<=100?t:75},ko=e=>{let t=G().find(t=>t.id===e);return t?t.name:``};function Ao(e,t,n,r,i){e.log=e.log||[],e.att=e.att||{},e.marks=e.marks||{};let a=e.att[r]||{p:0,t:0},o=e.log.find(e=>e.d===t&&e.t===n&&e.s===r);if(o){if(o.p===i)return;i?a.p++:a.p=Math.max(0,a.p-1),o.p=i,delete o.est}else e.log.push({d:t,t:n,s:r,p:i}),a.t++,i&&a.p++;e.att[r]=a,e.marks[`${t}|${n}|${ko(r)}`]=i}function jo(e){if(!e.semEnd)return null;let t={},n=new Date(e.semEnd+`T00:00:00`),r=new Date;r.setHours(0,0,0,0),r.setDate(r.getDate()+1);for(let i=0;r<=n&&i<400;i++,r.setDate(r.getDate()+1))((e.tt||{})[To[r.getDay()]]||[]).forEach(e=>{t[e.sub]=(t[e.sub]||0)+1});return t}function Mo(e,t,n){let r=G().filter(t=>(e.att||{})[t.id]&&e.att[t.id].t),i=jo(e),a=[65,70,75,80,85].map(e=>`<button onclick="campusCrit(${e})" style="flex:1;border:0;border-radius:10px;padding:8px 0;font:inherit;font-size:13px;font-weight:700;cursor:pointer;${e===n?`background:var(--n-card);color:var(--n-ind-fg);box-shadow:var(--n-shadow)`:`background:transparent;color:var(--n-sub)`}">${e}%</button>`).join(``),o=r.map(n=>{let r=e.att[n.id],a=r.p/r.t,o=a<t?Math.ceil((t*r.t-r.p)/(1-t)):0,s=a>=t?Math.floor(r.p/t-r.t):0,c=``;if(i&&i[n.name]){let e=i[n.name],a=Math.ceil(t*(r.t+e))-r.p,o=e-Math.max(a,0);c=a>e?`Even attending all ${e} remaining classes gives ${Math.round((r.p+e)/(r.t+e)*100)}%.`:a<=0?`Safe for the semester, even if you miss the ${e} classes left.`:`Of the ${e} classes left, attend at least <b>${a}</b> and miss at most ${o}.`}return`<div style="padding:10px 0;border-top:1px solid var(--n-line)"><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px"><b>${W(n.name)}</b><span style="font-weight:800;color:${o?`var(--n-red-fg)`:`var(--n-grn-fg)`};white-space:nowrap">${o?`Attend `+o+` in a row`:`Can miss `+s}</span></div>
      <div style="font-size:12px;opacity:.78;margin-top:3px">${Math.round(a*100)}% now (${r.p}/${r.t})${c?` · `+c:``}</div></div>`}).join(``);return r.length?`<div style="${K}"><b>To meet your attendance criteria</b><div style="font-size:12px;color:var(--n-sub);margin:8px 0 6px">Minimum attendance your college requires</div><div style="display:flex;gap:4px;background:var(--n-soft);padding:4px;border-radius:14px;margin-bottom:6px">${a}</div>${o}
    ${i?``:`<div style="font-size:12px;opacity:.78;margin-top:8px">Set your semester end date in Goals to also see how many of the remaining classes you must attend.</div>`}</div>`:``}function No(e,t){let n=Object.keys(t).filter(e=>t[e].some(e=>!e.p)).sort();return n.length?`<div style="${K}"><b>Days you were absent</b><div style="font-size:12px;color:var(--n-sub);margin:2px 0 4px">Tap a day to open it in the calendar.</div>${n.map(e=>`<button onclick="campusPickDate('${e}')" style="display:flex;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:10px 0;border:0;border-top:1px solid var(--n-line);background:none;color:inherit;font:inherit;cursor:pointer"><b style="font-size:14px;white-space:nowrap">${Fo(e)}</b><span style="font-size:12px;color:var(--n-red-fg);text-align:right">${t[e].filter(e=>!e.p).map(e=>W(ko(e.s))).join(`, `)}</span></button>`).join(``)}</div>`:`<div style="${K};background:var(--n-grn-bg);border-color:var(--n-grn-bg2)"><b style="color:var(--n-grn-fg)">No absences this month 🎉</b></div>`}function Po(e){let{y:t,m:n}=Co,r=`${t}-${String(n+1).padStart(2,`0`)}`,i=(e.log||[]).filter(e=>e.d.startsWith(r)),a={};i.forEach(e=>{(a[e.d]=a[e.d]||[]).push(e)});let o=i.length,s=i.filter(e=>e.p).length,c=Do(new Date),l=wo||c,u=(new Date(t,n,1).getDay()+6)%7,d=new Date(t,n+1,0).getDate(),f=Array.from({length:u},()=>`<div></div>`).concat(Array.from({length:d},(e,t)=>{let n=`${r}-${String(t+1).padStart(2,`0`)}`,i=a[n]||[],o=i.filter(e=>e.p).length,s=i.length?o===i.length?`var(--n-grn-bg2)`:o===0?`var(--n-red-bg2)`:`var(--n-amb-bg2)`:`var(--n-soft)`,u=i.length?o===i.length?`var(--n-grn-fg)`:o===0?`var(--n-red-fg)`:`var(--n-amb-fg)`:`var(--n-sub)`;return`<button onclick="campusPickDate('${n}')" style="aspect-ratio:1;border:${n===l?`2px solid #4f46e5`:n===c?`2px solid #a5b4fc`:`0`};border-radius:12px;background:${s};color:${u};font:inherit;font-weight:700;font-size:13px;cursor:pointer">${t+1}</button>`})),p={};i.forEach(e=>{let t=p[e.s]||{p:0,t:0};t.t++,e.p&&t.p++,p[e.s]=t});let m={};(e.log||[]).forEach(e=>{let t=e.d.slice(0,7),n=m[t]||{p:0,t:0};n.t++,e.p&&n.p++,m[t]=n});let h=Object.keys(m).sort().slice(-6).map(t=>{let n=m[t],r=Math.round(n.p/n.t*100);return`<div style="display:grid;grid-template-columns:70px 1fr 74px;gap:8px;align-items:center;font-size:12px;margin-top:8px"><span>${Eo[t.slice(5)-1].slice(0,3)} ${t.slice(0,4)}</span><div style="height:8px;background:var(--n-line);border-radius:9px"><div style="height:8px;width:${r}%;background:${r>=Oo(e)?`#10b981`:`#f43f5e`};border-radius:9px"></div></div><span style="text-align:right"><b>${r}%</b> ${n.p}/${n.t}</span></div>`}).join(``),g=To[new Date(l+`T00:00:00`).getDay()],_=((e.tt||{})[g]||[]).map(e=>({t:e.time,s:(G().find(t=>t.name===e.sub)||{}).id})).filter(e=>e.s);(e.log||[]).filter(e=>e.d===l&&!_.some(t=>t.t===e.t&&t.s===e.s)).forEach(e=>_.push({t:e.t,s:e.s}));let v=t=>(e.log||[]).find(e=>e.d===l&&e.t===t.t&&e.s===t.s),y=_.map(e=>{let t=v(e);return`<div style="display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--n-line)"><div style="flex:1;font-size:14px"><b>${W(ko(e.s))}</b><div style="font-size:11px;opacity:.74">${/^\d/.test(e.t)?W(e.t):`Extra class`}</div></div>
    <button onclick="campusLogMark('${l}','${e.t}','${e.s}',1)" style="border:0;border-radius:10px;padding:7px 11px;font-weight:700;background:${t&&t.p?`#16a34a`:`var(--n-grn-bg)`};color:${t&&t.p?`#fff`:`var(--n-grn-fg)`}">Present</button>
    <button onclick="campusLogMark('${l}','${e.t}','${e.s}',0)" style="border:0;border-radius:10px;padding:7px 11px;font-weight:700;background:${t&&!t.p?`#be123c`:`var(--n-red-bg)`};color:${t&&!t.p?`#fff`:`var(--n-red-fg)`}">Absent</button></div>`}).join(``);return G().map(e=>`<option value="${e.id}">${W(e.name)}</option>`).join(``),`<div style="${K}"><div style="display:flex;justify-content:space-between;align-items:center"><button class="btn-ghost" style="padding:6px 12px" onclick="campusMonth(-1)">‹</button><b>${Eo[n]} ${t}</b><button class="btn-ghost" style="padding:6px 12px" onclick="campusMonth(1)">›</button></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:12px;text-align:center;font-size:10px;opacity:.74">${[`M`,`T`,`W`,`T`,`F`,`S`,`S`].map(e=>`<span>${e}</span>`).join(``)}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:6px">${f.join(``)}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;font-size:11px;opacity:.8;margin-top:10px"><span>🟩 All present</span><span>🟨 Mixed</span><span>🟥 Absent</span><span>⬜ No record</span></div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">${[[o,`Classes held`,`var(--n-ind-bg2)`],[s,`Attended`,`var(--n-grn-bg)`],[o?Math.round(s/o*100)+`%`:`—`,Eo[n].slice(0,3)+` attendance`,`var(--n-amb-bg)`]].map(([e,t,n])=>`<div style="background:${n};border-radius:16px;padding:12px;text-align:center;color:var(--n-text)"><div style="font-size:20px;font-weight:800">${e}</div><div style="font-size:11px;opacity:.8">${t}</div></div>`).join(``)}</div>
    ${o?No(i,a):``}
    <div style="${K}"><b>Mark attendance for ${new Date(l+`T00:00:00`).toLocaleDateString(`en-IN`,{weekday:`long`,day:`numeric`,month:`short`})}</b>
      ${y||`<div style="font-size:13px;opacity:.74;margin-top:8px">No classes in your timetable for this day.</div>`}
      <div style="margin-top:12px"><div style="font-size:12px;color:var(--n-sub);margin-bottom:6px">Add an extra class</div>${xo(`xs2`)}<button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusLogExtra('${l}','xs2')">Add as class</button></div>
    ${Object.keys(p).length?`<div style="${K}"><b>${Eo[n]} by subject</b>${Object.entries(p).map(([e,t])=>{let n=Math.round(t.p/t.t*100);return`<div style="display:flex;justify-content:space-between;font-size:13px;margin-top:8px"><span>${W(ko(e))}</span><span><b>${n}%</b> <span style="opacity:.74">${t.p}/${t.t}</span></span></div>`}).join(``)}</div>`:``}
    ${h?`<div style="${K}"><b>Month by month</b>${h}</div>`:``}
    <div style="font-size:11px;opacity:.74;margin:0 2px 10px">The calendar shows classes you marked or estimated. Totals typed directly into a subject have no dates.</div>`}var Fo=e=>new Date(e+`T00:00:00`).toLocaleDateString(`en-IN`,{weekday:`short`,day:`numeric`,month:`short`}),Io=!1,Lo=!1,Ro=e=>`<span style="font-size:11px;font-weight:700;border-radius:99px;padding:3px 10px;white-space:nowrap;background:${e?`var(--n-grn-bg)`:`var(--n-red-bg)`};color:${e?`var(--n-grn-fg)`:`var(--n-red-fg)`}">${e?`✓ Present`:`✕ Absent`}</span>`,zo=e=>`<div style="display:flex;align-items:center;gap:6px;border-top:1px solid var(--n-line)"><button onclick="campusFlip('${e.d}','${e.t}','${e.s}')" style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;text-align:left;padding:10px 0;border:0;background:none;color:inherit;font:inherit;cursor:pointer">
  <span style="flex:1;min-width:0"><b style="font-size:14px">${Fo(e.d)}</b><span style="display:block;font-size:12px;color:var(--n-sub)">${W(ko(e.s))}${/^\d/.test(e.t)?` · `+W(e.t):``}${e.est?` · estimated`:``}</span></span>${Ro(e.p)}</button>
  <button aria-label="Delete this record" onclick="campusDelLog('${e.d}','${e.t}','${e.s}')" style="border:0;background:var(--n-soft);color:var(--n-red-fg);border-radius:10px;width:34px;height:34px;font-size:15px;cursor:pointer;flex:none">🗑</button></div>`,Bo=e=>e.slice().sort((e,t)=>(t.d+t.t).localeCompare(e.d+e.t));function Vo(e){let t=Oo(e),n=t/100,r=e.att||{},i=G(),a=e.log||[],o=i.filter(e=>r[e.id]&&r[e.id].t>0),s=o.filter(e=>r[e.id].p/r[e.id].t<n),c=o.reduce((e,t)=>e+r[t.id].t,0),l=o.reduce((e,t)=>e+r[t.id].p,0),u=c?Math.round(l/c*100):null,d=`<div style="display:flex;gap:6px;margin-bottom:12px;background:var(--n-soft);padding:4px;border-radius:14px">${[[`overview`,`Overview`],[`monthly`,`Calendar`]].map(([e,t])=>`<button onclick="campusAttView('${e}')" style="flex:1;border:0;border-radius:11px;padding:9px;font:inherit;font-weight:700;cursor:pointer;${So===e?`background:var(--n-card);color:var(--n-ind-fg);box-shadow:var(--n-shadow)`:`background:transparent;color:var(--n-sub)`}">${t}</button>`).join(``)}</div>`;if(So===`monthly`)return d+Po(e);let f=2*Math.PI*34,p=`<div style="border-radius:22px;padding:18px;margin-bottom:12px;color:#fff;background:linear-gradient(135deg,#312e81,#4f46e5 60%,#7c3aed);box-shadow:0 10px 26px rgba(79,70,229,.28)">
    <div style="display:flex;align-items:center;gap:16px"><svg width="92" height="92" viewBox="0 0 92 92" style="flex:none"><circle cx="46" cy="46" r="34" stroke="rgba(255,255,255,.25)" stroke-width="9" fill="none"/><circle cx="46" cy="46" r="34" stroke="${u===null?`#94a3b8`:u>=t?`#34d399`:`#fb7185`}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${(f*(u||0)/100).toFixed(1)} ${f.toFixed(1)}" transform="rotate(-90 46 46)"/>
      <text x="46" y="52" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${u===null?`—`:u+`%`}</text></svg>
      <div style="min-width:0"><div style="font-size:13px;opacity:.9">Overall attendance</div><div style="font-size:12px;opacity:.85;margin-top:2px">${c?`${l} of ${c} classes attended`:`No classes recorded yet`}</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"><span style="background:rgba(255,255,255,.18);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:700">Criteria ${t}%</span><span style="background:rgba(255,255,255,.18);border-radius:99px;padding:4px 10px;font-size:11px;font-weight:700">${o.length} of ${i.length} subjects</span>${s.length?`<span style="background:#fb7185;color:#4c0519;border-radius:99px;padding:4px 10px;font-size:11px;font-weight:800">${s.length} below</span>`:``}</div></div></div>
    ${c&&o.length<i.length?`<div style="font-size:12px;margin-top:12px;background:rgba(255,255,255,.14);border-radius:12px;padding:9px 11px">This figure uses only ${o.length} of your ${i.length} subjects, so it is not your full attendance yet. Add the other subjects for an accurate overall number.</div>`:``}</div>`,m=Do(new Date),h=To[new Date().getDay()],g=((e.tt||{})[h]||[]).map(e=>({t:e.time,s:(i.find(t=>t.name===e.sub)||{}).id})).filter(e=>e.s);a.filter(e=>e.d===m&&!g.some(t=>t.t===e.t&&t.s===e.s)).forEach(e=>g.push({t:e.t,s:e.s}));let _=`<div style="${K}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Mark today</b><span style="font-size:12px;color:var(--n-sub)">${Fo(m)}</span></div>
    ${g.map(e=>{let t=a.find(t=>t.d===m&&t.t===e.t&&t.s===e.s);return`<div style="display:flex;align-items:center;gap:8px;padding:10px 0;border-top:1px solid var(--n-line)"><div style="flex:1;min-width:0;font-size:14px"><b>${W(ko(e.s))}</b><div style="font-size:11px;color:var(--n-sub)">${/^\d/.test(e.t)?W(e.t):`Extra class`}</div></div>
      <button onclick="campusLogMark('${m}','${e.t}','${e.s}',1)" style="border:0;border-radius:10px;padding:8px 12px;font-weight:700;background:${t&&t.p?`#16a34a`:`var(--n-grn-bg)`};color:${t&&t.p?`#fff`:`var(--n-grn-fg)`}">Present</button>
      <button onclick="campusLogMark('${m}','${e.t}','${e.s}',0)" style="border:0;border-radius:10px;padding:8px 12px;font-weight:700;background:${t&&!t.p?`#be123c`:`var(--n-red-bg)`};color:${t&&!t.p?`#fff`:`var(--n-red-fg)`}">Absent</button></div>`}).join(``)||`<div style="font-size:13px;color:var(--n-sub);margin-top:8px">No classes in your timetable for today.</div>`}
    <div style="margin-top:12px"><div style="font-size:12px;color:var(--n-sub);margin-bottom:6px">Add an extra class</div>${xo(`xs`)}<button class="btn-gold" style="padding:10px 16px;margin-top:10px" onclick="campusLogExtra('${m}','xs')">Add as class</button></div></div>`,v=Bo(a.filter(e=>!Lo||!e.p)),y=Io?v:v.slice(0,8),ee=o.reduce((e,t)=>e+Math.max(0,r[t.id].t-a.filter(e=>e.s===t.id).length),0),b=(e,t,n)=>`<button onclick="campusRec('${n}')" style="border:0;border-radius:99px;padding:5px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;${e?`background:var(--n-ind-fg);color:var(--n-card)`:`background:var(--n-ind-bg);color:var(--n-ind-fg)`}">${t}</button>`,te=`<div style="${K}"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>Attendance record</b><div style="display:flex;gap:6px">${b(!Lo,`All`,`all`)}${b(Lo,`Absent only`,`absent`)}</div></div>
    <div style="font-size:12px;color:var(--n-sub);margin:4px 0 6px">Every day you were present or absent. Tap a row to switch it.</div>
    ${y.map(zo).join(``)||`<div style="font-size:13px;color:var(--n-sub);padding:10px 0">${Lo?`No absences recorded.`:`No dated records yet. Mark today's classes above to start your record.`}</div>`}
    ${v.length>8?`<button onclick="campusRec('${Io?`less`:`more`}')" style="width:100%;border:0;background:none;color:var(--n-ind-fg);font:inherit;font-weight:700;padding:10px 0 0;cursor:pointer">${Io?`Show fewer`:`Show all ${v.length}`}</button>`:``}
    ${ee?`<div style="font-size:11px;color:var(--n-sub);margin-top:8px">${ee} class${ee>1?`es`:``} came from totals typed in by hand, so their dates are unknown.</div>`:``}</div>`,ne=e.estimated?`<div style="${K};background:var(--n-amb-bg);border-color:var(--n-amb-bg2);font-size:13px">Some totals were <b>estimated from your timetable</b> and assume you attended every class. Switch any day in the record above.</div>`:``,x=!e.estimated&&Object.values(e.tt||{}).some(e=>e.length)?`<details style="${K}"><summary style="cursor:pointer;font-weight:700">Estimate classes held so far</summary><div style="font-size:12px;color:var(--n-sub);margin:8px 0">Enter the date your semester began and the app counts classes from your timetable.</div>
    <input id="cp-start" type="date" value="${W(e.semStart||``)}" style="${q}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusEstimate()">Estimate classes held</button></details>`:``,re=i.map(e=>{let i=r[e.id]||{p:0,t:0},o=i.t?Math.round(i.p/i.t*100):null,s=i.t&&o<t?Math.ceil((n*i.t-i.p)/(1-n)):0,c=i.t&&o>=t?Math.floor(i.p/n-i.t):0,l=Bo(a.filter(t=>t.s===e.id)),u=l.slice(0,12).reverse().map(e=>`<span title="${Fo(e.d)}" style="width:10px;height:10px;border-radius:50%;background:${e.p?`#10b981`:`#f43f5e`};display:inline-block"></span>`).join(``),d=i.t?s?`Attend the next ${s} classes to reach ${t}%`:`You can miss ${c} more and stay at ${t}%`:`No classes marked yet`;return`<div style="${K}"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>${e.icon||`📘`} ${W(e.name)}</b><b style="font-size:17px;color:${o===null?`var(--n-sub)`:o>=t?`var(--n-grn-fg)`:`var(--n-red-fg)`}">${o===null?`–`:o+`%`}</b></div>
      <div style="position:relative;height:8px;background:var(--n-line);border-radius:9px;margin:10px 0 6px"><div style="height:8px;width:${o||0}%;background:${o===null||o>=t?`#10b981`:`#f43f5e`};border-radius:9px"></div><div style="position:absolute;top:-3px;left:${t}%;width:2px;height:14px;background:var(--n-text)"></div></div>
      <div style="font-size:12px;color:var(--n-sub)">${i.p}/${i.t} classes · ${d}</div>
      ${u?`<div style="display:flex;gap:4px;align-items:center;margin-top:8px"><span style="font-size:11px;color:var(--n-sub);margin-right:4px">Last ${Math.min(12,l.length)}</span>${u}</div>`:``}
      <div style="display:flex;gap:6px;margin-top:10px"><button class="btn-gold" style="padding:8px 14px;font-size:13px" onclick="campusMark('${e.id}',1)">Present</button><button class="btn-ghost" style="padding:8px 14px;font-size:13px" onclick="campusMark('${e.id}',0)">Absent</button><button class="btn-ghost" style="padding:8px 12px;font-size:13px" onclick="campusMark('${e.id}',-1)">Undo</button></div>
      <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12px;font-weight:700;color:var(--n-ind-fg)">Class records (${l.length}) and edit totals</summary>
        ${l.slice(0,20).map(zo).join(``)||`<div style="font-size:12px;color:var(--n-sub);padding:8px 0">No dated records yet.</div>`}
        <button onclick="campusResetSub('${e.id}')" style="margin-top:10px;border:0;background:var(--n-red-bg);color:var(--n-red-fg);border-radius:10px;padding:8px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer">Delete this subject's attendance</button>
        <div style="display:flex;gap:6px;align-items:center;margin-top:10px;font-size:12px"><span>Attended</span><input id="cp-ap-${e.id}" type="number" min="0" value="${i.p}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--n-line);background:transparent;color:inherit"><span>of</span><input id="cp-at-${e.id}" type="number" min="0" value="${i.t}" style="width:64px;padding:6px;border-radius:8px;border:1px solid var(--n-line);background:transparent;color:inherit"><button class="btn-ghost" style="padding:6px 10px" onclick="campusSetAtt('${e.id}')">Save</button></div></details></div>`}).join(``);return d+p+_+Mo(e,n,t)+te+ne+x+`<div style="font-weight:700;margin:6px 2px 8px">By subject</div>`+(re||`<p>No subjects found.</p>`)+`<div style="${K};border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">Delete attendance data</b><div style="font-size:12px;color:var(--n-sub);margin:4px 0 10px">Removes every total, dated record and calendar entry saved on this device. You can also delete a single day with the bin icon, or one subject inside its card.</div>
    <button onclick="campusResetAtt()" style="border:0;background:#be123c;color:#fff;border-radius:12px;padding:10px 16px;font:inherit;font-weight:700;cursor:pointer">Delete all attendance data</button></div>`}function Ho(e){let t=fo[e.id];return t?`<div style="margin:10px 0 0 28px;font-size:12px"><b>Uploading ${W(t.name)}… ${t.pct}%</b><div style="height:6px;background:var(--n-ind-bg2);border-radius:9px;margin-top:6px"><div style="height:6px;width:${t.pct}%;background:#4f46e5;border-radius:9px"></div></div></div>`:e.file?`<div style="margin:10px 0 0 28px;background:var(--n-ind-bg);border:1px solid var(--n-ind-bg2);border-radius:14px;padding:10px"><div style="font-size:13px"><b>📎 ${W(e.file.name)}</b> <span style="opacity:.74">· ${po(e.file.size)}</span></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn-gold" style="padding:7px 12px;font-size:12px" onclick="campusShare('${e.id}')">Share link</button><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusCopy('${e.id}')">Copy link</button>
    <a class="btn-ghost" style="padding:7px 12px;font-size:12px;text-decoration:none" href="${W(e.file.url)}" target="_blank" rel="noopener">Open</a><button class="btn-ghost" style="padding:7px 12px;font-size:12px" onclick="campusRemoveFile('${e.id}')">Remove</button></div>
    <div style="font-size:11px;opacity:.74;margin-top:6px">Anyone with this link can view the file. Remove it when you no longer need to share it.</div></div>`:`<label style="display:inline-block;margin:10px 0 0 28px;font-size:12px;font-weight:600;color:var(--n-ind-fg);background:var(--n-ind-bg);border-radius:10px;padding:7px 12px;cursor:pointer">📎 Attach document<input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,image/*" style="display:none" onchange="campusUpload('${e.id}',this)"></label>`}function Uo(e){let t=(e.tasks||[]).slice().sort((e,t)=>e.done-t.done||String(e.due).localeCompare(String(t.due)));G().map(e=>`<option value="${W(e.name)}">${W(e.name)}</option>`).join(``);let n=Do(new Date);return`<div style="${K}"><b>Add assignment or test</b>
    <input id="cp-title" placeholder="e.g. Moot memorial draft" style="${q}"><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Subject</div>${xo(`ts`,!0)}
    <input id="cp-due" type="date" style="${q}"><button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddTask()">Add</button></div>`+(t.map(e=>`<div style="${K};${e.done?`opacity:.74`:``}"><div style="display:flex;gap:10px;align-items:flex-start">
      <input type="checkbox" ${e.done?`checked`:``} onchange="campusToggleTask('${e.id}')" style="margin-top:4px">
      <div style="flex:1"><b style="${e.done?`text-decoration:line-through`:``}">${W(e.title)}</b>
      <div style="font-size:12px;opacity:.78">${W(e.sub)} · ${e.due?(e.due<n&&!e.done?`<span style='color:var(--n-red-fg)'>Overdue `:`<span>Due `)+W(e.due)+`</span>`:`No date`}</div></div>
      <button class="btn-ghost" style="padding:4px 9px" onclick="campusDelTask('${e.id}')">✕</button></div>${Ho(e)}</div>`).join(``)||`<p style='opacity:.7'>Nothing pending. Add your first assignment above.</p>`)}function Wo(e){let t=e.grades||{},n=0,r=0,i=G().map(e=>{let i=Number(e.credits)||4,a=t[e.id];return a&&co[a]!==void 0&&(n+=co[a]*i,r+=i),`<div style="${K};display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>${W(e.name)}</b><div style="font-size:12px;opacity:.78">${i} credits</div></div>
      <select onchange="campusGrade('${e.id}',this.value)" style="padding:8px;border-radius:10px;border:1px solid var(--n-line);background:transparent;color:inherit">
      <option value="">Grade</option>${Object.keys(co).map(e=>`<option ${a===e?`selected`:``}>${e}</option>`).join(``)}</select></div>`}).join(``),a=es(),o=r?n/r:0;return`<div style="${K};background:linear-gradient(135deg,var(--n-amb-fg),#f59e0b);color:#fff;border:0"><div style="font-size:12px;opacity:.85">SGPA this semester</div>
    <div style="font-size:42px;font-weight:800">${r?o.toFixed(2):`—`}</div>
    <div style="position:relative;height:9px;background:rgba(255,255,255,.3);border-radius:9px;margin:8px 0"><div style="height:9px;width:${o*10}%;background:#fff;border-radius:9px"></div>${a.tg?`<div style="position:absolute;top:-3px;left:${a.tg*10}%;width:3px;height:15px;background:var(--n-text);border-radius:2px"></div>`:``}</div>
    <div style="font-size:13px">${a.tg?`Target ${a.tg}. ${W(a.sg?a.sg.text:``)}`:`Set a target SGPA in Goals to see the grades you need.`}</div>
    <div style="font-size:12px;opacity:.85;margin-top:6px">${r} of ${G().reduce((e,t)=>e+(Number(t.credits)||4),0)} credits graded</div></div>
    <div style="font-size:11px;opacity:.74;margin:0 2px 10px">Uses a 10-point scale (O=10, A+=9, A=8, B+=7, B=6, C=5, P=4, F=0). Check your university's grade table.</div>${$o(e)}<div style="font-weight:700;margin:6px 2px 8px">This semester's grades</div>${i}`}function Go(e){let t=e.tt||{},n=[...new Set(lo.flatMap(e=>(t[e]||[]).map(e=>e.time)))].sort(),r=lo.reduce((e,n)=>e+(t[n]||[]).length,0);if(!r)return`<div style="${K};text-align:center;padding:22px"><div style="font-size:34px">🗓️</div><b>No timetable yet</b><div style="font-size:13px;opacity:.78;margin-top:4px">Upload your timetable above, or add classes by hand below.</div></div>`;let i=e=>{let t=G().find(t=>t.name===e);return t&&t.color||`#6366f1`},a=lo.filter(e=>(t[e]||[]).length||[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`].includes(e)),o=(e,n)=>(t[e]||[]).filter(e=>e.time===n).map(e=>`<div style="background:${i(e.sub)}22;border-left:3px solid ${i(e.sub)};border-radius:8px;padding:5px 6px;font-size:11px;line-height:1.25"><b>${W(e.sub)}</b>${e.room?`<div style="opacity:.74">${W(e.room)}</div>`:``}</div>`).join(``);return`<div style="${K};padding:10px"><div style="display:flex;justify-content:space-between;align-items:center;padding:4px 6px 8px"><b>Your week</b><span style="font-size:12px;opacity:.78">${r} classes a week</span></div>
    <div style="overflow-x:auto"><table style="border-collapse:separate;border-spacing:4px;min-width:${70+a.length*92}px;width:100%;table-layout:fixed"><thead><tr><th style="width:52px"></th>${a.map(e=>`<th style="font-size:12px;padding:6px 0;border-radius:8px;${e===[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`][new Date().getDay()]?`background:#4f46e5;color:#fff`:`background:var(--n-soft)`}">${e}</th>`).join(``)}</tr></thead>
    <tbody>${n.map(e=>`<tr><td style="font-size:11px;font-weight:700;color:var(--n-ind-fg);vertical-align:top;padding-top:6px">${W(e)}</td>${a.map(t=>`<td style="vertical-align:top">${o(t,e)}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div></div>`}function Ko(e){let t=e.tt||{},n=`<div style="${K}"><b>📷 Timetable photo</b><div style="font-size:12px;opacity:.78;margin:4px 0 8px">Keep a picture of your official timetable handy. Saved on this device.</div>
    ${e.ttimg?`<img src="${e.ttimg}" style="width:100%;border-radius:10px;margin-bottom:8px" alt="Timetable"><button class="btn-ghost" style="padding:6px 12px" onclick="campusDelPhoto()">Remove photo</button>`:`<input type="file" accept="image/*" onchange="campusPhoto(this)">`}</div>`;return G().map(e=>`<option value="${W(e.name)}">${W(e.name)}</option>`).join(``),Go(e)+n+`<div style="${K}"><b>Add a class</b><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Day</div>${bo(`td`,lo.map(e=>({v:e,l:e})))}
    <input id="cp-time" type="time" style="${q}"><div style="font-size:12px;color:var(--n-sub);margin:10px 0 6px">Subject</div>${xo(`tt`,!0)}<input id="cp-room" placeholder="Room (optional)" style="${q}">
    <button class="btn-gold" style="margin-top:10px;padding:9px 16px" onclick="campusAddClass()">Add</button></div><div style="font-weight:700;margin:6px 2px 8px">Edit classes</div>`+lo.map(e=>`<div style="${K}"><b>${e}</b>${(t[e]||[]).slice().sort((e,t)=>e.time.localeCompare(t.time)).map((t,n)=>`<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:13px">
        <span><b>${W(t.time)}</b> · ${W(t.sub)}${t.room?` · `+W(t.room):``}</span><a href="#" onclick="campusDelClass('${e}',${n});return false" style="color:var(--n-red-fg)">remove</a></div>`).join(``)||`<div style='font-size:12px;opacity:.74;margin-top:6px'>No classes</div>`}</div>`).join(``)}var qo=10,Jo={nfsu1:1,nfsu:2,nfsu3:3,nfsu4:4,nfsu5:5,nfsu6:6,nfsu7:7,nfsu8:8,nfsu9:9,nfsu10:10},Yo=[``,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`],Xo=null;function Zo(e){let t=Jo[localStorage.getItem(`activeCourse`)]||0,n=G(),r=0,i=0;n.forEach(t=>{let n=Number(t.credits)||4,a=(e.grades||{})[t.id];a&&co[a]!==void 0&&(r+=co[a]*n,i+=n)});let a=[];for(let n=1;n<=qo;n++){let o=(e.hist||{})[n];n===t&&i?a.push({n,sgpa:r/i,cr:i,live:!0}):o&&Number(o.sgpa)>0&&a.push({n,sgpa:Number(o.sgpa),cr:Number(o.credits)||24})}let o=a.reduce((e,t)=>e+t.sgpa*t.cr,0),s=a.reduce((e,t)=>e+t.cr,0),c=s?o/s:null,l=a.length?s/a.length:24,u=a.length?Math.max(...a.map(e=>e.n)):0,d=qo-u,f=d*l,p=Number(e.goalCpi)||0,m=d>0&&p?(p*(s+f)-o)/f:null,h=d>0&&s?(o+10*f)/(s+f):c,g=a.length?a[a.length-1].sgpa:null;return{rows:a,cpi:c,C:s,avgCr:l,last:u,fut:d,Cf:f,pts:o,goal:p,need:m,best:h,pace:d>0&&s&&g?(o+g*f)/(s+f):c,latest:g,cur:t}}function Qo(e,t){let n=e=>10+(10-Math.max(5,e))/5*156,r=298/qo,i=e=>26+(e-.5)*r,a=Object.fromEntries(e.rows.map(e=>[e.n,e])),o=0,s=0,c=[],l=[],u=[];for(let d=1;d<=qo;d++){let f=a[d];f?(o+=f.sgpa*f.cr,s+=f.cr,c.push([i(d),n(o/s)]),u.push(`<rect x="${i(d)-r*.3}" y="${n(f.sgpa)}" width="${r*.6}" height="${166-n(f.sgpa)}" rx="5" fill="${f.live?`#6366f1`:`#a5b4fc`}"/>`),d===e.last&&l.push([i(d),n(o/s)])):d>e.last&&t!==null&&s&&(o+=t*e.avgCr,s+=e.avgCr,l.push([i(d),n(o/s)]),u.push(`<rect x="${i(d)-r*.3}" y="${n(t)}" width="${r*.6}" height="${166-n(t)}" rx="5" style="fill:var(--n-ind-bg2)" stroke="#a5b4fc" stroke-dasharray="3 3"/>`))}let d=e=>e.map((e,t)=>(t?`L`:`M`)+e[0].toFixed(1)+` `+e[1].toFixed(1)).join(` `);return`<svg viewBox="0 0 330 190" style="width:100%;height:auto">${[6,8,10].map(e=>`<line x1="26" x2="326" y1="${n(e)}" y2="${n(e)}" style="stroke:var(--n-line)"/><text x="2" y="${n(e)+3}" font-size="9" fill="#94a3b8">${e}</text>`).join(``)}
    ${e.goal?`<line x1="26" x2="326" y1="${n(e.goal)}" y2="${n(e.goal)}" stroke="#10b981" stroke-width="1.5" stroke-dasharray="5 4"/><text x="326" y="${n(e.goal)-4}" font-size="9" text-anchor="end" fill="#059669">Goal ${e.goal}</text>`:``}
    ${u.join(``)}${c.length>1?`<path d="${d(c)}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>`:``}${l.length>1?`<path d="${d(l)}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>`:``}
    ${c.map(e=>`<circle cx="${e[0]}" cy="${e[1]}" r="3.5" fill="#f59e0b"/>`).join(``)}
    ${Array.from({length:qo},(e,t)=>`<text x="${i(t+1)}" y="182" font-size="9" text-anchor="middle" fill="#64748b">${Yo[t+1]}</text>`).join(``)}</svg>`}function $o(e){let t=Zo(e),n=Xo===null?t.need!==null&&t.need>0?Math.min(10,Math.max(5,t.need)):t.latest||8:Xo,r=t.goal&&t.cpi!==null?t.goal-t.cpi:null,i=t.cpi===null?`Add your past semesters below to see your CPI.`:t.goal?r<=0?`You have reached your goal CPI. Keep it up.`:t.fut===0?`You are ${r.toFixed(2)} short of your goal, and no semesters are left.`:t.need>10?`Even perfect 10s every semester would give a CPI of ${t.best.toFixed(2)}, below your goal.`:`You need an average SGPA of <b>${Math.max(t.need,0).toFixed(2)}</b> in the next ${t.fut} semester${t.fut>1?`s`:``}.`:`Set a goal CPI to see how far you are.`,a=e=>t.rows.length&&t.fut>0?((t.pts+e*t.Cf)/(t.C+t.Cf)).toFixed(2):t.cpi===null?`—`:t.cpi.toFixed(2),o=Array.from({length:qo},(n,r)=>{let i=r+1,a=(e.hist||{})[i]||{},o=t.rows.find(e=>e.n===i&&e.live);return`<div style="display:grid;grid-template-columns:48px 1fr 1fr;gap:8px;align-items:center;margin-top:8px"><b style="font-size:13px">Sem ${Yo[i]}</b>${o?`<span style="grid-column:2 / 4;font-size:12px;opacity:.78">Calculated from your grades below (${o.sgpa.toFixed(2)})</span>`:`<input id="cp-h-s-${i}" type="number" step="0.01" min="0" max="10" value="${W(a.sgpa||``)}" placeholder="SGPA" style="${q};margin:0"><input id="cp-h-c-${i}" type="number" min="0" value="${W(a.credits||``)}" placeholder="Credits (24)" style="${q};margin:0">`}</div>`}).join(``);return`<div style="${K};background:linear-gradient(135deg,#312e81,#4f46e5 60%,#7c3aed);color:#fff;border:0">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;opacity:.8">Cumulative CPI</div><div style="font-size:44px;font-weight:800;line-height:1.1">${t.cpi===null?`—`:t.cpi.toFixed(2)}</div></div>
        <div style="text-align:right"><div style="font-size:12px;opacity:.8">Goal CPI</div><div style="font-size:26px;font-weight:800">${t.goal||`—`}</div>${r===null?``:`<span style="font-size:11px;background:rgba(255,255,255,.2);border-radius:99px;padding:3px 10px">${r<=0?`Goal reached`:r.toFixed(2)+` to go`}</span>`}</div></div>
      <div style="position:relative;height:9px;background:rgba(255,255,255,.25);border-radius:9px;margin:14px 0 8px"><div style="height:9px;width:${(t.cpi||0)*10}%;background:#fff;border-radius:9px"></div>${t.goal?`<div style="position:absolute;top:-4px;left:${t.goal*10}%;width:3px;height:17px;background:#34d399;border-radius:2px"></div>`:``}</div>
      <div style="font-size:13px">${i}</div>
      <div style="display:flex;gap:8px;margin-top:12px"><input id="cp-gcpi" type="number" step="0.1" min="0" max="10" value="${W(e.goalCpi||``)}" placeholder="Goal CPI e.g. 8.5" style="${q};margin:0;background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.35)"><button class="btn-gold" style="padding:0 16px;margin:0;background:#fff!important;color:#312e81!important;box-shadow:none!important" onclick="campusSaveGoalCpi()">Save</button></div></div>
    <div style="${K}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Your SGPA and CPI trend</b><span style="font-size:11px;opacity:.74">${t.rows.length} of ${qo} semesters</span></div>
      <div id="cp-chart" style="margin-top:8px">${Qo(t,t.fut>0&&t.rows.length?n:null)}</div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11px;opacity:.92;margin-top:6px"><span>▇ SGPA</span><span style="color:var(--n-amb-fg)">━ CPI</span><span style="color:var(--n-grn-fg)">┅ Goal</span><span>▢ Projected</span></div></div>
    ${t.rows.length&&t.fut>0?`<div style="${K}"><b>What if I score…</b><div style="font-size:12px;opacity:.78">Drag to see your CPI when you score this SGPA in each of the next ${t.fut} semesters.</div>
      <input id="cp-wi" type="range" min="5" max="10" step="0.1" value="${n.toFixed(1)}" oninput="campusWhatIf(this.value)" style="width:100%;margin:12px 0">
      <div id="cp-wi-out" style="font-size:14px">Every semester <b>${n.toFixed(1)}</b> → final CPI <b style="color:var(--n-ind-fg);font-size:20px">${a(n)}</b></div>
      <div style="font-size:12px;opacity:.78;margin-top:6px">At your latest SGPA (${t.latest.toFixed(2)}) you would finish on <b>${t.pace.toFixed(2)}</b>. Best possible: <b>${t.best.toFixed(2)}</b>.</div></div>`:``}
    <details style="${K}" ${t.rows.length?``:`open`}><summary style="cursor:pointer;font-weight:700">Past semesters</summary><div style="font-size:12px;opacity:.78;margin-top:6px">Enter the SGPA from each marksheet. Credits default to 24.</div>${o}
      <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveHist()">Save semesters</button></details>`}function es(){let e=go(),t=G(),n=window.state&&window.state.progress||{},r=0,i=0;t.forEach(e=>(e.units||[]).forEach(t=>(t.topics||[]).forEach((a,o)=>{r++,n[`${e.id}-${t.id}-${o}`]&&i++})));let a=r-i,o=e.semEnd?new Date(e.semEnd+`T00:00:00`):null,s=o?Math.max(1,Math.ceil((o-new Date(new Date().toDateString()))/6048e5)):null,c=Object.values(e.att||{}).reduce((e,t)=>({p:e.p+t.p,t:e.t+t.t}),{p:0,t:0}),l=Object.values(e.tt||{}).reduce((e,t)=>e+t.length,0),u=c.t?Math.round(c.p/c.t*100):null,d=Oo(e),f=d/100,p=c.t&&c.p/c.t<f?Math.ceil((f*c.t-c.p)/(1-f)):0,m=c.t&&!p?Math.floor(c.p/f-c.t):0,h=0,g=0,_=0;t.forEach(t=>{let n=Number(t.credits)||4;_+=n;let r=(e.grades||{})[t.id];r&&co[r]!==void 0&&(h+=co[r]*n,g+=n)});let v=Number(e.targetSgpa)||0,y=_-g,ee=null;if(v&&y>0){let e=(v*_-h)/y,t=ho.find(([,t])=>t>=e);ee=e>10?{text:`Target ${v} is above the maximum for the remaining subjects`}:e<=4?{text:`You only need passing grades (P or better) to reach ${v}`}:{text:`Aim for ${t?t[0]:`O`} or better in the remaining subjects (average ${e.toFixed(1)} points)`}}else v&&(ee={text:`Your SGPA is ${(h/g).toFixed(2)} against a target of ${v}`});let b=Zo(e);return{attSubs:t.filter(t=>(e.att||{})[t.id]&&e.att[t.id].t>0).length,subsTotal:t.length,crit:d,cpi:b.cpi===null?null:b.cpi.toFixed(2),goalCpi:b.goal,needAvg:b.need,futSem:b.fut,bestCpi:b.best,total:r,done:i,left:a,pctDone:r?Math.round(i/r*100):0,weeks:s,perWeek:s&&a?Math.ceil(a/s):null,end:e.semEnd,pct:u,need:p,spare:m,cpw:l,weeksNeeded:p&&l?Math.ceil(p/l):null,sg:ee,tg:v,sgpa:g?(h/g).toFixed(2):null}}var ts=e=>`<div style="${K};background:linear-gradient(135deg,var(--n-ind-bg),#fff)"><b>${e===`timetable`?`📥 Add your timetable`:`📥 Import attendance`}</b>
  <div style="font-size:12px;opacity:.78;margin:4px 0 10px">Upload a ${e===`timetable`?`photo, PDF or Excel sheet of your timetable`:`photo, PDF or Excel sheet of your attendance`}. It is read on this phone and not uploaded. Check the result before adding it.</div>
  <label class="btn-gold" style="display:inline-block;padding:10px 18px;cursor:pointer">Choose photo, PDF or Excel<input type="file" accept="image/*,.pdf,.xlsx,.xls,.csv" style="display:none" onchange="campusScan('${e}',this)"></label></div>`;function ns(){if(!U)return``;if(U.busy)return`<div style="${K}"><b>Reading image…</b><div id="cp-scan-status" style="font-size:13px;margin-top:6px">${W(U.msg)}</div></div>`;if(U.err)return`<div style="${K};border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">Could not read the image</b><div style="font-size:13px;margin-top:6px">${W(U.err)}</div><button class="btn-ghost" style="margin-top:8px;padding:6px 12px" onclick="campusScanDiscard()">Close</button></div>`;let e=e=>G().map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${W(t.name)}</option>`).join(``),t=U.rows.map((t,n)=>U.kind===`timetable`?`<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${n}" ${t.ok?`checked`:``}>
        <select id="cp-sd-${n}" style="${q};margin:0"><option value="">Day</option>${lo.map(e=>`<option ${e===t.day?`selected`:``}>${e}</option>`).join(``)}</select>
        <input id="cp-st-${n}" type="time" value="${W(t.time)}" style="${q};margin:0"><span></span><select id="cp-ss-${n}" style="${q};margin:0;grid-column:2 / 4">${e(t.subId)}</select></div>`:`<div style="display:grid;grid-template-columns:auto 1fr 1fr;gap:6px;margin-top:8px;align-items:center"><input type="checkbox" id="cp-sk-${n}" checked>
        <select id="cp-ss-${n}" style="${q};margin:0;grid-column:2 / 4">${e(t.subId)}</select><span></span>
        <input id="cp-sp-${n}" type="number" min="0" value="${t.p}" style="${q};margin:0" aria-label="Attended"><input id="cp-sq-${n}" type="number" min="0" value="${t.t}" style="${q};margin:0" aria-label="Total"></div>`).join(``);return`<div style="${K};border-color:#93c5fd"><b>${U.rows.length?`Found ${U.rows.length} ${U.kind===`timetable`?U.rows.length>1?`classes`:`class`:U.rows.length>1?`subjects`:`subject`}. Check and fix before adding.`:`Nothing recognisable found.`}</b>
    ${U.kind===`attendance`&&U.rows.length?`<div style="font-size:12px;opacity:.78">Left box: classes attended. Right box: classes held.</div>`:``}${t}
    <div style="margin-top:10px;display:flex;gap:8px">${U.rows.length?`<button class="btn-gold" style="padding:8px 16px" onclick="campusScanApply()">Add selected</button>`:``}<button class="btn-ghost" style="padding:8px 14px" onclick="campusScanDiscard()">Discard</button></div>
    <details style="margin-top:10px"><summary style="font-size:12px;opacity:.78">What the scanner read</summary><pre style="white-space:pre-wrap;font-size:11px">${W(U.raw)}</pre></details></div>`}function rs(e){let t=es();return`<div style="${K}"><b>Set your goals</b><label style="display:block;font-size:12px;margin-top:10px">Semester end or exam start date</label><input id="cp-end" type="date" value="${W(e.semEnd||``)}" style="${q}">
    <label style="display:block;font-size:12px;margin-top:10px">Semester start date</label><input id="cp-ss" type="date" value="${W(e.semStart||``)}" style="${q}">
    <label style="display:block;font-size:12px;margin-top:10px">Target SGPA (out of 10)</label><input id="cp-tg" type="number" step="0.1" min="0" max="10" value="${W(e.targetSgpa||``)}" style="${q}">
    <button class="btn-gold" style="margin-top:12px;padding:9px 16px" onclick="campusSaveGoals()">Save goals</button></div>
    <div style="${K}"><b>Your weekly targets</b>${is(t,(e,t)=>`<div style="display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--n-line);font-size:14px"><span>${e}</span><span>${t}</span></div>`)}</div>`}function is(e,t){return t(`📖`,e.total?e.perWeek?`Cover about <b>${e.perWeek} topics a week</b> to finish the syllabus by ${W(e.end)}. ${e.pctDone}% done, ${e.left} topics left.`:`${e.pctDone}% of the syllabus is done (${e.left} topics left). Set your semester end date to get a weekly target.`:`Open the Syllabus section and tick topics as you finish them.`)+t(`🙋`,e.pct===null?`Add your attendance to get a target.`:e.need?`Attendance is ${e.pct}%. <b>Attend your next ${e.need} classes</b>${e.weeksNeeded?` (about ${e.weeksNeeded} week${e.weeksNeeded>1?`s`:``} of classes)`:``} to reach ${e.crit}%.`:`Attendance is ${e.pct}%. You can miss up to <b>${e.spare}</b> more classes and stay at ${e.crit}%.`)+t(`🎯`,e.sg?e.sg.text:`Set a target SGPA to see the grades you need.`)+(e.cpi?t(`📈`,e.goalCpi?Number(e.cpi)>=e.goalCpi?`CPI ${e.cpi} meets your goal of ${e.goalCpi}.`:e.futSem===0?`CPI ${e.cpi} is below your goal of ${e.goalCpi}.`:e.needAvg>10?`Your goal CPI of ${e.goalCpi} is out of reach. The best possible is ${e.bestCpi.toFixed(2)}.`:`CPI ${e.cpi} → goal ${e.goalCpi}. Score an average SGPA of <b>${e.needAvg.toFixed(2)}</b> in the next ${e.futSem} semesters.`:`Your CPI is ${e.cpi}. Set a goal CPI in the SGPA & CPI tab.`):``)}function as(){try{return os()}catch{return`<div style="${K}"><b>This section hit a problem</b><div style="font-size:13px;color:var(--n-sub);margin:6px 0 10px">Your saved campus data may be damaged. You can try again, or clear this section's data and start fresh.</div>
      <button class="btn-gold" style="padding:9px 16px" onclick="campusReset()">Clear campus data</button></div>`}}function os(){let e=go(),t={nfsu1:`I`,nfsu:`II`,nfsu3:`III`,nfsu4:`IV`,nfsu5:`V`,nfsu6:`VI`,nfsu7:`VII`,nfsu8:`VIII`,nfsu9:`IX`,nfsu10:`X`}[localStorage.getItem(`activeCourse`)]||``,n=[[`attendance`,`✅`,`Attendance`],[`tasks`,`📝`,`Assignments`],[`grades`,`📈`,`SGPA & CPI`],[`timetable`,`🗓️`,`Timetable`],[`goals`,`🎯`,`Goals`]],r=(uo===`attendance`||uo===`timetable`?U&&U.kind===uo?ns():uo===`attendance`?``:ts(uo):``)+{attendance:Vo,tasks:Uo,grades:Wo,timetable:Ko,goals:rs}[uo](e)+(uo===`attendance`&&So===`overview`?U&&U.kind===`attendance`?``:`<details style="${K}"><summary style="cursor:pointer;font-weight:700">Import attendance from a photo, PDF or Excel</summary><div style="margin-top:10px">${ts(`attendance`)}</div></details>`:``);return setTimeout(()=>{let e=document.querySelector(`.header`);e&&document.documentElement.style.setProperty(`--hdr-h`,e.offsetHeight+`px`)},0),`<div class="fade-in"><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:6px"><div><div style="font-size:24px;font-weight:800;line-height:1.1">Campus</div><div style="font-size:12px;color:var(--n-sub);margin-top:3px">${t?`Semester `+t+` · `:``}${new Date().toLocaleDateString(`en-IN`,{weekday:`long`,day:`numeric`,month:`long`})}</div></div><span style="font-size:11px;color:var(--n-sub)">Saved on this device</span></div>
    <div class="cp-tabs">${n.map(([e,t,n])=>`<button class="cp-tab${uo===e?` on`:``}" onclick="campusTab('${e}')"><span>${t}</span>${n}</button>`).join(``)}</div>${r}</div>`}var J=e=>{let t=go();e(t),_o(t),vo()};Object.assign(window,{renderCampus:as,campusPlan:es,campusPlanLines:e=>is(es(),e),campusSaveGoals:()=>J(e=>{e.semEnd=document.getElementById(`cp-end`).value,e.semStart=document.getElementById(`cp-ss`).value,e.targetSgpa=document.getElementById(`cp-tg`).value}),campusScanDiscard:()=>{U=null,vo()},campusScan:async(e,t)=>{let n=t.files&&t.files[0];if(n){U={kind:e,busy:!0,msg:`Loading the scanner (first time takes a few seconds)…`},vo();try{let t=window.nfsuOcr,r=await t.readFile(n,e=>{let t=document.getElementById(`cp-scan-status`);t&&(t.textContent=`Reading text… ${e}%`)}),i=r.text,a=[];e===`timetable`?(a=(r.grids||[]).flatMap(e=>t.parseGrid(e,G())),a.length||(a=t.parseTimetable(i,G()))):a=t.parseAttendance(i,G()),U={kind:e,raw:i,rows:a}}catch(t){U={kind:e,err:String(t&&t.message||t)}}vo()}},campusScanApply:()=>{let e=U;e&&(J(t=>{e.rows.forEach((n,r)=>{if(!document.getElementById(`cp-sk-`+r)||!document.getElementById(`cp-sk-`+r).checked)return;let i=G().find(e=>e.id===document.getElementById(`cp-ss-`+r).value);if(i){if(e.kind===`timetable`){let e=document.getElementById(`cp-sd-`+r).value,n=document.getElementById(`cp-st-`+r).value;if(!e||!n)return;((t.tt=t.tt||{})[e]=t.tt[e]||[]).push({time:n,sub:i.name,room:``})}else{let e=Math.max(0,parseInt(document.getElementById(`cp-sp-`+r).value,10)||0),n=Math.max(e,parseInt(document.getElementById(`cp-sq-`+r).value,10)||0);(t.att=t.att||{})[i.id]={p:e,t:n}}}})}),U=null)},campusTab:e=>{uo=e,vo()},campusMark:(e,t)=>J(n=>{let r=Do(new Date);if(t===-1){let t=(n.log||[]).map(e=>e.s).lastIndexOf(e);n.att=n.att||{};let r=n.att[e]||{p:0,t:0};if(t>=0){let i=n.log.splice(t,1)[0];n.marks&&delete n.marks[`${i.d}|${i.t}|${ko(e)}`],r.t=Math.max(0,r.t-1),i.p&&(r.p=Math.max(0,r.p-1))}else r.t&&(r.t--,r.p>r.t&&(r.p=r.t));n.att[e]=r}else Ao(n,r,`m`+Date.now(),e,t)}),campusAddTask:()=>{let e=document.getElementById(`cp-title`).value.trim();e&&J(t=>{(t.tasks=t.tasks||[]).push({id:`t`+Date.now(),title:e,sub:yo.ts,due:document.getElementById(`cp-due`).value,done:!1})})},campusEstimate:()=>{let e=document.getElementById(`cp-start`).value;e&&J(t=>{t.semStart=e,t.att=t.att||{};let n={},r={},i=new Date;i.setHours(0,0,0,0);for(let a=new Date(e+`T00:00:00`);a<=i;a.setDate(a.getDate()+1)){let e=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`][a.getDay()];((t.tt||{})[e]||[]).forEach(e=>{n[e.sub]=(n[e.sub]||0)+1,(r[e.sub]=r[e.sub]||[]).push({d:Do(a),t:e.time,p:1,est:1})})}G().forEach(e=>{n[e.name]&&!(t.att[e.id]&&t.att[e.id].t)&&(t.att[e.id]={p:n[e.name],t:n[e.name]},t.log=t.log||[],r[e.name].forEach(n=>t.log.push({...n,s:e.id})))}),t.estimated=!0})},campusSaveGoalCpi:()=>J(e=>{e.goalCpi=document.getElementById(`cp-gcpi`).value}),campusSaveHist:()=>J(e=>{e.hist=e.hist||{};for(let t=1;t<=qo;t++){let n=document.getElementById(`cp-h-s-`+t);if(!n)continue;let r=parseFloat(n.value),i=parseInt(document.getElementById(`cp-h-c-`+t).value,10);r>0&&r<=10?e.hist[t]={sgpa:r,credits:i>0?i:24}:delete e.hist[t]}}),campusWhatIf:e=>{Xo=parseFloat(e);let t=Zo(go()),n=document.getElementById(`cp-wi-out`),r=document.getElementById(`cp-chart`);if(!n||!r)return;let i=t.rows.length&&t.fut>0?((t.pts+Xo*t.Cf)/(t.C+t.Cf)).toFixed(2):`—`;n.innerHTML=`Every semester <b>${Xo.toFixed(1)}</b> → final CPI <b style="color:var(--n-ind-fg);font-size:20px">${i}</b>`,r.innerHTML=Qo(t,Xo)},campusReset:()=>{window.confirm(`Clear attendance, assignments, grades and timetable saved on this device?`)&&(localStorage.removeItem(so),vo())},campusPick:(e,t,n)=>{yo[e]=t,n.parentNode.querySelectorAll(`.cp-chip`).forEach(e=>e.classList.toggle(`on`,e===n))},campusDelLog:(e,t,n)=>{window.confirm(`Delete this attendance record?`)&&J(r=>{let i=(r.log||[]).findIndex(r=>r.d===e&&r.t===t&&r.s===n);if(i<0)return;let a=r.log.splice(i,1)[0],o=(r.att||{})[n];o&&(o.t=Math.max(0,o.t-1),a.p&&(o.p=Math.max(0,o.p-1))),r.marks&&delete r.marks[`${e}|${t}|${ko(n)}`]})},campusResetSub:e=>{window.confirm(`Delete all attendance for `+ko(e)+`?`)&&J(t=>{t.log=(t.log||[]).filter(t=>t.s!==e),t.att&&delete t.att[e],Object.keys(t.marks||{}).forEach(n=>{n.endsWith(`|`+ko(e))&&delete t.marks[n]})})},campusResetAtt:()=>{window.confirm(`Delete ALL attendance data (totals, records and the calendar)? This cannot be undone.`)&&J(e=>{delete e.att,delete e.log,delete e.marks,delete e.estimated})},campusFlip:(e,t,n)=>J(r=>{let i=(r.log||[]).find(r=>r.d===e&&r.t===t&&r.s===n);i&&Ao(r,e,t,n,+!i.p)}),campusRec:e=>{e===`all`?Lo=!1:e===`absent`?Lo=!0:Io=e===`more`,vo()},campusAttView:e=>{So=e,vo()},campusMonth:e=>{let{y:t,m:n}=Co;n+=e,n<0?(n=11,t--):n>11&&(n=0,t++),Co={y:t,m:n},vo()},campusPickDate:e=>{wo=e,vo()},campusCrit:e=>J(t=>{t.attCrit=e}),campusLogMark:(e,t,n,r)=>J(i=>{Ao(i,e,t,n,r)}),campusLogExtra:(e,t)=>{let n=yo[t];n&&J(t=>{Ao(t,e,`x`+Date.now(),n,1)})},campusSetAtt:e=>J(t=>{let n=Math.max(0,parseInt(document.getElementById(`cp-ap-`+e).value,10)||0),r=Math.max(n,parseInt(document.getElementById(`cp-at-`+e).value,10)||0);(t.att=t.att||{})[e]={p:n,t:r}}),campusPhoto:e=>{let t=e.files&&e.files[0];if(!t)return;let n=new Image,r=URL.createObjectURL(t);n.onload=()=>{let e=Math.min(1e3,n.width),t=Math.round(n.height*(e/n.width)),i=document.createElement(`canvas`);i.width=e,i.height=t,i.getContext(`2d`).drawImage(n,0,0,e,t),URL.revokeObjectURL(r);let a=i.toDataURL(`image/jpeg`,.7);J(e=>{e.ttimg=a})},n.src=r},campusDelPhoto:()=>J(e=>{delete e.ttimg}),campusMarkClass:(e,t,n)=>J(r=>{let i=G().find(e=>e.name===t);if(!i)return;let a=Do(new Date);(r.marks||{})[`${a}|${e}|${t}`]===void 0&&Ao(r,a,e,i.id,n)}),campusUpload:async(t,n)=>{let r=n.files&&n.files[0];if(!r)return;if(r.size>10485760){mo(`That file is over 10 MB. Please choose a smaller one.`,`error`);return}let i=s.currentUser;if(!i){mo(`Sign in with Google to upload and share documents.`,`error`);return}fo[t]={name:r.name,pct:0},vo();try{let{getApps:n}=await e(async()=>{let{getApps:e}=await import(`./index.esm-CgFu7cgu.js`);return{getApps:e}},__vite__mapDeps([3,1])),{getStorage:a,ref:o,uploadBytesResumable:s,getDownloadURL:c}=await e(async()=>{let{getStorage:e,ref:t,uploadBytesResumable:n,getDownloadURL:r}=await import(`./index.esm-OO2AT7Sz.js`);return{getStorage:e,ref:t,uploadBytesResumable:n,getDownloadURL:r}},__vite__mapDeps([4,1])),l=`assignments/${i.uid}/${Date.now()}-${r.name.replace(/[^\w.\-]+/g,`_`)}`,u=o(a(n()[0]),l);await new Promise((e,n)=>{s(u,r,{contentType:r.type||`application/octet-stream`}).on(`state_changed`,e=>{fo[t].pct=Math.round(e.bytesTransferred/e.totalBytes*100),document.querySelector(`#main-content b`)},n,e)});let d=await c(u);delete fo[t],J(e=>{let n=(e.tasks||[]).find(e=>e.id===t);n&&(n.file={name:r.name,size:r.size,url:d,path:l})}),mo(`Uploaded. Your share link is ready.`,`success`)}catch{if(delete fo[t],vo(),mo(`Could not upload. Sharing online may not be switched on yet.`,`error`),navigator.canShare&&navigator.canShare({files:[r]}))try{await navigator.share({files:[r],title:r.name})}catch{}}},campusShare:async e=>{let t=(go().tasks||[]).find(t=>t.id===e);if(t&&t.file){if(navigator.share)try{await navigator.share({title:t.title,text:t.title+` (`+t.file.name+`)`,url:t.file.url})}catch{}else window.campusCopy(e)}},campusCopy:async e=>{let t=(go().tasks||[]).find(t=>t.id===e);if(t&&t.file)try{await navigator.clipboard.writeText(t.file.url),mo(`Link copied`,`success`)}catch{window.prompt(`Copy this link`,t.file.url)}},campusRemoveFile:async t=>{let n=(go().tasks||[]).find(e=>e.id===t);if(n&&n.file){try{let{getApps:t}=await e(async()=>{let{getApps:e}=await import(`./index.esm-CgFu7cgu.js`);return{getApps:e}},__vite__mapDeps([3,1])),{getStorage:r,ref:i,deleteObject:a}=await e(async()=>{let{getStorage:e,ref:t,deleteObject:n}=await import(`./index.esm-OO2AT7Sz.js`);return{getStorage:e,ref:t,deleteObject:n}},__vite__mapDeps([4,1]));await a(i(r(t()[0]),n.file.path))}catch{}J(e=>{let n=(e.tasks||[]).find(e=>e.id===t);n&&delete n.file}),mo(`File removed and its link no longer works.`,`success`)}},campusToggleTask:e=>J(t=>{let n=(t.tasks||[]).find(t=>t.id===e);n&&(n.done=!n.done)}),campusDelTask:e=>J(t=>{t.tasks=(t.tasks||[]).filter(t=>t.id!==e)}),campusGrade:(e,t)=>J(n=>{(n.grades=n.grades||{})[e]=t}),campusAddClass:()=>{let e=document.getElementById(`cp-time`).value;e&&J(t=>{let n=yo.td;((t.tt=t.tt||{})[n]=t.tt[n]||[]).push({time:e,sub:yo.tt,room:document.getElementById(`cp-room`).value.trim()})})},campusDelClass:(e,t)=>J(n=>{(n.tt[e]||[]).splice(t,1)})});var ss=()=>localStorage.getItem(`activeCourse`)||``,cs={nfsu1:`I`,nfsu:`II`,nfsu3:`III`,nfsu4:`IV`,nfsu5:`V`,nfsu6:`VI`,nfsu7:`VII`,nfsu8:`VIII`,nfsu9:`IX`,nfsu10:`X`},ls=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],us=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),ds={cal:`M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z`,chart:`M4 20V10M10 20V4M16 20v-7M22 20H2`,target:`M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z`,list:`M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01`,book:`M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5`,folder:`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z`,cap:`M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5`,bot:`M12 8V4M8 4h8M5 8h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM9 13h.01M15 13h.01`,check:`M20 6 9 17l-5-5`},fs=(e,t=`#1e3a8a`,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ds[e]}"/></svg>`,ps=`background:var(--n-card);border:1px solid var(--n-line);border-radius:22px;padding:18px;margin-bottom:14px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 24px rgba(30,58,138,.07)`,ms=(e,t,n)=>`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:11px;background:var(--n-ind-bg);display:grid;place-items:center">${fs(e)}</span><b style="font-size:16px">${t}</b></div>${n||``}</div>`,hs=e=>`campusTab('${e}');switchView('campus')`,gs=(e,t)=>`<a href="#" style="font-size:13px;font-weight:600;color:var(--n-ind-fg);text-decoration:none" onclick="campusTab('${t}');switchView('campus');return false">${e}</a>`,_s=(e,t=75)=>{let n=2*Math.PI*40;return`<svg width="104" height="104" viewBox="0 0 104 104"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e!==null&&e<t?`#fda4af`:`#6ee7b7`}"/><stop offset="1" stop-color="${e!==null&&e<t?`#fb7185`:`#34d399`}"/></linearGradient></defs>
  <circle cx="52" cy="52" r="40" stroke="rgba(255,255,255,.18)" stroke-width="10" fill="none"/><circle cx="52" cy="52" r="40" stroke="url(#rg)" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${(n*(e===null?0:e)/100).toFixed(1)} ${n.toFixed(1)}" transform="rotate(-90 52 52)"/>
  <text x="52" y="${e===null?58:56}" text-anchor="middle" font-size="${e===null?22:24}" font-weight="800" fill="#fff">${e===null?`Add`:e+`%`}</text><text x="52" y="70" text-anchor="middle" font-size="9" fill="rgba(255,255,255,.75)">attendance</text></svg>`},vs=e=>{if(!e)return``;let t=Math.round((new Date(e+`T00:00:00`)-new Date(new Date().toDateString()))/864e5),n=(e,t,n)=>`<span style="background:${t};color:${n};padding:4px 10px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap">${e}</span>`;return t<0?n(`Overdue`,`var(--n-red-bg)`,`var(--n-red-fg)`):t===0?n(`Today`,`var(--n-amb-bg)`,`var(--n-amb-fg)`):n(`${t} day${t>1?`s`:``}`,`var(--n-ind-bg2)`,`var(--n-ind-fg)`)};function ys(){setTimeout(Cs,50);let e=window.campusPlan&&window.campusPlan().crit||75,t={};try{t=JSON.parse(localStorage.getItem(`nfsu_campus_v1`))||{}}catch{}let n=v(),r=cs[ss()]||``,i=new Date,a=i.getHours(),o=a<12?`Good morning`:a<17?`Good afternoon`:`Good evening`,s=Object.values(t.att||{}).reduce((e,t)=>({p:e.p+t.p,t:e.t+t.t}),{p:0,t:0}),c=s.t?Math.round(s.p/s.t*100):null,l=n.filter(n=>{let r=(t.att||{})[n.id];return r&&r.t&&r.p/r.t<e/100}),u=[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`][i.getDay()],d=i.getFullYear()+`-`+String(i.getMonth()+1).padStart(2,`0`)+`-`+String(i.getDate()).padStart(2,`0`),f=((t.tt||{})[u]||[]).slice().sort((e,t)=>e.time.localeCompare(t.time)),p=(t.tasks||[]).filter(e=>!e.done).sort((e,t)=>String(e.due||`9`).localeCompare(String(t.due||`9`))),m=String(i.getHours()).padStart(2,`0`)+`:`+String(i.getMinutes()).padStart(2,`0`),h=f.findIndex(e=>e.time>=m&&(t.marks||{})[`${d}|${e.time}|${e.sub}`]===void 0),g=window.campusPlan?window.campusPlan():null,_=[[`Add your timetable`,`timetable`,Object.values(t.tt||{}).some(e=>e.length)||!!t.ttimg],[`Add attendance so far`,`attendance`,s.t>0],[`Set your semester goals`,`goals`,!!(t.semEnd||t.targetSgpa)],[`Tick your first topic`,``,!!(g&&g.done)]],y=_.filter(e=>e[2]).length,ee=(e,t,n,r,i,a)=>`<div ${a?`onclick="${a}"`:``} style="margin-top:14px;${a?`cursor:pointer`:``}"><div style="display:flex;justify-content:space-between;font-size:13px"><b>${e}</b><span style="opacity:.78">${n}</span></div><div style="position:relative;height:10px;background:var(--n-line);border-radius:9px;margin-top:7px"><div style="height:10px;width:${Math.min(100,t)}%;background:${r};border-radius:9px"></div>${i?`<div style="position:absolute;top:-3px;left:${Math.min(100,i)}%;width:3px;height:16px;background:var(--n-text);border-radius:2px"></div>`:``}</div></div>`,b=(e,t,n)=>`<div onclick="${n}" style="cursor:pointer;flex:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:10px 6px;text-align:center"><div style="font-size:20px;font-weight:800">${e}</div><div style="font-size:11px;opacity:.8">${t}</div></div>`,te=(e,n)=>{let r=(t.marks||{})[`${d}|${e.time}|${e.sub}`],i=t=>`campusMarkClass('${e.time}','${us(e.sub).replace(/'/g,`\\'`)}',${t})`;return`<div style="display:flex;gap:12px;padding:12px 0;${n?`border-top:1px dashed var(--n-line)`:``}"><div style="min-width:52px;font-weight:800;color:var(--n-ind-fg);font-size:15px">${us(e.time)}${n===h?`<div style="font-size:10px;font-weight:700;color:#fff;background:#4f46e5;border-radius:99px;padding:2px 8px;margin-top:4px;text-align:center">NEXT</div>`:``}</div>
      <div style="flex:1"><div style="font-weight:700;font-size:14px">${us(e.sub)}</div>${e.room?`<div style="font-size:12px;opacity:.74">Room ${us(e.room)}</div>`:``}
      <div style="margin-top:8px">${r===void 0?`<button onclick="${i(1)}" style="border:0;background:var(--n-grn-bg);color:var(--n-grn-fg);border-radius:10px;padding:7px 14px;font-weight:700;margin-right:6px">Present</button><button onclick="${i(0)}" style="border:0;background:var(--n-red-bg);color:var(--n-red-fg);border-radius:10px;padding:7px 14px;font-weight:700">Absent</button>`:`<span style="font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px;background:${r?`var(--n-grn-bg)`:`var(--n-red-bg)`};color:${r?`var(--n-grn-fg)`:`var(--n-red-fg)`}">${r?`Marked present`:`Marked absent`}</span>`}</div></div></div>`},ne=new Date(i);ne.setHours(0,0,0,0),ne.setDate(ne.getDate()-(i.getDay()+6)%7);let x=ls.map((e,n)=>{let r=((t.tt||{})[e]||[]).length,i=e===u,a=new Date(ne);return a.setDate(ne.getDate()+n),`<div style="flex:1;text-align:center;padding:9px 0;border-radius:14px;${i?`background:linear-gradient(135deg,#1e3a8a,#3b5bdb);color:#fff;box-shadow:0 6px 14px rgba(30,58,138,.3)`:`background:var(--n-soft)`}"><div style="font-size:11px;opacity:.8">${e}</div><div style="font-weight:800;font-size:18px;line-height:1.2">${a.getDate()}</div><div style="font-size:10px;opacity:.78">${r?r+(r>1?` classes`:` class`):`free`}</div></div>`}).join(``);return setTimeout(()=>bs(_,y),700),`<div class="fade-in">
    <div style="position:relative;overflow:hidden;border-radius:26px;padding:20px;margin-bottom:14px;color:#fff;background:radial-gradient(circle at 85% 0%,#7c8df5 0,transparent 45%),radial-gradient(circle at 0% 100%,#2b4acb 0,transparent 50%),linear-gradient(135deg,#142a6b,#1e3a8a 55%,#3b5bdb);box-shadow:0 14px 30px rgba(30,58,138,.35)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:22px;font-weight:800">${o}</div><div style="font-size:13px;opacity:.8;margin-top:2px">${i.toLocaleDateString(`en-IN`,{weekday:`long`,day:`numeric`,month:`long`})}</div></div>
        ${r?`<span style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.25);padding:5px 12px;border-radius:99px;font-size:12px;font-weight:700">Semester ${r}</span>`:``}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:14px"><div onclick="${hs(`attendance`)}" style="cursor:pointer">${_s(c,e)}</div><div style="flex:1;display:flex;gap:8px">${b(g&&g.sgpa?g.sgpa:`—`,`SGPA`,hs(`grades`))}${b(p.length,`Pending`,hs(`tasks`))}${b(f.length,`Today`,hs(`timetable`))}</div></div></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px">
      ${[[`check`,g&&g.attSubs&&g.attSubs<g.subsTotal?`Attendance · ${g.attSubs}/${g.subsTotal}`:`Attendance`,c===null?`—`:c+`%`,hs(`attendance`),`var(--n-grn-bg)`,`var(--n-grn-fg)`],[`chart`,`SGPA`,g&&g.sgpa?g.sgpa:`—`,hs(`grades`),`var(--n-amb-bg)`,`var(--n-amb-fg)`],[`list`,`Assignments`,p.length,hs(`tasks`),`var(--n-red-bg)`,`var(--n-red-fg)`],[`cal`,`Timetable`,f.length+` today`,hs(`timetable`),`var(--n-ind-bg2)`,`var(--n-ind-fg)`],[`target`,`Goals`,g&&g.tg?`Aim `+g.tg:`Set`,hs(`goals`),`var(--n-pnk-bg)`,`var(--n-pnk-fg)`],[`book`,`Syllabus`,g?g.pctDone+`%`:`—`,`switchView('subjects')`,`var(--n-cya-bg)`,`var(--n-cya-fg)`],[`folder`,`Materials`,`Notes`,`switchView('files')`,`var(--n-grn-bg)`,`var(--n-grn-fg)`],[`bot`,`AI Help`,`Ask`,`switchView('ai')`,`var(--n-pnk-bg)`,`var(--n-pnk-fg)`]].map(([e,t,n,r,i,a])=>`<button onclick="${r}" style="text-align:left;border:0;border-radius:20px;padding:11px 8px;background:var(--n-card);box-shadow:0 1px 2px rgba(15,23,42,.05),0 6px 16px rgba(30,58,138,.08);cursor:pointer;font:inherit;color:inherit"><span style="width:32px;height:32px;border-radius:10px;background:${i};display:grid;place-items:center">${fs(e,a,17)}</span><div style="font-size:15px;font-weight:800;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n}</div><div style="font-size:11px;opacity:.74">${t}</div></button>`).join(``)}</div>
    ${l.length?`<div style="${ps};background:var(--n-red-bg);border-color:var(--n-red-bg2)"><b style="color:var(--n-red-fg)">${l.length} subject${l.length>1?`s`:``} below ${e}% attendance</b> ${gs(`Review`,`attendance`)}</div>`:``}
    <div style="${ps}">${ms(`cal`,`Today · `+i.toLocaleDateString(`en-IN`,{weekday:`long`,day:`numeric`,month:`short`}),gs(`Timetable`,`timetable`))}
      ${f.map(te).join(``)||`<div style="font-size:14px;opacity:.74;padding:6px 0 10px">No classes today. Enjoy the free time, or add your timetable.</div>`}
      <div style="display:flex;gap:6px;margin-top:10px">${x}</div></div>
    ${g?`<div style="${ps}">${ms(`chart`,`Your progress`,gs(`Goals`,`goals`))}
      ${ee(`Syllabus covered`,g.pctDone,`${g.pctDone}% · ${g.left} topics left`,`linear-gradient(90deg,#3b5bdb,#6d83f2)`,0,`switchView('subjects')`)}
      ${ee(`Attendance`,g.pct||0,g.pct===null?`not added yet`:`${g.pct}% · goal ${e}%`,g.pct===null||g.pct>=e?`linear-gradient(90deg,#10b981,#34d399)`:`linear-gradient(90deg,#f43f5e,#fb7185)`,e,hs(`attendance`))}
      ${g.cpi?ee(`CPI`,Number(g.cpi)*10,`${g.cpi}${g.goalCpi?` · goal `+g.goalCpi:``}`,`linear-gradient(90deg,#4f46e5,#8b5cf6)`,g.goalCpi?g.goalCpi*10:0,hs(`grades`)):``}${g.sgpa||g.tg?ee(`SGPA`,(Number(g.sgpa)||0)*10,`${g.sgpa||`—`}${g.tg?` · target `+g.tg:``}`,`linear-gradient(90deg,#f59e0b,#fbbf24)`,g.tg?g.tg*10:0,hs(`grades`)):``}</div>
    <div style="${ps}">${ms(`target`,`This week's targets`)}${window.campusPlanLines((e,t)=>`<div style="display:flex;gap:12px;padding:12px 0;border-top:1px solid var(--n-line);font-size:14px;line-height:1.45"><span style="font-size:18px">${e}</span><span>${t}</span></div>`)}</div>`:``}
    <div style="${ps}">${ms(`list`,`Assignments and tests`,gs(`Add`,`tasks`))}
      ${p.slice(0,4).map(e=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:11px 0;border-top:1px solid var(--n-line)"><span style="font-size:14px"><b>${us(e.title)}</b><div style="font-size:12px;opacity:.74">${us(e.sub)}</div></span>${vs(e.due)}</div>`).join(``)||`<div style="font-size:14px;opacity:.74;padding:6px 0">Nothing pending. Add assignments and test dates to stay ahead.</div>`}</div>
    ${t.ttimg?`<div style="${ps};padding:12px">${ms(`cal`,`My timetable`)}<img src="${t.ttimg}" onclick="campusTab('timetable');switchView('campus')" style="width:100%;border-radius:14px;cursor:pointer" alt="Timetable"></div>`:``}
  </div>`}function bs(e,t){if(t>=e.length||sessionStorage.getItem(`nfsu_setup_seen`)||localStorage.getItem(`nfsu_setup_never`)||window.state.view!==`dashboard`||document.getElementById(`nfsu-setup`))return;sessionStorage.setItem(`nfsu_setup_seen`,`1`);let n=([e,t,n])=>`<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid var(--n-line)"><span style="width:22px;height:22px;border-radius:50%;flex:none;display:grid;place-items:center;${n?`background:#4f46e5`:`border:2px solid var(--n-ind-bg2)`}">${n?fs(`check`,`#fff`,13):``}</span>
    <span style="flex:1;font-size:14px;${n?`opacity:.74;text-decoration:line-through`:`font-weight:600`}">${e}</span>${n?``:`<button onclick="nfsuSetupGo('${t}')" style="border:0;background:var(--n-ind-bg);color:var(--n-ind-fg);font-weight:700;border-radius:10px;padding:7px 12px">Open</button>`}</div>`,r=document.createElement(`div`);r.id=`nfsu-setup`,r.style.cssText=`position:fixed;inset:0;z-index:2000;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center;padding:12px`,r.innerHTML=`<div style="width:100%;max-width:440px;background:var(--n-card);border-radius:24px;padding:20px;box-shadow:0 20px 50px rgba(15,23,42,.3)">
    <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">Set up your campus</b><span style="font-weight:700;color:var(--n-ind-fg)">${t}/${e.length}</span></div>
    <div style="height:6px;background:var(--n-ind-bg2);border-radius:9px;margin:10px 0 6px"><div style="height:6px;width:${t/e.length*100}%;background:#4f46e5;border-radius:9px"></div></div>
    ${e.map(n).join(``)}
    <div style="display:flex;gap:8px;margin-top:14px"><button onclick="nfsuSetupLater()" class="btn-gold" style="flex:1;padding:11px">Later</button><button onclick="nfsuSetupNever()" style="flex:1;border:1px solid var(--n-line);background:transparent;color:inherit;border-radius:12px;padding:11px">Don't show again</button></div></div>`,document.body.appendChild(r)}var xs=()=>{let e=document.getElementById(`nfsu-setup`);e&&e.remove()},Ss={subjects:[/Study Subjects|Study\b/,`Syllabus`],dashboard:[/Overview/,`Home`]};function Cs(){if(!document.documentElement.classList.contains(`site-nfsu`))return;let e=(e,t,n)=>{let r=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),i;for(;i=r.nextNode();)if(t.test(i.nodeValue)){i.nodeValue=i.nodeValue.replace(t,n);return}};Object.entries(Ss).forEach(([t,[n,r]])=>document.querySelectorAll(`[onclick*="switchView('${t}')"]`).forEach(t=>e(t,n,r))),document.querySelectorAll(`[onclick*='showCourseSelector']`).forEach(t=>e(t,/^\s*Course\b|\bCourse\s*$/,`Semester`))}setTimeout(Cs,1500),setTimeout(Cs,4e3);function ws(){if(!document.documentElement.classList.contains(`site-nfsu`)||document.getElementById(`nfsu-tabbar`))return;let e=document.createElement(`nav`);e.id=`nfsu-tabbar`,e.setAttribute(`aria-label`,`Main`),e.innerHTML=[[`dashboard`,`🏠`,`Home`],[`subjects`,`📚`,`Syllabus`],[`campus`,`🎓`,`Campus`],[`files`,`🗂️`,`Materials`],[`ai`,`🤖`,`AI Help`]].map(([e,t,n])=>`<button data-v="${e}" onclick="switchView('${e}')"><span class="ic">${t}</span>${n}</button>`).join(``);let t=document.createElement(`button`);t.id=`nfsu-handle`,t.setAttribute(`aria-label`,`Show menu bar`),t.textContent=`⌃`;let n=0,r=()=>{clearTimeout(n),n=setTimeout(()=>a(),5e3)},i=()=>{e.classList.remove(`hide`),t.classList.remove(`on`),r()},a=()=>{clearTimeout(n),e.classList.add(`hide`),t.classList.add(`on`)};t.onclick=i,document.body.append(e,t),r(),[`touchstart`,`click`,`keydown`].forEach(t=>document.addEventListener(t,()=>{e.classList.contains(`hide`)||r()},{passive:!0}));let o=window.scrollY;window.addEventListener(`scroll`,()=>{let t=window.scrollY,n=t-o;o=t;let s=window.innerHeight+t>=document.documentElement.scrollHeight-4;n<-6||s?i():n>8?a():e.classList.contains(`hide`)||r()},{passive:!0}),setInterval(()=>e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.v===(window.state&&window.state.view))),400)}function Ts(){if(!document.documentElement.classList.contains(`site-nfsu`)||document.getElementById(`nfsu-theme`))return;let e=document.querySelector(`.nav-hamburger`);if(!e||!e.parentNode)return;let t=document.createElement(`button`);t.id=`nfsu-theme`,t.setAttribute(`aria-label`,`Switch light or dark mode`),t.textContent=`🌓`,t.onclick=()=>window.__toggleTheme&&window.__toggleTheme(),e.parentNode.insertBefore(t,e)}setTimeout(ws,600),setTimeout(Ts,800),Object.assign(window,{renderNfsuHome:ys,nfsuSetupLater:xs,nfsuSetupNever:()=>{localStorage.setItem(`nfsu_setup_never`,`1`),xs()},nfsuSetupGo:e=>{xs(),e?(window.campusTab(e),window.switchView(`campus`)):window.switchView(`subjects`)}});var Es=`nfsu_profile_v1`,Ds=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),Os={nfsu1:`I`,nfsu:`II`,nfsu3:`III`,nfsu4:`IV`,nfsu5:`V`,nfsu6:`VI`,nfsu7:`VII`,nfsu8:`VIII`,nfsu9:`IX`,nfsu10:`X`},ks=`background:var(--n-card);border:1px solid var(--n-line);border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 1px 2px rgba(15,23,42,.04),0 8px 20px rgba(30,58,138,.06)`,As=`width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--n-line);background:transparent;color:inherit;font:inherit;margin-top:6px`,js=()=>{try{return JSON.parse(localStorage.getItem(Es))||{}}catch{return{}}};async function Ms(){let e=s.currentUser,t=js(),n=window.campusPlan?window.campusPlan():{},r=!1;try{r=await Q()}catch{}let i=Os[localStorage.getItem(`activeCourse`)]||``,a=e&&e.displayName||`Student`,o=Ds(a.trim()[0]||`S`).toUpperCase(),c=e&&e.metadata&&e.metadata.creationTime?new Date(e.metadata.creationTime).toLocaleDateString(`en-IN`,{month:`long`,year:`numeric`}):``,l=Z&&Z.expiresAt?new Date(Z.expiresAt).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`}):``,u={};try{u=JSON.parse(localStorage.getItem(`nfsu_campus_v1`))||{}}catch{}let d=(u.tasks||[]).filter(e=>!e.done).length,f=Number(zn()||0).toFixed(1),p=Bn()||0,m=n.pct!==null&&n.pct!==void 0&&n.pct<(n.crit||75)?`Your attendance is ${n.pct}%. Attend your next ${n.need} classes to get back to ${n.crit||75}%.`:d?`You have ${d} pending assignment${d>1?`s`:``}. Add a document and share it from the Assignments tab.`:n.total?`You are ${n.pctDone}% through the syllabus${n.perWeek?`. About ${n.perWeek} topics a week keeps you on track.`:`.`}`:`Open the Syllabus and tick topics as you finish them.`,h=(e,t,n,r)=>`<button onclick="${r}" style="border:0;border-radius:16px;padding:12px 6px;background:${n};font:inherit;color:var(--n-text);cursor:pointer"><div style="font-size:19px;font-weight:800">${e}</div><div style="font-size:11px;opacity:.8">${t}</div></button>`,g=e=>`campusTab('${e}');switchView('campus')`;return`<div class="fade-in" style="max-width:640px;margin:0 auto">
    ${Ca(s.currentUser)}
    <div style="border-radius:24px;padding:20px;margin-bottom:12px;color:#fff;background:linear-gradient(135deg,var(--n-ind-fg) 0%,#6366f1 55%,#8b5cf6 100%);box-shadow:0 10px 28px rgba(79,70,229,.28)">
      <div style="display:flex;align-items:center;gap:14px">
        ${e&&e.photoURL?`<img src="${Ds(e.photoURL)}" alt="" style="width:68px;height:68px;border-radius:50%;border:3px solid rgba(255,255,255,.6);object-fit:cover">`:`<div style="width:68px;height:68px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-size:28px;font-weight:800">${o}</div>`}
        <div style="min-width:0"><div style="font-size:21px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${Ds(a)}</div>
          <div style="font-size:12px;opacity:.85;overflow:hidden;text-overflow:ellipsis">${Ds(e&&e.email||`Not signed in`)}</div></div></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
        <span style="background:rgba(255,255,255,.18);border-radius:99px;padding:5px 12px;font-size:12px;font-weight:600">B.Sc. LL.B. (Hons.)</span>
        ${i?`<span style="background:rgba(255,255,255,.18);border-radius:99px;padding:5px 12px;font-size:12px;font-weight:600">Semester ${i}</span>`:``}
        <span style="background:${r?`var(--n-amb-bg2)`:`rgba(255,255,255,.18)`};color:${r?`#78350f`:`#fff`};border-radius:99px;padding:5px 12px;font-size:12px;font-weight:700">${r?`★ Pro`:`Free plan`}</span></div>
      ${c?`<div style="font-size:11px;opacity:.8;margin-top:10px">Member since ${c}${r&&l?` · Pro until ${l}`:``}</div>`:``}</div>
    <div style="${ks};background:var(--n-ind-bg);border-color:var(--n-ind-bg2)"><b style="font-size:13px;color:var(--n-ind-fg)">Today's focus</b><div style="font-size:14px;margin-top:6px">${Ds(m)}</div></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px">
      ${h(n.pct===null||n.pct===void 0?`—`:n.pct+`%`,`Attendance`,`var(--n-grn-bg)`,g(`attendance`))}${h(n.sgpa||`—`,`SGPA`,`var(--n-amb-bg)`,g(`grades`))}${h((n.pctDone||0)+`%`,`Syllabus`,`var(--n-cya-bg)`,`switchView('subjects')`)}
      ${h(d,`Pending`,`var(--n-red-bg)`,g(`tasks`))}${h(p+`d`,`Study streak`,`var(--n-pnk-bg)`,`switchView('dashboard')`)}${h(f+`h`,`Study time`,`var(--n-ind-bg2)`,`switchView('dashboard')`)}</div>
    <div style="${ks}"><div style="display:flex;justify-content:space-between;align-items:center"><b>Student details</b><span style="font-size:11px;opacity:.74">Saved on this device</span></div>
      <label style="display:block;font-size:12px;margin-top:10px">Enrollment number</label><input id="np-enr" value="${Ds(t.enr||``)}" placeholder="e.g. 2025XXXXXX" style="${As}">
      <label style="display:block;font-size:12px;margin-top:10px">Batch or division</label><input id="np-batch" value="${Ds(t.batch||``)}" placeholder="e.g. Batch A" style="${As}">
      <label style="display:block;font-size:12px;margin-top:10px">Mentor or class representative</label><input id="np-mentor" value="${Ds(t.mentor||``)}" placeholder="Optional" style="${As}">
      <button class="btn-gold" style="margin-top:14px;padding:10px 18px" onclick="nfsuSaveProfile()">Save details</button></div>
    <div style="${ks}"><b>Quick links</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
      ${[[`Set goals`,g(`goals`)],[`Timetable`,g(`timetable`)],[`Assignments`,g(`tasks`)],[`Account and data`,`switchView('sync')`]].map(([e,t])=>`<button onclick="${t}" style="border:1px solid var(--n-ind-bg2);background:var(--n-ind-bg);color:var(--n-ind-fg);border-radius:14px;padding:12px;font:inherit;font-weight:600;cursor:pointer">${e}</button>`).join(``)}</div></div></div>`}Object.assign(window,{renderNfsuProfile:Ms,nfsuSaveProfile:()=>{localStorage.setItem(Es,JSON.stringify({enr:document.getElementById(`np-enr`).value.trim(),batch:document.getElementById(`np-batch`).value.trim(),mentor:document.getElementById(`np-mentor`).value.trim()})),window.showToast&&window.showToast(`Details saved`,`success`)}});var Ns=`Not in the official syllabus (optional)`,Ps=`Vernier Calipers|Screw Gauge|Simple Pendulum: Energy Dissipation Graph|Metre Scale: Mass by Principle of Moments|Young's Modulus of a Wire|Surface Tension by Capillary Rise & Detergents|Viscosity by Terminal Velocity|Speed of Sound by Resonance Tube|Specific Heat of Solid & Liquid by Mixtures|Resistivity using Metre Bridge|Resistance using Ohm's Law|Galvanometer by Half Deflection|Focal Length by Parallax: Mirrors & Convex Lens|Prism: Deviation vs Incidence|Glass Slab Refractive Index by Travelling Microscope|p-n Junction Characteristics|Zener Diode & Breakdown Voltage|Identifying Diode, LED, Resistor & Capacitor`,Fs=`Detection of N, S & Halogens|Tests for Hydroxyl, Carbonyl, Carboxyl & Amino Groups|Preparation of Mohr's Salt & Potash Alum|Preparation of Acetanilide, p-Nitroacetanilide, Aniline Yellow & Iodoform|Titrations: Acids, Bases & Indicators|Titrations: Oxalic Acid and Mohr's Salt vs KMnO4|Salt Analysis: Cations|Salt Analysis: Anions|Enthalpy of Solution of CuSO4|Enthalpy of Neutralisation|Lyophilic & Lyophobic Sols|Kinetics of Iodide with H2O2`,Is=(e,t)=>e.map((e,n)=>[e,t[n][0],t[n][1]]),Ls=[`Units and Measurements`,`Kinematics`,`Laws of Motion`,`Work, Energy and Power`,`Rotational Motion`,`Gravitation`,`Properties of Solids and Liquids`,`Thermodynamics`,`Kinetic Theory of Gases`,`Oscillations and Waves`,`Electrostatics`,`Current Electricity`,`Magnetic Effects of Current and Magnetism`,`Electromagnetic Induction and Alternating Currents`,`Electromagnetic Waves`,`Optics`,`Dual Nature of Matter and Radiation`,`Atoms and Nuclei`,`Electronic Devices`,`Experimental Skills`],Rs={"jee-math":[[`Sets, Relations and Functions`,[`ch1`]],[`Complex Numbers and Quadratic Equations`,[`ch2`,`ch3`]],[`Matrices and Determinants`,[`ch7`]],[`Permutations and Combinations`,[`ch5`]],[`Binomial Theorem`,[`ch6`]],[`Sequence and Series`,[`ch4`]],[`Limit, Continuity and Differentiability`,[`ch12`,`ch13`]],[`Integral Calculus`,[`ch14`]],[`Differential Equations`,[`ch15`]],[`Co-ordinate Geometry`,[`ch8`,`ch9`],{ch8:`Cartesian System, Distance & Section Formulae|Locus & its Equation|Centroid, Orthocentre & Circumcentre`}],[`Three Dimensional Geometry & Vector Algebra (units 11–12)`,[`ch11`]],[`Statistics and Probability`,[`ch16`],{ch16:`Mean Deviation`}],[`Trigonometry`,[`ch10`]]],"jee-phy":Is(Ls,[[[`ch1`],{ch1:`Least Count`}],[[`ch2`],{ch2:`Frame of Reference|Position-Time & Velocity-Time Graphs`}],[[`ch3`],{ch3:`Conservation of Linear Momentum|Equilibrium of Concurrent Forces|Rolling Friction`}],[[`ch4`],{ch4:`Potential Energy of a Spring|Motion in a Vertical Circle`}],[[`ch5`],{ch5:`Radius of Gyration|Equilibrium of Rigid Bodies|Equations of Rotational Motion; Linear vs Rotational`}],[[`ch6`]],[[`ch7`,`ch8`],{ch7:`Hooke's Law & Stress-Strain Curve|Streamline & Turbulent Flow, Critical Velocity`}],[[],{"+Thermodynamics: Laws & Processes":`Thermal Equilibrium & Temperature|Heat, Work & Internal Energy|Reversible & Irreversible Processes`}],[[],{"+Kinetic Theory of Gases":`Equation of State of a Perfect Gas|Work Done in Compressing a Gas|Assumptions & Concept of Pressure|Kinetic Interpretation of Temperature|RMS Speed|Degrees of Freedom & Equipartition|Specific Heats of Gases|Mean Free Path & Avogadro's Number`}],[[`ch9`,`ch10`]],[[`ch11`],{ch11:`Conductors & Insulators|Electric Flux|Torque on a Dipole`}],[[`ch12`],{ch12:`Mobility|I-V Characteristics: Ohmic & Non-ohmic`}],[[`ch13`],{ch13:`Ammeter & Voltmeter Conversion|Bar Magnet as Solenoid & Magnetic Dipole|Para-, Dia- & Ferromagnetism, Effect of Temperature`}],[[`ch14`],{ch14:`AC Generator`}],[[],{"+Electromagnetic Waves":`Displacement Current|Characteristics & Transverse Nature|Electromagnetic Spectrum|Applications of EM Waves`}],[[`ch15`],{ch15:`Brewster's Law & Polaroids`}],[[],{"+Dual Nature of Matter and Radiation":`Hertz & Lenard's Observations|Einstein's Photoelectric Equation|Particle Nature of Light|Matter Waves & de Broglie Relation`}],[[`ch16`],{ch16:`Alpha Scattering & Rutherford Model|Binding Energy per Nucleon Curve`}],[[],{"+Electronic Devices":`Semiconductor Diode I-V Characteristics|Diode as Rectifier|LED, Photodiode & Solar Cell|Zener Diode as Voltage Regulator|Logic Gates`}],[[],{"+Experimental Skills":Ps}]]),"jee-chem":[[`Some Basic Concepts in Chemistry`,[`ch1`],{ch1:`Matter & its Nature|Laws of Chemical Combination|Percentage Composition`}],[`Atomic Structure`,[`ch2`],{ch2:`Electromagnetic Radiation & Photoelectric Effect|Hydrogen Spectrum|de Broglie Relation & Heisenberg Principle|Variation of ψ and ψ² for 1s, 2s`}],[`Chemical Bonding and Molecular Structure`,[`ch3`],{ch3:`Dipole Moment|Resonance|Metallic Bonding`}],[`Chemical Thermodynamics`,[`ch5`],{ch5:`Extensive & Intensive Properties|Heat Capacity|Standard Gibbs Energy & Equilibrium Constant`}],[`Solutions`,[`ch9`]],[`Equilibrium`,[`ch6`],{ch6:`Physical Equilibria & Henry's Law|Ionisation of Water|Hydrolysis of Salts`}],[`Redox Reactions and Electrochemistry`,[`ch7`],{ch7:`Electrode Potentials & Half-cells|Molar Conductivity`}],[`Chemical Kinetics`,[`ch8`]],[`Classification of Elements and Periodicity`,[`ch10`]],[`p-Block Elements`,[`ch11`]],[`d- and f-Block Elements`,[`ch12`]],[`Coordination Compounds`,[],{"+Coordination Compounds":`Werner's Theory|Denticity & Chelation|IUPAC Nomenclature|Isomerism|Valence Bond Approach|Crystal Field Theory|Colour & Magnetic Properties|Importance of Coordination Compounds`}],[`Purification and Characterisation of Organic Compounds`,[],{"+Purification & Analysis":`Crystallisation, Sublimation & Distillation|Differential Extraction & Chromatography|Qualitative Analysis: N, S, P, Halogens|Quantitative Estimation of C, H, N|Estimation of Halogens, S & P|Empirical Formula Numericals`}],[`Some Basic Principles of Organic Chemistry`,[`ch13`],{ch13:`Classification & Homologous Series|Electromeric Effect|Electrophiles & Nucleophiles|Substitution, Addition, Elimination, Rearrangement`}],[`Hydrocarbons`,[`ch14`]],[`Organic Compounds Containing Halogens, Oxygen and Nitrogen (units 16–18)`,[`ch15`],{ch15:`Nature of C–X Bond|Chloroform, Iodoform, Freons & DDT|Identifying 1°, 2°, 3° Alcohols; Dehydration|Reimer-Tiemann Reaction|Wolff-Kishner & Clemmensen Reductions|Haloform Reaction & Carbonyl Tests|Identifying 1°, 2°, 3° Amines`}],[`Biomolecules`,[],{"+Biomolecules":`Carbohydrates: Aldoses, Ketoses, Glucose, Fructose|Oligosaccharides: Sucrose, Lactose, Maltose|Amino Acids & Peptide Bond|Protein Structure & Denaturation|Enzymes|Vitamins|DNA & RNA|Hormones`}],[`Principles Related to Practical Chemistry`,[],{"+Practical Chemistry":Fs}],[Ns,[`ch4`]]],"neet-phy":Is(Ls,[[[`ch1`]],[[`ch2`]],[[`ch3`]],[[`ch4`]],[[`ch5`]],[[`ch6`]],[[`ch7`]],[[`ch8`]],[[`ch9`]],[[`ch10`]],[[`ch11`]],[[`ch12`]],[[`ch13`]],[[`ch14`]],[[`ch15`]],[[`ch16`]],[[`ch17`]],[[`ch18`]],[[`ch19`]],[[],{"+Experimental Skills":Ps}]]),"neet-chem":[[`Some Basic Concepts in Chemistry`,[`ch1`]],[`Atomic Structure`,[`ch2`]],[`Chemical Bonding and Molecular Structure`,[`ch4`]],[`Chemical Thermodynamics`,[`ch6`]],[`Solutions`,[],{"+Solutions":`Concentration Terms|Raoult's Law, Ideal & Non-ideal Solutions|Colligative Properties|Molar Mass from Colligative Properties|van't Hoff Factor`}],[`Equilibrium`,[`ch7`]],[`Redox Reactions and Electrochemistry`,[`ch8`],{ch8:`Conductance, Molar Conductivity & Kohlrausch's Law|Galvanic & Electrolytic Cells, Electrode Potentials|Nernst Equation|Cell Potential & Gibbs Energy|Dry Cell, Lead Accumulator & Fuel Cells`}],[`Chemical Kinetics`,[],{"+Chemical Kinetics":`Rate of Reaction & Factors|Order, Molecularity & Rate Law|Zero & First Order Reactions, Half-life|Arrhenius Theory & Activation Energy|Collision Theory`}],[`Classification of Elements and Periodicity`,[`ch3`]],[`p-Block Elements`,[`ch11`,`ch12`]],[`d- and f-Block Elements`,[`ch13`]],[`Coordination Compounds`,[`ch14`]],[`Organic Compounds Containing Halogens, Oxygen and Nitrogen`,[`ch15`,`ch16`,`ch17`,`ch18`]],[`Purification and Characterisation of Organic Compounds`,[],{"+Purification & Analysis":`Crystallisation, Sublimation & Distillation|Differential Extraction & Chromatography|Qualitative Analysis: N, S, P, Halogens|Quantitative Estimation|Empirical & Molecular Formula Numericals`}],[`Some Basic Principles of Organic Chemistry`,[],{"+Organic Chemistry Basics":`Tetravalency, Shapes & Hybridisation|Classification, Homologous Series & IUPAC|Isomerism|Bond Fission, Carbocations, Carbanions, Radicals|Inductive, Electromeric, Resonance, Hyperconjugation|Types of Organic Reactions`}],[`Hydrocarbons`,[],{"+Hydrocarbons":`Alkanes: Conformations & Halogenation|Alkenes: Isomerism, Addition, Ozonolysis, Polymerisation|Alkynes: Acidic Character & Addition|Aromatic Hydrocarbons & Electrophilic Substitution|Directive Influence`}],[`Principles Related to Practical Chemistry`,[],{"+Practical Chemistry":Fs}],[Ns,[`ch5`,`ch9`,`ch10`,`ch19`,`ch20`]]],"neet-bot":[[`Diversity in Living World`,[`ch1`,`ch2`,`ch3`,`ch4`]],[`Structural Organisation in Animals and Plants`,[`ch5`,`ch6`,`ch7`]],[`Cell Structure and Function`,[`ch8`,`ch9`,`ch10`]],[`Plant Physiology`,[`ch13`,`ch14`,`ch15`]],[Ns,[`ch11`,`ch12`]]],"neet-zoo":[[`Human Physiology`,[`ch2`,`ch3`,`ch4`,`ch5`,`ch6`,`ch7`]],[`Reproduction`,[`ch9`,`ch10`,`ch11`]],[`Genetics and Evolution`,[`ch12`,`ch13`,`ch14`]],[`Biology and Human Welfare`,[`ch15`,`ch17`]],[`Biotechnology and Its Applications`,[`ch18`]],[`Ecology and Environment`,[`ch19`,`ch20`]],[Ns,[`ch1`,`ch8`,`ch16`]]]};function zs(e){let t=Rs[e.id];if(!t||e._grouped)return e;let n=Object.fromEntries(e.units.map(e=>[e.id,e])),r=[];return t.forEach(([e,t,i={}],a)=>{t.forEach(t=>{let a=n[t];a&&(i[t]&&a.topics.push(...i[t].split(`|`)),a.group=e,r.push(a))}),Object.keys(i).filter(e=>e[0]===`+`).forEach(t=>{r.push({id:`of`+(a+1),name:t.slice(1),group:e,topics:i[t].split(`|`)})})}),e.units.filter(e=>!r.includes(e)).forEach(e=>r.push(e)),e.units=r,e._grouped=!0,e}var Bs=null,Vs=0;window.openUnit=e=>{Vs=window.scrollY,Bs=e,history.pushState({view:`subjects`,syl:e},``),window.render(),window.scrollTo(0,0)},window.addEventListener(`popstate`,e=>{Bs=e.state?.syl||null,setTimeout(()=>{window.render(),Bs||window.scrollTo(0,Vs)},0)});function Hs(e,t){let n=new Map;return t.forEach(t=>{let r=t.group||t.name,i=`${e.id}/${t.group||t.id}`,a=n.get(i)||{key:i,name:r,done:0,total:0,parts:[]};a.done+=t.done,a.total+=t.total,a.parts.push(t),n.set(i,a)}),[...n.values()]}var Us=e=>e.total>0&&e.done===e.total,Ws=e=>`<span class="st-cb ${Us(e)?`sy-ok`:``}">${Us(e)?`✓`:``}</span>
  <span class="st-unit-n">${E(e.name)}</span><span class="st-unit-c">${e.done}/${e.total}</span>`,Gs=e=>`<div class="st-ubar"><i style="width:${e.total?Math.round(e.done/e.total*100):0}%"></i></div>`;function Ks(e){let t=e.parts.map(t=>`${e.parts.length>1?`<h3 class="sy-sub">${E(t.name)}</h3>`:``}
    <div class="st-topics">${t.topics}</div>`).join(``);return`<button type="button" class="sy-back" onclick="history.back()">‹ All units</button>
    <div class="st-unit"><div class="sy-h">${Ws(e)}</div>${Gs(e)}${t}</div>`}function qs(e,t){let n=Hs(e,t),r=n.find(e=>e.key===Bs);return r?{page:Ks(r)}:{list:n.map(e=>`<div class="st-unit">
      <button type="button" class="sy-h" data-k="${E(e.key)}" onclick="openUnit(this.dataset.k)">
        ${Ws(e)}<span aria-hidden="true">›</span>
      </button>${Gs(e)}
    </div>`).join(``)}}var Js=()=>s.lawRef||null,Ys=null,Xs=[];function Y(){return new Promise(e=>{Xs.push(e),Ys&&clearTimeout(Ys),Ys=setTimeout(async()=>{Ys=null;let e=[...Xs];Xs=[],await Zs(),e.forEach(e=>e())},50)})}async function Zs(){let e=document.getElementById(`static-landing`);if(e){let t=window._splashStart||Date.now(),n=Date.now()-t,r=Math.max(0,2e3-n);setTimeout(()=>{e.classList.add(`hidden`),setTimeout(()=>{e.style.display=`none`},500)},r)}let t=document.getElementById(`main-content`),n={dashboard:()=>document.documentElement.classList.contains(`site-nfsu`)?window.renderNfsuHome():$s(),subjects:ec,alarms:tc,files:wn,sync:Qs,log:nc,about:Pn,pomodoro:zr,flashcards:Ii,quiz:Ci,analytics:Li,ai:ha,profile:()=>document.documentElement.classList.contains(`site-nfsu`)?window.renderNfsuProfile():Ba(),campus:()=>window.renderCampus()};if(!t)return;let r=n[u.view]||$s;try{let e=r();t.innerHTML=e instanceof Promise?await e:e}catch(e){console.error(`[render] Error in view '`+u.view+`':`,e),t.innerHTML=`<div class="fade-in" style="text-align:center;padding:48px 20px">
      <div style="font-size:48px;margin-bottom:16px">⚠️</div>
      <div style="font-size:16px;font-weight:bold;color:#FF6B35;margin-bottom:8px">Something went wrong</div>
      <div style="font-size:12px;color:#555;margin-bottom:20px">${e.message||`Unknown error`}</div>
      <button class="btn-gold" onclick="switchView('dashboard')" style="padding:10px 24px">← Go to Dashboard</button>
    </div>`}u.view===`alarms`&&gc(),u.view===`ai`&&Yc(),l(),i(),te()}function Qs(){let e={offline:{icon:`🔴`,text:`Not signed in`,color:`#888`,desc:`Sign in with Google to sync your data across all devices.`},connecting:{icon:`🟡`,text:`Connecting…`,color:`#FFE66D`,desc:`Establishing secure connection…`},synced:{icon:`🟢`,text:`Synced`,color:`#06D6A0`,desc:`Your data is syncing in real-time across all devices!`},error:{icon:`🔴`,text:`Connection error`,color:`#FF6B35`,desc:`Sync error — likely a Firestore rules issue. See help below.`}},t=e[s.syncStatus]||e.offline,n=s.currentUser?`
    <div class="sy-card sy-user">
      <img src="${s.currentUser.photoURL||``}" onerror="this.style.display='none'" class="sy-av"/>
      <div style="flex:1;min-width:0">
        <b>${E(s.currentUser.displayName||`User`)}</b>
        <span>UID: ${s.syncUserId?.slice(0,16)||`—`}…</span>
      </div>
      <button class="sy-btn d" onclick="googleSignOut()">Sign Out</button>
    </div>`:`
    <div class="sy-card" style="text-align:center;padding:32px 20px">
      <div style="font-size:46px;margin-bottom:12px">🔐</div>
      <div style="font-size:17px;font-weight:800;color:var(--txt);margin-bottom:8px">Sign in to sync your data</div>
      <div style="font-size:12.5px;color:var(--mute);margin-bottom:22px;line-height:1.7">Use the same Google account on any device.<br>Your progress will appear instantly everywhere.</div>
      <button class="sy-g" onclick="googleSignIn()"><span>G</span> Sign in with Google</button>
      <div style="font-size:11px;color:var(--mute);margin-top:16px">Free · Secure · Works on mobile + PC</div>
    </div>`;return`<style>
.sy{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:760px;margin:0 auto}
.sy *{box-sizing:border-box}
.sy-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.sy-h2{font-size:13px;color:var(--mute);margin:6px 0 18px}
.sy-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:14px}
.sy-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute);margin-bottom:12px}
.sy-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:10px 16px;border-radius:12px;font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer;transition:.2s;white-space:nowrap}
.sy-btn:hover{border-color:var(--acc);transform:translateY(-1px)}
.sy-btn.p{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088}
.sy-btn.d{color:#FF6B35;border-color:#FF6B3544}
.sy-btn.d:hover{background:#FF6B3514;border-color:#FF6B35}
.sy-status{text-align:center;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--c) 18%,transparent),transparent 65%),var(--glass-bg,var(--surf));border-color:color-mix(in srgb,var(--c) 30%,var(--line))}
.sy-status .ic{font-size:38px;margin-bottom:8px}
.sy-status b{display:block;font-size:18px;font-weight:800;color:var(--c);margin-bottom:4px}
.sy-status p{margin:0;font-size:12.5px;color:var(--mute)}
.sy-row{display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap}
.sy-user{display:flex;align-items:center;gap:14px}
.sy-av{width:54px;height:54px;border-radius:50%;border:3px solid #06D6A0;flex-shrink:0;object-fit:cover}
.sy-user b{display:block;font-size:15px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sy-user span{font-size:10.5px;color:var(--mute)}
.sy-g{border:none;background:linear-gradient(135deg,#4285F4,#34A853);color:#fff;padding:14px 28px;border-radius:14px;font-family:inherit;font-size:14px;font-weight:800;cursor:pointer;box-shadow:0 8px 24px -8px #4285F4aa;transition:.2s}
.sy-g:hover{transform:translateY(-2px)}
.sy-g span{margin-right:8px;background:#fff;color:#4285F4;width:22px;height:22px;border-radius:50%;display:inline-grid;place-items:center;font-size:13px}
.sy-ch{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.sy-ci{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px;background:color-mix(in srgb,#4ECDC4 16%,transparent);flex-shrink:0}
.sy-ch b{display:block;font-size:14.5px;color:var(--txt)}
.sy-ch span{font-size:11.5px;color:var(--mute)}
.sy-p{font-size:12.5px;color:var(--mute);line-height:1.75;margin:0 0 14px}
.sy-f{display:grid;gap:8px}
.sy-f2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
@media(max-width:520px){.sy-f2{grid-template-columns:1fr}}
.sy-f input,.sy-f select{margin:0;width:100%;border-radius:12px;padding:11px 13px;font-size:12.5px}
.sy-f3{display:flex;gap:8px}
.sy-list{font-size:13px;color:var(--text-3,#aaa);line-height:2.1}
.sy-err{border-color:#FF6B3544}
.sy-err h4{margin:0 0 10px;font-size:13.5px;color:#FF6B35}
.sy-box{background:color-mix(in srgb,var(--txt) 5%,transparent);border-radius:12px;padding:12px;margin:10px 0;font-size:12px;color:var(--text-4,#888);line-height:2}
.sy-box a{color:#4ECDC4}
.sy-box pre{background:color-mix(in srgb,var(--txt) 7%,transparent);padding:10px;border-radius:9px;margin-top:6px;color:#06D6A0;font-size:10.5px;white-space:pre-wrap}
.sy-ver{display:flex;align-items:center;gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
</style><div class="sy fade-in">
    <div class="sy-h1">🔄 Sync &amp; Account</div>
    <div class="sy-h2">Sign in with Google to sync across phone and PC.</div>

    <div class="sy-card sy-status" style="--c:${t.color}">
      <div class="ic">${t.icon}</div>
      <b>${t.text}</b>
      <p>${t.desc}</p>
      <div class="sy-row">
        <button class="sy-btn p" onclick="pushToFirebase().then(()=>showToast('✅ Data synced to cloud!','success')).catch(e=>showToast('⚠️ Sync failed: '+e.message,'alarm'))">⬆ Sync Now</button>
        ${s.currentUser?`<button class="sy-btn" onclick="subscribeToFirestore().then(()=>showToast('✅ Pulled latest data!','success'))">⬇ Pull Latest</button>`:``}
      </div>
    </div>

    ${n}

    <div class="sy-card">
      <div class="sy-ch"><div class="sy-ci">📎</div><div><b>Import from Google Drive</b><span>Paste a Drive share link to add it to your Files</span></div></div>
      <p class="sy-p">Share a file from Google Drive → copy the link → paste it here. It will appear in your Files tab under the subject you choose.</p>
      <div class="sy-f">
        <div class="sy-f2">
          <input id="sync-drive-name" placeholder="File name (e.g. C++ Notes.pdf)"/>
          <select id="sync-drive-sub">${v().map(e=>`<option value="${e.id}">${e.icon} ${E(e.name)}</option>`).join(``)}</select>
        </div>
        <div class="sy-f3">
          <input id="sync-drive-url" placeholder="https://drive.google.com/file/d/..." style="flex:1"/>
          <button class="sy-btn p" onclick="addDriveLinkFromSync()">+ Add</button>
        </div>
      </div>
    </div>

    ${s.syncStatus===`error`?`
    <div class="sy-card sy-err">
      <h4>🔧 How to Fix Sync Error</h4>
      <div style="font-size:12px;color:var(--text-4,#888);line-height:1.9">This is usually caused by <b style="color:var(--txt)">Firestore Security Rules</b> blocking your account. Fix it in <b>2 minutes:</b></div>
      <div class="sy-box">
        1. Open <a href="https://console.firebase.google.com/project/exam-is-near/firestore/rules" target="_blank">Firebase Console → Firestore → Rules</a><br>
        2. Replace the rules with:<br>
        <pre>rules_version = '2';
service cloud.firestore {
  match /databases/\${database}/documents {
    match /study_tracker/\${userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /shared-files/\${docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /user-files/\${userId}/files/\${fileId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /users/\${userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /coupons/\${couponId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
    match /study-materials/\${docId} {
      allow read: if true;
      allow write: if false;
    }
    match /subscriptions/\${userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if false;
    }
  }
}</pre>
        3. Click <b style="color:var(--acc)">Publish</b> and refresh this page
      </div>
      <button class="sy-btn" onclick="subscribeToFirestore().then(()=>showToast('Retrying sync…','info'))">🔄 Retry Now</button>
      <button class="sy-btn d" onclick="googleSignOut().then(()=>setTimeout(googleSignIn,800))" style="margin-left:6px">↺ Sign out &amp; back in</button>
    </div>`:``}

    <div class="sy-card">
      <div class="sy-lbl">HOW IT WORKS</div>
      <div class="sy-list">
        🔐 Sign in with Google once on each device<br>
        📱 Study on phone → data saves to your account<br>
        💻 Open on laptop → same data appears instantly<br>
        🔄 Real-time sync — no manual export needed<br>
        🆓 Completely free with Firebase
      </div>
    </div>

    <div class="sy-card">
      <div class="sy-ch"><div class="sy-ci">🔗</div><div><b>Share Link Sync</b><span>Share your progress via a link — no account needed</span></div></div>
      <p class="sy-p">Generate a share link → send to anyone → they open it and import your data. Great for syncing between devices without Google, or sharing with classmates.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">
        <button class="sy-btn p" onclick="generateShareLink()">🔗 Generate Share Link</button>
        <button class="sy-btn" onclick="document.getElementById('import-link-input').style.display='flex'">📥 Paste a Link</button>
      </div>
      <div id="import-link-input" style="display:none;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <input id="share-link-paste" placeholder="Paste share link or ?import=... here" style="flex:1;font-size:12.5px;margin:0;border-radius:12px"/>
        <button class="sy-btn p" onclick="handlePastedShareLink()">Import</button>
      </div>
      <textarea id="share-link-display" style="display:none;font-size:10.5px;color:#4ECDC4;border:1px solid #4ECDC444;border-radius:12px;padding:10px;width:100%;height:72px;resize:none;margin-top:4px" placeholder="Share link will appear here..." readonly onclick="this.select()"></textarea>
    </div>

    <div class="sy-card">
      <div class="sy-lbl">📦 VERSION INFO</div>
      <div class="sy-list">
        <b style="color:var(--acc)">Exam Is Near</b> · Study Smart v15 · by ArkSetu<br>
        ✅ IndexedDB file storage<br>
        ✅ 15 alarm ringtones · 50 preset alarms<br>
        ✅ Pomodoro, Flashcards, Practice, Analytics<br>
        ✅ AI Study Assistant (Gemini)<br>
        ✅ Link-based data sharing<br>
        ✅ Google Firebase real-time sync<br>
        ✅ Google Drive link import<br>
        ✅ Browser push notifications
      </div>
      <div class="sy-ver">
        <div style="font-size:30px">👨‍💻</div>
        <div>
          <div style="font-size:13.5px;font-weight:800;color:var(--acc)">Ayushman Tripathi</div>
          <div style="font-size:11.5px;color:var(--mute)">Developer · B.Sc. LL.B. · Exam Is Near by ArkSetu</div>
        </div>
      </div>
    </div>
  </div>`}function $s(){let e=Rn(),t=2*Math.PI*54,n=t*(1-e/100),r=v(),i=e=>Ln(L(e)),a=r.filter(e=>i(e.id)!==null&&i(e.id)>=0).slice().sort((e,t)=>i(e.id)-i(t.id))[0]||null,o=u.alarms.filter(e=>e.enabled).length,s=Bn(),c=parseFloat(localStorage.getItem(`st_dailyGoal`)||`6`),l=u.hoursToday||0,d=Math.min(100,Math.round(l/c*100)),f=r.map((e,t)=>{let n=L(e.id),r=I(e.id),a=i(e.id),o=u.materials.filter(t=>t.subjectId===e.id).length,s=a!==null&&a<=2?`#ff5c5c`:a!==null&&a<=5?`#FF6B35`:`var(--text-5,#777)`,c=a===null?``:a<0?`Passed`:a===0?`Today!`:a===1?`Tomorrow`:a+`d left`;return`<div class="ov-sub" style="--c:${e.color};animation-delay:${Math.min(t,12)*.04}s" onclick="setActiveSubject('${e.id}');switchView('subjects')">
      <div class="ov-sub-top">
        <div class="ov-sub-ic">${e.icon}</div>
        <div class="ov-sub-nm">
          <b>${E(e.name)}</b>
          <span>${o} material${o===1?``:`s`} · ${E(e.code)}</span>
        </div>
        <div class="ov-sub-pct">${r}<small>%</small></div>
      </div>
      <div class="ov-bar"><i style="width:${Math.max(r,2)}%"></i></div>
      <div class="ov-sub-ft">
        <span>${E(n||(document.documentElement.classList.contains(`site-nfsu`)?``:`No exam date`))}</span>
        ${c?`<em style="color:${s};border-color:${s}">${c}</em>`:``}
      </div>
    </div>`}).join(``),p=Array.from({length:7},(e,t)=>{let n=new Date;n.setDate(n.getDate()-6+t);let r=n.toISOString().split(`T`)[0],i=u.studyLog[r]?.hours>0,a=r===T();return`<div class="ov-day" title="${r}">
      <div class="ov-day-b ${i?`on`:``} ${a?`now`:``}"></div>
      <span class="${a?`now`:``}">${n.toLocaleDateString(`en`,{weekday:`narrow`})}</span>
    </div>`}).join(``),m=a?i(a.id):null,h=a?`
    <div class="ov-next" style="--c:${a.color}">
      <div class="ov-lbl">NEXT EXAM</div>
      <div class="ov-next-n"><b>${m===null?`–`:m}</b><span>${m===1?`day`:`days`}</span></div>
      <div class="ov-next-s"><span class="float-anim" style="display:inline-block">${a.icon}</span> ${E(a.name)}</div>
      <div class="ov-next-d">${E(L(a.id))}</div>
    </div>`:``;return`<style>
.ov{--r:18px;--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:1000px;margin:0 auto}
.ov *{box-sizing:border-box}
.ov-head{margin-bottom:18px}
.ov-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.ov-h2{font-size:13px;color:var(--mute);margin-top:6px}
.ov-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute)}
.ov-top{display:grid;grid-template-columns:1fr;gap:14px;margin-bottom:14px}
.ov-top.has-next{grid-template-columns:1.6fr 1fr}
@media(max-width:720px){.ov-top.has-next{grid-template-columns:1fr}}
.ov-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:var(--r);padding:20px;position:relative;overflow:hidden}
.ov-hero{display:flex;gap:22px;align-items:center;flex-wrap:wrap;background:radial-gradient(circle at 0% 0%,color-mix(in srgb,var(--acc) 12%,transparent),transparent 55%),var(--glass-bg,var(--surf))}
.ov-ring{position:relative;width:130px;height:130px;flex-shrink:0}
.ov-ring svg{transform:rotate(-90deg);display:block}
.ov-ring-t{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.ov-ring-t b{font-size:28px;font-weight:800;color:var(--acc);letter-spacing:-1px;line-height:1}
.ov-ring-t span{font-size:9px;color:var(--mute);letter-spacing:1.5px;margin-top:4px}
.ov-hero-r{flex:1;min-width:200px}
.ov-hero-t{font-size:19px;font-weight:800;color:var(--txt)}
.ov-hero-s{font-size:12.5px;color:var(--mute);margin:5px 0 14px;line-height:1.5}
.ov-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ov-stat{background:color-mix(in srgb,var(--txt) 4%,transparent);border:1px solid var(--line);border-radius:14px;padding:11px 12px}
.ov-stat b{display:block;font-size:19px;font-weight:800;color:var(--txt);letter-spacing:-.5px}
.ov-stat span{font-size:10px;color:var(--mute);letter-spacing:.5px}
.ov-next{--c:#FF6B35;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--c) 22%,transparent),transparent 65%),var(--glass-bg,var(--surf));border:1px solid color-mix(in srgb,var(--c) 40%,var(--line));border-radius:var(--r);padding:20px;display:flex;flex-direction:column;justify-content:center;gap:4px}
.ov-next-n{display:flex;align-items:baseline;gap:8px;margin-top:4px}
.ov-next-n b{font-size:56px;font-weight:800;line-height:1;letter-spacing:-3px;color:var(--c)}
.ov-next-n span{font-size:14px;color:var(--mute);font-weight:600}
.ov-next-s{font-size:15px;font-weight:700;color:var(--txt);margin-top:6px}
.ov-next-d{font-size:12px;color:var(--mute)}
.ov-goal{margin-bottom:22px}
.ov-goal-h{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:16px}
.ov-goal-t{font-size:15px;font-weight:800;color:var(--txt);display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ov-badge{font-size:10px;font-weight:700;padding:2px 9px;border-radius:99px;border:1px solid}
.ov-goal-s{font-size:11.5px;color:var(--mute);margin-top:3px}
.ov-goal-n{text-align:right}
.ov-goal-n b{font-size:20px;font-weight:800;letter-spacing:-.5px}
.ov-goal-n span{display:block;font-size:10px;color:var(--mute);letter-spacing:.5px}
.ov-days{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-bottom:16px}
.ov-day{text-align:center}
.ov-day-b{height:36px;border-radius:10px;background:color-mix(in srgb,var(--txt) 6%,transparent);border:1px solid transparent;transition:.3s}
.ov-day-b.on{background:linear-gradient(160deg,#FFE66D,#ffb700);box-shadow:0 6px 14px -6px #FFB700aa}
.ov-day-b.now{border-color:var(--acc)}
.ov-day span{display:block;font-size:10px;color:var(--mute);margin-top:6px;font-weight:600}
.ov-day span.now{color:var(--acc)}
.ov-gbar{height:7px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.ov-gbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#06D6A0,#FFE66D);transition:width .8s cubic-bezier(.4,0,.2,1)}
.ov-goal-f{display:flex;justify-content:space-between;align-items:center;margin-top:9px;font-size:11.5px;color:var(--mute)}
.ov-edit{background:none;border:1px solid var(--line);color:var(--mute);border-radius:10px;padding:6px 11px;font-size:11px;font-weight:600;cursor:pointer;font-family:inherit;transition:.2s}
.ov-edit:hover{color:var(--acc);border-color:var(--acc)}
.ov-sec{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}
.ov-sec h3{margin:0;font-size:16px;font-weight:800;color:var(--txt);letter-spacing:-.3px}
.ov-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.ov-sub{--c:#7C6CF0;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:var(--r);padding:16px;cursor:pointer;transition:transform .2s,border-color .2s,box-shadow .2s;animation:ovIn .35s ease both}
.ov-sub:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--c) 60%,var(--line));box-shadow:0 14px 30px -14px color-mix(in srgb,var(--c) 60%,transparent)}
@keyframes ovIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.ov-sub-top{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.ov-sub-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:21px;background:color-mix(in srgb,var(--c) 16%,transparent);flex-shrink:0}
.ov-sub-nm{flex:1;min-width:0}
.ov-sub-nm b{display:block;font-size:14px;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ov-sub-nm span{font-size:11px;color:var(--mute)}
.ov-sub-pct{font-size:26px;font-weight:800;color:var(--c);letter-spacing:-1px}
.ov-sub-pct small{font-size:13px;margin-left:1px}
.ov-bar{height:6px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.ov-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 60%,transparent),var(--c));transition:width .8s ease}
.ov-sub-ft{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:11px;color:var(--mute)}
.ov-sub-ft em{font-style:normal;font-weight:700;font-size:10.5px;padding:2px 9px;border-radius:99px;border:1px solid}
</style><div class="ov fade-in">
    <div class="ov-head">
      <div class="ov-h1">Overview</div>
      <div class="ov-h2">${document.documentElement.classList.contains(`site-nfsu`)?`Your progress, streak and study time at a glance.`:`Your progress, streak and upcoming exams at a glance.`}</div>
    </div>

    <div class="ov-top ${a?`has-next`:``}">
      <div class="ov-card ov-hero">
        <div class="ov-ring">
          <svg width="130" height="130">
            <circle cx="65" cy="65" r="54" fill="none" stroke="currentColor" style="color:color-mix(in srgb,var(--txt) 9%,transparent)" stroke-width="10"/>
            <circle cx="65" cy="65" r="54" fill="none" stroke="url(#ovGrad)" stroke-width="10"
              stroke-dasharray="${t}" stroke-dashoffset="${n}" stroke-linecap="round" style="transition:stroke-dashoffset 1s ease"/>
            <defs><linearGradient id="ovGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FFE66D"/><stop offset="100%" stop-color="#FF6B35"/></linearGradient></defs>
          </svg>
          <div class="ov-ring-t"><b>${e}%</b><span>COMPLETE</span></div>
        </div>
        <div class="ov-hero-r">
          <div class="ov-hero-t">Keep grinding! 💪</div>
          <div class="ov-hero-s">${a?`Next: `+E(a.name)+(m===null?``:` in `+m+`d`):`No exams set`} · ${o} active alarm${o===1?``:`s`}</div>
          <div class="ov-stats">
            ${[[`⏱️`,zn()+`h`,`Logged`],[`🔥`,s+`d`,`Streak`],[`📁`,u.files.length,`Files`]].map(([e,t,n])=>`<div class="ov-stat"><b>${e} ${t}</b><span>${n}</span></div>`).join(``)}
          </div>
        </div>
      </div>
      ${h}
    </div>

    <div class="ov-card ov-goal">
      <div class="ov-goal-h">
        <div>
          <div class="ov-goal-t">🔥 ${s}-Day Streak
            ${s>=7?`<span class="ov-badge" style="color:#FFE66D;border-color:#FFE66D44;background:#FFE66D14">🏆 Week!</span>`:``}
            ${s>=30?`<span class="ov-badge" style="color:#C77DFF;border-color:#C77DFF44;background:#C77DFF14">🌟 Month!</span>`:``}
          </div>
          <div class="ov-goal-s">Study every day to keep your streak alive</div>
        </div>
        <div class="ov-goal-n">
          <b style="color:${d>=100?`#06D6A0`:`var(--gold,#FFE66D)`}">${l}h <span style="display:inline;font-size:14px;color:var(--text-5,#777);font-weight:600">/ ${c}h</span></b>
          <span>TODAY'S GOAL</span>
        </div>
      </div>
      <div class="ov-days">${p}</div>
      <div class="ov-gbar"><i style="width:${d}%"></i></div>
      <div class="ov-goal-f">
        <span>${d>=100?`✅ Goal reached!`:`Keep going…`}</span>
        <button class="ov-edit" onclick="(function(){const g=prompt('Set daily study goal (hours):','${c}');if(g&&!isNaN(g)&&parseFloat(g)>0){localStorage.setItem('st_dailyGoal',parseFloat(g));render();}})()">✏️ Edit goal</button>
      </div>
    </div>

    <div class="ov-sec"><h3>Subject Progress</h3></div>
    <div class="ov-grid">${f}</div>
  </div>`}function ec(){let e=v(),t=e.find(e=>e.id===u.activeSubject);if(t||(t=e[0],t&&(u.activeSubject=t.id)),!t)return y.activeCourse===`cbse11`&&!y.cbse11Stream?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">📗</div><div style="margin-bottom:8px">Select your Class 11 stream to load subjects.</div><button class="btn-gold" onclick="showCourseSelector('cbse_group','cbse11_group')" style="margin-top:16px;padding:10px 24px">🔬 Choose Stream</button></div>`:y.activeCourse===`cbse12`&&!y.cbse12Stream?`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">🎓</div><div style="margin-bottom:8px">Select your Class 12 stream to load subjects.</div><button class="btn-gold" onclick="showCourseSelector('cbse_group','cbse12_group')" style="margin-top:16px;padding:10px 24px">🔬 Choose Stream</button></div>`:`<div class="empty-state"><div style="font-size:36px;margin-bottom:10px">📚</div><div>No subjects found. Please select a course.</div><button class="btn-gold" onclick="showCourseSelector()" style="margin-top:16px;padding:10px 24px">🎯 Select Course</button></div>`;zs(t);let n=I(t.id),r=v().map(e=>`<button class="st-chip ${e.id===u.activeSubject?`on`:``}" style="--c:${e.color}" onclick="setActiveSubject('${e.id}')"><span class="st-chip-ic">${e.icon}</span> ${E(e.name)}</button>`).join(``),i=Ln(L(t.id)),a=i===null?``:i<=3?`#FF6B35`:i<=7?`#FFE66D`:`#06D6A0`,o=t.units.map((e,n)=>{let r=e.topics.filter((n,r)=>u.progress[`${t.id}-${e.id}-${r}`]).length,i=e.topics.length,a=e.topics.map((n,r)=>{let i=`${t.id}-${e.id}-${r}`,a=!!u.progress[i],o=!!Js(),s=t.lawRef?Js():null,c=s?s.topicRefKey(t.id,e.id,r):null,l=!!s&&s.isOpen(c);return`<div class="st-topic ${a?`done`:``}" onclick="toggleTopic('${t.id}','${e.id}',${r})">
        <span class="st-cb">${a?`✓`:``}</span>
        <span class="st-tn"${o?` style="flex:1"`:``}>${E(n)}</span>
        ${s?`<div style="font-size:12px;padding:4px 8px;border-radius:6px;transition:transform .2s;transform:rotate(${l?90:0}deg);color:${l?`#FFE66D`:`var(--text-5,#777)`}" onclick="event.stopPropagation();toggleTopicRefExpand('${t.id}','${e.id}',${r})">▸</div>`:``}
      </div>${s?s.renderTopicRefPanel(t,e,r):``}`}).join(``);return{id:e.id,name:e.name,group:e.group,done:r,total:i,topics:a}}),s=qs(t,o),c=s.list,l=`<style>
.st{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:880px;margin:0 auto}
.st *{box-sizing:border-box}
.sy-back{background:none;border:0;color:var(--acc);font:inherit;font-weight:600;min-height:44px;cursor:pointer}
.sy-sub{font-size:13px;color:var(--mute);margin:16px 0 4px}
.sy-h{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;background:none;border:0;color:var(--txt);font:inherit;text-align:left;cursor:pointer}
.sy-h .st-unit-n{flex:1}.st-cb.sy-ok{background:#06D6A0;border-color:#06D6A0;color:#000}
.st-chips{display:flex;flex-wrap:wrap;gap:8px}
.st-chip{--c:#7C6CF0;display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--mute);padding:9px 14px;border-radius:99px;font-weight:600;font-size:12.5px;font-family:inherit;cursor:pointer;transition:.2s;white-space:nowrap}
.st-chip:hover{color:var(--txt);border-color:var(--c)}
.st-chip.on{background:color-mix(in srgb,var(--c) 18%,var(--surf));color:var(--c);border-color:var(--c);box-shadow:0 6px 18px -8px var(--c)}
.st-head{position:relative;background:radial-gradient(circle at 100% 0%,color-mix(in srgb,var(--c) 22%,transparent),transparent 60%),var(--glass-bg,var(--surf));border:1px solid color-mix(in srgb,var(--c) 35%,var(--line));border-radius:20px;padding:20px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.st-head-l{display:flex;align-items:center;gap:14px;min-width:0}
.st-head-ic{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-size:28px;background:color-mix(in srgb,var(--c) 18%,transparent);flex-shrink:0}
.st-head-n{font-size:22px;font-weight:800;letter-spacing:-.4px;color:var(--txt);line-height:1.15}
.st-head-e{font-size:11.5px;color:var(--mute);margin-top:6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.st-head-e input{background:var(--surface-3,#1a1a24);border:1px solid var(--line);border-radius:8px;padding:4px 8px;font-size:11.5px;color:var(--c);font-family:inherit;width:auto}
.st-head-e b{font-weight:700}
.st-head-r{display:flex;align-items:center;gap:14px}
.st-head-p{font-size:40px;font-weight:800;letter-spacing:-2px;color:var(--c);line-height:1}
.st-head-p small{font-size:18px;margin-left:1px}
.st-add{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border:none;border-radius:11px;padding:9px 14px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 6px 16px -6px #FFB70088;transition:.2s}
.st-add:hover{transform:translateY(-1px)}
.st-bar{width:100%;height:7px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden}
.st-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 55%,transparent),var(--c));transition:width .8s ease}
.st-unit{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:18px;padding:16px;margin-bottom:12px;animation:stIn .35s ease both}
@keyframes stIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.st-unit-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.st-unit-n{font-weight:700;font-size:14.5px;color:var(--txt)}
.st-unit-c{font-size:12px;font-weight:700;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);padding:3px 10px;border-radius:99px;white-space:nowrap}
.st-ubar{height:4px;border-radius:99px;background:color-mix(in srgb,var(--txt) 8%,transparent);overflow:hidden;margin-bottom:10px}
.st-ubar i{display:block;height:100%;background:var(--c);border-radius:99px;transition:width .5s ease}
.st-topics{display:grid;gap:2px}
.st-topic{display:flex;align-items:center;gap:11px;padding:9px 10px;border-radius:11px;cursor:pointer;transition:background .15s}
.st-topic:hover{background:color-mix(in srgb,var(--c) 9%,transparent)}
.st-cb{width:20px;height:20px;border-radius:7px;border:1.5px solid var(--border-3,#444);display:grid;place-items:center;font-size:12px;font-weight:800;color:#12100a;flex-shrink:0;transition:.2s}
.st-topic.done .st-cb{background:var(--c);border-color:var(--c)}
.st-tn{font-size:13.5px;color:var(--text-2,#ccc);line-height:1.4;transition:.2s}
.st-topic.done .st-tn{color:var(--text-6,#666);text-decoration:line-through}
.st .card{border-radius:18px}
.st textarea{border-radius:12px}
@media(max-width:520px){.st-head-p{font-size:32px}.st-head-n{font-size:19px}}
</style>`;if(s.page)return`${l}<div class="st" style="--c:${t.color}">${s.page}</div>`;let d=``;if(t.ncert){let e=Object.keys(t.ncert),n=u[`ncertTab_`+t.id]||e[0],r=(t.ncert[n]||[]).map(e=>`
      <div style="display:flex;align-items:flex-start;gap:8px;padding:8px 10px;background:#0a0a14;border-left:2px solid ${t.color};border-radius:0 8px 8px 0;margin-bottom:6px">
        <span style="color:${t.color};font-size:13px;flex-shrink:0;margin-top:2px">📌</span>
        <span style="font-size:12px;color:#d4c8a8;line-height:1.65">${E(e)}</span>
      </div>`).join(``),i=e.map(e=>`<button onclick="state['ncertTab_${t.id}']='${E(e)}';render()" style="background:${e===n?t.color:`#0a0a14`};color:${e===n?`#08080f`:`#666`};border:1px solid ${e===n?t.color:`#1e1e2e`};border-radius:20px;padding:5px 11px;font-size:10px;cursor:pointer;font-family:inherit;white-space:nowrap;transition:all 0.2s">${E(e)}</button>`).join(``);d=`<div class="card" style="margin-top:14px;border-color:${t.color}33">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
        <span style="font-size:18px">📖</span>
        <div style="font-size:14px;font-weight:bold;color:${t.color}">NCERT Important Lines</div>
        <span style="font-size:10px;color:#444;background:#1a1a2a;padding:2px 8px;border-radius:10px">High-Yield for NEET</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${i}</div>
      ${r}
    </div>`}return`${l}<div class="st fade-in" style="--c:${t.color}">
    <div class="flex-wrap st-chips" style="margin-bottom:16px">${r}${y.activeCourse===`cbse11`?`<button onclick="showCourseSelector('cbse_group','cbse11_group')" style="background:#FFE66D22;border:1px solid #FFE66D44;color:#FFE66D;border-radius:20px;padding:6px 13px;font-size:11px;cursor:pointer;font-family:inherit;transition:all 0.2s" title="Change stream">🔄 ${re[y.cbse11Stream]?.label?.split(`—`)[0]?.trim()||`Change Stream`}</button>`:``}${y.activeCourse===`cbse12`?`<button onclick="showCourseSelector('cbse_group','cbse12_group')" style="background:#FFE66D22;border:1px solid #FFE66D44;color:#FFE66D;border-radius:20px;padding:6px 13px;font-size:11px;cursor:pointer;font-family:inherit;transition:all 0.2s" title="Change stream">🔄 ${x[y.cbse12Stream]?.label?.split(`—`)[0]?.trim()||`Change Stream`}</button>`:``}</div>
    <div class="st-head" style="--c:${t.color}">
      <div class="st-head-l">
        <div class="st-head-ic">${t.icon}</div>
        <div>
          <div class="st-head-n">${E(t.name)}</div>
          <div class="st-head-e">
            ${sessionStorage.getItem(`siteNfsu`)===`1`?`${E(t.code||`Course`)} · ${t.credits||4} credits`:`Exam
            <input type="date" value="${Hn(L(t.id))}" onchange="setExamDate('${t.id}', _isoToExamDate(this.value))" title="Set your exam date"/>
            ${i===null?``:`<b style="color:${a}">${i<0?`Date passed. Set a new one.`:i===0?`Exam today`:i+` days left`}</b>`}`}
          </div>
        </div>
      </div>
      <div class="st-head-r">
        <div class="st-head-p">${n}<small>%</small></div>
        <button class="st-add" onclick="state.newMat.subjectId='${t.id}';switchView('files');setTimeout(()=>showAddForm(),50)">+ Add Note</button>
      </div>
      <div class="st-bar"><i style="width:${n}%"></i></div>
    </div>
    ${t.books&&t.books.length||t.cases&&t.cases.length?`<details class="card" style="margin-top:8px"><summary><b>📚 Course reading</b></summary>
      ${t.books&&t.books.length?`<div class="section-label" style="margin-top:8px">Prescribed books</div>${t.books.map(e=>`<div style="font-size:13px;margin:4px 0">• ${E(e)}</div>`).join(``)}`:``}
      ${t.cases&&t.cases.length?`<div class="section-label" style="margin-top:8px">Cases and references</div>${t.cases.map(e=>`<div style="font-size:13px;margin:4px 0">• ${E(e)}</div>`).join(``)}`:``}</details>`:``}
    ${t.lawRef&&Js()?Js().renderTopicRefModeSwitch():``}
    ${c}
    ${t.lawRef&&Js()?Js().renderSubjectPyqAccordion(t):``}
    ${d}
    <div class="card" style="margin-top:8px">
      <div class="section-label">📝 Quick Notes — ${E(t.name)}</div>
      <textarea rows="4" placeholder="Doubts, key points, formulas to remember..." oninput="saveSubjectNote('${t.id}',this.value)">${E(u.subjectNotes[t.id]||``)}</textarea>
    </div>
  </div>
  ${Ra()}
  ${za()}
  `}function tc(){let e=u.timerMode===`study`?1500:u.timerMode===`short`?300:900,t=u.timerSeconds/e,n=2*Math.PI*54,r=n*(1-t),i=Math.floor(u.timerSeconds/60),a=u.timerSeconds%60,o=typeof Notification<`u`&&Notification.permission===`granted`,s=u.alarms.length===0?`<div class="al-empty"><div style="font-size:44px;margin-bottom:8px">⏰</div><b>No alarms set yet</b><span>Create one above or add the 50 smart presets.</span></div>`:`<div class="al-list">${u.alarms.map(e=>`
      <div class="al-item ${e.enabled?`on`:``} alarm-item ${e.enabled?`active-alarm`:``}">
        <div class="al-ic">${e.enabled?`⏰`:`🔕`}</div>
        <div class="al-info">
          <div class="al-time">${E(e.time)}</div>
          <div class="al-lbl">${E(e.label)}${e.repeat?` · Repeats`:``}${e.ringtone?` · `+cc.find(t=>t.id===e.ringtone)?.name.split(` `)[0]:``}</div>
        </div>
        <button class="alarm-toggle ${e.enabled?`on`:``}" onclick="toggleAlarm('${e.id}')" title="${e.enabled?`Disable`:`Enable`}"></button>
        <button class="al-del" onclick="deleteAlarm('${e.id}')" title="Delete">🗑️</button>
      </div>`).join(``)}</div>`;return`<style>
.al{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:1000px;margin:0 auto}
.al *{box-sizing:border-box}
.al-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.al-h2{font-size:13px;color:var(--mute);margin:6px 0 18px}
.al-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px}
.al-lbl-s{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute);margin-bottom:12px}
.al-top{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
@media(max-width:760px){.al-top{grid-template-columns:1fr}}
.al-timer{text-align:center;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,#FF6B35 18%,transparent),transparent 65%),var(--glass-bg,var(--surf))}
.al-seg{display:inline-flex;gap:4px;padding:4px;border-radius:99px;background:color-mix(in srgb,var(--txt) 6%,transparent);border:1px solid var(--line);margin-bottom:18px}
.al-seg button{border:none;background:none;color:var(--mute);padding:8px 14px;border-radius:99px;font-size:12px;font-weight:700;font-family:inherit;cursor:pointer;transition:.2s}
.al-seg button.on{background:#FF6B35;color:#fff;box-shadow:0 6px 16px -6px #FF6B35}
.al-ring{position:relative;width:170px;height:170px;margin:0 auto 18px}
.al-ring svg{transform:rotate(-90deg);display:block}
.al-ring-t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.al-ring-t #timer-display{font-size:36px;font-weight:800;color:#FF6B35;font-family:'JetBrains Mono',monospace;letter-spacing:-1px}
.al-ring-t span{font-size:10px;letter-spacing:2px;color:var(--mute);margin-top:2px}
.al-btns{display:flex;justify-content:center;gap:10px}
.al-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid var(--line);background:var(--surf);color:var(--text-2,#ccc);padding:11px 18px;border-radius:12px;font-weight:700;font-size:13px;font-family:inherit;cursor:pointer;transition:.2s}
.al-btn:hover{border-color:var(--acc);transform:translateY(-1px)}
.al-btn.p{background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;border-color:transparent;box-shadow:0 6px 18px -6px #FFB70088;padding:11px 26px}
.al-form{display:grid;gap:12px}
.al-form label{display:block;font-size:10px;font-weight:800;letter-spacing:1.4px;color:var(--mute);margin-bottom:6px}
.al-row2{display:grid;grid-template-columns:1fr 1.4fr;gap:10px}
.al-form input:not([type=checkbox]),.al-form select{width:100%;margin:0;border-radius:12px;padding:11px 13px}
.al-chk{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--text-3,#aaa);cursor:pointer}
.al-chk input{width:auto!important;accent-color:#FFE66D}
.al-tiles{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:22px}
@media(max-width:760px){.al-tiles{grid-template-columns:1fr}}
.al-tile{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:16px 18px}
.al-tile b{display:block;font-size:13.5px;color:var(--txt)}
.al-tile span{font-size:11.5px;color:var(--mute);line-height:1.4}
.al-sec{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}
.al-sec h3{margin:0;font-size:16px;font-weight:800;color:var(--txt);letter-spacing:-.3px}
.al-count{font-size:12px;font-weight:700;color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,transparent);padding:3px 11px;border-radius:99px}
.al-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px}
.al-item{display:flex;align-items:center;gap:13px;padding:14px 16px;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:16px;transition:.2s}
.al-item.on{border-color:color-mix(in srgb,var(--acc) 40%,var(--line))}
.al-item:hover{transform:translateY(-2px)}
.al-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:color-mix(in srgb,var(--txt) 6%,transparent);flex-shrink:0}
.al-item.on .al-ic{background:color-mix(in srgb,var(--acc) 16%,transparent)}
.al-info{flex:1;min-width:0}
.al-time{font-size:22px;font-weight:800;font-family:'JetBrains Mono',monospace;letter-spacing:-.5px;color:var(--mute)}
.al-item.on .al-time{color:var(--acc)}
.al-lbl{font-size:11.5px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.al-del{background:none;border:none;cursor:pointer;font-size:15px;opacity:.55;padding:6px;border-radius:8px;transition:.2s}
.al-del:hover{opacity:1;background:#ff5c5c18}
.al-empty{text-align:center;padding:40px 16px;border:1.5px dashed var(--line);border-radius:18px;color:var(--mute)}
.al-empty b{display:block;color:var(--txt);font-size:15px;margin-bottom:4px}
.al-empty span{font-size:12.5px}
</style><div class="al fade-in">
    <div class="al-h1">Alarms & Timer</div>
    <div class="al-h2">Focus sessions and daily study reminders.</div>

    <div class="al-top">
      <div class="al-card al-timer">
        <div class="al-lbl-s">🍅 POMODORO TIMER</div>
        <div class="al-seg">
          ${[[`study`,`25 min`,`🎯`],[`short`,`5 min`,`☕`],[`long`,`15 min`,`🧘`]].map(([e,t,n])=>`<button class="${u.timerMode===e?`on`:``}" onclick="setTimerMode('${e}')">${n} ${t}</button>`).join(``)}
        </div>
        <div class="al-ring">
          <svg width="170" height="170" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="54" fill="none" stroke="currentColor" style="color:color-mix(in srgb,var(--txt) 9%,transparent)" stroke-width="8"/>
            <circle id="timer-ring-fill" cx="70" cy="70" r="54" fill="none" stroke="#FF6B35" stroke-width="8"
              stroke-dasharray="${n}" stroke-dashoffset="${r}" stroke-linecap="round" class="timer-ring"/>
          </svg>
          <div class="al-ring-t">
            <div id="timer-display" style="${u.timerRunning?`animation:countdownPulse 1s ease-in-out infinite`:``}">${String(i).padStart(2,`0`)}:${String(a).padStart(2,`0`)}</div>
            <span>${u.timerMode===`study`?`FOCUS`:u.timerMode===`short`?`BREAK`:`LONG BREAK`}</span>
          </div>
        </div>
        <div class="al-btns">
          ${u.timerRunning?`<button class="al-btn" onclick="pauseTimer()">⏸ Pause</button>`:`<button class="al-btn p" onclick="startTimer()">▶ Start</button>`}
          <button class="al-btn" onclick="resetTimer(${e})">↺ Reset</button>
        </div>
      </div>

      <div class="al-card">
        <div class="al-lbl-s">⏰ SET NEW ALARM</div>
        <div class="al-form">
          <div class="al-row2">
            <div><label>TIME</label><input type="time" id="al-time" value="07:00"/></div>
            <div><label>LABEL</label><input id="al-label" placeholder="Morning Study, Break, etc." value="Study Time"/></div>
          </div>
          <div>
            <label>RINGTONE</label>
            <select id="al-ringtone" onchange="setRingtone(this.value)" style="font-size:12.5px">
              ${cc.map(e=>`<option value="${e.id}" ${lc===e.id?`selected`:``}>${e.name} — ${e.desc}</option>`).join(``)}
            </select>
          </div>
          <label class="al-chk" for="al-repeat" style="margin:0;font-size:13px;letter-spacing:0;font-weight:500"><input type="checkbox" id="al-repeat"/> Repeat daily</label>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="al-btn p" onclick="saveNewAlarm()">+ Set Alarm</button>
            <button class="al-btn" onclick="setRingtone(document.getElementById('al-ringtone').value)">🔔 Preview Sound</button>
          </div>
        </div>
      </div>
    </div>

    <div class="al-tiles">
      <div class="al-card al-tile">
        <div><b style="color:#4ECDC4">🔔 Browser Notifications</b><span>Get a popup even when the app is in the background</span></div>
        <button class="al-btn" onclick="
          if(!('Notification' in window)){showToast('⚠️ Notifications not supported on this browser','alarm');return;}
          Notification.requestPermission().then(p=>{
            if(p==='granted') showToast('✅ Notifications enabled!','success');
            else showToast('⚠️ Notifications blocked. Allow in browser settings.','alarm');
            render();
          })">${o?`✅ Notifications On`:`Enable`}</button>
      </div>
      <div class="al-card al-tile">
        <div><b style="color:var(--gold,#FFE66D)">⏰ 50 Smart Study Alarms</b><span>Ready-made daily schedule with Pomodoro, breaks &amp; bedtime</span></div>
        <button class="al-btn p" style="padding:10px 16px" onclick="if(confirm('Add 50 preset study alarms to your schedule?'))addPresetAlarms()">+ Add 50</button>
      </div>
    </div>

    <div class="al-sec"><h3>Your Alarms</h3><span class="al-count">${u.alarms.length}</span></div>
    ${s}

    <div style="margin-top:18px;text-align:center">
      <button class="al-btn" onclick="triggerAlarm({label:'Test Alarm',time:'Now'})">🔔 Test Alarm Sound</button>
    </div>
  </div>`}function nc(){let e=v(),t=g.map((e,t)=>`<button class="lg-mood ${u.mood===t?`sel`:``} mood-btn" onclick="setMood(${t})">${e}</button>`).join(``),n=e.map(e=>`<button class="lg-sub ${e.id===u.activeSubject?`on`:``}" style="--c:${e.color}" onclick="state.activeSubject='${e.id}';render()">${e.icon} ${E(e.name)}</button>`).join(``),r=Object.entries(u.studyLog).sort((e,t)=>t[0].localeCompare(e[0])),i=r.slice(0,14).map(([t,n],r)=>{let i=e.find(e=>e.id===n.subject);return`<div class="lg-item" style="--c:${i?.color||`#777`};animation-delay:${r*.04}s">
      <div class="lg-mo">${g[n.mood??3]}</div>
      <div style="flex:1;min-width:0">
        <b>${t===T()?`Today ✦`:t}</b>
        <span>${i?.icon||``} ${E(i?.name||`—`)}</span>
      </div>
      <div class="lg-h">${n.hours}<small>h</small></div>
    </div>`}).join(``);return`<style>
.lg{--line:var(--border-2,#2a2a3a);--surf:var(--surface,#0f0f18);--mute:var(--text-5,#777);--txt:var(--text,#eee);--acc:var(--gold,#FFE66D);max-width:720px;margin:0 auto}
.lg *{box-sizing:border-box}
.lg-h1{font-size:26px;font-weight:800;letter-spacing:-.5px;color:var(--txt);line-height:1.1}
.lg-h2{font-size:13px;color:var(--mute);margin:6px 0 18px}
.lg-card{background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-radius:20px;padding:20px;margin-bottom:14px}
.lg-lbl{font-size:10px;font-weight:800;letter-spacing:1.6px;color:var(--mute);margin-bottom:14px}
.lg-moods{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.lg-mood{border:1.5px solid var(--line);background:var(--surf);border-radius:16px;padding:12px 0;font-size:26px;cursor:pointer;transition:.2s;font-family:inherit}
.lg-mood:hover{transform:translateY(-2px);border-color:var(--acc)}
.lg-mood.sel{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,var(--surf));transform:scale(1.06);box-shadow:0 8px 20px -10px var(--acc)}
.lg-ml{font-size:12.5px;color:var(--text-4,#888);margin-top:12px;text-align:center;font-weight:600}
.lg-hours{display:flex;align-items:center;gap:16px}
.lg-hours input[type=range]{flex:1;margin:0;accent-color:#FFE66D}
.lg-hv{font-size:34px;font-weight:800;color:var(--acc);letter-spacing:-1.5px;min-width:70px;text-align:right;line-height:1}
.lg-subs{display:flex;flex-wrap:wrap;gap:8px}
.lg-sub{--c:#7C6CF0;border:1px solid var(--line);background:var(--surf);color:var(--mute);padding:9px 14px;border-radius:99px;font-family:inherit;font-size:12.5px;font-weight:600;cursor:pointer;transition:.2s}
.lg-sub:hover{color:var(--txt);border-color:var(--c)}
.lg-sub.on{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 16%,var(--surf));font-weight:800;box-shadow:0 6px 16px -8px var(--c)}
.lg-save{width:100%;border:none;border-radius:16px;padding:15px;font-size:15px;font-weight:800;font-family:inherit;cursor:pointer;background:linear-gradient(135deg,#FFE66D,#ffb700);color:#12100a;box-shadow:0 10px 24px -10px #FFB700aa;transition:.2s;margin-bottom:26px}
.lg-save:hover{transform:translateY(-2px)}
.lg-sec{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.lg-sec h3{margin:0;font-size:16px;font-weight:800;color:var(--txt);letter-spacing:-.3px}
.lg-item{--c:#777;display:flex;align-items:center;gap:14px;padding:13px 16px;background:var(--glass-bg,var(--surf));border:1px solid var(--line);border-left:3px solid var(--c);border-radius:16px;margin-bottom:8px;animation:lgIn .3s ease both;transition:transform .2s}
.lg-item:hover{transform:translateX(3px)}
@keyframes lgIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.lg-mo{font-size:26px}
.lg-item b{display:block;font-size:13.5px;color:var(--txt)}
.lg-item span{font-size:11.5px;color:var(--c);font-weight:600}
.lg-h{font-size:24px;font-weight:800;color:var(--acc);letter-spacing:-1px}
.lg-h small{font-size:13px}
.lg-empty{text-align:center;padding:36px 16px;border:1.5px dashed var(--line);border-radius:18px;color:var(--mute);font-size:13px}
</style><div class="lg fade-in">
    <div class="lg-h1">📝 Daily Study Log</div>
    <div class="lg-h2">Track your mood and hours to build your streak.</div>

    <div class="lg-card">
      <div class="lg-lbl">HOW ARE YOU FEELING TODAY?</div>
      <div class="lg-moods">${t}</div>
      <div class="lg-ml">${_[u.mood]}</div>
    </div>

    <div class="lg-card">
      <div class="lg-lbl">HOURS STUDIED TODAY</div>
      <div class="lg-hours">
        <input type="range" min="0" max="12" step="0.5" value="${u.hoursToday}" oninput="setHours(this.value)"/>
        <span id="hours-display" class="lg-hv">${u.hoursToday}h</span>
      </div>
    </div>

    <div class="lg-card">
      <div class="lg-lbl">MAIN SUBJECT TODAY</div>
      <div class="lg-subs">${n}</div>
    </div>

    <button class="lg-save" onclick="logToday()">💾 Save Today's Log</button>

    <div class="lg-sec"><h3>Study History</h3></div>
    ${r.length===0?`<div class="lg-empty">No logs yet. Start studying! 💪</div>`:i}
  </div>`}typeof window<`u`&&Object.assign(window,{_doRender:Zs,_renderResolvers:Xs,_renderTimer:Ys,render:Y,renderAlarms:tc,renderDashboard:$s,renderLog:nc,renderSubjects:ec,renderSync:Qs});function rc(){let e=new Date,t=String(e.getHours()).padStart(2,`0`),n=String(e.getMinutes()).padStart(2,`0`),r=String(e.getSeconds()).padStart(2,`0`),i=document.getElementById(`live-clock`),a=document.getElementById(`live-date`);i&&(i.textContent=`${t}:${n}:${r}`),a&&(a.textContent=`${ne[e.getDay()]}, ${e.getDate()} ${oe[e.getMonth()]} ${e.getFullYear()}`)}var ic=``;function ac(){let e=new Date,t=`${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`;if(t===ic)return;let n=e.getDay();u.alarms.forEach(e=>{e.enabled&&e.time===t&&(!e.repeat||e.days.length===0||e.days.includes(n))&&oc(e)}),ic=t}function oc(e){if(document.getElementById(`alarm-title`).textContent=e.label||`Study Time!`,document.getElementById(`alarm-msg`).textContent=`Alarm set for ${e.time}`,document.getElementById(`alarm-icon`).textContent=`⏰`,document.getElementById(`alarm-overlay`).classList.add(`show`),e.ringtone&&(lc=e.ringtone),dc(),X(),Notification.permission===`granted`)try{new Notification(`⏰ `+(e.label||`Study Time!`),{body:`Alarm set for `+e.time+` · Exam Is Near`,icon:`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext y='52' font-size='52'%3E%E2%8F%B0%3C/text%3E%3C/svg%3E`,requireInteraction:!0})}catch{}}function sc(){document.getElementById(`alarm-overlay`).classList.remove(`show`),fc()}var cc=[{id:`classic`,name:`📯 Classic Bell`,desc:`Traditional double-beep`},{id:`digital`,name:`🔔 Digital Ring`,desc:`Sharp digital tone`},{id:`chime`,name:`🎵 Chime`,desc:`Soft melodic chime`},{id:`urgent`,name:`🚨 Urgent`,desc:`Fast warning beeps`},{id:`melody`,name:`🎶 Study Melody`,desc:`Motivating tune`},{id:`gentle`,name:`🌅 Gentle Wake`,desc:`Soft rising tone`},{id:`school`,name:`🏫 School Bell`,desc:`Classic school bell`},{id:`digital2`,name:`💻 Tech Alert`,desc:`Modern tech beep`},{id:`zen`,name:`🧘 Zen Bowl`,desc:`Singing bowl sound`},{id:`fanfare`,name:`🎺 Fanfare`,desc:`Achievement fanfare`},{id:`morning`,name:`🌄 Morning Bird`,desc:`Cheerful chirping`},{id:`piano`,name:`🎹 Piano Ding`,desc:`Soft piano notes`},{id:`retro`,name:`👾 Retro Game`,desc:`8-bit style beeps`},{id:`pulse`,name:`💓 Pulse`,desc:`Rhythmic heartbeat`},{id:`cosmic`,name:`🌌 Cosmic`,desc:`Space-like tones`}],lc=localStorage.getItem(`st_ringtone`)||`classic`;function uc(e){lc=e,localStorage.setItem(`st_ringtone`,e),dc(),Y()}function dc(){try{let e=new(window.AudioContext||window.webkitAudioContext),t=e.currentTime;function n(n,r,i,a=`sine`,o=.4){let s=e.createOscillator(),c=e.createGain();s.connect(c),c.connect(e.destination),s.frequency.value=n,s.type=a,c.gain.setValueAtTime(0,t+r),c.gain.linearRampToValueAtTime(o,t+r+.05),c.gain.linearRampToValueAtTime(0,t+r+i),s.start(t+r),s.stop(t+r+i+.05)}function r(n,r,i,a,o=`sine`,s=.35){let c=e.createOscillator(),l=e.createGain();c.connect(l),l.connect(e.destination),c.type=o,c.frequency.setValueAtTime(n,t+i),c.frequency.linearRampToValueAtTime(r,t+i+a),l.gain.setValueAtTime(0,t+i),l.gain.linearRampToValueAtTime(s,t+i+.05),l.gain.linearRampToValueAtTime(0,t+i+a),c.start(t+i),c.stop(t+i+a+.05)}let i=lc;if(i===`classic`)for(let e=0;e<5;e++)n(880,e*.5,.2),n(1100,e*.5+.22,.15);else if(i===`digital`)for(let e=0;e<10;e++)n(1200,e*.25,.1,`square`,.3);else if(i===`chime`)[523,659,784,1047,784,659,523].forEach((e,t)=>n(e,t*.18,.25,`sine`,.3));else if(i===`urgent`)for(let e=0;e<14;e++)n(e%2==0?900:1400,e*.18,.12,`sawtooth`,.25);else if(i===`melody`)[262,330,392,330,262,330,392,523].forEach((e,t)=>n(e,t*.22,.18,`sine`,.35));else if(i===`gentle`)for(let e=0;e<4;e++)r(300+e*80,400+e*100,e*.6,.5,`sine`,.25);else if(i===`school`)for(let e=0;e<3;e++)n(800,e*.7,.05,`square`,.4),r(800,600,e*.7+.05,.55,`sine`,.35);else if(i===`digital2`)for(let e=0;e<4;e++)[600,900,1200].forEach((t,r)=>n(t,e*.45+r*.1,.08,`square`,.25));else if(i===`zen`)r(220,440,0,.3,`sine`,.15),r(440,880,.3,.5,`sine`,.12),r(880,440,.8,1.2,`sine`,.08);else if(i===`fanfare`)[392,523,659,784,659,523,392,784].forEach((e,t)=>n(e,t*.15,.12,`square`,.3)),n(1047,1.2,.5,`sine`,.35);else if(i===`morning`)[0,.2,.4,.7,.9,1.1].forEach(e=>{r(800,1200,e,.08),r(1200,900,e+.08,.06)});else if(i===`piano`)[262,294,330,349,392,440,494,523].forEach((e,t)=>{n(e,t*.2,.3,`sine`,.3),n(e*2,t*.2,.15,`sine`,.08)});else if(i===`retro`)[200,400,300,500,400,600,500,700,800].forEach((e,t)=>n(e,t*.12,.1,`square`,.2));else if(i===`pulse`)for(let e=0;e<8;e++)n(440,e*.35,.1,`sine`,.35),n(660,e*.35+.12,.08,`sine`,.2);else if(i===`cosmic`)r(100,800,0,1.5,`sine`,.2),r(800,200,1.5,1,`sine`,.15),[300,600,900,1200].forEach((e,t)=>n(e,t*.5,.3,`sine`,.1));else for(let e=0;e<6;e++)n(880,e*.4,.25),n(1100,e*.4+.25,.15);s.activeAlarmAudio=e}catch{}}function fc(){try{s.activeAlarmAudio&&s.activeAlarmAudio.close()}catch{}s.activeAlarmAudio=null}function X(){let e=[`⭐`,`✨`,`🌟`,`💫`,`🎯`,`📚`];for(let t=0;t<12;t++)setTimeout(()=>{let t=document.createElement(`div`);t.className=`star`,t.textContent=e[Math.floor(Math.random()*e.length)],t.style.left=Math.random()*100+`vw`,t.style.top=Math.random()*60+20+`vh`,t.style.fontSize=16+Math.random()*16+`px`,t.style.animationDuration=.8+Math.random()*.6+`s`,document.body.appendChild(t),setTimeout(()=>t.remove(),1400)},t*80)}function pc(){s.timerInterval||(u.timerRunning=!0,s.timerInterval=setInterval(()=>{u.timerSeconds>0?(u.timerSeconds--,gc()):(clearInterval(s.timerInterval),s.timerInterval=null,u.timerRunning=!1,w(`🎉 Session complete!`,`success`),X(),dc(),setTimeout(fc,3e3))},1e3),gc())}function mc(){clearInterval(s.timerInterval),s.timerInterval=null,u.timerRunning=!1,gc()}function hc(e){clearInterval(s.timerInterval),s.timerInterval=null,u.timerRunning=!1,u.timerSeconds=e||1500,gc()}function gc(){let e=Math.floor(u.timerSeconds/60),t=u.timerSeconds%60,n=document.getElementById(`timer-display`);n&&(n.textContent=`${String(e).padStart(2,`0`)}:${String(t).padStart(2,`0`)}`);let r=u.timerMode===`study`?1500:u.timerMode===`short`?300:900,i=u.timerSeconds/r,a=2*Math.PI*54,o=document.getElementById(`timer-ring-fill`);o&&(o.style.strokeDashoffset=a*(1-i)),u.timerRunning&&n?document.title=`⏱ ${String(e).padStart(2,`0`)}:${String(t).padStart(2,`0`)} — Exam Is Near`:document.title=`Exam Is Near — Study Smart | by ArkSetu`}typeof window<`u`&&Object.assign(window,{RINGTONES:cc,_lastAlarmCheck:ic,checkAlarms:ac,dismissAlarm:sc,pauseTimer:mc,playAlarmSound:dc,resetTimer:hc,selectedRingtone:lc,setRingtone:uc,spawnStars:X,startTimer:pc,stopAlarmSound:fc,triggerAlarm:oc,updateClock:rc,updateTimerDisplay:gc});var _c=149,vc=null;function yc(){vc=null;let e=document.getElementById(`pm-coupon-msg`);e&&(e.textContent=``,e.style.color=``),document.getElementById(`pm-monthly-label`).innerHTML=`⭐ Get Pro — ₹149/month →`,document.getElementById(`pm-annual-label`).innerHTML=`🏆 Annual Plan — ₹999/year &nbsp;·&nbsp; Save ₹792`}function bc(){try{window.trackEvent&&window.trackEvent(`view_upgrade`)}catch{}yc();let e=document.getElementById(`pm-coupon-input`);e&&(e.value=``),document.getElementById(`pro-upgrade-modal`).classList.add(`show`),document.body.style.overflow=`hidden`}async function xc(){let e=document.getElementById(`pm-coupon-input`),t=document.getElementById(`pm-coupon-btn`),n=document.getElementById(`pm-coupon-msg`),r=(e?.value||``).trim().toUpperCase();if(!r){n.textContent=`⚠️ Enter a coupon code`,n.style.color=`#FFE66D`;return}if(!s.currentUser){n.textContent=`⚠️ Please sign in first to apply a coupon.`,n.style.color=`#FFE66D`;return}t.textContent=`Checking…`,t.disabled=!0,n.textContent=``,n.style.color=``;try{let e=await s.currentUser.getIdToken(!0),i=await fetch(Cc.activateTrial,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+e},body:JSON.stringify({data:{uid:s.currentUser.uid,couponCode:r,plan:`monthly`,validateOnly:!0}})});if(!i.ok)throw Error(`Server error (`+i.status+`). Please try again.`);let a=await i.json(),o=a.result||a;if(!o.success&&!o.discount){n.textContent=`❌ `+(o.message||`Invalid or expired coupon code.`),n.style.color=`#ff6b6b`,vc=null,t.textContent=`Apply`,t.disabled=!1,o.alreadyPro&&(Ic(),Fc());return}let c=o.discount||100;if(vc={code:r,discount:c,id:o.couponId||r},o.success&&o.expiresAt&&!o.validateOnly){Z={isPro:!0,expiresAt:o.expiresAt,checkedAt:Date.now(),planType:`monthly`},localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:o.expiresAt,cachedAt:Date.now(),planType:`monthly`})),n.textContent=`🎉 100% coupon applied! Pro activated.`,n.style.color=`#06D6A0`,t.textContent=`Activated ✓`,t.style.color=`#06D6A0`,t.disabled=!1,X(),Ec(),Ic(),Fc(),Y();return}let l=Math.round(14900*(1-c/100)),u=Math.round(99900*(1-c/100)),d=`₹`+(l/100).toLocaleString(`en-IN`),f=`₹`+(u/100).toLocaleString(`en-IN`);n.textContent=`✅ ${c}% off applied! Prices updated below.`,n.style.color=`#06D6A0`,document.getElementById(`pm-monthly-label`).innerHTML=`⭐ Get Pro — <s style="opacity:0.5">₹149</s> ${d}/month →`,document.getElementById(`pm-annual-label`).innerHTML=`🏆 Annual Plan — <s style="opacity:0.5">₹999</s> ${f}/year`,t.textContent=`Applied ✓`,t.style.color=`#06D6A0`,t.disabled=!1}catch(e){console.error(`[EIN] Coupon validation error:`,e),n.textContent=`⚠️ Error: `+(e.message||String(e)),n.style.color=`#FFE66D`,t.textContent=`Apply`,t.disabled=!1}}var Sc=`ein_pro_cache`,Cc={checkProStatus:`${t}/check-pro-status`,createOrder:`${t}/create-order`,verifyPayment:`${t}/verify-payment`,activateTrial:`${t}/activate-trial`},wc=t,Z=null;async function Q({forceRefresh:e=!1}={}){if(!e&&Z&&Z.checkedAt&&Date.now()-Z.checkedAt<3e5)return Z.isPro;if(!s.currentUser){try{let e=JSON.parse(localStorage.getItem(`ein_pro_cache`)||`null`);if(e&&e.active===!0&&typeof e.expiresAt==`number`&&e.expiresAt>Date.now())return Z={isPro:!0,expiresAt:e.expiresAt,checkedAt:Date.now(),planType:e.planType||`monthly`},!0}catch{}return!1}try{let t=await s.currentUser.getIdToken(e),n=await fetch(Cc.checkProStatus,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+t},body:JSON.stringify({data:{course:localStorage.getItem(`activeCourse`)}})});if(!n.ok)throw Error(`Server returned `+n.status);let r=await n.json(),i=r.result||r,a=!!i.isPro;if(a!==!!o._proStatusCache&&setTimeout(()=>Y(),0),i.proCourse?localStorage.setItem(`proCourse`,i.proCourse):localStorage.removeItem(`proCourse`),Z={isPro:a,expiresAt:i.expiresAt||0,checkedAt:Date.now(),planType:i.planType||`monthly`},a)o._proStatusCache=!0,localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:i.expiresAt,cachedAt:Date.now(),planType:i.planType||`monthly`}));else{o._proStatusCache=!1;let e=JSON.parse(localStorage.getItem(`ein_pro_cache`)||`null`);e&&e.active&&(console.warn(`[EIN] Pro tamper detected: localStorage claimed Pro but server denied. Purging.`),localStorage.removeItem(Sc))}return a}catch(e){console.warn(`[EIN] Pro check network error, using local fallback:`,e.message);try{let e=JSON.parse(localStorage.getItem(`ein_pro_cache`)||`null`);if(e&&e.cachedAt&&Date.now()-e.cachedAt<36e5&&e.active===!0&&typeof e.expiresAt==`number`&&e.expiresAt>Date.now())return Z={isPro:!0,expiresAt:e.expiresAt,checkedAt:Date.now()-24e4,planType:e.planType||`monthly`},!0}catch{}return Z={isPro:!1,expiresAt:0,checkedAt:Date.now()},!1}}async function Tc(e){if(!s.currentUser)throw Error(`sign_in_required`);if(!await Q({forceRefresh:!0}))throw Error(`pro_required:`+e);return!0}function Ec(){document.getElementById(`pro-upgrade-modal`).classList.remove(`show`),document.body.style.overflow=``}document.addEventListener(`DOMContentLoaded`,()=>{let e=document.getElementById(`pro-upgrade-modal`);e&&e.addEventListener(`click`,e=>{e.target===e.currentTarget&&Ec()})});async function Dc(e){return await Q()?!0:(bc(),e&&w(`⭐ `+e+` requires Pro`,`info`),!1)}async function Oc(){return typeof Razorpay<`u`||new Promise((e,t)=>{let n=document.createElement(`script`);n.src=`https://checkout.razorpay.com/v1/checkout.js`,n.onload=()=>e(!0),n.onerror=()=>t(Error(`Failed to load payment gateway`)),document.head.appendChild(n)})}async function kc(e){w(`🔄 Activating coupon...`,`info`);try{let t=await s.currentUser.getIdToken(!0),n=await fetch(Cc.activateTrial,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+t},body:JSON.stringify({data:{uid:s.currentUser.uid,couponCode:vc?.code||``,plan:e}})});if(!n.ok)throw Error(`Activation failed (`+n.status+`)`);let r=await n.json(),i=r.result||r;if(!i.success)throw Error(i.message||`Activation declined`);Z={isPro:!0,expiresAt:i.expiresAt,checkedAt:Date.now(),planType:e},localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:i.expiresAt,cachedAt:Date.now(),planType:e})),w(`🎉 100% coupon applied! Pro activated for free.`,`success`),X(),X(),Ec(),Ic(),Fc(),Y()}catch(e){w(`❌ Coupon activation failed: `+(e.message||`Please try again`),`alarm`),console.error(`[EIN] Free coupon activation error:`,e),/already have an active Pro subscription/i.test(e.message||``)&&await Q({forceRefresh:!0})&&(Ic(),Fc(),Y())}}async function Ac(){if(!s.currentUser){w(`🔐 Please sign in with Google first`,`info`),r();return}if(await Q()){w(`⭐ You're already on Pro!`,`success`),Ec();return}let e=vc?vc.discount:0;if(e>=100){await kc(`monthly`);return}try{await Oc()}catch{w(`❌ Could not load payment gateway. Check your internet.`,`alarm`);return}await Nc({plan:`monthly`,amount:Math.round(14900*(1-e/100)),description:`Pro Plan — 1 Month`,couponCode:vc?.code||null})}async function jc(){if(!s.currentUser){w(`🔐 Please sign in with Google first`,`info`),r();return}if(await Q()){w(`⭐ You're already on Pro!`,`success`),Ec();return}let e=vc?vc.discount:0;if(e>=100){await kc(`annual`);return}try{await Oc()}catch{w(`❌ Could not load payment gateway. Check your internet.`,`alarm`);return}await Nc({plan:`annual`,amount:Math.round(99900*(1-e/100)),description:`Pro Annual Plan — ₹999/year`,couponCode:vc?.code||null})}async function Mc(){if(!s.currentUser){w(`🔐 Please sign in with Google first to start your trial`,`info`),r();return}if(await Q()){w(`⭐ You're already on Pro!`,`success`),Ec();return}w(`🔄 Activating trial...`,`info`);try{let e=await s.currentUser.getIdToken(!0),t=await fetch(Cc.activateTrial,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+e},body:JSON.stringify({data:{uid:s.currentUser.uid}})});if(!t.ok)throw Error(`Trial activation failed (`+t.status+`)`);let n=await t.json(),r=n.result||n;if(!r.success)throw Error(r.message||`Trial activation declined`);Z={isPro:!0,expiresAt:r.expiresAt,checkedAt:Date.now(),planType:`trial`},localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:r.expiresAt,cachedAt:Date.now(),planType:`trial`})),w(`🎁 7-day Pro trial activated! Enjoy all features.`,`success`),X(),Ec(),Ic(),Fc(),Y()}catch(e){w(`❌ Trial activation failed: `+(e.message||`Please try again`),`alarm`),console.error(`[EIN] Trial activation error:`,e),/already have an active Pro subscription/i.test(e.message||``)&&await Q({forceRefresh:!0})&&(Ic(),Fc(),Y())}}async function Nc({plan:e,amount:t,description:n,couponCode:r=null}){let i=document.getElementById(`pm-monthly-btn`),a=i?i.innerHTML:``;i&&(i.disabled=!0,i.innerHTML=`⏳ Creating order...`,i.style.opacity=`0.7`);let o;try{let n=await s.currentUser.getIdToken(!0),i=await(await fetch(Cc.createOrder,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+n},body:JSON.stringify({data:{email:s.currentUser.email||``,name:s.currentUser.displayName||``,plan:e,amount:t,couponCode:r}})})).json();if(i.error){let e=typeof i.error==`string`?i.error:i.error.message||i.error.description||JSON.stringify(i.error);throw Error(e||`Order creation failed`)}o=i.result||i}catch(e){w(`❌ `+(e.message||`Order creation failed`),`alarm`),i&&(i.disabled=!1,i.innerHTML=a,i.style.opacity=`1`);return}if(i&&(i.disabled=!1,i.innerHTML=a,i.style.opacity=`1`),o.zeroCost){Z={isPro:!0,expiresAt:o.expiresAt,checkedAt:Date.now(),planType:e},localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:o.expiresAt,cachedAt:Date.now(),planType:e})),w(`🎉 100% coupon applied! Pro activated — ₹0 charged.`,`success`),X(),X(),Ec(),Ic(),Fc(),Y();return}let c={key:o.keyId,amount:o.amount||t,currency:o.currency||`INR`,order_id:o.orderId,name:`Exam Is Near`,description:n,image:`https://exam-is-near.web.app/assets/icons/icon-192.png`,prefill:{name:s.currentUser.displayName||``,email:s.currentUser.email||``},notes:{uid:s.currentUser.uid,plan:e},theme:{color:`#FFE66D`},handler:async function(t){await Pc(t,e,r)},modal:{ondismiss:()=>{w(`Payment cancelled`,`info`)}}};try{let e=new Razorpay(c);e.on(`payment.failed`,e=>{w(`⚠️ Payment failed: `+e.error.description,`alarm`)}),e.open()}catch(e){w(`❌ Could not open payment window: `+e.message,`alarm`)}}async function Pc(e,t,n=null){w(`🔄 Verifying payment...`,`info`);let r=e.razorpay_payment_id,i=e=>new Promise(t=>setTimeout(t,e)),a=(e,n)=>{let r=n||t;Z={isPro:!0,expiresAt:e,checkedAt:Date.now(),planType:r},localStorage.setItem(Sc,JSON.stringify({active:!0,expiresAt:e,cachedAt:Date.now(),planType:r}));try{window.trackEvent&&window.trackEvent(`purchase`,{plan:r,currency:`INR`})}catch{}w(r===`annual`?`🎉 Welcome to Pro Annual! You saved ₹792!`:`🎉 Welcome to Pro! All features unlocked.`,`success`),X(),X(),Ec(),Ic(),Fc(),Y()};try{let i=await s.currentUser.getIdToken(!0),o=await fetch(Cc.verifyPayment,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+i},body:JSON.stringify({data:{orderId:e.razorpay_order_id,paymentId:r,signature:e.razorpay_signature,plan:t,couponCode:n||null}})}),c=await o.json().catch(()=>({})),l=c.result||c;if(l&&l.success){a(l.expiresAt,l.plan);return}if([400,402,403].includes(o.status)){console.error(`[EIN] Payment rejected by server:`,o.status,c),w(`⚠️ We couldn't confirm this payment. Please contact support with this payment ID: `+r,`alarm`);return}}catch(e){console.warn(`[EIN] verify request failed, will poll status:`,e)}w(`⏳ Payment received. Confirming with your bank, this can take a few seconds…`,`info`);for(let e=0;e<10;e++){await i(3e3);try{let e=await s.currentUser.getIdToken(!0),t=await fetch(Cc.checkProStatus,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+e},body:JSON.stringify({data:{}})});if(!t.ok)continue;let n=await t.json(),i=n.result||n;if(i.isPro&&i.paymentId===r){a(i.expiresAt,i.plan||i.planType);return}}catch{}}console.error(`[EIN] Payment not confirmed after polling. Payment ID:`,r),w(`⚠️ We received your payment but Pro isn't active yet. It usually activates within a few minutes. If it doesn't, contact support with this payment ID: `+r,`alarm`)}function Fc(){let e=document.getElementById(`ad-unit-bottom`);e&&(e.style.display=`none`)}async function Ic(){let e=await Q({forceRefresh:!0});[`pro-header-badge`,`go-pro-header-btn`].forEach(e=>{let t=document.getElementById(e);t&&t.remove()});let t=document.getElementById(`sync-badge`);if(t&&t.parentNode){if(e){let e=document.createElement(`div`);e.id=`pro-header-badge`,e.className=`pro-badge`,e.style.cssText=`margin-top:5px;cursor:default`,e.innerHTML=`⭐ PRO MEMBER`,e.title=`You have an active Pro subscription — verified server-side`,t.parentNode.insertBefore(e,t.nextSibling)}else{let e=document.createElement(`button`);e.id=`go-pro-header-btn`,e.style.cssText=`margin-top:5px;background:linear-gradient(135deg,#1a1200,#120e00);border:1px solid #FFE66D33;border-radius:12px;color:#FFE66D;padding:4px 11px;font-size:10px;font-family:'Inter',inherit;cursor:pointer;font-weight:700;letter-spacing:0.5px;display:block;transition:all 0.2s`,e.innerHTML=`⭐ Go Pro · ₹149/mo`,e.onclick=bc,e.onmouseover=()=>{e.style.borderColor=`#FFE66D66`,e.style.background=`linear-gradient(135deg,#201800,#181000)`},e.onmouseout=()=>{e.style.borderColor=`#FFE66D33`,e.style.background=`linear-gradient(135deg,#1a1200,#120e00)`},t.parentNode.insertBefore(e,t.nextSibling)}}}setTimeout(Ic,1200),typeof window<`u`&&Object.assign(window,{CF_BASE:wc,CF_URLS:Cc,PRO_KEY:Sc,PRO_PRICE_INR:149,_activateFreeCoupon:kc,_activeCoupon:vc,_hideAdsForPro:Fc,_launchRazorpay:Nc,_loadRazorpay:Oc,_proCache:Z,_resetCouponState:yc,_updateProHeaderUI:Ic,_verifyAndGrantPro:Pc,applyCouponCode:xc,closeProModal:Ec,initiateProPayment:Ac,initiateTrialPayment:Mc,initiateYearlyPayment:jc,isProUser:Q,openProModal:bc,requirePro:Dc,verifyProOrThrow:Tc});var $={},Lc=`${t}/groq-proxy`,Rc=`openai/gpt-oss-20b`;$.aiHistory=[];var zc=5,Bc=3,Vc=()=>new Date().toISOString().split(`T`)[0];function Hc(e){try{let t=JSON.parse(localStorage.getItem(e)||`null`);if(t&&t.day===Vc())return t.count}catch{}return 0}function Uc(e){let t=Vc();try{let n=JSON.parse(localStorage.getItem(e)||`null`),r=(n&&n.day===t?n.count:0)+1;return localStorage.setItem(e,JSON.stringify({day:t,count:r})),r}catch{return 1}}var Wc=Hc(`ein_free_ai_day`);$.freeQuizCount=Hc(`ein_free_quiz_day`);var Gc=`ein_ai_chat_history`,Kc=120;function qc(){return Gc+`_`+(y.activeCourse||`default`)}function Jc(){let e=y.activeCourse||`default`;$._aiHistCourse!==e&&($._aiHistCourse!==void 0&&($.aiHistory=[],V._aiActiveSession=null),$._aiHistCourse=e)}$._aiSyncCourse=Jc;async function Yc(){Jc();try{if(!await Q())return;let e=localStorage.getItem(qc()),t=null;if(e)try{t=JSON.parse(e)}catch{t=null}if(Array.isArray(t)&&t.length>0)$.aiHistory=t,tl();else{let e=await ee(y.activeCourse||`default`);if(e.length>0&&$.aiHistory.length===0){$.aiHistory=e;try{localStorage.setItem(qc(),JSON.stringify(e))}catch{}tl()}}}catch{}}async function Xc(){try{if(!await Q())return;let e=$.aiHistory.slice(-120);localStorage.setItem(qc(),JSON.stringify(e)),p(y.activeCourse||`default`,e)}catch{}}async function Zc(e,t=!1,n=null){try{let r=await Q();o._proStatusCache=r;let i=t?6e3:r?3e3:800,a=t?`You are an expert JEE/NEET/competitive exam question generator trained on NTA-level content. Respond ONLY with a valid raw JSON array. No markdown, no backticks, no preamble, no explanation. Start your response with [ and end with ]. Each question must be challenging, application-based, and exam-ready — never trivial. Include numerical problems, assertion-reasoning, multi-concept questions, and common exam traps. Always provide a concise explanation field.`:n||(r?`You are an expert AI study tutor. Give thorough, deeply explained answers with examples, mnemonics, and exam tips. Use **bold** for key terms, bullet points for lists, numbered steps for procedures. End with an encouraging line.`:`You are a concise study assistant. Answer clearly and briefly.`),c={"Content-Type":`application/json`},l=s.currentUser;if(!l&&s.auth)try{l=await new Promise(e=>{let t=s.auth.onAuthStateChanged(n=>{t(),e(n)});setTimeout(()=>e(null),3e3)})}catch{}if(l)try{c.Authorization=`Bearer `+await l.getIdToken()}catch{}let u=await fetch(Lc,{method:`POST`,headers:c,body:JSON.stringify({model:Rc,max_tokens:i,messages:[{role:`system`,content:a},{role:`user`,content:e}],temperature:t?.1:r?.65:.7})});if(!u.ok){let e=await u.text().catch(()=>``);return console.warn(`[AI] request failed`,u.status,e.slice(0,200)),`⚠️ `+ie(u.status,e)}return(await u.json()).choices[0]?.message?.content||`No response.`}catch(e){return console.warn(`[AI] network error`,e),`⚠️ `+h()}}function Qc(e){let t=Ri()[e];if(!t)return;let n=document.getElementById(`ai-input`);n&&(n.value=t.prompt,n.style.height=`auto`,n.style.height=Math.min(n.scrollHeight,120)+`px`,el())}function $c(e){let t=zi()[e];if(!t)return;let n=document.getElementById(`ai-input`);n&&(n.value=`Tell me about `+t.title,el())}async function el(){let e=document.getElementById(`ai-input`);if(!e)return;let t=e.value.trim();if(!t||o.aiTyping)return;if(!await Q()){if(Wc>=5){w(`⭐ Free limit reached (5 messages). Upgrade to Pro for unlimited AI chat!`,`alarm`),bc();return}Wc=Uc(`ein_free_ai_day`)}if(e.value=``,e.style.height=`auto`,!V._aiActiveSession){let e=`sess_`+Date.now();V._aiActiveSession=e,Ki(),H.unshift({id:e,title:`New chat`,ts:Date.now(),messages:[]}),qi()}o.aiTyping=!0,$.aiHistory.push({role:`user`,text:t,ts:Date.now()}),$.aiHistory.push({role:`ai`,text:`⏳ Thinking…`,ts:Date.now()}),tl();let n=document.getElementById(`ai-chat-box`);n&&(n.scrollTop=n.scrollHeight);let r=document.getElementById(`ai-subject-ctx`)?.value||`all`,i=r===`all`?`all subjects`:v().find(e=>e.id===r)?.name||r,a=v().map(e=>e.name).join(`, `),s=v().map(e=>e.name+`:`+I(e.id)+`%`).join(`, `),c=y.activeCourse===`neet`?`NEET UG aspirant`:y.activeCourse===`jee`?`JEE (Mains & Advanced) aspirant`:y.activeCourse===`nfsu`?`B.Sc. LL.B. student at NFSU`:y.activeCourse===`nfsu1`?`B.Sc. LL.B. (Hons.) Sem I student at NFSU`:y.activeCourse===`nfsu3`?`B.Sc. LL.B. Sem III student at NFSU`:y.activeCourse===`cbse10`?`CBSE Class 10 student`:y.activeCourse===`cbse11`?`CBSE Class 11 `+(re[y.cbse11Stream]?.label?.split(`—`)[1]?.trim()||`student`)+` student`:y.activeCourse===`cbse12`?`CBSE Class 12 `+(x[y.cbse12Stream]?.label?.split(`—`)[1]?.trim()||`student`)+` student`:`student`,l=y.activeCourse===`neet`?` Focus on Biology, Physics, Chemistry NCERT concepts.`:y.activeCourse===`jee`?` Focus on Maths, Physics, Chemistry problem solving and formulas.`:y.activeCourse===`nfsu`?` Focus on law, technology, and forensic science subjects.`:y.activeCourse===`nfsu1`?` Focus on NFSU Sem I subjects: Legal Methods, Law of Tort and Consumer Protection Laws, Law and Literature, Fundamentals of Computer Organization & Embedded Systems, Basic Programming Concepts Using C, and Discrete Mathematics.`:y.activeCourse===`nfsu3`?` Focus on NFSU Sem III subjects: Law of Crimes I (IPC), Constitutional Law I, Law of Contract I, Family Law I, Web Programming (HTML, JS, PHP, MySQL), and Operating System Concepts (Linux, memory, processes).`:y.activeCourse===`cbse10`?` Focus on CBSE Class 10 curriculum — Maths, Science, English, Social Science.`:y.activeCourse===`cbse11`?` Focus on CBSE Class 11 curriculum for `+(re[y.cbse11Stream]?.desc||`the selected stream`)+`. Give NCERT-focused answers.`:y.activeCourse===`cbse12`?` Focus on CBSE Class 12 board exam for `+(x[y.cbse12Stream]?.desc||`the selected stream`)+`. Give NCERT-focused answers.`:``,u=await Zc(t,!1,`You are an expert AI study tutor for a ${c}. Subjects: ${a}. Exams start in ${Ln(L(v()[0]?.id)||``)||`a few`} days. Student progress: ${s}. Hours studied: ${zn()}h. Current focus: ${i}.${l}\nRules: Be concise yet thorough. Use **bold** for key terms. Use bullet points for lists. Use \`code\` for code snippets. Use numbered steps for procedures. Always end with a 1-line encouragement.`);o.aiTyping=!1,$.aiHistory[$.aiHistory.length-1]={role:`ai`,text:u},$.aiHistory[$.aiHistory.length-1].ts=Date.now(),tl(),la(),Xc(),n&&(n.scrollTop=n.scrollHeight)}function tl(){let e=document.getElementById(`ai-chat-box`);if(!e)return;if($.aiHistory.length===0){Y();return}$.aiHistory[$.aiHistory.length-1],$.aiHistory.length-1,e.innerHTML=$.aiHistory.map((e,t)=>ga(e,t)).join(``);let t=document.getElementById(`ai-send-btn`);t&&(t.disabled=o.aiTyping),document.querySelectorAll(`.ai-dot,.ai-model-dot`).forEach(e=>{e.className=(e.classList.contains(`ai-model-dot`)?`ai-model-dot`:`ai-dot`)+(o.aiTyping?` thinking`:``)});let n=document.querySelector(`.ai-topbar-title`);n&&$.aiHistory.length>0&&(n.textContent=Xi($.aiHistory))}var nl={alpha:`α`,beta:`β`,gamma:`γ`,delta:`δ`,Delta:`Δ`,epsilon:`ε`,theta:`θ`,lambda:`λ`,mu:`μ`,nu:`ν`,pi:`π`,rho:`ρ`,sigma:`σ`,Sigma:`Σ`,tau:`τ`,phi:`φ`,omega:`ω`,Omega:`Ω`,times:`×`,cdot:`·`,pm:`±`,leq:`≤`,geq:`≥`,le:`≤`,ge:`≥`,neq:`≠`,approx:`≈`,infty:`∞`,rightarrow:`→`,to:`→`,degree:`°`};function rl(e){if(typeof e!=`string`||!/[\\$^{}]/.test(e))return e;let t=e;for(let e=0;e<4;e++)t=t.replace(/\\sqrt\s*\{([^{}]*)\}/g,`√($1)`),t=t.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,(e,t,n)=>`(`+t+`/`+n+`)`);t=t.replace(/\\(?:text|mathrm|mathbf|operatorname)\s*\{([^{}]*)\}/g,`$1`),t=t.replace(/\\left|\\right/g,``),t=t.replace(/\\([A-Za-z]+)/g,(e,t,n,r)=>{let i=nl[t];return i?(n>0&&/[A-Za-z0-9]/.test(r[n-1])?` `:``)+i:t});let n={0:`⁰`,1:`¹`,2:`²`,3:`³`,4:`⁴`,5:`⁵`,6:`⁶`,7:`⁷`,8:`⁸`,9:`⁹`,"-":`⁻`,"+":`⁺`};return t=t.replace(/\^\{([+-]?\d+)\}|\^([+-]?\d)/g,(e,t,r)=>[...t||r].map(e=>n[e]).join(``)),t=t.replace(/\^\{([^{}]*)\}/g,`^($1)`),t=t.replace(/_\{([^{}]*)\}/g,`_$1`),t=t.replace(/\\[,;! ]/g,` `).replace(/\$+/g,``),t.replace(/ {2,}/g,` `)}function il(e){return{...e,q:rl(e.q),options:e.options.map(rl),explanation:rl(e.explanation)}}async function al(e,t,n=[]){let r=parseInt(t)||15;w(`🧠 Generating `+r+`-question practice…`,`info`);let i=y.activeCourse===`jee`,a=y.activeCourse===`neet`,o=y.activeCourse===`cbse10`,s=y.activeCourse===`cbse12`,c=a?`NEET UG (NTA)`:i?`JEE Mains & Advanced (NTA)`:o?`CBSE Class 10 board exam`:s?`CBSE Class 12 board exam`:`university entrance exam`,l=(e=>[...e].sort(()=>Math.random()-.5))(i||a?[`numerical/calculation-based (require substituting values and computing)`,`assertion-reasoning (Statement I & Statement II pattern, NTA format)`,`application-based (multi-concept, requires analysis not just recall)`,`exception/odd-one-out (test conceptual clarity)`,`match the column / statement-based`,`graph/data interpretation (describe a graph scenario in text)`,`common exam traps and misconceptions students get wrong`,`NCERT exemplar difficulty level`,`previous year JEE/NEET pattern questions`,`conceptual (why/how — not definition-based)`]:[`NCERT textbook application`,`value-based`,`case study based`,`graph and diagram interpretation`,`assertion-reasoning`,`multi-step problems`]).slice(0,3).join(`; `),u=await Zc(`Generate exactly ${r} unique, high-quality multiple-choice questions on the topic: "${e}" for ${c} aspirants.

DIFFICULTY: ${i||a?`25% easy (confidence builders), 50% medium (application), 25% hard (advanced multi-step)`:`40% easy, 40% medium, 20% hard`}
QUESTION TYPES TO INCLUDE: ${l}
STYLE RULES:
- Questions must be exam-level: no trivial definitions, no direct NCERT lifts unless twisted with application
- Include numerical problems where relevant (give values in the question, compute answer in options)
- Options must be plausible distractors — avoid obviously wrong choices
- Cover different aspects of the topic — do not repeat similar concepts
- For NEET: prioritise Biology (60%), Physics (20%), Chemistry (20%) weighting if topic spans multiple subjects
- For JEE: include formula derivation, dimensional analysis, and multi-step reasoning
- Each explanation must be ≤ 2 sentences, sharp, pointing out WHY the wrong options fail
${n.length?`- Set each question's "topic" to exactly one of these syllabus topics, copied as written: ${n.join(`; `)}`:`- Tag every question with a specific sub-topic of the chapter in "topic" (2-5 words, e.g. "Rolling on an incline", "Moment of inertia"). Reuse the exact same wording when questions share a sub-topic.`}
- Work out each answer carefully BEFORE writing it so the "answer" index is correct. The explanation must be final and clean: no self-corrections, no "let's", no notes to yourself.
- Write ALL maths in plain text with Unicode symbols. NEVER use LaTeX, backslashes or $ signs. Examples: (1/3) tan θ, μ ≥ (2/7) tan θ, √(2gh), v², 3×10⁸ m/s, x₁

OUTPUT FORMAT — ONLY a raw JSON array, nothing else:
[{"q":"question text","options":["A. ...","B. ...","C. ...","D. ..."],"answer":0,"explanation":"Why correct + why distractors fail","difficulty":"easy|medium|hard","topic":"specific sub-topic, 2-5 words"}]
where "answer" is 0-based index of correct option.
Output all ${r} questions. Do not truncate.`,!0);if(!u||typeof u!=`string`||u.startsWith(`⚠️`)||u.startsWith(`No response`))return w(`⚠️ Practice generation failed: `+(u||`No response`),`alarm`),null;try{let e=u.replace(/```json|```/gi,``).trim().match(/\[[\s\S]*\]/);if(!e)return null;let t=JSON.parse(e[0]);if(!Array.isArray(t)||t.length===0)return null;let n=t.filter(e=>e.q&&Array.isArray(e.options)&&e.options.length>=2&&typeof e.answer==`number`);return n.length===0?null:n.map(il).sort(()=>Math.random()-.5).slice(0,r)}catch{return w(`⚠️ Could not parse practice response. Try again.`,`alarm`),null}}typeof window<`u`&&Object.assign(window,{AI_HISTORY_KEY:Gc,AI_HISTORY_MAX:120,FREE_AI_MSG_LIMIT:5,FREE_QUIZ_LIMIT:3,GROQ_MODEL:Rc,GROQ_PROXY_URL:Lc,_freeCounterDay:Vc,_incDailyCounter:Uc,_initDailyCounter:Hc,askAI:Zc,freeAiMsgCount:Wc,generateQuizFromAI:al,loadAIChatHistory:Yc,renderAIChat:tl,saveAIChatHistory:Xc,sendAIMessage:el,setQuickPrompt:Qc,setWelcomePrompt:$c});function ol(){let e=document.getElementById(`mobile-nav-drawer`);e&&(e.classList.add(`open`),document.body.style.overflow=`hidden`),e.querySelectorAll(`.nav-drawer-pill`).forEach(e=>{e.classList.toggle(`active`,e.onclick&&e.onclick.toString().includes(`switchView('`+u.view+`')`))});let t=document.getElementById(`mobile-neetjee-btn`);t&&(t.style.display=y.activeCourse&&y.activeCourse!==`nfsu`&&y.activeCourse!==`cbse10`&&y.activeCourse!==`cbse12`?``:`none`);let n=document.getElementById(`mobile-admin-btn`);n&&(n.style.display=c()?``:`none`)}function sl(){let e=document.getElementById(`mobile-nav-drawer`);e&&(e.classList.remove(`open`),document.body.style.overflow=``)}document.addEventListener(`keydown`,e=>{if(e.target.tagName===`INPUT`||e.target.tagName===`TEXTAREA`||e.target.tagName===`SELECT`||(u.view===`pomodoro`&&(e.key===` `&&(e.preventDefault(),R.running?Er():wr()),e.key.toLowerCase()===`r`&&!e.ctrlKey&&(e.preventDefault(),Dr())),e.ctrlKey||e.metaKey))return;let t={1:`dashboard`,2:`subjects`,3:`alarms`,4:`pomodoro`,5:`flashcards`,6:`quiz`,7:`ai`,8:`analytics`,l:`log`,f:`files`,s:`sync`};t[e.key]&&!e.shiftKey&&(e.preventDefault(),qn(t[e.key])),e.key===`?`&&e.shiftKey&&(e.preventDefault(),cl())});function cl(){let e=document.getElementById(`kbd-shortcuts-modal`);if(e){e.remove();return}let t=document.createElement(`div`);t.id=`kbd-shortcuts-modal`,t.style.cssText=`position:fixed;inset:0;background:#00000088;z-index:9996;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(4px)`,t.innerHTML=`<div style="background:#0f0f18;border:1px solid #2a2a3a;border-radius:16px;padding:24px;max-width:480px;width:92%;max-height:80vh;overflow-y:auto;animation:fadeInUp 0.2s ease">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <div style="font-size:16px;font-weight:bold;color:#EDE8E0">⌨️ Keyboard Shortcuts</div>
      <button onclick="document.getElementById('kbd-shortcuts-modal').remove()" style="background:none;border:none;color:#666;font-size:18px;cursor:pointer">✕</button>
    </div>
    <div style="font-size:11px;color:#444;letter-spacing:1px;margin-bottom:12px;text-transform:uppercase">Navigation</div>
    ${[[`1`,`Overview / Dashboard`],[`2`,`Study Subjects`],[`3`,`Alarms & Timer`],[`4`,`Pomodoro`],[`5`,`Flashcards`],[`6`,`Practice Mode`],[`7`,`AI Assistant`],[`8`,`Analytics`],[`L`,`Study Log`],[`F`,`Files`],[`S`,`Sync & Account`]].map(([e,t])=>`<div class="kbd-shortcut"><span>${t}</span><kbd class="kbd-key">${e}</kbd></div>`).join(``)}
    <div style="font-size:11px;color:#444;letter-spacing:1px;margin:12px 0;text-transform:uppercase">Pomodoro (when on timer page)</div>
    ${[[`Space`,`Start / Pause`],[`R`,`Reset timer`]].map(([e,t])=>`<div class="kbd-shortcut"><span>${t}</span><kbd class="kbd-key">${e}</kbd></div>`).join(``)}
    <div class="kbd-shortcut" style="margin-top:8px;border-top:1px solid #111;padding-top:10px"><span>Show this panel</span><kbd class="kbd-key">Shift + ?</kbd></div>
  </div>`,t.addEventListener(`click`,e=>{e.target===t&&t.remove()}),document.body.appendChild(t)}function ll(){let e={exportedAt:new Date().toISOString(),version:`Exam Is Near v15`,course:y.activeCourse||`nfsu`,progress:u.progress,studyLog:u.studyLog,materials:u.materials.map(e=>({...e,data:void 0})),alarms:u.alarms,streak:Bn(),totalHours:zn(),subjectProgress:v().map(e=>({id:e.id,name:e.name,pct:I(e.id)})),flashcards:wi,njMistakes:b.mistakes,njSRSCards:b.srsCards},t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`exam-is-near-backup-${T()}.json`,document.body.appendChild(r),r.click(),setTimeout(()=>{URL.revokeObjectURL(n),r.remove()},100),w(`✅ Progress exported!`,`success`)}async function ul(){try{await Tc(`Export as PDF`)}catch(e){e.message===`sign_in_required`?w(`⚠️ Please sign in first to use PDF export`,`alarm`):(w(`⭐ PDF export is a Pro feature`,`info`),bc());return}let e=v().map(e=>{let t=I(e.id),n=(()=>{let t=0;return Object.values(u.studyLog).forEach(n=>{n.subject===e.id&&(t+=n.hours||0)}),t})();return`<tr>
      <td>${e.icon} ${e.name}</td>
      <td>${t}%</td>
      <td>${n}h</td>
      <td style="background:#f0f0f0;border-radius:4px;overflow:hidden;height:14px;position:relative">
        <div style="position:absolute;top:0;left:0;height:100%;width:${t}%;background:linear-gradient(90deg,#FFE66D,#ffb700)"></div>
      </td>
    </tr>`}).join(``),t=Object.entries(u.studyLog).sort((e,t)=>t[0].localeCompare(e[0])).slice(0,10),n=t.map(([e,t])=>`<tr><td>${e}</td><td>${t.hours||0}h</td><td>${t.subject||`—`}</td><td>${t.mood&&[`😴`,`😫`,`😐`,`😊`,`🔥`][t.mood-1]||``}</td></tr>`).join(``),r=`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8"/>
<title>Exam Is Near — Study Report (${T()})</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Segoe UI',Arial,sans-serif;background:#fff;color:#111;padding:32px;font-size:13px}
  h1{font-size:22px;font-weight:800;margin-bottom:4px;color:#111}
  .subtitle{font-size:11px;color:#888;margin-bottom:24px}
  .badge{display:inline-block;background:linear-gradient(135deg,#FFE66D,#ffb700);color:#111;border-radius:6px;padding:2px 10px;font-size:10px;font-weight:700;margin-left:8px}
  .section{margin-bottom:24px}
  h2{font-size:14px;font-weight:700;margin-bottom:10px;color:#333;border-bottom:2px solid #eee;padding-bottom:6px}
  .stats{display:flex;gap:16px;margin-bottom:24px}
  .stat{background:#f8f8f8;border-radius:10px;padding:14px 20px;flex:1;text-align:center}
  .stat-val{font-size:24px;font-weight:800;color:#111}
  .stat-lbl{font-size:10px;color:#888;margin-top:2px}
  table{width:100%;border-collapse:collapse;font-size:12px}
  th{text-align:left;padding:8px;background:#f0f0f0;font-weight:600;font-size:11px;color:#555}
  td{padding:8px;border-bottom:1px solid #f0f0f0;vertical-align:middle}
  .footer{margin-top:32px;font-size:10px;color:#bbb;text-align:center}
  @media print{body{padding:16px}}
</style>
</head>
<body>
  <h2>📚 Exam Is Near <span class="badge">⭐ PRO</span></h2>
  <div class="subtitle">Study Report — Generated ${new Date().toLocaleDateString(`en-IN`,{dateStyle:`long`})} · by ArkSetu</div>

  <div class="stats">
    <div class="stat"><div class="stat-val">${zn()}h</div><div class="stat-lbl">Total Hours</div></div>
    <div class="stat"><div class="stat-val">${Bn()}</div><div class="stat-lbl">Day Streak 🔥</div></div>
    <div class="stat"><div class="stat-val">${Object.values(u.progress).filter(Boolean).length}</div><div class="stat-lbl">Topics Done</div></div>
    <div class="stat"><div class="stat-val">${v().length}</div><div class="stat-lbl">Subjects</div></div>
  </div>

  <div class="section">
    <h2>Subject Progress</h2>
    <table>
      <thead><tr><th>Subject</th><th>Progress</th><th>Hours</th><th style="width:40%">Bar</th></tr></thead>
      <tbody>${e}</tbody>
    </table>
  </div>

  ${t.length>0?`
  <div class="section">
    <h2>Recent Study Sessions</h2>
    <table>
      <thead><tr><th>Date</th><th>Hours</th><th>Subject</th><th>Mood</th></tr></thead>
      <tbody>${n}</tbody>
    </table>
  </div>`:``}

  <div class="footer">Exam Is Near by ArkSetu · exam-is-near.web.app · Pro Member Report</div>
<div class="ai-sidebar-overlay" id="ai-sidebar-overlay" onclick="_closeAISidebarMobile()"></div>
</body>
</html>`,i=new Blob([r],{type:`text/html;charset=utf-8`}),a=URL.createObjectURL(i),o=window.open(a,`_blank`,`width=800,height=900`);if(!o){URL.revokeObjectURL(a),w(`⚠️ Allow popups to generate PDF`,`alarm`);return}o.addEventListener(`load`,()=>{o.print(),URL.revokeObjectURL(a)},{once:!0}),setTimeout(()=>URL.revokeObjectURL(a),3e4),w(`✅ PDF report ready — use 'Save as PDF' in print dialog`,`success`)}function dl(){let e=document.createElement(`input`);e.type=`file`,e.accept=`.json`,e.onchange=async e=>{try{let t=e.target.files[0];if(t.size>5242880){w(`⚠️ Backup file too large (max 5 MB)`,`alarm`);return}let r=await t.text(),i=JSON.parse(r);if(!i.progress&&!i.studyLog){w(`⚠️ Invalid backup file`,`alarm`);return}if(!confirm(`Import will overwrite your current progress, study log, and materials. Continue?`))return;if(i.progress&&typeof i.progress==`object`&&!Array.isArray(i.progress)){let e=Object.keys(i.progress).slice(0,5e3),t={};e.forEach(e=>{typeof e==`string`&&e.length<100&&(t[e]=!!i.progress[e])}),u.progress=t,C(`progress`,t)}if(i.studyLog&&typeof i.studyLog==`object`&&!Array.isArray(i.studyLog)){let e=Object.keys(i.studyLog).slice(0,1e3),t={};e.forEach(e=>{let n=i.studyLog[e];typeof n==`object`&&n&&(t[e]={hours:parseFloat(n.hours)||0,mood:parseInt(n.mood)||3,subject:String(n.subject||``).slice(0,50)})}),u.studyLog=t,C(`studyLog`,t)}if(Array.isArray(i.materials)){let e=i.materials.slice(0,500).map(e=>({id:String(e.id||le()).slice(0,50),subjectId:String(e.subjectId||``).slice(0,50),type:String(e.type||`📝 Note`).slice(0,30),title:String(e.title||``).slice(0,200),content:String(e.content||``).slice(0,1e4),tags:Array.isArray(e.tags)?e.tags.slice(0,20).map(e=>String(e).slice(0,50)):[],created:String(e.created||T()).slice(0,20),pinned:!!e.pinned}));u.materials=e,C(`materials`,e)}if(Array.isArray(i.alarms)){let e=i.alarms.slice(0,100).map(e=>({id:String(e.id||le()).slice(0,50),time:String(e.time||`07:00`).slice(0,5),label:String(e.label||`Study`).slice(0,100),enabled:!!e.enabled,repeat:!!e.repeat,days:Array.isArray(e.days)?e.days.slice(0,7).map(Number):[],ringtone:String(e.ringtone||`classic`).slice(0,30)}));u.alarms=e,C(`alarms`,e)}if(i.flashcards&&typeof i.flashcards==`object`&&!Array.isArray(i.flashcards)){let e={};Object.keys(i.flashcards).slice(0,50).forEach(t=>{Array.isArray(i.flashcards[t])&&(e[t]=i.flashcards[t].slice(0,200).map(e=>({front:String(e.front||``).slice(0,500),back:String(e.back||``).slice(0,1e3)})))}),Object.assign(wi,e),Ti()}Array.isArray(i.njMistakes)&&(b.mistakes=i.njMistakes.slice(0,500),n()),Array.isArray(i.njSRSCards)&&(b.srsCards=i.njSRSCards.slice(0,500),n()),w(`✅ Progress imported successfully!`,`success`),X(),Y()}catch(e){w(`⚠️ Import failed: `+e.message,`alarm`)}},e.click()}typeof window<`u`&&Object.assign(window,{closeNavDrawer:sl,exportProgressJSON:ll,exportProgressPDF:ul,importProgressJSON:dl,openNavDrawer:ol,showKeyboardShortcuts:cl});export{mc as $,Dr as $n,vn as $r,fa as $t,_c as A,pi as An,rr as Ar,Ba as At,xc as B,xi as Bn,Xn as Br,V as Bt,Xc as C,xn as Ci,Ai as Cn,or as Cr,Va as Ct,wc as D,Nn as Di,Pi as Dn,I as Dr,Ma as Dt,$c as E,Cn as Ei,ki as En,Bn as Er,Pa as Et,Oc as F,z as Fn,tr as Fr,Da as Ft,Q as G,Pr as Gn,mr as Gr,la as Gt,Ac as H,mi as Hn,nr as Hr,Yi as Ht,Z as I,Ci as In,Yn as Ir,Bi as It,Tc as J,jr as Jn,ir as Jr,Xi as Jt,bc as K,Sr as Kn,sr as Kr,ma as Kt,yc as L,yi as Ln,Wn as Lr,Hi as Lt,vc as M,_i as Mn,ur as Mr,La as Mt,Fc as N,gi as Nn,dr as Nr,Aa as Nt,Cc as O,hn as Oi,Ii as On,zn as Or,Oa as Ot,Nc as P,Si as Pn,Qn as Pr,Fa as Pt,sc as Q,Nr as Qn,jn as Qr,pa as Qt,Ic as R,vi as Rn,Zn as Rr,Ui as Rt,tl as S,_n as Si,Mi as Sn,pr as Sr,ja as St,Qc as T,wn as Ti,Ni as Tn,L as Tr,Ta as Tt,Mc as U,gr as Un,cr as Ur,Ki as Ut,Ec as V,bi as Vn,hr as Vr,Zi as Vt,jc as W,_r as Wn,qn as Wr,ia as Wt,ic as X,Er as Xn,Pn as Xr,$i as Xt,cc as Y,Ir as Yn,Fn as Yr,H as Yt,ac as Z,Tr as Zn,an as Zr,Wi as Zt,rl as _,sn as _i,Fi as _n,Gn as _r,ec as _t,ol as a,en as ai,ca as an,Or as ar,pc as at,al as b,ln as bi,Di as bn,fr as br,ka as bt,Kc as c,bn as ci,ta as cn,R as cr,rc as ct,Bc as d,fn as di,zi as dn,Lr as dr,Xs as dt,kn as ei,Ji as en,vr as er,dc as et,Rc as f,Mn as fi,_a as fn,zr as fr,Ys as ft,Hc as g,on as gi,ji as gn,Un as gr,nc as gt,Uc as h,nn as hi,Li as hn,Hn as hr,$s as ht,dl as i,Tn as ii,ra as in,Fr as ir,X as it,kc as j,fi as jn,$n as jr,Ra as jt,Sc as k,gn as ki,Ti as kn,Rn as kr,za as kt,$ as l,tn as li,ua as ln,Ar as lr,gc as lt,Vc as m,An as mi,ga as mn,Vn as mr,tc as mt,ll as n,pn as ni,da as nn,yr as nr,lc as nt,cl as o,On as oi,sa as on,wr as or,fc as ot,Lc as p,En as pi,ha as pn,Rr as pr,Y as pt,Dc as q,Mr as qn,Jn as qr,qi as qt,ul as r,un as ri,na as rn,xr as rr,uc as rt,Gc as s,$t as si,oa as sn,kr as sr,oc as st,sl as t,mn as ti,ea as tn,br as tr,hc as tt,zc as u,dn as ui,Ri as un,Cr as ur,Zs as ut,Zc as v,cn as vi,Oi as vn,Kn as vr,Qs as vt,el as w,Sn as wi,Ei as wn,Ln as wr,Ea as wt,Yc as x,Dn as xi,B as xn,lr as xr,Ia as xt,Wc as y,rn as yi,wi as yn,ar as yr,Na as yt,Pc as z,hi as zn,er as zr,Vi as zt};