"""Dịch một hàm Python hạn chế sang JavaScript và thành bài làm của học sinh."""
import ast
import json
import textwrap


class LoiDich(Exception):
    pass


_BIN = {
    ast.Add: "+",
    ast.Sub: "-",
    ast.Mult: "*",
    ast.Mod: "%",
}


def _so(node, ten):
    if isinstance(node, ast.Constant):
        if isinstance(node.value, bool):
            return "true" if node.value else "false"
        if node.value is None:
            return "null"
        if isinstance(node.value, str):
            return json.dumps(node.value, ensure_ascii=False)
        if isinstance(node.value, int):
            return str(node.value)
        raise LoiDich(ten + ": hằng không hỗ trợ")
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.BinOp):
        a = _so(node.left, ten)
        b = _so(node.right, ten)
        if isinstance(node.op, ast.FloorDiv):
            return "Math.floor((" + a + ")/(" + b + "))"
        if type(node.op) not in _BIN:
            raise LoiDich(ten + ": phép " + type(node.op).__name__)
        return "((" + a + ")" + _BIN[type(node.op)] + "(" + b + "))"
    if isinstance(node, ast.UnaryOp):
        x = _so(node.operand, ten)
        if isinstance(node.op, ast.Not):
            return "!(" + x + ")"
        if isinstance(node.op, ast.USub):
            return "(-(" + x + "))"
        raise LoiDich(ten + ": unary")
    if isinstance(node, ast.BoolOp):
        op = " && " if isinstance(node.op, ast.And) else " || "
        return "(" + op.join("(" + _so(v, ten) + ")" for v in node.values) + ")"
    if isinstance(node, ast.Compare):
        if len(node.ops) != 1 or len(node.comparators) != 1:
            raise LoiDich(ten + ": so sánh chuỗi")
        left = _so(node.left, ten)
        right = _so(node.comparators[0], ten)
        op = node.ops[0]
        bang = {
            ast.Eq: "===",
            ast.NotEq: "!==",
            ast.Lt: "<",
            ast.LtE: "<=",
            ast.Gt: ">",
            ast.GtE: ">=",
        }
        if type(op) in bang:
            return "(" + left + bang[type(op)] + right + ")"
        if isinstance(op, ast.In):
            return "(" + right + ").includes(" + left + ")"
        if isinstance(op, ast.NotIn):
            return "!(" + right + ").includes(" + left + ")"
        raise LoiDich(ten + ": compare")
    if isinstance(node, ast.List):
        return "[" + ",".join(_so(e, ten) for e in node.elts) + "]"
    if isinstance(node, ast.Tuple):
        return "[" + ",".join(_so(e, ten) for e in node.elts) + "]"
    if isinstance(node, ast.Subscript):
        goc = _so(node.value, ten)
        if isinstance(node.slice, ast.Slice):
            if node.slice.step is not None:
                raise LoiDich(ten + ": lát cắt có bước")
            lo = "0" if node.slice.lower is None else _so(node.slice.lower, ten)
            if node.slice.upper is None:
                return goc + ".slice(" + lo + ")"
            return goc + ".slice(" + lo + "," + _so(node.slice.upper, ten) + ")"
        return goc + "[" + _so(node.slice, ten) + "]"
    if isinstance(node, ast.Call):
        return _goi(node, ten)
    raise LoiDich(ten + ": biểu thức " + type(node).__name__)


def _goi(node, ten):
    if isinstance(node.func, ast.Name):
        ten_fn = node.func.id
        if ten_fn == "len" and len(node.args) == 1:
            return "(" + _so(node.args[0], ten) + ").length"
        if ten_fn == "str" and len(node.args) == 1:
            return "String(" + _so(node.args[0], ten) + ")"
        if ten_fn == "int" and len(node.args) == 1:
            return "(" + _so(node.args[0], ten) + ")"
        if ten_fn == "abs" and len(node.args) == 1:
            return "Math.abs(" + _so(node.args[0], ten) + ")"
        if ten_fn in ("min", "max") and len(node.args) == 2:
            fn = "Math.min" if ten_fn == "min" else "Math.max"
            return fn + "(" + _so(node.args[0], ten) + "," + _so(node.args[1], ten) + ")"
        if ten_fn == "ord" and len(node.args) == 1:
            return "(" + _so(node.args[0], ten) + ").charCodeAt(0)"
        if ten_fn == "chr" and len(node.args) == 1:
            return "String.fromCharCode(" + _so(node.args[0], ten) + ")"
        raise LoiDich(ten + ": hàm " + ten_fn)
    if isinstance(node.func, ast.Attribute) and node.func.attr == "find" and len(node.args) == 1:
        return "(" + _so(node.func.value, ten) + ").indexOf(" + _so(node.args[0], ten) + ")"
    raise LoiDich(ten + ": lời gọi")


