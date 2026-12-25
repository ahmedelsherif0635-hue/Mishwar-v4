# -*- coding: utf-8 -*-
# سكربت مؤقت: بيعدّل تقرير الطلبات عشان يستبعد الأوردرات الملغية والفاشلة في الدفع
p = "scripts/01_order_analysis.py"
s = open(p, encoding="utf-8").read()
lines = s.split("\n")
out = []
state = 0
for line in lines:
    if line.startswith("def analyze(orders):"):
        out.append('SKIP_STATUS = ("canceled", "payment_failed")')
        out.append("")
        out.append("")
        state = 1
    out.append(line)
    if state == 1 and line.strip().startswith('"""'):
        out.append('    skipped = [o for o in orders if str(o.get("status") or "").strip() in SKIP_STATUS]')
        out.append('    orders = [o for o in orders if str(o.get("status") or "").strip() not in SKIP_STATUS]')
        state = 2
s2 = "\n".join(out)
assert state == 2, "analyze() not patched"
old = '        "with_total": len(totals),'
assert s2.count(old) == 1, "with_total anchor missing"
s2 = s2.replace(old, old + '\n        "skipped": len(skipped),')
old2 = '    lines.append("عدد الطلبات: %d" % stats["count"])'
assert s2.count(old2) == 1, "count anchor missing"
s2 = s2.replace(old2, old2 + '\n    if stats.get("skipped"):\n        lines.append("أوردرات ملغية أو فاشلة الدفع (مش داخلة في الحساب): %d" % stats["skipped"])')
compile(s2, p, "exec")
open(p, "w", encoding="utf-8").write(s2)
print("patched 01_order_analysis.py")
