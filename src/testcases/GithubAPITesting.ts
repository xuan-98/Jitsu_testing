import axios from 'axios';
import { expect } from 'chai';

interface Repo {
  name: string;
  open_issues_count: number;
  watchers_count: number;
  updated_at: string;
}

describe('GitHub API - SeleniumHQ Org', function () {
  this.timeout(15000); // in case API is slow

  const org = 'SeleniumHQ';
  let repos: Repo[] = [];

  before(async () => {
    try {
      const allRepos: Repo[] = [];
      let page = 1;
      let perPage = 100;
      let hasMore = true;

      while (hasMore) {
        const res = await axios.get(
          `https://api.github.com/orgs/${org}/repos`,
          {
            params: {
              per_page: perPage,
              page: page,
            },
            headers: {
              Accept: 'application/vnd.github.v3+json',
              // Optional: If you have a GitHub token (for higher rate limits)
              // Authorization: `token YOUR_GITHUB_TOKEN`
            },
          }
        );

        if (res.data.length === 0) {
          hasMore = false;
        } else {
          allRepos.push(...res.data);
          page++;
        }
      }

      repos = allRepos;
    } catch (err) {
      throw new Error(`Failed to fetch repositories: ${(err as Error).message}`);
    }
  });

  it('should count total open issues across all repositories', () => {
    const totalOpenIssues = repos.reduce(
      (sum, repo) => sum + repo.open_issues_count,
      0
    );
    console.log(`Total open issues: ${totalOpenIssues}`);
    expect(totalOpenIssues).to.be.a('number').and.greaterThan(0);
  });

  it('should sort repositories by updated date descending', () => {
    const sorted = [...repos].sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );

    console.log('Top 5 most recently updated repositories:');
    sorted.slice(0, 5).forEach((repo, index) => {
      console.log(`${index + 1}. ${repo.name} (updated at ${repo.updated_at})`);
    });

    // Assert the sort is correct
    for (let i = 1; i < sorted.length; i++) {
      const prev = new Date(sorted[i - 1].updated_at).getTime();
      const curr = new Date(sorted[i].updated_at).getTime();
      expect(prev).to.be.at.least(curr);
    }
  });

  it('should find the repository with the most watchers', () => {
    const top = repos.reduce((max, repo) =>
      repo.watchers_count > max.watchers_count ? repo : max
    );

    console.log(
      `Repository with most watchers: ${top.name} (${top.watchers_count} watchers)`
    );

    expect(top.watchers_count).to.be.a('number').and.greaterThan(0);
  });
});