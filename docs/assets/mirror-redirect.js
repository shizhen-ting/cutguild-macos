(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (q.get("lang") === "zh") {
      document.cookie = "lang=zh; Path=/; Max-Age=31536000; SameSite=Lax";
      return;
    }
    if (q.get("lang") === "en") {
      location.replace("https://cutguild.com/en/");
      return;
    }
    var m = document.cookie.match(/(?:^|;\s*)lang=(en|zh)/);
    if (m && m[1] === "zh") return;
    if (m && m[1] === "en") {
      location.replace("https://cutguild.com/en/");
      return;
    }
    var ua = (navigator.userAgent || "").toLowerCase();
    if (/bot|crawl|spider|slurp|bing|google|yandex|baidu|facebook|twitter/.test(ua)) return;
    var lang = ((navigator.languages && navigator.languages[0]) || navigator.language || "").toLowerCase();
    var simplified = lang === "zh" || lang.indexOf("zh-hans") === 0 || lang.indexOf("zh-cn") === 0 ||
      lang.indexOf("zh-sg") === 0 || lang.indexOf("zh-my") === 0;
    if (lang && !simplified) location.replace("https://cutguild.com/en/");
  } catch (e) {}
})();
