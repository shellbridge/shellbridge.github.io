# Downloads

This folder is generated. The daemon release workflow (`shellbridge-daemon/.github/workflows/release.yml`, job `publish-downloads`) replaces its contents with the installers of each new stable release (`vX.Y.Z`). Do not add or edit files here by hand: the next release removes them. Pre-release tags (for example `v0.0.1-rc3`) never reach this folder.

| Platform | Files published from the release |
| --- | --- |
| Windows | `ShellBridge_<version>.exe` |
| Linux | `.deb` and `.rpm` packages |
| macOS | `shellbridge_<version>_darwin_all.tar.gz`, one universal archive for Intel and Apple Silicon |

`manifest.json` describes the current release: version, tag, publish time, and for each file its platform, name, size in bytes and SHA-256 hash.

The same step rewrites the Download section of `download/index.html`, between the `downloads:start` and `downloads:end` comments, from the manifest. The file names on that page and in this folder carry the version. The buttons and hashes are plain HTML, so they show without JavaScript. Card titles and descriptions are kept in `publish-downloads.sh`, in its render function.

This README is kept by the publish step.
