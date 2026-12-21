// Optional, local-only examples. No requests, accounts, or real customer data.
const demoRules = {
  checkout(source) {
    switch (source) {
      case "referred": return ["Affiliate checkout", "The upgrade keeps the original referral, sample-partner."];
      case "direct": return ["Direct checkout", "The member joined directly. No affiliate code is attached."];
      default: return ["Retry lookup", "No link issued. An unknown referral is never counted as a direct signup."];
    }
  },
  wardrobe(fahrenheit) {
    if (fahrenheit >= 86) return "Hot · Linen shirt and shorts";
    if (fahrenheit >= 66) return "Warm · Light shirt and jeans";
    return "Cold · Insulated jacket and boots";
  },
  validCaption(text) {
    return text.trim().length >= 2 && text.trim().length <= 45;
  },
};

function mountDemo(kind, panel) {
  // Only static markup lives in these templates. Dynamic text goes through textContent.
  if (kind === "checkout") {
    panel.innerHTML = `
      <fieldset>
        <legend>How did this member join?</legend>
        <div class="choices">
          <label><input type="radio" name="source" value="referred" checked>Referred</label>
          <label><input type="radio" name="source" value="direct">Direct</label>
          <label><input type="radio" name="source" value="error">Lookup failed</label>
        </div>
      </fieldset>
      <div class="outcome" aria-live="polite"><strong></strong><p></p></div>`;
    function refresh() {
      const [title, explanation] = demoRules.checkout(panel.querySelector("input:checked").value);
      panel.querySelector("strong").textContent = title;
      panel.querySelector("p").textContent = explanation;
    }
    panel.addEventListener("change", refresh);
    refresh();
  }

  if (kind === "weather") {
    panel.innerHTML = `
      <label class="temperature" for="temperature">Temperature <strong></strong></label>
      <input id="temperature" type="range" min="28" max="100" value="58">
      <output for="temperature"></output>`;
    const input = panel.querySelector("input");
    function refresh() {
      const value = Number(input.value);
      const temperature = value + "°F · " + Math.round((value - 32) * 5 / 9) + "°C";
      input.setAttribute("aria-valuetext", temperature);
      panel.querySelector("strong").textContent = temperature;
      panel.querySelector("output").textContent = demoRules.wardrobe(value);
    }
    input.addEventListener("input", refresh);
    refresh();
  }

  if (kind === "spots") {
    panel.innerHTML = `
      <div class="snapshot">
        <img alt="Illustration of a mountain lookout in Oregon">
        <strong>Cascade lookout</strong>
        <button class="icon-button like" aria-label="Like photo" aria-pressed="false">
          <svg class="icon" aria-hidden="true"><use href="#heart"/></svg>
        </button>
      </div>
      <form class="caption">
        <label for="caption">Photo caption</label>
        <div><input id="caption" type="text" required minlength="2" maxlength="45" value="Cascade lookout">
        <button type="submit" class="button button--primary">Save</button></div>
        <span role="status"></span>
      </form>`;
    panel.querySelector("img").src = portfolio.landscape.day;
    const like = panel.querySelector("button");
    like.addEventListener("click", () => {
      like.setAttribute("aria-pressed", String(like.getAttribute("aria-pressed") !== "true"));
    });
    const input = panel.querySelector("input");
    const status = panel.querySelector('[role="status"]');
    input.addEventListener("input", () => {
      status.textContent = "";
      input.setCustomValidity(demoRules.validCaption(input.value) ? "" : "Use 2 to 45 characters.");
    });
    panel.querySelector("form").addEventListener("submit", event => {
      event.preventDefault();
      if (!demoRules.validCaption(input.value)) return;
      panel.querySelector("strong").textContent = input.value.trim();
      status.textContent = "Caption saved for this demo.";
    });
  }
}
