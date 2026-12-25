/* 공용 스크립트: 토스트, 클립보드 복사, 모바일 메뉴 */
(function () {
  "use strict";

  var toastEl = null;
  var toastTimer = null;

  function ensureToast() {
    if (toastEl) return toastEl;
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function showToast(message) {
    var el = ensureToast();
    el.textContent = message || "복사했습니다!";
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.left = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    text = String(text == null ? "" : text);
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  var COPY_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M5 15V5a2 2 0 0 1 2-2h10"></path></svg>';
  var CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"></path></svg>';

  function resetButton(btn) {
    if (!btn) return;
    btn.classList.remove("copied");
    btn.innerHTML = COPY_ICON + "<span>복사</span>";
  }

  function flashCopied(btn, label) {
    if (!btn) return;
    btn.classList.add("copied");
    btn.innerHTML = CHECK_ICON + "<span>복사됨</span>";
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(function () {
      resetButton(btn);
      if (btn._label) btn.setAttribute("aria-label", btn._label);
    }, 1500);
    showToast(label || "복사했습니다!");
  }

  /* text 를 복사하고 버튼 상태를 바꿔 주는 공용 함수 */
  function copyWithButton(text, btn, toastMessage) {
    return copyText(text).then(function (ok) {
      if (ok) {
        flashCopied(btn, toastMessage);
      } else {
        showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
      }
      return ok;
    });
  }

  /* 복사 버튼 만들기 (공통 마크업) */
  function makeCopyButton(text, ariaLabel) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.innerHTML = COPY_ICON + "<span>복사</span>";
    btn._label = ariaLabel || "복사";
    btn.setAttribute("aria-label", ariaLabel || "복사");
    btn.addEventListener("click", function () {
      copyWithButton(text, btn);
    });
    return btn;
  }

  /* 모바일 내비게이션 */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("siteNav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    var y = document.getElementById("footerYear");
    if (y) y.textContent = String(new Date().getFullYear());
  });

  window.Clip = {
    copyText: copyText,
    copyWithButton: copyWithButton,
    makeCopyButton: makeCopyButton,
    showToast: showToast,
    flashCopied: flashCopied,
    resetButton: resetButton
  };
})();
