#!/usr/bin/env python3
"""Usage: python3 patch_portfolio.py index.html
Applies all fixes to your portfolio page. Writes index.html.bak first.
Every edit must match exactly once; mismatches are reported, never guessed."""
import sys, shutil
path = sys.argv[1] if len(sys.argv) > 1 else "index.html"
src = open(path, encoding="utf-8").read().replace("\r\n", "\n")
shutil.copy(path, path + ".bak")

CSS = r"""@media (max-width:480px){.nav{gap:0;padding:4px}.nav a{width:30px;height:30px}.nav a svg{width:16px;height:16px}}
@media (hover:none){.nav a::after{display:none}}
.skip{position:absolute;left:12px;top:-60px;z-index:300;background:var(--wheat);color:var(--ink);padding:10px 16px;border-radius:999px;font-weight:600;text-decoration:none}.skip:focus{top:12px}
#certQ{width:100%;max-width:420px;margin:0 0 20px;padding:12px 18px;border-radius:999px;border:1px solid var(--line);background:var(--card);font:500 1rem var(--b);color:var(--ink)}
.gt:not(.has){display:none}
</style>
</head>"""

GALJS = r"""addEventListener('load',function(){setTimeout(function(){
  if(!document.querySelector('.gt.has')){var s=$('#gallery');if(s)s.remove();var a=$('#nav a[href="#gallery"]');if(a)a.remove();return;}
  document.querySelectorAll('#galFl button').forEach(function(b){if(b.dataset.c!=='All'&&!document.querySelector('.gt.has[data-c="'+b.dataset.c+'"]'))b.remove();});
},300);});
/* lightbox with previous and next */"""

SEARCH = r"""/* skills and community */
$('#certQ').addEventListener('input',function(){var q=this.value.trim().toLowerCase();document.querySelectorAll('details.cg').forEach(function(d){var n=0;d.querySelectorAll('.cl li').forEach(function(li){var m=!q||li.textContent.toLowerCase().indexOf(q)>-1;li.style.display=m?'':'none';if(m)n++;});d.style.display=n?'':'none';if(q)d.open=n>0;});});"""

E = [
 # bugs
 (r"""dialog button{position:absolute;""", r"""#lb button{position:absolute;"""),
 (r"""dialog button svg{""", r"""#lb button svg{"""),
 (r""".mq div{display:inline-flex;gap:44px;padding-right:44px;font:""", r""".mq div{display:inline-flex;font:"""),
 (r""".mq div{min-width:100%;justify-content:space-around}""", r""".mq span{padding-right:44px}"""),
 (r"""@keyframes mq{to{transform:translateX(-100%)}}""", r"""@keyframes mq{to{transform:translateX(-50%)}}"""),
 (r"""if(k==='F')return""", r"""if(/^F\w{12}$/.test(c))return"""),
 (r"""if(k==='A')return""", r"""if(/^Aspecialization\//.test(c)||/^A\w{12}$/.test(c))return"""),
 (r"""if(k==='H')return r;""", r"""if(/^Hhttp/.test(c))return r;"""),
 (r"""/* hero stats */""", r"""/* hero stats */
D.stats[3][0]=String(D.cert.reduce(function(n,g){return n+g[1].length;},0));"""),
 (r"""'</p><p>'+e[2]+'</p></article>'""", r"""'</p>'+(e[2]?'<p>'+e[2]+'</p>':'')+'</article>'"""),
 (r"""o.tg.length+POL.indexOf(o.name)>-1)""", r"""(o.tg.length||POL.indexOf(o.name)>-1))"""),
 (r""" loading="lazy" onload=""", r""" onload="""),
 (r"""/* lightbox with previous and next */""", GALJS),
 # ui and accessibility
 (r"""<header class="nav" id="nav" aria-label="Sections"></header>""", r"""<nav class="nav" id="nav" aria-label="Sections"></nav>"""),
 (r"""<body class="loading">""", r"""<body class="loading"><a class="skip" href="#about">Skip to content</a>"""),
 ("</style>\n</head>", CSS),
 (r"""<div id="certBody"></div>""", r"""<input id="certQ" type="search" placeholder="Search certificates…" aria-label="Search certificates"><div id="certBody"></div>"""),
 (r"""/* skills and community */""", SEARCH),
 # text and data
 (r"""a certified project manager’s toolkit""", r"""a project-management toolkit from the Google Project Management certificate"""),
 (r"""'Monitor crop burning cases.'""", r"""'Monitor and report crop-residue burning cases.'"""),
 (r"""'Amal Academy Precareer Fellowship'""", r"""'Amal Academy Pre-Career Fellowship'"""),
 (r"""'Field surveys','Scientific writing']]""", r"""'Field surveys','Pest and disease management','Farmer extension and training','Pesticide management','IoT-enabled farming','Research design','Scientific writing']]"""),
 (r"""['Certificate of Graduation','Aspire Institute','Mar 2025',''],""", r"""['Certificate of Graduation','Aspire Institute','Mar 2025',''],['AI-Integrated Leadership Program','Aspire Institute','Dec 2025',''],['Pre-Career Fellowship, Batch 329','Amal Academy','Dec 2024',''],"""),
]
bad = 0
for i, (a, b) in enumerate(E, 1):
    n = src.count(a)
    if n != 1:
        print(f"edit {i}: found {n} matches, skipped: {a[:60]!r}"); bad += 1; continue
    src = src.replace(a, b)
open(path, "w", encoding="utf-8").write(src)
print(f"done, {len(E)-bad}/{len(E)} edits applied; backup at {path}.bak")
