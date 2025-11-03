# Branch Protection Configuration

This document explains how to configure branch protection rules for the `master` branch.

## Automated via GitHub CLI

Run these commands to set up branch protection (requires admin access):

```bash
# Enable branch protection with required status checks
gh api repos/DataCoveHQ/DataCove/branches/master/protection \
  --method PUT \
  --field required_status_checks='{"strict":true,"contexts":["Validate React Native App","Validate Markdown Documentation","All Checks Passed"]}' \
  --field enforce_admins=false \
  --field required_pull_request_reviews=null \
  --field restrictions=null \
  --field allow_force_pushes=false \
  --field allow_deletions=false
```

## Manual Configuration via GitHub UI

If you prefer to configure via the GitHub web interface:

1. Go to: `https://github.com/DataCoveHQ/DataCove/settings/branches`
2. Click **Add rule** or edit existing rule for `master`
3. Configure the following settings:

### Required Settings

- ✅ **Branch name pattern**: `master`
- ✅ **Require a pull request before merging**: Enabled
  - ❌ **Require approvals**: Disabled (solo developer)
  - ✅ **Dismiss stale pull request approvals**: Enabled
- ✅ **Require status checks to pass before merging**: Enabled
  - ✅ **Require branches to be up to date**: Enabled
  - ✅ **Status checks**: Select these 3 checks:
    - `Validate React Native App`
    - `Validate Markdown Documentation`
    - `All Checks Passed`
- ✅ **Require conversation resolution**: Enabled
- ✅ **Do not allow bypassing the above settings**: Enabled
- ❌ **Restrict who can push**: Disabled (solo developer)
- ✅ **Allow force pushes**: Disabled
- ✅ **Allow deletions**: Disabled

### Optional Recommendations

- ✅ **Require linear history**: Prevents merge commits (optional)
- ✅ **Require deployments to succeed**: If you add deployment workflows later

## What This Protects Against

1. **Direct pushes to master**: All changes must go through PR workflow
2. **Breaking changes**: CI must pass (type-check, lint, test, build)
3. **Security vulnerabilities**: `npm audit` flags high-severity issues
4. **Documentation quality**: Markdown linting ensures docs are properly formatted
5. **Code quality regression**: All validation must pass before merge

## Testing the Workflow

After merging this PR, create a test PR to verify the workflow:

```bash
# Create test branch
git checkout -b test/ci-validation master

# Make a small change
echo "# Test" >> TEST.md
git add TEST.md
git commit -m "test: verify CI workflow"

# Push and create PR
git push origin test/ci-validation
gh pr create --title "test: Verify CI/CD workflow" --body "Testing GitHub Actions validation"
```

You should see the workflow run automatically and all checks must pass before merge button is enabled.

## Troubleshooting

### Status checks not appearing

- Wait for first PR to trigger the workflow
- Ensure workflow file is in `master` branch
- Check Actions tab for workflow runs

### Workflow failing

- Review the Actions tab for detailed logs
- Common issues:
  - Missing `package-lock.json` (run `npm install`)
  - Node version mismatch (workflow uses Node 20)
  - Test failures (fix locally first with `npm run validate`)

## Next Steps

After branch protection is enabled:

1. All future work must go through PRs
2. CI will automatically validate every PR
3. Master branch stays stable and deployable
4. Team members can trust master is always working
