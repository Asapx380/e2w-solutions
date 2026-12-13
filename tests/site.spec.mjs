import { test, expect } from '@playwright/test';
const ready = async (page) => {
  await page.goto('/');
  await expect(page.locator('.map-ready')).toBeAttached();
  await expect(page.locator('#contact-form')).toHaveClass(/is-ready/);
};
for (const width of [360, 768, 1280]) {
  test(`layout e interações em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await ready(page);
    await page.locator('#demo-niche').selectOption('salao');
    await page.locator('[data-map-step="profile"]').click();
    await expect(page.locator('.map-business-name')).toHaveText('Seu salão');
    await page.locator('[data-map-step="contact"]').click();
    await expect(page.locator('.map-contact-content')).toBeVisible();
    await page.locator('[data-service-tab]').nth(2).click();
    await expect(page.locator('[data-service-tab]').nth(2)).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await page.locator('[data-device="mobile"]').click();
    await expect(page.locator('#responsive-demo')).toHaveClass(/is-mobile/);
    await page.locator('#comparison-range').fill('85');
    await expect(page.locator('#comparison-range')).toHaveValue('85');
    for (let i = 0; i < 6; i++) await page.locator(`input[name="q${i}"][value="yes"]`).check();
    await expect(page.locator('[role="progressbar"]')).toHaveAttribute('aria-valuenow', '6');
    await page.locator('#diagnostic-form [type="submit"]').click();
    await expect(page.locator('#diagnostic-result h3')).toHaveText('Base completa');
    await page.locator('input[name="q0"][value="no"]').check();
    await expect(page.locator('#diagnostic-result')).toBeHidden();
    await page.locator('[data-need="google"]').click();
    await expect(page.locator('#guide-whatsapp')).toHaveAttribute('href', /Configura/);
    await page.locator('#guide-contact').click();
    await expect(page.locator('[name="interest"]')).toHaveValue('Configuração do perfil no Google');
    await expect(page.locator('#projeto-real')).toBeHidden();
    await expect(page.locator('[data-investment]')).toBeHidden();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
    await page.goto('/');
    await page.waitForTimeout(900);
    await page.screenshot({ path: `.qa/site-${width}.png`, fullPage: true });
  });
}
test('formulário prepara mensagem sem enviar e permite recuperação', async ({ page }) => {
  await ready(page);
  await page.evaluate(() => {
    window.open = (url) => {
      window.__prepared = url;
      return null;
    };
  });
  await page.locator('#contact-form [type="submit"]').click();
  await expect(page.locator('[name="name"]')).toBeFocused();
  await page.locator('[name="name"]').fill('Cliente teste');
  await page.locator('[name="business"]').fill('Oficina exemplo');
  await page.locator('[name="context"]').fill('Revisar horários');
  await expect(page.locator('#context-count')).toContainText('16 / 1000');
  await expect(page.locator('#message-preview')).toContainText('Oficina exemplo');
  await page.locator('#contact-form [type="submit"]').click();
  await expect(page.locator('#form-status')).toContainText('Revise e envie');
  const url = await page.evaluate(() => window.__prepared);
  expect(new URL(url).hostname).toBe('wa.me');
  expect(new URL(url).pathname).toBe('/5519997153630');
  expect(new URL(url).searchParams.get('text')).toContain('Revisar horários');
  await expect(page.locator('#form-status a')).toHaveAttribute('href', url);
});
test('teclado, FAQ e menu', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await ready(page);
  await page.locator('.menu-toggle').click();
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  const tabs = page.locator('[data-service-tab]');
  await tabs.first().focus();
  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
  await page.keyboard.press('Home');
  await expect(tabs.first()).toBeFocused();
  const search = page.locator('#faq-search');
  await search.fill('senha');
  await expect(page.locator('details[name="common-questions"]:visible')).toHaveCount(1);
  await page.locator('details[name="common-questions"]:visible summary').click();
  await expect(page.locator('details[name="common-questions"]:visible')).toHaveAttribute(
    'open',
    '',
  );
});
test('movimento reduzido mantém estados e pausa fundo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await expect(page.locator('.hero')).not.toHaveClass(/scene-running/);
  await expect(page.locator('.map-play')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('[data-map-step="profile"]').click();
  await expect(page.locator('#map-business-panel')).toBeVisible();
  const running = await page.evaluate(
    () => document.getAnimations().filter((a) => a.playState === 'running').length,
  );
  expect(running).toBe(0);
});
test('pausa explícita e fora da tela', async ({ page }) => {
  await ready(page);
  await expect(page.locator('.hero')).toHaveClass(/scene-running/);
  await page.locator('.scene-toggle').click();
  await expect(page.locator('.hero')).not.toHaveClass(/scene-running/);
  await page.locator('.scene-toggle').click();
  await expect(page.locator('.hero')).toHaveClass(/scene-running/);
  await page.locator('#contato').scrollIntoViewIfNeeded();
  await expect(page.locator('.hero')).not.toHaveClass(/scene-running/);
  await expect(page.locator('.map-play')).toHaveAttribute('aria-pressed', 'false');
});
for (const width of [360, 1280])
  test(`sem JavaScript de verdade ${width}px`, async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width, height: 900 },
    });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:8772/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.map-business-name')).toBeVisible();
    await expect(page.locator('.service-panel:visible')).toHaveCount(4);
    await page.locator('details[name="common-questions"]').first().locator('summary').click();
    await expect(page.locator('details[name="common-questions"]').first()).toHaveAttribute(
      'open',
      '',
    );
    await expect(page.locator('.whatsapp-float')).toHaveAttribute('href', /wa.me\/5519997153630/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await context.close();
  });
test('falha dos módulos preserva conteúdo e contato', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.route('**/assets/js/main.js*', (r) => r.abort());
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/enhancement-fallback/);
  await expect(page.locator('.map-business-name')).toBeVisible();
  await expect(page.locator('.header nav')).toBeVisible();
  await expect(page.locator('.whatsapp-float')).toBeVisible();
});
test('404 aninhado e privacidade', async ({ page }) => {
  const response = await page.goto('/caminho/inexistente.html');
  expect(response.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('caminho');
  expect(
    await page.locator('.brand img').evaluate((img) => img.complete && img.naturalWidth > 0),
  ).toBe(true);
  await page.goto('/privacidade.html');
  await expect(page.locator('h1')).toBeVisible();
});
