/** Wrap Latin runs (years, phones) so RTL punctuation does not flip (e.g. ".2016"). */
export function embedLtr(value: string | number) {
  return `\u2066${value}\u2069`;
}

/** Replace `{year}` / `{year}.` in localized copy with a bidi-safe year token. */
export function fillYear(template: string, year: string | number) {
  const y = String(year);
  return template.replaceAll("{year}.", `${embedLtr(`${y}.`)}`).replaceAll("{year}", embedLtr(y));
}
