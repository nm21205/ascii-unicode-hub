/* URL 인코딩 · 디코딩 변환기 — encodeURIComponent / encodeURI / 디코딩 / 폼 디코딩 + 문자별 내역 */
(function () {
  "use strict";

  var MODE_NOTES = {
    component: "encodeURIComponent 방식: 검색어·경로 조각처럼 값 하나를 인코딩할 때 씁니다. 공백은 %20, 한글은 %EA%B0%80처럼 바이트마다 바뀌고, / ? & = # 같은 구분자도 인코딩됩니다.",
    uri: "encodeURI 방식: https:// 같은 전체 주소를 통째로 인코딩할 때 씁니다. : / ? # [ ] @ ! $ & ' ( ) * + , ; = 구분자는 그대로 두고 한글·공백만 바꿉니다.",
    decode: "퍼센트 인코딩(%ED%95%9C%EA%B8%80)을 원래 문자로 되돌립니다. decodeURIComponent 기준이며 + 기호는 그대로 둡니다.",
    decodeForm: "application/x-www-form-urlencoded 방식: 검색 폼에서 온 + 기호를 공백으로 바꾼 뒤 해독합니다. (예: a+b%3Dc → a b=c)"
  };

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }
  function bytesHex(str) {
    if (typeof TextEncoder === "undefined") return "";
    var bytes = new TextEncoder().encode(str);
    var out = [];
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16).toUpperCase();
      if (h.length < 2) h = "0" + h;
      out.push(h);
    }
    return out.join(" ");
  }
  function flash(btn, message) {
    var original = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", original);
    btn.classList.add("copied");
    btn.textContent = "복사됨 ✓";
    Clip.showToast(message || "복사했습니다!");
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      btn.classList.remove("copied");
      btn.textContent = original;
    }, 1500);
  }

  function safeDecode(raw, formMode) {
    var s = formMode ? raw.replace(/\+/g, " ") : raw;
    try {
      return { text: decodeURIComponent(s), warn: null };
    } catch (e1) {
      var fixed = s.replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
      if (fixed !== s) {
        try {
          return { text: decodeURIComponent(fixed), warn: "잘못된 % 표기(예: %G1, '%A')를 '%25'로 바꿔 최대한 해독했습니다." };
        } catch (e2) { /* 아래로 */ }
      }
      return { text: raw, warn: "퍼센트 인코딩이 올바르지 않아 해독할 수 없습니다. % 뒤에 16진수 2자리(0-9, A-F)가 오는지 확인하세요." };
    }
  }

  var mode = "component";

  function update() {
    var inputEl = document.getElementById("urlInput");
    var outEl = document.getElementById("urlOutput");
    var noteEl = document.getElementById("urlNote");
    var breakBody = document.getElementById("urlBreakBody");
    if (!inputEl || !outEl) return;

    var raw = inputEl.value;
    var out = "";
    var noteType = "";
    var noteText = MODE_NOTES[mode];
    var plainForBreakdown = "";

    if (mode === "component") {
      try { out = encodeURIComponent(raw); } catch (e) { out = raw; }
      plainForBreakdown = raw;
    } else if (mode === "uri") {
      try { out = encodeURI(raw); } catch (e) { out = raw; }
      plainForBreakdown = raw;
    } else {
      var r = safeDecode(raw, mode === "decodeForm");
      out = r.text;
      if (r.warn) { noteType = "error"; noteText = r.warn; }
      plainForBreakdown = out;
    }

    outEl.value = out;
    if (noteEl) {
      noteEl.textContent = noteText;
      noteEl.className = "msg-note" + (noteType ? " " + noteType : "");
      noteEl.hidden = !noteText;
    }

    /* 문자별 인코딩 내역 */
    if (breakBody) {
      breakBody.innerHTML = "";
      var chars = Array.from ? Array.from(plainForBreakdown || "") : (plainForBreakdown || "").split("");
      if (!chars.length) {
        var emptyTr = document.createElement("tr");
        var emptyTd = document.createElement("td");
        emptyTd.colSpan = 4;
        emptyTd.style.color = "var(--muted)";
        emptyTd.textContent = "문자열을 입력하면 문자별 유니코드·UTF-8 바이트·퍼센트 인코딩 내역이 표시됩니다.";
        emptyTr.appendChild(emptyTd);
        breakBody.appendChild(emptyTr);
      } else {
        chars.slice(0, 80).forEach(function (ch) {
          var cp = ch.codePointAt(0);
          var tr = document.createElement("tr");
          var shown = ch === " " ? "␣ (공백)" : ch === "\n" ? "↵ (줄바꿈)" : ch === "\t" ? "⇥ (탭)" : ch;
          var enc = "";
          try { enc = encodeURIComponent(ch); } catch (e) { enc = ch; }
          [shown, pad4(cp), bytesHex(ch), enc].forEach(function (txt, idx) {
            var td = document.createElement("td");
            td.className = "mono";
            if (idx === 0) td.className = "mono";
            td.textContent = txt;
            tr.appendChild(td);
          });
          breakBody.appendChild(tr);
        });
        if (chars.length > 80) {
          var moreTr = document.createElement("tr");
          var moreTd = document.createElement("td");
          moreTd.colSpan = 4;
          moreTd.style.color = "var(--muted)";
          moreTd.textContent = "처음 80자만 표시했습니다. (전체 " + chars.length + "자)";
          moreTr.appendChild(moreTd);
          breakBody.appendChild(moreTr);
        }
      }
    }
  }

  function setMode(next) {
    mode = next;
    document.querySelectorAll("[data-mode]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
    });
    update();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var inputEl = document.getElementById("urlInput");
    if (!inputEl) return;

    document.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () { setMode(btn.getAttribute("data-mode")); });
    });

    inputEl.addEventListener("input", update);

    var copyBtn = document.getElementById("urlCopyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var outEl = document.getElementById("urlOutput");
        Clip.copyText(outEl.value).then(function (ok) {
          if (ok) flash(copyBtn, "변환 결과를 복사했습니다");
          else Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
        });
      });
    }

    var swapBtn = document.getElementById("urlSwapBtn");
    if (swapBtn) {
      swapBtn.addEventListener("click", function () {
        var outEl = document.getElementById("urlOutput");
        inputEl.value = outEl.value;
        setMode(mode === "component" || mode === "uri" ? "decode" : "component");
      });
    }

    var clearBtn = document.getElementById("urlClearBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () { inputEl.value = ""; update(); inputEl.focus(); });
    }

    document.querySelectorAll(".url-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        inputEl.value = chip.getAttribute("data-text") || chip.textContent;
        var m = chip.getAttribute("data-mode");
        if (m) setMode(m); else update();
        inputEl.focus();
      });
    });

    document.querySelectorAll(".copy-cell[data-copy]").forEach(function (cell) {
      cell.addEventListener("click", function () {
        Clip.copyText(cell.getAttribute("data-copy")).then(function (ok) {
          if (ok) {
            cell.classList.add("copied");
            Clip.showToast("복사했습니다: " + cell.getAttribute("data-copy"));
            clearTimeout(cell._copyTimer);
            cell._copyTimer = setTimeout(function () { cell.classList.remove("copied"); }, 1200);
          }
        });
      });
    });

    update();
  });
})();
