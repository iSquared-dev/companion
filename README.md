# i² Companion

The i² Companion is the Meta Quest, Android, iOS, and web companion for [The iSquared Project](https://isquared.dev) (i²). It presents the same environments, projects, sessions, Infie conversations, and widgets as the desktop product, using local simulated shared state in this prototype.

This repository is the standalone home of that app. Public planning lives in [iSquared-dev/roadmap](https://github.com/iSquared-dev/roadmap).

## What is in this repo

- Expo Router app in `src/` for web, Android, iOS, and the archived Viro Quest path
- Meta Spatial SDK Quest host in `tools/quest/spatialhost/`
- Quest spatial panel sources in `spatial-panel/`
- Infie GLB assets and the `tools/quest/build-infie.cjs` assembler
- Native Quest modules in `modules/quest-input/` and `modules/quest-panel/`
- Patched Viro renderer artifacts in `native/quest-viro-renderer/`
- Unit tests in `tests/`
- Quest notes in `docs/quest/`

## Setup

Requirements:

- Node.js 22
- npm 10
- For native Android or Quest builds: JDK 17+, Android SDK, and a Quest 3/3S when doing headset checks

```bash
npm ci
```

Copy environment files only when you add real secrets. Never commit `.env` files or API keys.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm start` | Start the Expo dev client |
| `npm run web` | Start the web app |
| `npm run lint` | ESLint and Prettier check |
| `npm run typecheck` | TypeScript `--noEmit` |
| `npm run test:unit` | Node unit tests |
| `npm run build:web` | Static web export |
| `npm run build:infie` | Assemble `assets/infie/infie-forms.glb` |
| `npm run build:spatial` | Build the Quest spatial panel into `dist-spatial-panel/` |
| `npm run ci:verify` | Lint, typecheck, unit tests, and web build |

## Quest build and testing

The current Quest launcher is the Meta Spatial SDK `spatialhost` variant (`com.mrdj.i2companion.spatial`). Home Proof and Viro remain archived reference builds.

```powershell
$env:QUEST_BUILD = '1'
npm run build:spatial
npx expo prebuild --platform android --no-install
Set-Location android
.\gradlew.bat :app:assembleSpatialhost -I ..\tools\quest\short-cmake.gradle
```

Install `android/app/build/outputs/apk/spatialhost/app-spatialhost.apk` on a Quest 3 or 3S. Headset install, worn OpenXR checks, and live `adb` / Meta CLI capture require a local Android SDK and a connected headset. A successful JS test run or APK assemble is not headset proof.

See [docs/quest/AGENT_WORKFLOW.md](docs/quest/AGENT_WORKFLOW.md), [docs/quest/QUEST_REFERENCE_MAP.md](docs/quest/QUEST_REFERENCE_MAP.md), and [docs/quest/INFIE_MOTION.md](docs/quest/INFIE_MOTION.md).

Phone builds should use a clean generated Android tree without `QUEST_BUILD=1`.

## License

Apache License 2.0. See [LICENSE](LICENSE).

## Links

- [https://isquared.dev](https://isquared.dev)
- [https://github.com/iSquared-dev/roadmap](https://github.com/iSquared-dev/roadmap)
