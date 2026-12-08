import{hM as o,id as m,gS as s,gY as x,ie as h,ig as p,ih as u,ii as f,ij as j}from"./index-BK4fo0If.js";/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],M=o("bot",g);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],w=o("send",k);/**
 * @license lucide-react v1.16.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],I=o("square",y),l="text-blue-400 hover:underline break-words";function N(a){a.stopPropagation()}function b(a){const n=h(a);return e=>{e.stopPropagation(),!(!n||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)&&(e.preventDefault(),j(n))}}function c(a,n=""){return a.map((e,r)=>{const t=`${n}${r}`;switch(e.t){case"texto":return s.jsx("span",{children:e.v},t);case"negrito":return s.jsx("strong",{className:"font-semibold",children:c(e.c,`${t}.`)},t);case"italico":return s.jsx("em",{children:c(e.c,`${t}.`)},t);case"imagem":return s.jsx(u,{caminho:e.caminho,nome:e.nome},t);case"codigo":return s.jsx("code",{className:"px-1 py-0.5 rounded bg-muted text-[0.85em] font-mono",children:e.v},t);case"link":return e.interno?s.jsxs(x,{href:e.href,onClick:b(e.href),className:l,children:[h(e.href)&&s.jsx(p,{className:"mr-0.5 inline h-3.5 w-3.5 align-[-0.15em]"}),c(e.c,`${t}.`)]},t):s.jsx("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",onClick:N,className:l,children:c(e.c,`${t}.`)},t)}})}function _({texto:a}){const n=a.split(`
`);return s.jsx(s.Fragment,{children:n.map((e,r)=>s.jsxs("span",{children:[c(f(e)),r<n.length-1&&s.jsx("br",{})]},r))})}const d={1:"text-base font-semibold",2:"text-[15px] font-semibold",3:"text-sm font-semibold"};function S({texto:a}){const n=m(a);return s.jsx("div",{className:"space-y-3 text-sm leading-relaxed break-words",children:n.map((e,r)=>{switch(e.t){case"titulo":return s.jsx("p",{className:d[e.nivel]??d[3],children:c(e.c)},r);case"ul":return s.jsx("ul",{className:"list-disc pl-5 space-y-1",children:e.itens.map((t,i)=>s.jsx("li",{children:c(t)},i))},r);case"ol":return s.jsx("ol",{start:e.inicio,className:"list-decimal pl-5 space-y-1",children:e.itens.map((t,i)=>s.jsx("li",{children:c(t)},i))},r);case"p":return s.jsx("p",{children:e.linhas.map((t,i)=>s.jsxs("span",{children:[c(t),i<e.linhas.length-1&&s.jsx("br",{})]},i))},r)}})})}export{M as B,S as M,w as S,I as a,_ as b};
