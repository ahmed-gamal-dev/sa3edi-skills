# Flutter / Dart: cheap ways to get the answer

Flutter tooling is very noisy (Gradle, Xcode, pub). Almost every command needs a filter.

- Analyzer problems: `flutter analyze --no-pub | grep -E 'error|warning' | head -30`. Not: full `flutter analyze` with every info lint.
- Analyzer on what changed: `dart analyze <changed paths>`. Not: analyzing the whole project each time.
- One test: `flutter test --no-pub -r failures-only <path> --plain-name '<name>'`. Not: the whole suite.
- Whole suite: `scripts/kb-run.sh -- flutter test --no-pub -r failures-only`. Not: default reporter (prints every test).
- Dependency versions: `flutter pub deps --style=compact | grep <pkg>`. Not: reading `pubspec.lock`.
- Outdated packages: `flutter pub outdated --no-dev-dependencies | head -30`. Not: full output.
- Environment problem: `flutter doctor | grep -vE '^\s*•|✓'`. Not: `flutter doctor -v`.
- Codegen: `scripts/kb-run.sh -- dart run build_runner build --delete-conflicting-outputs`. Not: raw build_runner output.

(If `-r failures-only` is not supported by the project's test version, use `-r compact` through `kb-run.sh`.)

## Builds (Android / iOS)
- Always through the wrapper: `scripts/kb-run.sh -t 25 -- flutter build apk --release`. A Gradle or Xcode build prints thousands of lines.
- Gradle failure: the cause is under `* What went wrong:`. `grep -n -A8 'What went wrong' <log>`.
- Xcode failure: `grep -nE 'error:|❌|Undefined symbol|No such module' <log> | head -20`.
- CocoaPods: `grep -nE '\[!\]|CocoaPods could not' <log>`.
- Signing/provisioning errors: return the one line; never paste the profile dump.

## CI/CD (Codemagic, GitHub Actions, Fastlane, Bitrise)
- GitHub Actions: `gh run view <id> --log-failed | tail -60`, never the full log.
- Fastlane: the failing lane and the first `[!]` line.
- A subagent on the cheapest model reads the log and returns: failing step, the exact error line, likely cause. Max 5 lines.

## Never read whole
`*.g.dart`, `*.freezed.dart`, `*.gr.dart`, `*.mocks.dart`, `pubspec.lock`, `Podfile.lock`, `.dart_tool/`, `build/`, `ios/Pods/`, `android/.gradle/`, `*.xcodeproj/project.pbxproj`, generated l10n files, `.arb` files with hundreds of keys (grep the key).

## Finding code
- Widgets are long. Grep for the class or method name, read that range only.
- State management: find the provider/bloc/cubit by name first; do not read the whole feature folder.
- Screenshots and golden images cost a lot of tokens. Look at one only when the question is visual.

## Worth turning into a tool (see tool-builder.md)
Build-log error extraction, "which packages changed major version", l10n missing-key checks, a route/screen index.
