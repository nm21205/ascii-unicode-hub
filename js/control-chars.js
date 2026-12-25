/* 제어문자 가이드용 간이 도구 — 줄바꿈(CR/LF/CRLF) 변환, 보이지 않는 문자 표시, 통계 */
(function () {
  "use strict";

  /* textarea의 value는 브라우저가 개행을 LF로 정규화하므로, 실제 CRLF가 필요한 변환 결과는
     이 변수(currentText)에 보관하고 미리보기·통계·복사에 사용합니다. */
  var currentText = "";

  function hex2(n) {
    var h = n.toString(16).toUpperCase();
    return h.length < 2 ? "0" + h : h;
  }

  function visibleText(text) {
    var out = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      var code = text.charCodeAt(i);
      if (ch === "\r") {
        if (text.charAt(i + 1) === "\n") {
          out += "␍␊\n";
          i++;
        } else {
          out += "␍\n";
        }
      } else if (ch === "\n") {
        out += "␊\n";
      } else if (ch === "\t") {
        out += "⇥   ";
      } else if (ch === " ") {
        out += "·";
      } else if (code < 32 || code === 127) {
        out += "\\x" + hex2(code);
      } else {
        out += ch;
      }
    }
    return out;
  }

  function analyze(text) {
    var crlf = 0, lf = 0, cr = 0, tab = 0, space = 0, otherCtrl = 0;
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code === 13) {
        if (text.charCodeAt(i + 1) === 10) { crlf++; i++; } else { cr++; }
      } else if (code === 10) { lf++; }
      else if (code === 9) { tab++; }
      else if (code === 32) { space++; }
      else if (code < 32 || code === 127) { otherCtrl++; }
    }
    return { crlf: crlf, lf: lf, cr: cr, tab: tab, space: space, otherCtrl: otherCtrl, len: text.length };
  }

  function toTextarea(text) {
    /* textarea에는 CRLF/CR을 LF로 바꿔 표시 (브라우저가 어차피 LF로 정규화) */
    return text.replace(/\r\n?/g, "\n");
  }

  function update() {
    var preview = document.getElementById("ctrlPreview");
    var stats = document.getElementById("ctrlStats");
    if (!preview) return;
    preview.textContent = currentText ? visibleText(currentText) : "(입력한 내용이 없습니다)";
    if (!stats) return;
    var s = analyze(currentText);
    stats.innerHTML = "";
    var items = [
      ["CRLF (\\r\\n)", s.crlf],
      ["LF (\\n)", s.lf],
      ["CR (\\r)", s.cr],
      ["TAB (\\t)", s.tab],
      ["공백(스페이스)", s.space],
      ["기타 제어문자", s.otherCtrl],
      ["전체 글자 수", s.len]
    ];
    items.forEach(function (it) {
      var span = document.createElement("span");
      span.className = "gt-stat";
      span.appendChild(document.createTextNode(it[0] + " "));
      var strong = document.createElement("strong");
      strong.textContent = String(it[1]);
      span.appendChild(strong);
      stats.appendChild(span);
    });
  }

  function setText(text, msg) {
    var input = document.getElementById("ctrlInput");
    if (!input) return;
    currentText = text;
    input.value = toTextarea(text);
    update();
    if (msg) Clip.showToast(msg);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("ctrlInput");
    if (!input) return;

    input.addEventListener("input", function () {
      currentText = input.value;
      update();
    });

    var toLf = document.getElementById("ctrlToLf");
    if (toLf) toLf.addEventListener("click", function () {
      setText(currentText.replace(/\r\n|\r|\n/g, "\n"), "모든 줄바꿈을 LF(\\n)로 통일했습니다");
    });
    var toCrlf = document.getElementById("ctrlToCrlf");
    if (toCrlf) toCrlf.addEventListener("click", function () {
      setText(currentText.replace(/\r\n|\r|\n/g, "\r\n"), "모든 줄바꿈을 CRLF(\\r\\n)로 통일했습니다");
    });
    var toCr = document.getElementById("ctrlToCr");
    if (toCr) toCr.addEventListener("click", function () {
      setText(currentText.replace(/\r\n|\r|\n/g, "\r"), "모든 줄바꿈을 CR(\\r)로 통일했습니다");
    });
    var copyBtn = document.getElementById("ctrlCopy");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      Clip.copyText(currentText).then(function (ok) {
        if (ok) {
          copyBtn.classList.add("copied");
          var label = copyBtn.textContent;
          copyBtn.textContent = "복사됨 ✓";
          Clip.showToast("현재 줄바꿈 그대로 복사했습니다");
          clearTimeout(copyBtn._t);
          copyBtn._t = setTimeout(function () { copyBtn.classList.remove("copied"); copyBtn.textContent = label; }, 1500);
        }
      });
    });
    var ex1 = document.getElementById("ctrlEx1");
    if (ex1) ex1.addEventListener("click", function () {
      setText("첫 번째 줄\r\n두 번째 줄\r\n세 번째 줄", "Windows(CRLF) 예시를 넣었습니다");
    });
    var ex2 = document.getElementById("ctrlEx2");
    if (ex2) ex2.addEventListener("click", function () {
      setText("이름:\t홍길동\n\t들여쓴 줄입니다.\n끝\x1b[0m", "탭(TAB)·ESC가 섞인 예시를 넣었습니다");
    });
    var ex3 = document.getElementById("ctrlEx3");
    if (ex3) ex3.addEventListener("click", function () {
      setText("\uFEFF제목,내용\n1,첫 줄\r\n2,둘째 줄", "BOM과 CRLF가 섞인 CSV 예시를 넣었습니다");
    });
    var clearBtn = document.getElementById("ctrlClear");
    if (clearBtn) clearBtn.addEventListener("click", function () { setText("", null); input.focus(); });

    if (!currentText) setText("첫 줄\r\n둘째 줄\r\n셋째 줄", null);
  });
})();
