var EMAIL = "abuse@telegram.org";
var SUBJECT = "URGENT: Death threats and doxxing - request permanent ban of @Saveh_killers_57";
var POSTS = [14156,14154,14152,14141,14139,14138,14084,14077,14072,14055,14054,14047,14020,14013,14012,13994,13993,13989,13988,13981,13980,13976,13972,13954,13940,13938,13934,13932,13928,13927,13920,13919,13918,13889,13888,13878,13877,13873,13872,13871,13870,13867,13842,13812,13760,13757,13752,13692,13669];

var BODY = [
  "Dear Telegram Moderation Team,",
  "",
  "I am reporting the public channel @Saveh_killers_57 (https://t.me/Saveh_killers_57) for serious and repeated violations of Telegram's Terms of Service.",
  "",
  "The channel:",
  "1. Publishes personal information of private individuals without their consent (doxxing) in order to intimidate them.",
  "2. Threatens these individuals with death and promotes violence against them.",
  "",
  "This puts real people, and potentially their families, at immediate risk of physical harm. Publishing someone's identity alongside death threats can directly lead to violent attacks. Every hour this content stays online increases the danger.",
  "",
  "I respectfully request that you:",
  "1. Urgently review the channel and the posts listed below.",
  "2. Remove all posts exposing personal data or containing threats.",
  "3. Permanently ban the channel.",
  "4. Take action against its administrators and any linked backup channels or bots.",
  "",
  "Violating posts:",
  "https://t.me/Saveh_killers_57/14156",
  "https://t.me/Saveh_killers_57/14154",
  "https://t.me/Saveh_killers_57/14152",
  "https://t.me/Saveh_killers_57/14141",
  "https://t.me/Saveh_killers_57/14139",
  "https://t.me/Saveh_killers_57/14138",
  "https://t.me/Saveh_killers_57/14084",
  "https://t.me/Saveh_killers_57/14077",
  "https://t.me/Saveh_killers_57/14072",
  "https://t.me/Saveh_killers_57/14055",
  "https://t.me/Saveh_killers_57/14054",
  "https://t.me/Saveh_killers_57/14047",
  "https://t.me/Saveh_killers_57/14020",
  "https://t.me/Saveh_killers_57/14013",
  "https://t.me/Saveh_killers_57/14012",
  "https://t.me/Saveh_killers_57/13994",
  "https://t.me/Saveh_killers_57/13993",
  "https://t.me/Saveh_killers_57/13989",
  "https://t.me/Saveh_killers_57/13988",
  "https://t.me/Saveh_killers_57/13981",
  "https://t.me/Saveh_killers_57/13980",
  "https://t.me/Saveh_killers_57/13976",
  "https://t.me/Saveh_killers_57/13972",
  "https://t.me/Saveh_killers_57/13954",
  "https://t.me/Saveh_killers_57/13940",
  "https://t.me/Saveh_killers_57/13938",
  "https://t.me/Saveh_killers_57/13934",
  "https://t.me/Saveh_killers_57/13932",
  "https://t.me/Saveh_killers_57/13928",
  "https://t.me/Saveh_killers_57/13927",
  "https://t.me/Saveh_killers_57/13920",
  "https://t.me/Saveh_killers_57/13919",
  "https://t.me/Saveh_killers_57/13918",
  "https://t.me/Saveh_killers_57/13889",
  "https://t.me/Saveh_killers_57/13888",
  "https://t.me/Saveh_killers_57/13878",
  "https://t.me/Saveh_killers_57/13877",
  "https://t.me/Saveh_killers_57/13873",
  "https://t.me/Saveh_killers_57/13872",
  "https://t.me/Saveh_killers_57/13871",
  "https://t.me/Saveh_killers_57/13870",
  "https://t.me/Saveh_killers_57/13867",
  "https://t.me/Saveh_killers_57/13842",
  "https://t.me/Saveh_killers_57/13812",
  "https://t.me/Saveh_killers_57/13760",
  "https://t.me/Saveh_killers_57/13757",
  "https://t.me/Saveh_killers_57/13752",
  "https://t.me/Saveh_killers_57/13692",
  "https://t.me/Saveh_killers_57/13669",
  "",
  "Thank you for your urgent attention to this matter."
].join("\n");

function showStatus(message) {
  document.getElementById("status").textContent = message;
}

function fallbackCopy() {
  var area = document.createElement("textarea");
  area.value = BODY;
  document.body.appendChild(area);
  area.select();
  var ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (e) {}
  document.body.removeChild(area);
  showStatus(ok ? "متن گزارش کپی شد." : "کپی نشد. متن را دستی کپی کنید.");
}
function copyReport() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(BODY).then(function () {
      showStatus("متن گزارش کپی شد.");
    }).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var subject = encodeURIComponent(SUBJECT);
  var body = encodeURIComponent(BODY);

  document.getElementById("report").textContent = BODY;
  document.getElementById("mail").href =
    "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  document.getElementById("gmail").href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + subject + "&body=" + body;
  document.getElementById("copy").addEventListener("click", copyReport);

  var nav = document.getElementById("posts");
  POSTS.forEach(function (n) {
    var a = document.createElement("a");
    a.href = "https://t.me/Saveh_killers_57/" + n;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = n;
    nav.appendChild(a);
  });
});