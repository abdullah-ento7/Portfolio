#!/usr/bin/env python3
"""Usage: python3 patch_portfolio_2.py index.html   (run after patch_portfolio.py, or on its own)
Adds: bug fixes + a Text-only CV mode (button, ?cv link, and automatic on print)."""
import sys, shutil
path = sys.argv[1] if len(sys.argv) > 1 else "index.html"
src = open(path, encoding="utf-8").read().replace("\r\n", "\n")
shutil.copy(path, path + ".bak2")

CSS = r""".rv.in{transition:opacity .8s ease,transform .6s cubic-bezier(.2,.9,.2,1),box-shadow .35s,background .25s,border-color .3s}
/* Text-only CV mode */
#cvBar{position:fixed;left:14px;bottom:14px;z-index:90;display:flex;gap:8px}
#cvBar button{padding:10px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(8,22,18,.85);color:#fff;font:600 .85rem var(--b);cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
#cvBar button:hover{background:var(--wheat);color:var(--ink)}
html:not(.cv) #cvPrint{display:none}
html.cv{--d:Georgia,"Times New Roman",serif;--b:Georgia,"Times New Roman",serif;--paper:#fff;--paper2:#fff;--card:#fff;--ink:#111;--mute:#333;--line:#ccc}
html.cv #loader,html.cv .prog,html.cv .grow,html.cv .nav,html.cv .skip,html.cv .mq,html.cv #collection,html.cv #lab,html.cv #gallery,html.cv .b-photo,html.cv .pm,html.cv .fl,html.cv #certQ,html.cv .sh p,html.cv #farm3d,html.cv .hero-bar,html.cv .hint,html.cv .cta,html.cv .aw .ai,html.cv .fact .fi,html.cv .ci,html.cv .avail i{display:none}
html.cv *{animation:none!important;transition:none!important}
html.cv .rv{opacity:1!important;transform:none!important}
html.cv body,html.cv body.loading{overflow:visible;background:#fff;color:#111;font:14px/1.5 var(--b)}
html.cv .wrap{max-width:900px}
html.cv .hero{min-height:0;background:none;color:#111;overflow:visible}
html.cv .hero::after{display:none}
html.cv .hero-in{min-height:0;padding:28px 28px 6px}
html.cv h1{font-size:2.4rem;line-height:1.1;margin:0 0 6px}
html.cv .hl{font-size:1.1rem;max-width:none;margin:0 0 8px}
html.cv .hl em{color:inherit}
html.cv .hs{display:block!important;color:#333;max-width:none;margin:0}
html.cv .avail{background:none;border:0;padding:0;margin:0 0 6px;color:#333}
html.cv .sec,html.cv .sec.alt,html.cv .sec.dark{padding:20px 0;background:#fff;color:#111}
html.cv .sh{margin-bottom:12px;border-bottom:1.5px solid #111}
html.cv .sh h2{font-size:1.4rem;letter-spacing:0}
html.cv .sh h2 em,html.cv .dark .sh h2 em{color:inherit}
html.cv .bc,html.cv .aw,html.cv .pc,html.cv .cc{background:none;border:0;border-radius:0;box-shadow:none;padding:6px 0}
html.cv .bento{display:grid}
html.cv .b-main{grid-column:1/-1}
html.cv .b-main .big{font-size:1.1rem}
html.cv .fact{grid-column:span 6}
html.cv .awg,html.cv .eg,html.cv .cm,html.cv .cgrid{grid-template-columns:1fr 1fr;gap:6px 24px}
html.cv .aw p,html.cv .aw .yr{color:#333}
html.cv .aw:hover,html.cv .pc:hover{transform:none;box-shadow:none;background:none}
html.cv .pg{grid-template-columns:1fr;gap:6px}
html.cv .pc:first-child,html.cv .pc:last-child{flex-direction:column}
html.cv .pb{padding:0}
html.cv .xr{grid-template-columns:150px 1fr;padding:10px 0;margin:0}
html.cv .xr:hover{background:none}
html.cv .xw b{background:none;padding:0;color:#111}
html.cv .eg{grid-template-columns:1fr}
html.cv .cl{grid-template-columns:1fr 1fr}
html.cv .cl li{background:none;border:0;border-radius:0;padding:2px 0}
html.cv .certs{margin-top:20px}
html.cv .chips li{background:none;border:0;padding:0}
html.cv .chips{gap:0 16px}
html.cv .contact{padding:20px 0;background:none;color:#111}
html.cv .contact::before,html.cv .contact::after{display:none}
html.cv .contact h2{font-size:1.4rem;max-width:none;letter-spacing:0}
html.cv .contact h2 em{color:inherit}
html.cv .contact p,html.cv .cc small{color:#333;margin:4px 0 10px}
html.cv .cc{color:#111}
html.cv footer{margin-top:14px;color:#555;border-color:#ccc}
html.cv a{text-decoration:none}
@media (max-width:620px){html.cv .awg,html.cv .eg,html.cv .cm,html.cv .cgrid,html.cv .cl{grid-template-columns:1fr}html.cv .xr{grid-template-columns:1fr}html.cv .fact{grid-column:1/-1}}
@media print{#cvBar{display:none!important}@page{margin:14mm}html.cv body{font-size:10.5pt}html.cv .xr,html.cv .pc,html.cv .aw,html.cv .cc,html.cv .bc{break-inside:avoid}}
</style>
</head>"""

