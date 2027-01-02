#!/bin/bash
# Usage: show.sh body.tex   Typeset a question and put it on the board page.
set -e
here=$(cd "$(dirname "$0")" && pwd); t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
{ cat <<'T'
\documentclass[12pt]{article}
\usepackage[paperwidth=17cm,paperheight=16cm,margin=1cm]{geometry}
\usepackage{amsmath,amssymb,amsthm,xcolor,enumitem,lmodern}
\usepackage[T1]{fontenc}
\pagestyle{empty}\setlength{\parindent}{0pt}\setlength{\parskip}{8pt}
\newcommand{\R}{\mathbb R}\definecolor{acc}{HTML}{205A8C}
\newcommand{\qhead}[2]{{\color{acc}\large\bfseries #1}\hfill{\color{gray}#2}\par\vspace{2pt}{\color{acc}\hrule height 1pt}\vspace{8pt}}
\begin{document}
T
cat "$1"; echo '\end{document}'; } > "$t/q.tex"
(cd "$t" && pdflatex -interaction=nonstopmode -halt-on-error q.tex >log.txt) || { tail -20 "$t/log.txt"; exit 1; }
pdftocairo -svg "$t/q.pdf" "$t/q.svg"
pdftocairo -png -r 80 -singlefile "$t/q.pdf" "$here/preview"
python3 -I - "$t/q.svg" "$here/question.js" <<'P'
import sys,json,time,base64
b=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
open(sys.argv[2],'w').write('setQuestion(%s,%s);'%(json.dumps(str(time.time())),json.dumps(b)))
P