def _thu_thap(than):
    ten = []

    class V(ast.NodeVisitor):
        def visit_Name(self, node):
            if isinstance(node.ctx, ast.Store) and node.id not in ten:
                ten.append(node.id)

    for cau in than:
        V().visit(cau)
    return ten


def _lenh(node, ten, dong, lv):
    pad = "  " * lv

    def them(s):
        dong.append(pad + s)

    if isinstance(node, ast.Assign):
        if len(node.targets) != 1:
            raise LoiDich(ten + ": gán nhiều")
        dich = node.targets[0]
        if isinstance(dich, ast.Tuple):
            if not isinstance(node.value, ast.Tuple) or len(node.value.elts) != len(dich.elts):
                raise LoiDich(ten + ": gán bộ")
            temps = []
            for i, el in enumerate(node.value.elts):
                tmp = "__t" + str(lv) + "_" + str(i)
                temps.append(tmp)
                them("var " + tmp + " = " + _so(el, ten) + ";")
            for name, tmp in zip(dich.elts, temps):
                them(_noi(name, ten) + " = " + tmp + ";")
            return
        them(_noi(dich, ten) + " = " + _so(node.value, ten) + ";")
        return
    if isinstance(node, ast.AugAssign):
        op = node.op
        if isinstance(op, ast.FloorDiv):
            them(_noi(node.target, ten) + " = Math.floor((" + _noi(node.target, ten) + ")/(" + _so(node.value, ten) + "));")
            return
        if type(op) not in _BIN:
            raise LoiDich(ten + ": aug")
        them(_noi(node.target, ten) + " = ((" + _noi(node.target, ten) + ")" + _BIN[type(op)] + "(" + _so(node.value, ten) + "));")
        return
    if isinstance(node, ast.If):
        them("if (" + _so(node.test, ten) + ") {")
        for c in node.body:
            _lenh(c, ten, dong, lv + 1)
        if node.orelse:
            if len(node.orelse) == 1 and isinstance(node.orelse[0], ast.If):
                # elif
                phu = []
                _lenh(node.orelse[0], ten, phu, lv)
                dong.append(pad + "} else " + phu[0].lstrip())
                dong.extend(phu[1:])
            else:
                them("} else {")
                for c in node.orelse:
                    _lenh(c, ten, dong, lv + 1)
                them("}")
        else:
            them("}")
        return
    if isinstance(node, ast.While):
        them("while (" + _so(node.test, ten) + ") {")
        for c in node.body:
            _lenh(c, ten, dong, lv + 1)
        them("}")
        return
    if isinstance(node, ast.For):
        it = node.iter
        if isinstance(it, ast.Call) and isinstance(it.func, ast.Name) and it.func.id == "range":
            if not isinstance(node.target, ast.Name):
                raise LoiDich(ten + ": for range")
            args = it.args
            if len(args) == 1:
                a, b, c = "0", _so(args[0], ten), "1"
            elif len(args) == 2:
                a, b, c = _so(args[0], ten), _so(args[1], ten), "1"
            elif len(args) == 3:
                a, b, c = _so(args[0], ten), _so(args[1], ten), _so(args[2], ten)
            else:
                raise LoiDich(ten + ": range")
            var = node.target.id
            them("for (" + var + " = " + a + "; " + var + " < (" + b + "); " + var + " = " + var + " + (" + c + ")) {")
            for cau in node.body:
                _lenh(cau, ten, dong, lv + 1)
            them("}")
            return
        if isinstance(node.target, ast.Name):
            var = node.target.id
            goc = _so(it, ten)
            them("for (__i" + str(lv) + " = 0; __i" + str(lv) + " < (" + goc + ").length; __i" + str(lv) + " = __i" + str(lv) + " + 1) {")
            them("  " + var + " = " + goc + "[__i" + str(lv) + "];")
            # __i needs hoist - handled by injecting name
            for cau in node.body:
                _lenh(cau, ten, dong, lv + 1)
            them("}")
            return
        raise LoiDich(ten + ": for")
    if isinstance(node, ast.Return):
        if node.value is None:
            them("return 0;")
        else:
            them("return " + _so(node.value, ten) + ";")
        return
    if isinstance(node, ast.Break):
        them("break;")
        return
    if isinstance(node, ast.Continue):
        them("continue;")
        return
    if isinstance(node, ast.Pass):
        return
    if isinstance(node, ast.Expr):
        if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str):
            return
        if isinstance(node.value, ast.Call) and isinstance(node.value.func, ast.Attribute):
            attr = node.value.func.attr
            if attr == "append" and len(node.value.args) == 1:
                them(_so(node.value.func.value, ten) + ".push(" + _so(node.value.args[0], ten) + ");")
                return
        raise LoiDich(ten + ": expr lệnh")
    raise LoiDich(ten + ": lệnh " + type(node).__name__)


