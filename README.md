# ShellBridge website

> Static landing page for ShellBridge, served at **https://shellbridge.dpax.fr/**.

![Static](https://img.shields.io/badge/site-static-2ea44f)
![Hosting](https://img.shields.io/badge/host-GitHub%20Pages-222?logo=githubpages&logoColor=white)

---

## What the page contains

- **Home**: what ShellBridge is, its features, how it works, the demo and the supported providers.
- **Download** (`download/`): the ShellBridge daemon for Windows, Linux and macOS, with checksums. The list is refreshed by each daemon release.
- **FAQ** (`faq/`): questions and answers about ShellBridge.
- **Known issues** (`known-issues/`): install problems we know about and how to get past them.
- **Privacy** and **Terms** pages, linked from the navigation and the footer.

---

## Install steps

The page tells visitors to install the daemon as follows.

| Platform | Steps |
| --- | --- |
| Windows | Double-click the downloaded `ShellBridge_<version>.exe` once to register with the browsers |
| Linux | Install the `.deb` or `.rpm`, then run `shellbridge install` |
| macOS | Extract `shellbridge_<version>_darwin_all.tar.gz`, then run `shellbridge install` in Terminal. One universal file for Intel and Apple Silicon |

---

## For developers

Structure, editing rules, the download block and checks are in [DEVELOPMENT.md](DEVELOPMENT.md).
