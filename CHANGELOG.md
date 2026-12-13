# Changelog

All notable changes to `@unclejobs/pi-fusion` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `CHANGELOG.md` for Pi's Extension Updates view on launch.
- GitHub Actions CI workflow running `npm test` on Node.js 24.

### Changed
- Updated `README.md` to lead with `pi install npm:@unclejobs/pi-fusion`, link the Pi package gallery, and add a 60-second setup guide and FAQ.

## [0.1.1] - 2026-12-13

### Added
- Native Pi virtual-model extension (`ss/fusion`) switching between `openai-codex/gpt-6.3-astra` (High) and `openai-codex/gpt-6.2-sol` (Medium) via **Shift+Tab**.
- Zero-dependency offline unit tests (`npm test` on Node.js 24).
- Reproducible switching and latency comparison benchmark (`benchmark/README.md`, `benchmark/requests.csv`).
- Published `@unclejobs/pi-fusion` on npm and the Pi package gallery.
