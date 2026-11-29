/* Optional Cloudflare Web Analytics. Set the public site token below after setup. */
(()=>{const token='';if(!token||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')return;const script=document.createElement('script');script.defer=true;script.src='https://static.cloudflareinsights.com/beacon.min.js';script.setAttribute('data-cf-beacon',JSON.stringify({token}));document.head.append(script);})();

// Optional public counter: configure a trusted HTTPS endpoint returning {count: number}.
// Endpoint must increment homepage visits server-side and allow this site's origin.
(()=>{const endpoint='';const el=document.getElementById('sakura-count');if(!el||!endpoint||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')return;fetch(endpoint,{method:'POST',credentials:'omit'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(!Number.isSafeInteger(d.count)||d.count<0)throw Error();el.textContent=String(d.count).padStart(6,'0');el.setAttribute('aria-label',`Homepage visits: ${d.count}`)}).catch(()=>{});})();
