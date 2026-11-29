export interface ParsedNumericValue {
  prefix: string;
  numeric: number;
  suffix: string;
  decimals: number;
  pad: number;
}

/**
 * Parses display strings such as "94.2%", "04", or "60m" so they can be
 * animated without losing their formatting.
 */
export function parseNumericValue(value: string): ParsedNumericValue | null {
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);

  if (!match) return null;

  const [, prefix, numericText, suffix] = match;
  const decimals = numericText.includes('.') ? numericText.split('.')[1].length : 0;
  const pad = numericText.length > 1 && numericText.startsWith('0') ? numericText.length : 0;

  return {
    prefix,
    numeric: Number.parseFloat(numericText),
    suffix,
    decimals,
    pad,
  };
}

export function formatNumericValue(parsed: ParsedNumericValue, current: number) {
  const formatted = current.toFixed(parsed.decimals);
  const padded = parsed.pad ? formatted.padStart(parsed.pad, '0') : formatted;

  return `${parsed.prefix}${padded}${parsed.suffix}`;
}
