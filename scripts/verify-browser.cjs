const { chromium } = require("playwright");

async function main() {
  const url = process.env.URL ?? "http://localhost:3000/";
  const viewports = [
    { name: "desktop", width: 1366, height: 768 },
    { name: "mobile", width: 375, height: 812 },
  ];

  const results = [];

  for (const vp of viewports) {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
    });
    const page = await context.newPage();

    const errors = [];
    page.on("pageerror", (e) => {
      errors.push({
        type: "pageerror",
        message: e?.message,
        stack: e?.stack,
      });
    });
    page.on("console", (msg) => {
      const type = msg.type();
      if (type === "error") {
        errors.push({ type: "console_error", message: msg.text() });
      }
    });

    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForSelector("main", { timeout: 60000 });
    await page.waitForTimeout(400);

    const metrics = await page.evaluate(() => {
      const header = document.querySelector("header");
      const main = document.querySelector("main");
      const heroHeading = document.getElementById("hero-heading");
      const headerRect = header?.getBoundingClientRect() ?? null;
      const mainRect = main?.getBoundingClientRect() ?? null;
      const heroHeadingRect = heroHeading?.getBoundingClientRect() ?? null;

      const ids = ["services", "log", "future", "profile", "contact"];
      const sections = {};
      for (const id of ids) {
        const el = document.getElementById(id);
        const r = el?.getBoundingClientRect() ?? null;
        sections[id] = {
          exists: Boolean(el),
          top: r ? r.top : null,
          height: r ? r.height : null,
        };
      }

      return {
        headerHeight: headerRect ? headerRect.height : null,
        mainTop: mainRect ? mainRect.top : null,
        headerBottom: headerRect ? headerRect.bottom : null,
        heroHeadingTop: heroHeadingRect ? heroHeadingRect.top : null,
        heroHeadingBottom: heroHeadingRect ? heroHeadingRect.bottom : null,
        heroHeadingOverlapsHeader:
          headerRect && heroHeadingRect ? heroHeadingRect.top < headerRect.bottom : null,
        sections,
      };
    });

    if (vp.name === "mobile") {
      const button = await page.$('button[aria-controls="mobile-nav"]');
      if (!button) {
        metrics.mobileNav = { opened: false, reason: "toggle button not found" };
      } else {
        await button.click();
        await page.waitForSelector("#mobile-nav", { timeout: 30000 });
        await page.waitForTimeout(250);

        const navInfo = await page.evaluate(() => {
          const nav = document.getElementById("mobile-nav");
          if (!nav) return null;
          const links = Array.from(nav.querySelectorAll("a")).map((a) => ({
            href: a.getAttribute("href"),
            text: (a.textContent || "").trim(),
          }));
          const r = nav.getBoundingClientRect();
          return {
            display: getComputedStyle(nav).display,
            visible: r.width > 0 && r.height > 0,
            rect: { width: r.width, height: r.height },
            linksCount: links.length,
            firstLink: links[0] ?? null,
          };
        });

        // 先頭リンクをクリックして、アンカー移動とメニュー閉じを確認。
        const firstLinkHref = navInfo?.firstLink?.href;
        if (firstLinkHref) {
          await page.click(`#mobile-nav a[href="${firstLinkHref}"]`);
          await page.waitForTimeout(400);
        }

        const afterNavInfo = await page.evaluate(() => {
          const nav = document.getElementById("mobile-nav");
          const services = document.getElementById("services");
          const header = document.querySelector("header");
          const headerRect = header?.getBoundingClientRect() ?? null;
          const servicesRect = services?.getBoundingClientRect() ?? null;

          return {
            mobileNavExists: Boolean(nav),
            mobileNavDisplay: nav ? getComputedStyle(nav).display : null,
            servicesTop: servicesRect ? servicesRect.top : null,
            servicesOverlapsHeader:
              headerRect && servicesRect ? servicesRect.top < headerRect.bottom : null,
            hash: window.location.hash || null,
          };
        });

        metrics.mobileNav = { opened: true, before: navInfo, after: afterNavInfo };
      }
    }

    results.push({ viewport: vp.name, metrics, errors });

    await context.close();
    await browser.close();
  }

  console.log(JSON.stringify({ url, results }, null, 2));
}

main().catch((e) => {
  console.error("ERR", e);
  process.exit(1);
});

