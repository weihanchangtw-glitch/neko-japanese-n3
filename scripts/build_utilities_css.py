#!/usr/bin/env python3
"""
100% Offline Tailwind Utility Compiler for neko-japanese-n3.
Scans index.html and ALL js/*.js files, extracts every Tailwind utility class used,
and compiles css/utilities.css with zero external CDN dependencies.

Usage:
  python3 scripts/build_utilities_css.py          # Rebuild css/utilities.css
  python3 scripts/build_utilities_css.py --check  # Verify css/utilities.css covers 100% of used classes
"""
import argparse
import glob
import os
import re
import sys

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

COLORS = {
    "white": "#ffffff",
    "black": "#000000",
    "transparent": "transparent",
    "amber-50": "#fffbeb", "amber-100": "#fef3c7", "amber-200": "#fde68a", "amber-300": "#fcd34d",
    "amber-400": "#fbbf24", "amber-500": "#f59e0b", "amber-600": "#d97706", "amber-700": "#b45309",
    "amber-800": "#92400e", "amber-900": "#78350f", "amber-950": "#451a03",
    "emerald-50": "#ecfdf5", "emerald-100": "#d1fae5", "emerald-200": "#a7f3d0", "emerald-300": "#6ee7b7",
    "emerald-400": "#34d399", "emerald-500": "#10b981", "emerald-600": "#059669", "emerald-700": "#047857",
    "emerald-800": "#065f46", "emerald-900": "#064e3b", "emerald-950": "#022c22",
    "rose-50": "#fff1f2", "rose-100": "#ffe4e6", "rose-200": "#fecdd3", "rose-300": "#fda4af",
    "rose-400": "#fb7185", "rose-500": "#f43f5e", "rose-600": "#e11d48", "rose-700": "#be123c",
    "rose-800": "#9f1239", "rose-900": "#881337",
    "sky-50": "#f0f9ff", "sky-100": "#e0f2fe", "sky-200": "#bae6fd", "sky-300": "#7dd3fc",
    "sky-500": "#0ea5e9", "sky-600": "#0284c7", "sky-700": "#0369a1", "sky-800": "#075985", "sky-900": "#0c4a6e",
    "indigo-50": "#eef2ff", "indigo-100": "#e0e7ff", "indigo-200": "#c7d2fe", "indigo-600": "#4f46e5",
    "indigo-700": "#4338ca", "indigo-800": "#3730a3", "indigo-900": "#312e81",
    "stone-50": "#fafaf9", "stone-100": "#f5f5f4", "stone-200": "#e7e5e4", "stone-300": "#d6d3d1",
    "stone-400": "#a8a29e", "stone-500": "#78716c", "stone-600": "#57534e", "stone-700": "#44403c",
    "stone-800": "#292524", "stone-900": "#1c1917",
    "gray-50": "#f9fafb", "gray-100": "#f3f4f6", "gray-200": "#e5e7eb", "gray-600": "#4b5563", "gray-700": "#374151",
    "red-50": "#fef2f2", "red-100": "#fee2e2", "red-200": "#fecaca", "red-600": "#dc2626", "red-700": "#b91c1c",
    "orange-50": "#fff7ed", "orange-100": "#ffedd5", "orange-200": "#fed7aa", "orange-600": "#ea580c", "orange-700": "#c2410c",
    "yellow-50": "#fefce8", "yellow-100": "#fef9c3", "yellow-200": "#fef08a", "yellow-400": "#facc15", "yellow-700": "#a16207",
}

SPACING = {
    "0": "0px", "0.5": "0.125rem", "1": "0.25rem", "1.5": "0.375rem", "2": "0.5rem",
    "2.5": "0.625rem", "3": "0.75rem", "3.5": "0.875rem", "4": "1rem", "5": "1.25rem",
    "6": "1.5rem", "7": "1.75rem", "8": "2rem", "9": "2.25rem", "10": "2.5rem",
    "11": "2.75rem", "12": "3rem", "14": "3.5rem", "16": "4rem", "20": "5rem",
    "24": "6rem", "28": "7rem", "32": "8rem", "36": "9rem", "40": "10rem",
    "44": "11rem", "48": "12rem", "52": "13rem", "56": "14rem", "60": "15rem",
    "64": "16rem", "72": "18rem", "80": "20rem", "96": "24rem",
    "1/2": "50%", "1/3": "33.333333%", "2/3": "66.666667%", "full": "100%", "auto": "auto",
}

