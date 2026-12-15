export default async function run(page) {
  await page.locator('#projects').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  for (let i = 0; i < 10; i++) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(500);
  }
  

  // dump every <img> inside the projects section with full state
  const report = await page.evaluate(() =>
    Array.from(document.querySelectorAll('#projects img')).map((i) => ({
      alt: (i.getAttribute('alt') || '').slice(0, 40),
      src: i.getAttribute('src') || '(none)',
      currentSrc: i.currentSrc || '(empty)',
      complete: i.complete,
      naturalWidth: i.naturalWidth,
      visible: i.offsetParent !== null,
      w: i.clientWidth,
      h: i.clientHeight,
    })),
  );
  return report;
}
