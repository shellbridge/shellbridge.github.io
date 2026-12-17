# Downloads

This folder is generated. The daemon release workflow (`shellbridge-daemon/.github/workflows/release.yml`, job `publish-downloads`) replaces its contents with the installers of each new stable release (`vX.Y.Z`). Do not add or edit files here by hand: the next release removes them. Pre-release tags (for example `v0.0.1-rc3`) never reach this folder.

| Platform | Files published from the release |
| --- | --- |
| Windows | `ShellBridge-Setup.exe` |
| Linux | `.deb` and `.rpm` packages |
| macOS | Not yet published |

`manifest.json` describes the current release: version, tag, publish time, and for each file its platform, name, size in bytes and SHA-256 hash. The Download section of the site (`js/main.js`) reads it and shows one button per file, with the hash under it.

This README is kept by the publish step.
