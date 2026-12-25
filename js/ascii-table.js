/* 아스키코드 전체 표 (0~127) — 분류 필터, 검색, 클릭 복사 */
(function () {
  "use strict";

  var NAMES = {
    0: ["NUL", "널 문자"], 1: ["SOH", "헤더 시작"], 2: ["STX", "텍스트 시작"], 3: ["ETX", "텍스트 끝"],
    4: ["EOT", "전송 끝"], 5: ["ENQ", "조회"], 6: ["ACK", "확인 응답"], 7: ["BEL", "벨(경고음)"],
    8: ["BS", "백스페이스"], 9: ["HT", "가로 탭 (TAB)"], 10: ["LF", "줄바꿈 (Line Feed)"], 11: ["VT", "세로 탭"],
    12: ["FF", "폼 피드(페이지 넘김)"], 13: ["CR", "캐리지 리턴"], 14: ["SO", "시프트 아웃"], 15: ["SI", "시프트 인"],
    16: ["DLE", "데이터 링크 이스케이프"], 17: ["DC1", "장치 제어 1 (XON)"], 18: ["DC2", "장치 제어 2"], 19: ["DC3", "장치 제어 3 (XOFF)"],
    20: ["DC4", "장치 제어 4"], 21: ["NAK", "부정 응답"], 22: ["SYN", "동기"], 23: ["ETB", "전송 블록 끝"],
    24: ["CAN", "취소"], 25: ["EM", "매체 끝"], 26: ["SUB", "치환"], 27: ["ESC", "이스케이프"],
    28: ["FS", "파일 구분"], 29: ["GS", "그룹 구분"], 30: ["RS", "레코드 구분"], 31: ["US", "단위 구분"],
    32: ["SP", "공백 (Space)"],
    33: ["!", "느낌표"], 34: ['"', "큰따옴표"], 35: ["#", "샵 / 해시"], 36: ["$", "달러 표시"],
    37: ["%", "퍼센트"], 38: ["&", "앰퍼샌드 (&)"], 39: ["'", "작은따옴표"], 40: ["(", "여는 소괄호"],
    41: [")", "닫는 소괄호"], 42: ["*", "별표 (애스터리스크)"], 43: ["+", "더하기"], 44: [",", "쉼표"],
    45: ["-", "하이픈 / 마이너스"], 46: [".", "마침표"], 47: ["/", "슬래시"],
    58: [":", "콜론"], 59: [";", "세미콜론"], 60: ["<", "보다 작음 (<)"], 61: ["=", "등호"],
    62: [">", "보다 큼 (>)"], 63: ["?", "물음표"], 64: ["@", "골뱅이 (@)"],
    91: ["[", "여는 대괄호"], 92: ["\\", "역슬래시"], 93: ["]", "닫는 대괄호"], 94: ["^", "캐럿"],
    95: ["_", "밑줄 (언더스코어)"], 96: ["`", "백틱 (그레이브)"],
    123: ["{", "여는 중괄호"], 124: ["|", "세로줄 (파이프)"], 125: ["}", "닫는 중괄호"], 126: ["~", "물결표"],
    127: ["DEL", "삭제"]
  };

  var CATEGORY_LABEL = {
    ctrl: "제어문자",
    digit: "숫자",
    upper: "영문 대문자",
    lower: "영문 소문자",
    symbol: "기호·공백"
  };

  var CTRL_ESCAPE = {
    0: "\\0", 8: "\\b", 9: "\\t", 10: "\\n", 12: "\\f", 13: "\\r"
  };

  function categoryOf(code) {
    if (code < 32 || code === 127) return "ctrl";
    if (code >= 48 && code <= 57) return "digit";
    if (code >= 65 && code <= 90) return "upper";
    if (code >= 97 && code <= 122) return "lower";
    return "symbol";
  }

  function nameOf(code) {
    var c = String.fromCharCode(code);
    if (code >= 48 && code <= 57) return [c, "숫자 문자 " + c];
    if (code >= 65 && code <= 90) return [c, "대문자 " + c];
    if (code >= 97 && code <= 122) return [c, "소문자 " + c];
    return NAMES[code];
  }

  function pad(num, width) {
    var s = num.toString();
    while (s.length < width) s = "0" + s;
    return s;
  }

  function copyValueOf(code) {
    if (categoryOf(code) === "ctrl") {
      if (Object.prototype.hasOwnProperty.call(CTRL_ESCAPE, code)) return CTRL_ESCAPE[code];
      return "\\x" + code.toString(16).toUpperCase();
    }
    return String.fromCharCode(code);
  }

  function buildData() {
    var data = [];
    for (var code = 0; code <= 127; code++) {
      var cat = categoryOf(code);
      var nm = nameOf(code);
      var charText = cat === "ctrl" ? nm[0] : (code === 32 ? "SP" : String.fromCharCode(code));
      data.push({
        code: code,
        hex: code.toString(16).toUpperCase(),
        hexPad: pad(code.toString(16).toUpperCase(), 2),
        oct: "0" + code.toString(8),
        bin: pad(code.toString(2), 8),
        char: String.fromCharCode(code),
        abbr: nm[0],
        name: nm[1],
        cat: cat,
        copyValue: copyValueOf(code),
        haystack: [
          String(code), "0x" + code.toString(16), "0x" + pad(code.toString(16), 2), "u+" + pad(code.toString(16).toUpperCase(), 4),
          code.toString(8), pad(code.toString(2), 8), nm[0], nm[1] || "", String.fromCharCode(code)
        ].join(" ").toLowerCase()
      });
    }
    return data;
  }

  var DATA = buildData();
  var activeCat = "all";
  var query = "";
  var tableBody = null;
  var summaryEl = null;

  function matches(item) {
    if (activeCat !== "all" && item.cat !== activeCat) return false;
    if (!query) return true;
    return item.haystack.indexOf(query) !== -1;
  }

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function render() {
    if (!tableBody) return;
    tableBody.innerHTML = "";
    var shown = DATA.filter(matches);

    if (summaryEl) {
      summaryEl.innerHTML = "";
      var wrap = document.createElement("span");
      var strong = document.createElement("strong");
      strong.textContent = shown.length;
      wrap.appendChild(document.createTextNode("표시 중: "));
      wrap.appendChild(strong);
      wrap.appendChild(document.createTextNode("개 / 전체 128개 (0~127)"));
      summaryEl.appendChild(wrap);
      var hint = document.createElement("span");
      hint.textContent = "복사 버튼을 누르면 클립보드에 복사됩니다";
      summaryEl.appendChild(hint);
    }

    if (!shown.length) {
      var tr = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = 8;
      td.style.textAlign = "center";
      td.style.padding = "30px 14px";
      td.style.color = "#4b5f7a";
      td.textContent = "검색 조건에 맞는 아스키 코드가 없습니다. 다른 검색어나 분류를 골라 보세요.";
      tr.appendChild(td);
      tableBody.appendChild(tr);
      return;
    }

    var frag = document.createDocumentFragment();
    shown.forEach(function (item) {
      var tr = document.createElement("tr");

      tr.appendChild(el("td", "num", String(item.code)));
      tr.appendChild(el("td", "num", "0x" + item.hexPad));
      tr.appendChild(el("td", "num", item.oct));
      tr.appendChild(el("td", "bin", item.bin));

      var tdChar = document.createElement("td");
      var box = el("span", "ascii-char" + (item.cat === "ctrl" ? " ctrl" : item.code === 32 ? " space" : ""),
        item.cat === "ctrl" ? item.abbr : item.code === 32 ? "공백" : item.char);
      box.title = item.copyValue;
      tdChar.appendChild(box);
      tr.appendChild(tdChar);

      var tdName = document.createElement("td");
      if (item.cat === "ctrl") {
        tdName.textContent = item.name;
      } else {
        tdName.textContent = item.name || "공백 문자";
      }
      tr.appendChild(tdName);

      var tdCat = document.createElement("td");
      tdCat.appendChild(el("span", "cat-badge " + item.cat, CATEGORY_LABEL[item.cat]));
      tr.appendChild(tdCat);

      var tdCopy = document.createElement("td");
      var aria = item.cat === "ctrl"
        ? "제어문자 " + item.abbr + " 이스케이프 복사"
        : "'" + item.char + "' 복사";
      tdCopy.appendChild(window.Clip.makeCopyButton(item.copyValue, aria));
      tr.appendChild(tdCopy);

      frag.appendChild(tr);
    });
    tableBody.appendChild(frag);
  }

  document.addEventListener("DOMContentLoaded", function () {
    tableBody = document.getElementById("asciiTableBody");
    summaryEl = document.getElementById("tableSummary");
    if (!tableBody) return;

    var search = document.getElementById("asciiSearch");
    var pills = Array.prototype.slice.call(document.querySelectorAll(".cat-pill"));

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeCat = pill.getAttribute("data-cat");
        pills.forEach(function (p) {
          p.setAttribute("aria-pressed", p === pill ? "true" : "false");
        });
        render();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        query = search.value.trim().toLowerCase();
        render();
      });
    }

    render();
  });
})();
