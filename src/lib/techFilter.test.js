import { matchesTechFilter } from './techFilter';

const projectWith = (...tech) => ({ tech });

describe('matchesTechFilter', () => {
  it('shows every project when no filter is active', () => {
    expect(matchesTechFilter(projectWith('Go'), null)).toBe(true);
  });

  it('matches multi-token technologies', () => {
    expect(
      matchesTechFilter(projectWith('Next.js 16'), { matchTerms: ['Next.js'] })
    ).toBe(true);
    expect(
      matchesTechFilter(projectWith('Tailwind CSS 4'), {
        matchTerms: ['Tailwind'],
      })
    ).toBe(true);
  });

  it('does not treat "Go" as a substring match for MongoDB', () => {
    expect(
      matchesTechFilter(projectWith('MongoDB'), { matchTerms: ['Go'] })
    ).toBe(false);
    expect(
      matchesTechFilter(projectWith('Go', 'MySQL'), { matchTerms: ['Go'] })
    ).toBe(true);
  });

  it('matches when any supplied term is present', () => {
    expect(
      matchesTechFilter(projectWith('PHP'), {
        matchTerms: ['PHP', 'Headless WP'],
      })
    ).toBe(true);
  });

  it('requires every token of a multi-word term', () => {
    expect(
      matchesTechFilter(projectWith('Headless WP'), {
        matchTerms: ['Headless WP'],
      })
    ).toBe(true);
    expect(
      matchesTechFilter(projectWith('PHP'), { matchTerms: ['Headless WP'] })
    ).toBe(false);
  });
});