TEXT_SIZES = {
    "xs": ("0.75rem", "1rem"),
    "sm": ("0.875rem", "1.25rem"),
    "base": ("1rem", "1.5rem"),
    "lg": ("1.125rem", "1.75rem"),
    "xl": ("1.25rem", "1.75rem"),
    "2xl": ("1.5rem", "2rem"),
    "3xl": ("1.875rem", "2.25rem"),
    "4xl": ("2.25rem", "2.5rem"),
    "5xl": ("3rem", "1"),
    "6xl": ("3.75rem", "1"),
    "7xl": ("4.5rem", "1"),
    "8xl": ("6rem", "1"),
    "9xl": ("8rem", "1"),
}

MAX_W = {
    "sm": "24rem", "md": "28rem", "lg": "32rem", "xl": "36rem", "2xl": "42rem",
    "3xl": "48rem", "4xl": "56rem", "5xl": "64rem", "6xl": "72rem", "7xl": "80rem", "full": "100%",
}

FONT_W = {
    "normal": "400", "medium": "500", "semibold": "600", "bold": "700", "extrabold": "800", "black": "900",
}

ROUNDED = {
    "none": "0px", "sm": "0.125rem", "md": "0.375rem", "lg": "0.5rem",
    "xl": "0.75rem", "2xl": "1rem", "3xl": "1.5rem", "full": "9999px",
}

UTILITY_PREFIX_RE = re.compile(
    r"^((sm|md|lg|xl|hover|focus|active|group-hover|selection):)*-?"
    r"(bg|text|border|p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|w|h|min-w|min-h|max-w|max-h|"
    r"flex|inline-flex|inline-block|inline|block|grid|grid-cols|col-span|gap|space-y|space-x|"
    r"items|justify|self|place|rounded|shadow|ring|opacity|overflow|z|top|bottom|left|right|inset|"
    r"fixed|absolute|relative|sticky|static|hidden|shrink|grow|basis|cursor|select|tracking|leading|"
    r"font|underline|no-underline|line-clamp|truncate|break|object|scale|translate|rotate|transition|"
    r"duration|animate|backdrop|grayscale|brightness|antialiased|whitespace|drop-shadow|aspect|outline|sr-only)(-|$)"
)


def hex_to_rgba(hx, alpha):
    if hx == "transparent":
        return "transparent"
    hx = hx.lstrip("#")
    r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
    return f"rgba({r},{g},{b},{alpha})"


def resolve_color(tok):
    alpha = None
    if "/" in tok:
        tok, a = tok.rsplit("/", 1)
        if not a.isdigit():
            return None
        alpha = int(a) / 100.0
    if tok.startswith("[") and tok.endswith("]"):
        hx = tok[1:-1]
        if not re.match(r"^#[0-9a-fA-F]{6}$", hx):
            return None
    elif tok in COLORS:
        hx = COLORS[tok]
    else:
        return None
    return hex_to_rgba(hx, alpha) if alpha is not None else hx


def esc_sel(cls):
    out = ""
    for ch in cls:
        out += ("\\" + ch) if ch in ":/[].#%" else ch
    return "." + out


def resolve_val(v):
    if v.startswith("[") and v.endswith("]"):
        return v[1:-1]
    return SPACING.get(v)


