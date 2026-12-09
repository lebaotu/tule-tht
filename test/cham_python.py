#!/usr/bin/env python3
"""Chạy đáp án Python của mọi bài trên mọi ví dụ và mọi test."""
import io
import json
import sys


def chuan(s):
    text = str(s).replace("\r\n", "\n").replace("\r", "\n")
    return "\n".join(line.rstrip() for line in text.split("\n")).strip()


def main():
    path = sys.argv[1]
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    fail = 0
    shown = 0
    total = 0
    for item in data:
        code = item["python"]
        for t in item["tests"]:
            total += 1
            stdin = t["input"] if str(t["input"]).endswith("\n") else str(t["input"]) + "\n"
            buf = io.StringIO()
            old_in, old_out = sys.stdin, sys.stdout
            sys.stdin = io.StringIO(stdin)
            sys.stdout = buf
            err = None
            try:
                exec(code, {"__name__": "__main__"})
            except Exception as e:
                err = repr(e)
            finally:
                sys.stdin, sys.stdout = old_in, old_out
            got = chuan(buf.getvalue())
            expect = chuan(t["output"])
            if err or got != expect:
                fail += 1
                if shown < 25:
                    shown += 1
                    print(item["id"])
                    print("  loi:", err or (got[:160] + " != " + expect[:160]))
    print("bai", len(data), "test", total, "fail", fail)
    return 1 if fail else 0


if __name__ == "__main__":
    sys.exit(main())
