(function () {
  var BASE = "https://heywillevans.github.io/emas-landing-test/ghl-embed.html";
  var mount = document.getElementById("emas-lp-root");
  if (!mount) {
    mount = document.createElement("div");
    mount.id = "emas-lp-root";
    document.currentScript.parentNode.insertBefore(mount, document.currentScript);
  }
  fetch(BASE + "?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.text(); })
    .then(function (html) {
      var tpl = document.createElement("template");
      tpl.innerHTML = html;
      var scripts = tpl.content.querySelectorAll("script");
      var scriptTexts = [];
      for (var i = 0; i < scripts.length; i++) {
        scriptTexts.push(scripts[i].textContent || "");
        scripts[i].parentNode.removeChild(scripts[i]);
      }
      mount.innerHTML = "";
      mount.appendChild(tpl.content);
      for (var j = 0; j < scriptTexts.length; j++) {
        var s = document.createElement("script");
        s.textContent = scriptTexts[j];
        mount.appendChild(s);
      }
    })
    .catch(function (err) {
      console.error("EMAS embed load error:", err);
    });
})();
