"""Assemble mg.html (motion-graphics version) from mg.tpl.html + script.json."""
import json
s = open("mg.tpl.html").read().replace("{{SCRIPT}}", json.dumps(json.load(open("script.json")), ensure_ascii=False))
open("mg.html", "w").write(s)
print("wrote mg.html")
