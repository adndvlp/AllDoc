import type {Locator} from '@playwright/test';

// Un comando o el código resaltado también pueden contener el nombre exacto.
export function codeFileTitle(example: Locator, filename: string) {
  return example.locator('.theme-code-block > div').and(example.getByText(filename, {exact: true}));
}