def compile_utility(base):
    exact = {
        "hidden": "display:none",
        "block": "display:block",
        "inline": "display:inline",
        "inline-block": "display:inline-block",
        "flex": "display:flex",
        "inline-flex": "display:inline-flex",
        "grid": "display:grid",
        "flex-1": "flex:1 1 0%",
        "flex-auto": "flex:1 1 auto",
        "flex-none": "flex:none",
        "flex-col": "flex-direction:column",
        "flex-row": "flex-direction:row",
        "flex-wrap": "flex-wrap:wrap",
        "flex-nowrap": "flex-wrap:nowrap",
        "shrink-0": "flex-shrink:0",
        "grow": "flex-grow:1",
        "items-start": "align-items:flex-start",
        "items-center": "align-items:center",
        "items-end": "align-items:flex-end",
        "items-stretch": "align-items:stretch",
        "items-baseline": "align-items:baseline",
        "justify-start": "justify-content:flex-start",
        "justify-center": "justify-content:center",
        "justify-between": "justify-content:space-between",
        "justify-around": "justify-content:space-around",
        "justify-end": "justify-content:flex-end",
        "self-start": "align-self:flex-start",
        "self-center": "align-self:center",
        "self-end": "align-self:flex-end",
        "relative": "position:relative",
        "absolute": "position:absolute",
        "fixed": "position:fixed",
        "sticky": "position:sticky",
        "static": "position:static",
        "inset-0": "inset:0px",
        "inset-x-0": "left:0px;right:0px",
        "inset-x-4": "left:1rem;right:1rem",
        "inset-x-8": "left:2rem;right:2rem",
        "overflow-hidden": "overflow:hidden",
        "overflow-auto": "overflow:auto",
        "overflow-x-auto": "overflow-x:auto",
        "overflow-y-auto": "overflow-y:auto",
        "object-cover": "object-fit:cover",
        "object-contain": "object-fit:contain",
        "pointer-events-none": "pointer-events:none",
        "select-none": "user-select:none",
        "cursor-pointer": "cursor:pointer",
        "cursor-not-allowed": "cursor:not-allowed",
        "underline": "text-decoration-line:underline",
        "no-underline": "text-decoration-line:none",
        "whitespace-nowrap": "white-space:nowrap",
        "truncate": "overflow:hidden;text-overflow:ellipsis;white-space:nowrap",
        "break-words": "overflow-wrap:break-word",
        "antialiased": "-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale",
        "text-left": "text-align:left",
        "text-center": "text-align:center",
        "text-right": "text-align:right",
        "font-mono": "font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace",
        "leading-none": "line-height:1",
        "leading-tight": "line-height:1.25",
        "leading-snug": "line-height:1.375",
        "leading-normal": "line-height:1.5",
        "leading-relaxed": "line-height:1.625",
        "tracking-wide": "letter-spacing:0.025em",
        "tracking-wider": "letter-spacing:0.05em",
        "border": "border-width:1px;border-style:solid",
        "border-0": "border-width:0px",
        "border-2": "border-width:2px;border-style:solid",
        "border-t": "border-top-width:1px;border-top-style:solid",
        "border-b": "border-bottom-width:1px;border-bottom-style:solid",
        "border-l": "border-left-width:1px;border-left-style:solid",
        "border-r": "border-right-width:1px;border-right-style:solid",
        "outline-none": "outline:2px solid transparent;outline-offset:2px",
        "transition": "transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter;transition-timing-function:cubic-bezier(0.4,0,0.2,1);transition-duration:150ms",
        "shadow-sm": "box-shadow:0 1px 2px 0 rgb(0 0 0 / 0.05)",
        "shadow": "box-shadow:0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
        "shadow-md": "box-shadow:0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
        "shadow-lg": "box-shadow:0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
        "shadow-xl": "box-shadow:0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
        "drop-shadow": "filter:drop-shadow(0 1px 2px rgb(0 0 0 / 0.25))",
        "backdrop-blur-xs": "backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)",
        "backdrop-blur-sm": "backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)",
        "backdrop-blur-md": "backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)",
        "line-clamp-1": "overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1",
        "line-clamp-2": "overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2",
        "line-clamp-3": "overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3",
        "-translate-x-1/2": "transform:translateX(-50%)",
        "-translate-y-0.5": "transform:translateY(-0.125rem)",
        "-translate-y-1": "transform:translateY(-0.25rem)",
        "scale-105": "transform:scale(1.05)",
        "scale-110": "transform:scale(1.1)",
        "scale-[1.02]": "transform:scale(1.02)",
        "scale-[1.03]": "transform:scale(1.03)",
        "scale-[1.04]": "transform:scale(1.04)",
        "grayscale-[55%]": "filter:grayscale(55%)",
        "brightness-75": "filter:brightness(0.75)",
        "bg-gradient-to-t": "background-image:linear-gradient(to top, var(--tw-gradient-from,transparent), var(--tw-gradient-via,transparent), var(--tw-gradient-to,transparent))",
        "bg-gradient-to-b": "background-image:linear-gradient(to bottom, var(--tw-gradient-from,transparent), var(--tw-gradient-to,transparent))",
        "bg-gradient-to-r": "background-image:linear-gradient(to right, var(--tw-gradient-from,transparent), var(--tw-gradient-to,transparent))",
        "ring-1": "box-shadow:0 0 0 1px var(--tw-ring-color, rgba(196,77,52,0.5))",
        "ring-2": "box-shadow:0 0 0 2px var(--tw-ring-color, rgba(196,77,52,0.5))",
        "animate-pulse": "animation:twPulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
    }
    if base in exact:
        return exact[base], None

    m = re.match(r"^space-y-([0-9.]+)$", base)
    if m and m.group(1) in SPACING:
        return f"margin-top:{SPACING[m.group(1)]}", " > :not([hidden]) ~ :not([hidden])"
    m = re.match(r"^space-x-([0-9.]+)$", base)
    if m and m.group(1) in SPACING:
        return f"margin-left:{SPACING[m.group(1)]}", " > :not([hidden]) ~ :not([hidden])"

    m = re.match(r"^grid-cols-(\d+)$", base)
    if m:
        return f"grid-template-columns:repeat({m.group(1)}, minmax(0, 1fr))", None
    m = re.match(r"^col-span-(\d+)$", base)
    if m:
        return f"grid-column:span {m.group(1)} / span {m.group(1)}", None

    m = re.match(r"^gap-([0-9.]+)$", base)
    if m and m.group(1) in SPACING:
        return f"gap:{SPACING[m.group(1)]}", None
    m = re.match(r"^gap-x-([0-9.]+)$", base)
    if m and m.group(1) in SPACING:
        return f"column-gap:{SPACING[m.group(1)]}", None
    m = re.match(r"^gap-y-([0-9.]+)$", base)
    if m and m.group(1) in SPACING:
        return f"row-gap:{SPACING[m.group(1)]}", None

    m = re.match(r"^(p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr)-(.+)$", base)
    if m:
        prop, v = m.group(1), resolve_val(m.group(2))
        if v:
            mp = {
                "p": f"padding:{v}", "px": f"padding-left:{v};padding-right:{v}", "py": f"padding-top:{v};padding-bottom:{v}",
                "pt": f"padding-top:{v}", "pb": f"padding-bottom:{v}", "pl": f"padding-left:{v}", "pr": f"padding-right:{v}",
                "m": f"margin:{v}", "mx": f"margin-left:{v};margin-right:{v}", "my": f"margin-top:{v};margin-bottom:{v}",
                "mt": f"margin-top:{v}", "mb": f"margin-bottom:{v}", "ml": f"margin-left:{v}", "mr": f"margin-right:{v}",
            }
            return mp[prop], None

    m = re.match(r"^(w|h|min-w|min-h|max-h)-(.+)$", base)
    if m:
        prop, v = m.group(1), resolve_val(m.group(2))
        if v:
            cssp = {"w": "width", "h": "height", "min-w": "min-width", "min-h": "min-height", "max-h": "max-height"}[prop]
            return f"{cssp}:{v}", None
    m = re.match(r"^max-w-(.+)$", base)
    if m:
        tok = m.group(1)
        v = tok[1:-1] if tok.startswith("[") else MAX_W.get(tok)
        if v:
            return f"max-width:{v}", None

    m = re.match(r"^(top|bottom|left|right)-(.+)$", base)
    if m:
        v = resolve_val(m.group(2))
        if v:
            return f"{m.group(1)}:{v}", None
    m = re.match(r"^z-(\d+)$", base)
    if m:
        return f"z-index:{m.group(1)}", None

    m = re.match(r"^opacity-(\d+)$", base)
    if m:
        return f"opacity:{int(m.group(1))/100}", None

    m = re.match(r"^rounded-(.+)$", base)
    if m and m.group(1) in ROUNDED:
        return f"border-radius:{ROUNDED[m.group(1)]}", None

    m = re.match(r"^font-(.+)$", base)
    if m and m.group(1) in FONT_W:
        return f"font-weight:{FONT_W[m.group(1)]}", None

    m = re.match(r"^text-(.+)$", base)
    if m:
        tok = m.group(1)
        if tok in TEXT_SIZES:
            fs, lh = TEXT_SIZES[tok]
            return f"font-size:{fs};line-height:{lh}", None
        if tok.startswith("[") and tok.endswith("px]"):
            return f"font-size:{tok[1:-1]}", None
        c = resolve_color(tok)
        if c:
            return f"color:{c}", None

    m = re.match(r"^bg-(.+)$", base)
    if m:
        c = resolve_color(m.group(1))
        if c:
            return f"background-color:{c}", None
    m = re.match(r"^border-(.+)$", base)
    if m:
        c = resolve_color(m.group(1))
        if c:
            return f"border-color:{c}", None
    m = re.match(r"^ring-(.+)$", base)
    if m:
        c = resolve_color(m.group(1))
        if c:
            return f"--tw-ring-color:{c}", None
    m = re.match(r"^(from|via|to)-(.+)$", base)
    if m:
        c = resolve_color(m.group(2))
        if c:
            return f"--tw-gradient-{m.group(1)}:{c}", None

    return None, None


