/* 글자수 세기 · 바이트(Byte) 계산기 — 실시간 집계, UTF-8 / EUC-KR(CP949) 바이트, 문자별 내역 */
(function () {
  "use strict";

  var SAMPLES = {
    cover: "저는 맡은 일을 끝까지 해내는 사람입니다.\n문제가 생기면 원인을 먼저 찾고, 해결책을 하나씩 확인합니다.",
    sms: "안녕하세요! 오늘 오후 3시에 약속 장소로 오시면 됩니다. 주차는 건물 뒤편을 이용해 주세요.",
    blog: "오늘은 유니코드와 UTF-8의 차이를 정리해 봅니다.\n한글 한 글자는 UTF-8에서 3바이트, EUC-KR에서는 2바이트를 차지합니다.",
    emoji: "가나다😀 Hello, World! 123",
    notice: "📢 12월 21일(월) 오후 7시 서비스 점검이 있습니다.\n점검 중에는 일부 기능을 이용하실 수 없습니다."
  };

  var MAX_BREAK_ROWS = 60;
  var encoder = new TextEncoder();
  var cp949Map = null;

  /* EUC-KR(CP949)로 표현 가능한 2바이트 문자 집합을 브라우저 TextDecoder로 한 번에 만든다. */
  function getCp949Map() {
    if (cp949Map) return cp949Map;
    cp949Map = Object.create(null);
    var decoder;
    try {
      decoder = new TextDecoder("euc-kr");
    } catch (e) {
      return cp949Map;
    }
    var codes = [];
    for (var lead = 0x81; lead <= 0xfe; lead++) {
      for (var trail = 0x41; trail <= 0xfe; trail++) {
        if (trail >= 0x5b && trail <= 0x60) continue;
        codes.push(lead, trail, 0x0a);
      }
    }
    var bytes = new Uint8Array(codes);
    var text = decoder.decode(bytes);
    var parts = text.split("\n");
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p.length === 1 && p !== "\uFFFD") cp949Map[p] = 2;
    }
    return cp949Map;
  }

  function euckrBytes(ch, cp) {
    if (cp <= 0x7f) return 1;
    var map = getCp949Map();
    return map[ch] ? 2 : 0; /* 0 = 표현 불가 */
  }

  function pad4(cp) {
    var h = cp.toString(16).toUpperCase();
    while (h.length < 4) h = "0" + h;
    return "U+" + h;
  }

  function hexBytes(bytes) {
    var out = [];
    for (var i = 0; i < bytes.length; i++) {
      out.push((bytes[i] < 16 ? "0" : "") + bytes[i].toString(16).toUpperCase());
    }
    return out.join(" ");
  }

  function fmtInt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function fmtManuscript(n) {
    if (!n) return "0";
    var v = Math.round(n / 2) / 100; /* 200자 원고지 기준, 소수 둘째 자리 반올림 */
    var s = v.toFixed(2);
    if (s.indexOf(".") !== -1) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s;
  }

  function displayGlyph(ch, cp) {
    if (cp === 0x20) return "␣";
    if (cp === 0x0a) return "↵";
    if (cp === 0x0d) return "␍";
    if (cp === 0x09) return "⇥";
    if (cp < 0x20 || cp === 0x7f) return "U+" + cp.toString(16).toUpperCase().padStart(4, "0");
    return ch;
  }

  function describeChar(cp) {
    if (cp === 0x0a) return "줄바꿈 (LF)";
    if (cp === 0x0d) return "캐리지 리턴 (CR)";
    if (cp === 0x09) return "탭 (TAB)";
    if (cp === 0x20) return "공백 (스페이스)";
    if (cp <= 0x7f) return "ASCII 문자 (1바이트)";
    if (cp >= 0xac00 && cp <= 0xd7a3) return "한글 음절";
    if (cp >= 0x3131 && cp <= 0x318e) return "한글 자모";
    if (cp > 0xffff) return "보충 평면 문자 (이모지·기호)";
    return "기타 문자";
  }

  function setValue(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("ccInput");
    if (!input) return;

    var btnCopy = document.getElementById("ccCopy");
    var btnSpaces = document.getElementById("ccRemoveSpaces");
    var btnNewlines = document.getElementById("ccRemoveNewlines");
    var btnClear = document.getElementById("ccClear");
    var breakBody = document.getElementById("ccBreakBody");
    var breakNote = document.getElementById("ccBreakNote");
    var euckrSub = document.getElementById("ccEuckrSub");

    function updateBreakdown(text) {
      if (!breakBody) return;
      breakBody.innerHTML = "";
      var chars = Array.from(text);
      if (!chars.length) {
        var trEmpty = document.createElement("tr");
        var tdEmpty = document.createElement("td");
        tdEmpty.colSpan = 5;
        tdEmpty.className = "empty-note";
        tdEmpty.style.textAlign = "center";
        tdEmpty.textContent = "텍스트를 입력하면 문자별 바이트 내역이 여기에 표시됩니다.";
        trEmpty.appendChild(tdEmpty);
        breakBody.appendChild(trEmpty);
        if (breakNote) breakNote.textContent = "";
        return;
      }

      var seen = Object.create(null);
      var unique = [];
      for (var i = 0; i < chars.length; i++) {
        var ch = chars[i];
        if (!seen[ch]) {
          seen[ch] = true;
          unique.push(ch);
        }
      }
      var shown = unique.slice(0, MAX_BREAK_ROWS);
      for (var j = 0; j < shown.length; j++) {
        var c = shown[j];
        var cp = c.codePointAt(0);
        var u8 = encoder.encode(c);
        var eb = euckrBytes(c, cp);

        var tr = document.createElement("tr");

        var tdGlyph = document.createElement("td");
        tdGlyph.className = "cc-glyph-cell";
        tdGlyph.textContent = displayGlyph(c, cp);
        tr.appendChild(tdGlyph);

        var tdCode = document.createElement("td");
        tdCode.className = "mono";
        tdCode.textContent = pad4(cp);
        tr.appendChild(tdCode);

        var tdUtf8 = document.createElement("td");
        tdUtf8.textContent = u8.length + "바이트";
        var hex = document.createElement("span");
        hex.className = "hex-bytes";
        hex.textContent = hexBytes(u8);
        tdUtf8.appendChild(hex);
        tr.appendChild(tdUtf8);

        var tdEuckr = document.createElement("td");
        if (eb === 0) {
          tdEuckr.className = "unrep";
          tdEuckr.textContent = "표현 불가";
        } else {
          tdEuckr.textContent = eb + "바이트";
        }
        tr.appendChild(tdEuckr);

        var tdDesc = document.createElement("td");
        tdDesc.textContent = describeChar(cp);
        tr.appendChild(tdDesc);

        breakBody.appendChild(tr);
      }
      if (breakNote) {
        breakNote.textContent = unique.length > MAX_BREAK_ROWS
          ? "입력한 문자 중 앞의 " + MAX_BREAK_ROWS + "개 고유 문자만 표시합니다 (전체 " + unique.length + "개 고유 문자)."
          : "입력한 텍스트에 나온 고유 문자 " + unique.length + "개를 순서대로 표시합니다.";
      }
    }

    function update() {
      var text = input.value;
      var chars = Array.from(text);
      var withSpaces = chars.length;
      var noSpaces = Array.from(text.replace(/\s/g, "")).length;
      var trimmed = text.trim();
      var words = trimmed ? trimmed.split(/\s+/).length : 0;
      var lines = text === "" ? 0 : text.split(/\r\n|\r|\n/).length;
      var utf8Len = encoder.encode(text).length;

      var euckrLen = 0;
      var unrep = [];
      var unrepSeen = Object.create(null);
      for (var i = 0; i < chars.length; i++) {
        var c = chars[i];
        var cp = c.codePointAt(0);
        var b = euckrBytes(c, cp);
        if (b === 0) {
          if (!unrepSeen[c]) {
            unrepSeen[c] = true;
            unrep.push(c);
          }
        } else {
          euckrLen += b;
        }
      }

      setValue("ccWithSpaces", fmtInt(withSpaces) + "자");
      setValue("ccNoSpaces", fmtInt(noSpaces) + "자");
      setValue("ccWords", fmtInt(words) + "단어");
      setValue("ccLines", fmtInt(lines) + "줄");
      setValue("ccManuscript", fmtManuscript(noSpaces) + "매");
      setValue("ccUtf8", fmtInt(utf8Len) + "바이트");
      setValue("ccEuckr", fmtInt(euckrLen) + "바이트");
      if (euckrSub) {
        if (unrep.length) {
          euckrSub.classList.add("warn");
          euckrSub.textContent = "표현 불가 " + unrep.length + "종 (" + unrep.join(" ") + ")은 합계에서 제외";
        } else {
          euckrSub.classList.remove("warn");
          euckrSub.textContent = "한글 2 · 영문/숫자 1바이트";
        }
      }
      updateBreakdown(text);
    }

    input.addEventListener("input", update);

    document.querySelectorAll(".cc-sample").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-sample");
        if (!SAMPLES[key]) return;
        input.value = SAMPLES[key];
        input.focus();
        update();
      });
    });

    if (btnCopy) {
      btnCopy.addEventListener("click", function () {
        if (!input.value) {
          Clip.showToast("복사할 내용이 없습니다.");
          return;
        }
        Clip.copyWithButton(input.value, btnCopy, "입력한 텍스트를 복사했습니다!");
      });
    }
    if (btnSpaces) {
      btnSpaces.addEventListener("click", function () {
        input.value = input.value.replace(/\s+/g, "");
        input.focus();
        update();
        Clip.showToast("공백을 모두 제거했습니다.");
      });
    }
    if (btnNewlines) {
      btnNewlines.addEventListener("click", function () {
        input.value = input.value.replace(/[\r\n]+/g, "");
        input.focus();
        update();
        Clip.showToast("줄바꿈을 제거해 한 줄로 만들었습니다.");
      });
    }
    if (btnClear) {
      btnClear.addEventListener("click", function () {
        input.value = "";
        input.focus();
        update();
      });
    }

    update();
  });
})();