CVJS = r"""/* text-only CV mode */
(function(){
var h=document.documentElement,b=$('#cvBtn'),was=false;
function openAll(){document.querySelectorAll('details.cg').forEach(function(d){d.open=true;});}
function set(on,save){h.classList.toggle('cv',on);b.textContent=on?'Full design':'Text-only CV';b.setAttribute('aria-pressed',on?'true':'false');if(on)openAll();if(save){try{localStorage.setItem('cv',on?'1':'0');}catch(e){}window.scrollTo(0,0);}}
b.addEventListener('click',function(){set(!h.classList.contains('cv'),true);});
$('#cvPrint').addEventListener('click',function(){window.print();});
set(h.classList.contains('cv'),false);
addEventListener('beforeprint',function(){was=h.classList.contains('cv');if(!was){h.classList.add('cv');openAll();}});
addEventListener('afterprint',function(){if(!was)h.classList.remove('cv');});
})();
/* gallery filter */"""

LINKS = r"""document.querySelectorAll('a[href^="http"]').forEach(function(a){a.target='_blank';a.rel='noopener noreferrer';});
/* copy buttons */"""

E = [
 (r""".sec.dark{background:var(--forest);color:#EAF1EA}""", r""".sec.dark{background-color:var(--forest);color:#EAF1EA}"""),
 (r"""gap:2px;transition:border-color .2s}""", r"""gap:2px;transition:border-color .2s,transform .2s,box-shadow .2s}"""),
 ("</style>\n</head>", CSS),
 (r"""e.target.classList.add('in');ro.unobserve(e.target);""", r"""e.target.classList.add('in');var rt=e.target;setTimeout(function(){rt.style.transitionDelay='';},1100);ro.unobserve(rt);"""),
 (r"""var el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'',t0=null;""", r"""var el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'',t0=null;el.textContent='0'+suf;"""),
 (r"""/* copy buttons */""", LINKS),
 (r"""/* gallery filter */""", CVJS),
 (r"""<meta name="theme-color" content="#071A1E">""", r"""<meta name="theme-color" content="#071A1E">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary">
<script>try{if(/[?&]cv\b/.test(location.search)||localStorage.getItem('cv')==='1')document.documentElement.className='cv';}catch(e){}</script>"""),
 (r"""<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>""", r"""<div id="cvBar"><button id="cvBtn" type="button" aria-pressed="false">Text-only CV</button><button id="cvPrint" type="button">Print / Save PDF</button></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>"""),
]
bad = 0
for i, (a, b) in enumerate(E, 1):
    n = src.count(a)
    if n != 1:
        print(f"edit {i}: found {n} matches, skipped: {a[:60]!r}"); bad += 1; continue
    src = src.replace(a, b)
open(path, "w", encoding="utf-8").write(src)
print(f"done, {len(E)-bad}/{len(E)} edits applied; backup at {path}.bak2")