def get_custom_classes():
    styles_path = os.path.join(REPO_ROOT, "css", "styles.css")
    custom = {"group"}
    if os.path.isfile(styles_path):
        txt = open(styles_path, encoding="utf-8").read()
        for m in re.findall(r"\.([a-zA-Z_-][a-zA-Z0-9_-]*)", txt):
            custom.add(m)
    return custom


def extract_used_tokens():
    files = [os.path.join(REPO_ROOT, "index.html")] + sorted(glob.glob(os.path.join(REPO_ROOT, "js", "*.js")))
    tokens = set()
    for path in files:
        if not os.path.isfile(path):
            continue
        txt = open(path, encoding="utf-8").read()
        # 1. Static class="..." (also split around ${...} so classes before/after interpolation are captured!)
        for m in re.findall(r'class="([^"]+)"', txt):
            cleaned = re.sub(r"\$\{[^}]*\}", " ", m)
            for t in cleaned.split():
                if UTILITY_PREFIX_RE.match(t):
                    tokens.add(t)
        # 2. Dynamic quoted strings containing utility tokens (e.g. ternaries, classList.add)
        for m in re.findall(r'["`]([^"`\n]{2,220})["`]', txt):
            if any(k in m for k in ("bg-", "text-", "border-", "p-", "px-", "py-", "grid-", "flex", "rounded-", "hover:", "sm:", "md:", "lg:", "ring-", "opacity-", "gap-", "space-y-")):
                cleaned = re.sub(r"\$\{[^}]*\}", " ", m)
                for t in cleaned.split():
                    if not any(bad in t for bad in ("<", ">", ";", "(", ")", "?", "=", ",", "'", '"')) and UTILITY_PREFIX_RE.match(t):
                        tokens.add(t)
    return tokens


