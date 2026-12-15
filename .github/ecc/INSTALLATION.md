# ECC integration record

- Upstream: https://github.com/affaan-m/ECC
- Official package: `ecc-universal`
- Pinned version: `2.2.3`
- Selected profile: `developer`
- Harness target: `copilot`
- Installer: `ecc install --profile developer --target copilot --no-hooks`

The generated project agents, skills and instructions are committed to this repository by the `install-ecc` job. The AI review job uses Copilot CLI with read-only repository permissions. It does not auto-edit application files.

The Copilot adapter does not run ECC's Claude/Cursor runtime hooks. Each GitHub Actions job runs on a temporary hosted runner; persistence comes from versioned files in this repository, not from a continuously running process.
