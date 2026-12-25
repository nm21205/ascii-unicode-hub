/* 홈 '급할 때 바로 복사' 스트립 — 공백문자·기호 원클릭 복사 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quick-chip[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-copy");
        var name = btn.getAttribute("data-name") || value;
        Clip.copyText(value).then(function (ok) {
          if (ok) {
            btn.classList.add("copied");
            Clip.showToast(name + " 복사 완료!");
            clearTimeout(btn._copyTimer);
            btn._copyTimer = setTimeout(function () { btn.classList.remove("copied"); }, 1300);
          } else {
            Clip.showToast("복사에 실패했습니다. 직접 선택해 복사해 주세요.");
          }
        });
      });
    });
  });
})();