def compile_css():
    custom = get_custom_classes()
    tokens = extract_used_tokens()
    base_rules, sm_rules, md_rules, lg_rules = [], [], [], []
    unresolved = []

    for tok in sorted(tokens):
        if tok in custom:
            continue
        bp = None
        pseudo = None
        rest = tok
        if rest.startswith(("sm:", "md:", "lg:")):
            bp, rest = rest.split(":", 1)
        if rest.startswith("hover:"):
            pseudo, rest = "hover", rest[6:]
        elif rest.startswith("focus:"):
            pseudo, rest = "focus", rest[6:]
        elif rest.startswith("group-hover:"):
            pseudo, rest = "group-hover", rest[12:]
        elif rest.startswith("selection:"):
            pseudo, rest = "selection", rest[10:]

        decl, child = compile_utility(rest)
        if not decl:
            unresolved.append(tok)
            continue

        sel = esc_sel(tok)
        if child:
            sel = sel + child
        if pseudo == "hover":
            sel = sel + ":hover"
        elif pseudo == "focus":
            sel = sel + ":focus"
        elif pseudo == "group-hover":
            sel = ".group:hover " + sel
        elif pseudo == "selection":
            sel = sel + " ::selection"

        rule = f"{sel}{{{decl}}}"
        if bp == "sm":
            sm_rules.append(rule)
        elif bp == "md":
            md_rules.append(rule)
        elif bp == "lg":
            lg_rules.append(rule)
        else:
            base_rules.append(rule)

    # Ensure .hidden is last in base_rules so it beats .flex/.grid/.inline-flex while sm:inline-flex still overrides it
    hidden_rule = ".hidden{display:none}"
    if hidden_rule in base_rules:
        base_rules.remove(hidden_rule)
    base_rules.append(hidden_rule)

    preflight = (
        "/* 100% Offline Compiled Utility Stylesheet for neko-japanese-n3 (Zero external CDN!) */\n"
        "/* Auto-generated by scripts/build_utilities_css.py — run it whenever adding new Tailwind classes! */\n"
        "*,::before,::after{box-sizing:border-box;border:0 solid #e5e7eb}\n"
        "html{line-height:1.5;-webkit-text-size-adjust:100%}\n"
        "body{margin:0;line-height:inherit}\n"
        "h1,h2,h3,h4,p,figure{margin:0}\n"
        "button,input,textarea{font-family:inherit;font-size:100%;color:inherit;margin:0;padding:0}\n"
        "button{background:transparent;cursor:pointer}\n"
        "button:disabled{cursor:not-allowed}\n"
        "img,svg,canvas{display:block;max-width:100%}\n"
        "a{color:inherit;text-decoration:inherit}\n"
        "@keyframes twPulse{0%,100%{opacity:1}50%{opacity:.5}}\n"
        ".grayscale-\\[55\\%\\].brightness-75{filter:grayscale(55%) brightness(0.75)}\n"
    )

    css_out = preflight + "\n".join(base_rules)
    css_out += "\n@media (min-width:640px){\n" + "\n".join(sm_rules) + "\n}\n"
    css_out += "@media (min-width:768px){\n" + "\n".join(md_rules) + "\n}\n"
    css_out += "@media (min-width:1024px){\n" + "\n".join(lg_rules) + "\n}\n"

    return css_out, {
        "total_tokens": len(tokens),
        "base": len(base_rules),
        "sm": len(sm_rules),
        "md": len(md_rules),
        "lg": len(lg_rules),
        "unresolved": unresolved,
    }


