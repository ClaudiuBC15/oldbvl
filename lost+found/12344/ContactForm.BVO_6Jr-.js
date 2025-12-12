import{r as u}from"./index.RH_Wq4ov.js";var p={exports:{}},d={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g;function b(){if(g)return d;g=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function a(o,t,s){var l=null;if(s!==void 0&&(l=""+s),t.key!==void 0&&(l=""+t.key),"key"in t){s={};for(var i in t)i!=="key"&&(s[i]=t[i])}else s=t;return t=s.ref,{$$typeof:r,type:o,key:l,ref:t!==void 0?t:null,props:s}}return d.Fragment=c,d.jsx=a,d.jsxs=a,d}var j;function f(){return j||(j=1,p.exports=b()),p.exports}var e=f();const v="/".replace(/\/$/,"");function y(){const[r,c]=u.useState({name:"",phone:"",email:"",category:"",message:""}),[a,o]=u.useState("idle"),[t,s]=u.useState(""),l=async m=>{m.preventDefault(),o("loading"),s("");try{const n=new FormData;n.append("name",r.name),n.append("phone",r.phone),n.append("email",r.email),n.append("category",r.category),n.append("message",r.message);const x=await fetch(`${v}/api/contact`,{method:"POST",body:n}),h=await x.json();x.ok&&h.success?(o("success"),c({name:"",phone:"",email:"",category:"",message:""}),setTimeout(()=>{o("idle")},5e3)):(o("error"),s(h.error||"A apărut o eroare. Te rugăm să încerci din nou."))}catch{o("error"),s("A apărut o eroare la trimiterea formularului. Te rugăm să ne suni direct la 0744 420 905.")}},i=m=>{c(n=>({...n,[m.target.name]:m.target.value}))};return e.jsxs("div",{className:"contact-form-premium",children:[e.jsx("h3",{children:"Trimite-ne un Mesaj"}),a==="success"&&e.jsxs("div",{className:"alert-success",children:[e.jsx("div",{className:"alert-icon",children:"✅"}),e.jsxs("div",{className:"alert-content",children:[e.jsx("strong",{children:"Mesaj trimis cu succes!"}),e.jsx("p",{children:"Te vom contacta în maxim 24 de ore. Mulțumim!"})]})]}),a==="error"&&e.jsxs("div",{className:"alert-error",children:[e.jsx("div",{className:"alert-icon",children:"❌"}),e.jsxs("div",{className:"alert-content",children:[e.jsx("strong",{children:"Eroare!"}),e.jsx("p",{children:t}),e.jsx("a",{href:"tel:0744420905",className:"alert-link",children:"📞 Sună-ne direct: 0744 420 905"})]})]}),e.jsxs("form",{onSubmit:l,children:[e.jsxs("div",{className:"form-row",children:[e.jsxs("div",{className:"form-group-premium",children:[e.jsx("label",{children:"Nume complet *"}),e.jsx("input",{type:"text",name:"name",value:r.name,onChange:i,required:!0,placeholder:"Ex: Ion Popescu",disabled:a==="loading"})]}),e.jsxs("div",{className:"form-group-premium",children:[e.jsx("label",{children:"Telefon *"}),e.jsx("input",{type:"tel",name:"phone",value:r.phone,onChange:i,required:!0,placeholder:"Ex: 0744 420 905",disabled:a==="loading"})]})]}),e.jsxs("div",{className:"form-group-premium",children:[e.jsx("label",{children:"Email"}),e.jsx("input",{type:"email",name:"email",value:r.email,onChange:i,placeholder:"Ex: ion@email.com",disabled:a==="loading"})]}),e.jsxs("div",{className:"form-group-premium",children:[e.jsx("label",{children:"Categorie permis *"}),e.jsxs("select",{name:"category",value:r.category,onChange:i,required:!0,disabled:a==="loading",children:[e.jsx("option",{value:"",children:"Selectează categoria"}),e.jsx("option",{value:"B",children:"Categoria B - Autoturisme"}),e.jsx("option",{value:"B1",children:"Categoria B1 - Cvadricicluri (16 ani)"}),e.jsx("option",{value:"BE",children:"Categoria BE - Auto cu remorcă"}),e.jsx("option",{value:"C",children:"Categoria C - Camioane (18 ani)"}),e.jsx("option",{value:"CE",children:"Categoria CE - TIR-uri"}),e.jsx("option",{value:"D",children:"Categoria D - Autobuze"})]})]}),e.jsxs("div",{className:"form-group-premium",children:[e.jsx("label",{children:"Mesaj"}),e.jsx("textarea",{name:"message",value:r.message,onChange:i,rows:4,placeholder:"Întrebări sau informații suplimentare...",disabled:a==="loading"})]}),e.jsx("button",{type:"submit",className:"submit-btn-premium submit-btn-christmas",disabled:a==="loading",children:a==="loading"?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"spinner"}),"Se trimite..."]}):"🎁 Trimite Cererea"}),e.jsx("p",{className:"form-note",children:"Te vom contacta în maxim 24 de ore!"})]}),e.jsx("style",{children:`
        .alert-success,
        .alert-error {
          padding: 20px;
          border-radius: 15px;
          margin-bottom: 25px;
          display: flex;
          gap: 15px;
          align-items: flex-start;
          animation: slideDown 0.3s ease-out;
        }

        .alert-success {
          background: linear-gradient(135deg, #10b981, #059669);
          border: 2px solid #10b981;
          color: white;
        }

        .alert-error {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border: 2px solid #ef4444;
          color: white;
        }

        .alert-icon {
          font-size: 32px;
          line-height: 1;
        }

        .alert-content {
          flex: 1;
        }

        .alert-content strong {
          display: block;
          font-size: 18px;
          margin-bottom: 5px;
        }

        .alert-content p {
          margin: 0;
          font-size: 15px;
          line-height: 1.5;
        }

        .alert-link {
          display: inline-block;
          margin-top: 10px;
          padding: 8px 20px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 25px;
          text-decoration: none;
          color: white;
          font-weight: 700;
          transition: all 0.3s ease;
        }

        .alert-link:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .spinner {
          display: inline-block;
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
          margin-right: 8px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        input:disabled,
        select:disabled,
        textarea:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `})]})}export{y as default};
