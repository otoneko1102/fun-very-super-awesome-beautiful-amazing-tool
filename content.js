(async () => {
  if (
    location.href !== "https://takegawalab.sakura.ne.jp/pq/learning.html" &&
    location.href !== "https://takegawalab.sakura.ne.jp/pq/practice.html"
  ) return;

  const res = await fetch("https://takegawalab.sakura.ne.jp/pq/prob/____.html");
  const html = await res.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  const results = {};
  const anchors = doc.querySelectorAll("a[name]");

  anchors.forEach((anchor) => {
    const name = anchor.getAttribute("name");
    const expl = anchor.querySelector("div.expl");
    if (!expl) return;

    const raw_html = expl.innerHTML;
    const split = raw_html.split(/<span class="ans">/);
    if (split.length < 2) return;

    const q_html = split[0].trim();
    const a_html = split[1].trim();

    const tmp = document.createElement("div");
    tmp.innerHTML = q_html;
    const q = tmp.textContent.trim().replace(/\s+/g, " ");

    tmp.innerHTML = a_html;
    const a = tmp.textContent.trim().replace(/^正解:\s*/, "");

    results[name] = { q, a };
  });

  console.log(results);

  const observer = new MutationObserver(() => {
    const q = document.getElementById("problem");
    if (q && !q.innerHTML.includes("＊答えは")) {
      setTimeout(() => {
        getAns(q, results);
      }, 1000);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();

function getAns(q, results) {
  setTimeout(() => {
    const title = document.getElementById("title");
    if (!title) return;

    const number = title.textContent?.split("/")[2];
    if (!number) return;

    const result = results[number];
    if (!result) return;

    console.log("問題番号: " + number);
    console.log("正解: " + result.a);

    q.style.fontSize = "14px";
    q.innerHTML = `
      ${q.innerHTML}
      <br>
      <br>
      ＊答えは 「${result.a}」 です。
    `;

    let clicked = false;

    document.querySelectorAll("div.choice").forEach((choiceDiv) => {
      const spans = choiceDiv.querySelectorAll("span.choice");
      if (spans.length >= 2) {
        const text = spans[1].textContent.trim();
        if (text === result.a && !clicked) {
          spans[0].click();
          spans[0].style.backgroundColor = "green";
          clicked = true;

          setTimeout(() => {
            const submitBtn = document.querySelector(
              'input[type="button"][value="回答提出"]'
            );
            if (submitBtn) submitBtn.click();
          }, 300);
        }
      }
    });
  }, 500);
}
