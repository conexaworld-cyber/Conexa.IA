# ECC integration record

- Upstream: https://github.com/affaan-m/ECC
- Source commit: `a708b41a936c9aeb073f5cf0baaa4b5ff003f7ad`
- Selected profile: `full`
- Harness target: `copilot`
- Installer: `node scripts/ecc.js install --profile full --target copilot --no-hooks`

The GitHub Actions workflow obtains the pinned official source, installs the complete compatible Copilot profile, and commits generated agents, skills, rules and declared helpers into this repository. The AI review job uses Copilot CLI with read-only repository permissions.

The Copilot adapter does not install runtime hooks or slash commands that depend on other harness event models. Each Actions run uses a temporary hosted runner; persistence comes from version-controlled generated files.


The Copilot review job is opt-in. Set the repository Actions variable `ECC_COPILOT_ENABLED=true` only after enabling Copilot CLI and verifying that the account policy permits Copilot requests from GitHub Actions. Until then, the ECC assets remain installed and available to compatible Copilot surfaces, while automated AI review is skipped.
