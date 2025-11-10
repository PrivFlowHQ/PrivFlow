# GitHub Copilot Review Policy

## Automatic Reviews: DISABLED

We rely on **CodeRabbit AI** for automatic code reviews to avoid duplicate/conflicting feedback.

## When to Use Copilot Reviews      

GitHub Copilot reviews should only be triggered **manually** when:

1. CodeRabbit misses context or provides incomplete feedback
2. Need a second opinion on complex architectural decisions
3. Want alternative implementation suggestions
4. CodeRabbit is unavailable/skipped for specific PR

## How to Manually Trigger Copilot Review

Comment on the PR with:
```
@github-copilot review
```

Or use the "Request review" dropdown and select `copilot`.

## Configuration

- **CodeRabbit**: Auto-reviews all PRs (including drafts)
- **Copilot**: Manual trigger only
- **Repository Settings** → Copilot → Disable "Automatically review pull requests"

## Rationale

- **Single source of truth**: Avoid confusion from multiple AI reviewers
- **Consistent feedback**: CodeRabbit is tuned to our CCCE principles
- **Reduce noise**: Team can focus on one set of suggestions
- **Cost efficiency**: Limit AI API usage to one primary reviewer