def check_existing_css():
    """Verify every used utility class exists in css/utilities.css or css/styles.css."""
    util_path = os.path.join(REPO_ROOT, "css", "utilities.css")
    styles_path = os.path.join(REPO_ROOT, "css", "styles.css")
    css_blob = ""
    if os.path.isfile(util_path):
        css_blob += open(util_path, encoding="utf-8").read() + "\n"
    if os.path.isfile(styles_path):
        css_blob += open(styles_path, encoding="utf-8").read() + "\n"

    custom = get_custom_classes()
    tokens = extract_used_tokens()
    missing = []
    for tok in sorted(tokens):
        if tok in custom:
            continue
        sel = esc_sel(tok)
        if (sel + "{") not in css_blob and (sel + ":") not in css_blob and (sel + " ") not in css_blob:
            missing.append(tok)
    return len(tokens), missing


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="Only verify CSS coverage without writing")
    args = parser.parse_args()

    if args.check:
        total, missing = check_existing_css()
        if missing:
            print(f"❌ Missing {len(missing)} CSS utility classes (out of {total} used): {missing}")
            print("💡 Run: python3 scripts/build_utilities_css.py")
            sys.exit(1)
        print(f"✅ All {total} utility classes are covered in css/utilities.css + css/styles.css")
        sys.exit(0)

    css_out, stats = compile_css()
    out_path = os.path.join(REPO_ROOT, "css", "utilities.css")
    open(out_path, "w", encoding="utf-8").write(css_out)
    print(
        f"✅ Rebuilt css/utilities.css ({len(css_out)/1024:.1f} KB): "
        f"base={stats['base']}, sm={stats['sm']}, md={stats['md']}, lg={stats['lg']}, "
        f"unresolved={len(stats['unresolved'])}"
    )
    if stats["unresolved"]:
        print("⚠️ Unresolved utility tokens:", stats["unresolved"])
        sys.exit(1)


if __name__ == "__main__":
    main()
