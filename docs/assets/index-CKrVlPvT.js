(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(n){if(n.ep)return;n.ep=!0;const r=s(n);fetch(n.href,r)}})();const v="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20aria-hidden='true'%20role='img'%20class='iconify%20iconify--logos'%20width='32'%20height='32'%20preserveAspectRatio='xMidYMid%20meet'%20viewBox='0%200%20256%20256'%3e%3cpath%20fill='%23F7DF1E'%20d='M0%200h256v256H0V0Z'%3e%3c/path%3e%3cpath%20d='m67.312%20213.932l19.59-11.856c3.78%206.701%207.218%2012.371%2015.465%2012.371c7.905%200%2012.89-3.092%2012.89-15.12v-81.798h24.057v82.138c0%2024.917-14.606%2036.259-35.916%2036.259c-19.245%200-30.416-9.967-36.087-21.996m85.07-2.576l19.588-11.341c5.157%208.421%2011.859%2014.607%2023.715%2014.607c9.969%200%2016.325-4.984%2016.325-11.858c0-8.248-6.53-11.17-17.528-15.98l-6.013-2.58c-17.357-7.387-28.87-16.667-28.87-36.257c0-18.044%2013.747-31.792%2035.228-31.792c15.294%200%2026.292%205.328%2034.196%2019.247l-18.732%2012.03c-4.125-7.389-8.591-10.31-15.465-10.31c-7.046%200-11.514%204.468-11.514%2010.31c0%207.217%204.468%2010.14%2014.778%2014.608l6.014%202.577c20.45%208.765%2031.963%2017.7%2031.963%2037.804c0%2021.654-17.012%2033.51-39.867%2033.51c-22.339%200-36.774-10.654-43.819-24.574'%3e%3c/path%3e%3c/svg%3e",y="/http-app/vite.svg",b=`<div class="modal-dialog">\r
    <form novalidate>\r
        <span>User</span>\r
        <input type="text" name="firstName" placeholder="First Name" />\r
        <input type="text" name="lastName" placeholder="Last Name" />\r
        <input type="number" name="balance" placeholder="Balance" />\r
\r
        <div>\r
            <input type="checkbox" id="is-active" name="isActive" checked/>\r
            <label for="is-active">is active?</label>\r
        </div>\r
\r
        <button type="submit">\r
            Save\r
        </button>\r
\r
    </form>\r
\r
</div>`;let c,u;const w=()=>{c?.classList.remove("hide-modal")},h=()=>{c?.classList.add("hide-modal"),u?.reset()},L=(e,t)=>{c||(c=document.createElement("div"),c.innerHTML=b,c.className="modal-container hide-modal",u=c.querySelector("form"),c.addEventListener("click",s=>{s.target.className==="modal-container"&&h()}),u.addEventListener("submit",async s=>{s.preventDefault();const a=new FormData(u),n={};for(const[r,o]of a){if(r==="balance"){n[r]=+o;continue}if(r==="isActive"){n[r]=o==="on";continue}n[r]=o}await t(n),h()}),e.append(c))},P=e=>{const t=document.createElement("button");t.innerText="+",t.classList.add("fab-button"),e.append(t),t.addEventListener("click",()=>{w()})};class g{constructor({id:t,isActive:s,balance:a,avatar:n,firstName:r,lastName:o,gender:p}){this.id=t,this.isActive=s,this.balance=a,this.avatar=n,this.firstName=r,this.lastName=o,this.gender=p}}const N=e=>{const{id:t,isActive:s,balance:a,avatar:n,first_name:r,last_name:o,gender:p}=e;return new g({id:t,isActive:s,balance:a,avatar:n,firstName:r,lastName:o,gender:p})},f=async(e=1)=>{const t=`http://localhost:3001/users?_page=${e}`;return(await(await fetch(t)).json()).map(r=>N(r))},i={currentPage:0,users:[]},x=async()=>{const e=await f(i.currentPage+1);e.length!==0&&(i.currentPage+=1,i.users=e)},T=async()=>{if(i.currentPage===1)return;const e=await f(i.currentPage-1);i.currentPage-=1,i.users=e},E=()=>{throw new Error("No implementado")},M=async()=>{throw new Error("No implementado")},d={loadNextPage:x,loadPreviousPage:T,onUserChanged:E,reloadPage:M,getUsers:()=>[...i.users],getCurrentPage:()=>i.currentPage};let l;const U=()=>{l=document.createElement("table");const e=document.createElement("thead");e.innerHTML=`
        <tr>
            <th>#ID</th>
            <th>Balance</th>
            <th>FirstName</th>
            <th>LastName</th>
            <th>Active</th>
            <th>Actions</th>
        </tr>
    `;const t=document.createElement("tbody");return l.append(e,t),l},m=e=>{const t=d.getUsers();l||(l=U(),e.append(l));let s="";t.forEach(a=>{s+=`
            <tr>
                <td>${a.id}</td>
                <td>${a.balance}</td>
                <td>${a.firstName}</td>
                <td>${a.lastName}</td>
                <td>${a.isActive}</td>
                <td>
                    <a href="#" data-id="${a.id}">Select</a>
                    |
                    <a href="#" data-id="${a.id}">Delete</a>
                </td>
            </tr>
            `}),l.querySelector("tbody").innerHTML=s},S=e=>{const t=document.createElement("button");t.innerText=" Next >";const s=document.createElement("button");s.innerText="< Prev ";const a=document.createElement("span");a.id="current-page",a.innerText=d.getCurrentPage(),e.append(s,a,t),t.addEventListener("click",async()=>{await d.loadNextPage(),a.innerText=d.getCurrentPage(),m(e)}),s.addEventListener("click",async()=>{await d.loadPreviousPage(),a.innerText=d.getCurrentPage(),m(e)})},$=async e=>{const t=new g(e);if(t.id)throw"No implementada la actualización";return await A(t)},A=async e=>{const a=await(await fetch("http://localhost:3001/users",{method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"application/json"}})).json();return console.log({newUser:a}),a},H=async e=>{e.innerHTML="Loading...",await d.loadNextPage(),e.innerHTML="",m(e),S(e),P(e),L(e,async t=>{const s=await $(t);d.onUserChanged(s),m()})};document.querySelector("#app").innerHTML=`
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${y}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${v}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1 id="app-title">Hello Vite!</h1>
    <div class="card">
    </div>
  </div>
`;const B=document.querySelector(".card");H(B);
