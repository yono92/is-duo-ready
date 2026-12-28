import { expect, type Locator, type Page } from '@playwright/test';

// Exercise Astryx's accessible popover rather than mutating form values.
export async function selectOption(page: Page, field: Locator, label: string) {
  await field.evaluate((element) =>
    element.scrollIntoView({ block: 'center', behavior: 'instant' }),
  );
  await field.click();
  const option = page.getByRole('option', { name: label, exact: true });
  await expect(option).toBeVisible();
  // Astryx measures the anchor on the next frame, then animates the popover.
  // A visible option can still move between pointer down and pointer up.
  await option.evaluate(async (element) => {
    await new Promise(requestAnimationFrame);
    const transitions = [];
    for (let node: Element | null = element; node; node = node.parentElement) {
      for (const animation of node.getAnimations()) {
        if (animation.effect?.getTiming().iterations !== Infinity)
          transitions.push(animation.finished);
      }
    }
    await Promise.allSettled(transitions);
  });
  await option.click();
  await expect(field).toContainText(label);
}

// Astryx adds a localized required marker to the accessible field name.
export function fieldName(label: string) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(String.raw`^${escaped}(?:\s*[∙·]?\s*(?:Required|필수))?$`);
}
