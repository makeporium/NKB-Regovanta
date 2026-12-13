// Builds a canonical <link>. Used where the URL depends on the request (e.g. ?page=2), so the
// static route-inventory scripts keep reading the plain literal canonical declared in the route file.
export function canonicalLink(href: string) {
  return [{ rel: "canonical", href }];
}
