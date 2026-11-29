// 산타 모드 켜기·끄기 (26.11.29). 기본은 켜짐이고, 끄면 이 휴대폰에서는 원래 화면으로 보입니다.
// 저장 키 xmMode, 인사 확인 키 xmIntro. 할로윈 모드(hwMode·hwIntro) 때 끈 사람도 산타 모드를 처음부터 봅니다.
(function () {
  var KEY = "xmMode";
  var on = true;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) {}
  var link = document.getElementById("theme-css");
  var base = link ? link.getAttribute("data-base") : null;
  var dark = link ? link.getAttribute("data-xm") : null;
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function apply(state) {
    on = state;
    document.documentElement.classList.toggle("xm", on);
    if (link && base && dark) link.setAttribute("href", on ? dark : base);
    document.querySelectorAll(".xm-toggle").forEach(function (b) {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.querySelector(".xm-label").textContent = on ? "산타 모드" : "기본 화면";
    });
    var snow = document.querySelector(".xm-snow");
    if (snow) snow.hidden = !on;
  }
  apply(on);
  var HAT = '<svg class="xm-hat" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17C5 9 9 4.5 15 4.5c2 0 4 .8 5 2.5-3 0-4.5 3-4.5 10z" fill="#d91e2e"/><rect x="2.5" y="15.5" width="19" height="4.5" rx="2.2" fill="#f5f8ff"/><circle cx="20.5" cy="7" r="2.6" fill="#f5f8ff"/></svg>';
  document.addEventListener("DOMContentLoaded", function () {
    // 켜기·끄기 단추
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "xm-toggle xm-fab";
    btn.innerHTML = HAT + '<span class="xm-label"></span>';
    btn.addEventListener("click", function () { save(KEY, on ? "off" : "on"); apply(!on); });
    document.body.appendChild(btn);
    // 눈 내림: 눈송이 18개, 크기·속도·지연·흔들림이 모두 다릅니다
    var snow = document.createElement("div"); snow.className = "xm-snow"; snow.setAttribute("aria-hidden", "true");
    var sizes = [2, 3, 4, 2.5, 3.5];
    for (var i = 0; i < 18; i++) {
      var f = document.createElement("i");
      f.style.setProperty("--l", ((i * 53 + 11) % 96 + 2) + "%");
      f.style.setProperty("--s", sizes[i % 5] + "px");
      f.style.setProperty("--t", (14 + (i * 7) % 11) + "s");
      f.style.setProperty("--d", "-" + ((i * 5) % 17) + "s");
      f.style.setProperty("--o", (0.5 + ((i * 13) % 4) * 0.1).toFixed(1));
      f.style.setProperty("--w", ((i % 2 ? 1 : -1) * (12 + (i * 5) % 22)) + "px");
      snow.appendChild(f);
    }
    document.body.appendChild(snow);
    apply(on);
    // 처음 한 번 인사
    var seen = null;
    try { seen = localStorage.getItem("xmIntro"); } catch (e) {}
    if (on && !seen && document.querySelector(".hero2")) {
      var d = document.createElement("div"); d.className = "xm-intro"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "산타 모드 안내");
      d.innerHTML = '<div class="xm-intro-card"><div class="tree"></div><h2>Merry Christmas</h2><p>정보방도 테슬라 산타 모드처럼 꾸며 봤습니다. 오른쪽 아래 산타 모자 단추로 언제든 원래 화면으로 바꿀 수 있습니다.</p><button type="button" data-k="on">산타 모드로 보기</button><button type="button" data-k="off">기본 화면으로 보기</button></div>';
      d.addEventListener("click", function (e) {
        var k = e.target && e.target.getAttribute && e.target.getAttribute("data-k");
        if (!k && e.target !== d) return;
        save("xmIntro", "1");
        if (k === "off") { save(KEY, "off"); apply(false); }
        d.remove();
      });
      document.body.appendChild(d);
    }
    // 카드가 화면에 들어오면 금빛으로 한 번 반짝
    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting && on) { e.target.classList.add("xm-twinkle"); io.unobserve(e.target); } });
      }, { threshold: .6 });
      document.querySelectorAll(".info-card, .svc, .food-lists a, .h2row").forEach(function (el) { io.observe(el); });
    }
  });
})();
