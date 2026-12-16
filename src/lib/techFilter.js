const tokenize = (value) =>
  value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

/**
 * Matches a project against a tech node from the 3D tech matrix.
 *
 * Terms are compared as whole tokens rather than substrings, so a "Go" filter
 * no longer matches "MongoDB", and multi-word terms like "Headless WP" require
 * every token to be present.
 */
export function matchesTechFilter(project, techFilter) {
  if (!techFilter) return true;

  const terms = techFilter.matchTerms || [techFilter.label];
  const projectTokens = new Set(project.tech.flatMap(tokenize));

  return terms.some((term) => {
    const termTokens = tokenize(term);
    return (
      termTokens.length > 0 &&
      termTokens.every((token) => projectTokens.has(token))
    );
  });
}
