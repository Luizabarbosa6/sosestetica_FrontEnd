/** Remove espaços nas pontas e colapsa espaços repetidos. */
export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}