def _noi(node, ten):
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Subscript):
        return _so(node, ten)
    raise LoiDich(ten + ": vế gán")


def _ham(src, ten):
    cay = ast.parse(textwrap.dedent(src))
    if len(cay.body) != 1 or not isinstance(cay.body[0], ast.FunctionDef):
        raise LoiDich(ten + ": cần một hàm")
    fn = cay.body[0]
    tham = [a.arg for a in fn.args.args]
    return fn, tham


def dich_js(src, ten, tra):
    fn, tham = _ham(src, ten)
    gan = _thu_thap(fn.body)
    dong = ["function(o) {"]
    for name in tham:
        if name in gan:
            dong.append("  let " + name + " = o." + name + ";")
        else:
            dong.append("  const " + name + " = o." + name + ";")
    for name in gan:
        if name not in tham:
            dong.append("  let " + name + " = 0;")
    # đếm for-each levels used as __i{lv}. Predeclare a pool.
    dong.append("  let __i2 = 0, __i3 = 0, __i4 = 0, __i5 = 0, __i6 = 0, __i7 = 0;")
    dong.append("  function __chay() {")
    than = []
    for cau in fn.body:
        _lenh(cau, ten, than, 2)
    if not any(x.strip().startswith("return") for x in than):
        raise LoiDich(ten + ": thiếu return")
    dong.extend(than)
    dong.append("  }")
    dong.append("  const __r = __chay();")
    if tra == "yn":
        dong.append('  return __r ? "YES" : "NO";')
    elif tra == "nhieu":
        dong.append('  return __r.join(" ");')
    elif tra == "dong":
        dong.append('  return __r.join("\\n");')
    elif tra == "hang":
        dong.append('  return __r.join(" ");')
    else:
        dong.append("  return String(__r);")
    dong.append("}")
    return "\n".join(dong) + "\n"


def tach_bai(src, ten, io, tra):
    fn, tham = _ham(src, ten)
    fn.decorator_list = []
    for a in fn.args.args:
        a.annotation = None
    if fn.returns is not None:
        fn.returns = None
    than_fn = ast.unparse(fn)
    doc = _doc_vao(io, tham) + "\n" + _doc_ra(tra, tham)
    return than_fn, doc, than_fn + "\n\n" + doc


def ma_hoc_sinh(src, ten, io, tra):
    return tach_bai(src, ten, io, tra)[2]


def _doc_vao(io, tham):
    so_dong = {"mot": 1, "hai": 2, "ba": 3, "bon": 4, "nam": 5, "sau": 6, "bay": 7, "tam": 8}.get(io)
    if so_dong:
        return "\n".join(tham[i] + " = int(input())" for i in range(so_dong))
    if io == "day":
        return tham[0] + " = int(input())\n" + tham[1] + " = list(map(int, input().split()))"
    if io == "dayk":
        return tham[0] + " = int(input())\n" + tham[1] + " = int(input())\n" + tham[2] + " = list(map(int, input().split()))"
    if io == "day2":
        return (
            tham[0] + " = int(input())\n"
            + tham[1] + " = list(map(int, input().split()))\n"
            + tham[2] + " = list(map(int, input().split()))"
        )
    if io == "xau":
        return tham[0] + " = input().strip()"
    if io == "xaun":
        return tham[0] + " = int(input())\n" + tham[1] + " = input().strip()"
    if io == "hai_xau":
        return tham[0] + " = input().strip()\n" + tham[1] + " = input().strip()"
    if io == "xauk":
        return tham[0] + " = input().strip()\n" + tham[1] + " = int(input())"
    if io == "luoi":
        return (
            tham[0] + " = int(input())\n"
            + tham[1] + " = int(input())\n"
            + tham[2] + " = []\n"
            + "for _ in range(" + tham[0] + "):\n"
            + "    " + tham[2] + ".append(list(map(int, input().split())))"
        )
    if io == "dong":
        return tham[0] + " = int(input())\n" + tham[1] + " = []\n" + "for _ in range(" + tham[0] + "):\n" + "    " + tham[1] + ".append(int(input()))"
    raise LoiDich("io " + io)


def _doc_ra(tra, tham):
    goi = "solve(" + ", ".join(tham) + ")"
    if tra == "yn":
        return 'ket = ' + goi + '\nprint("YES" if ket else "NO")'
    if tra == "nhieu":
        return "ket = " + goi + "\nprint(*ket)"
    if tra == "dong":
        return "ket = " + goi + "\nfor dong in ket:\n    print(dong)"
    if tra == "hang":
        return "ket = " + goi + "\nprint(*ket)"
    return "print(" + goi + ")"
