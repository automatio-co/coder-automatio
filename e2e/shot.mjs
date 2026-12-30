// Opens the workspace's web terminal in the Coder dashboard, runs the command and takes the picture.
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.context().addCookies([{ name: "coder_session_token", value: process.env.CODER_TOKEN, url: "http://127.0.0.1:3000" }]);
await page.goto("http://127.0.0.1:3000/@admin/e2e.main/terminal", { waitUntil: "networkidle" });
await page.waitForTimeout(5000);
await page.keyboard.type("automatio --version && automatio --help\n", { delay: 20 });
await page.waitForTimeout(5000);
await page.screenshot({ path: "out/terminal.png" });
await page.goto("http://127.0.0.1:3000/@admin/e2e", { waitUntil: "networkidle" });
await page.waitForTimeout(4000);
await page.screenshot({ path: "out/workspace.png" });
await browser.close();
