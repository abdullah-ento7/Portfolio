#!/usr/bin/env python3
"""Usage: python3 patch_portfolio_2.py index.html   (run after patch_portfolio.py, or on its own)"""
import sys, shutil
path = sys.argv[1] if len(sys.argv) > 1 else "index.html"
src = open(path, encoding="utf-8").read().replace("\r\n", "\n")
shutil.copy(path, path + ".bak2")

CSS = r""".rv.in{transition:opacity .8s ease,transform .6s cubic-bezier(.2,.9,.2,1),box-shadow .35s,background .25s,border-color .3s}
</style>
</head>"""
LINKS = r"""document.querySelectorAll('a[href^="http"]').forEach(function(a){a.target='_blank';a.rel='noopener noreferrer';});
/* copy buttons */"""
E = [
 # honeycomb pattern on dark sections was wiped by a later background shorthand
 (r""".sec.dark{background:var(--forest);color:#EAF1EA}""", r""".sec.dark{background-color:var(--forest);color:#EAF1EA}"""),
 # certificate hover transition was overridden by a later rule
 (r"""gap:2px;transition:border-color .2s}""", r"""gap:2px;transition:border-color .2s,transform .2s,box-shadow .2s}"""),
 # reveal fade was overridden on cards, and the stagger delay made hovers lag
 ("</style>\n</head>", CSS),
 (r"""e.target.classList.add('in');ro.unobserve(e.target);""", r"""e.target.classList.add('in');var rt=e.target;setTimeout(function(){rt.style.transitionDelay='';},1100);ro.unobserve(rt);"""),
 # counters flashed the final number before counting up
 (r"""var el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'',t0=null;""", r"""var el=e.target,to=+el.dataset.to,suf=el.dataset.suf||'',t0=null;el.textContent='0'+suf;"""),
 # external links open in a new tab safely
 (r"""/* copy buttons */""", LINKS),
 # link previews when shared
 (r"""<meta name="theme-color" content="#071A1E">""", r"""<meta name="theme-color" content="#071A1E">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary">"""),
]
bad = 0
for i, (a, b) in enumerate(E, 1):
    n = src.count(a)
    if n != 1:
        print(f"edit {i}: found {n} matches, skipped: {a[:60]!r}"); bad += 1; continue
    src = src.replace(a, b)
open(path, "w", encoding="utf-8").write(src)
print(f"done, {len(E)-bad}/{len(E)} edits applied; backup at {path}.bak2")
