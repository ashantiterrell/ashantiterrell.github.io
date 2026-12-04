/* Optional Cloudflare Web Analytics. Set the public site token below after setup. */
(()=>{const token='';if(!token||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')return;const script=document.createElement('script');script.defer=true;script.src='https://static.cloudflareinsights.com/beacon.min.js';script.setAttribute('data-cf-beacon',JSON.stringify({token}));document.head.append(script);})();

// Shared homepage hit counter; counts loads, not unique people.
(()=>{const el=document.getElementById('sakura-count');if(!el||navigator.globalPrivacyControl===true||navigator.doNotTrack==='1')return;const img=new Image();img.alt='Homepage visits';img.referrerPolicy='no-referrer';img.onload=()=>{el.replaceChildren(img);};img.onerror=()=>{el.setAttribute('aria-label','Visit counter unavailable');};img.src='https://hits.sh/ashantiterrell.github.io.svg?view=today-total&label=Visits&color=80539b&labelColor=483453';})();
