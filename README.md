# TaikaTilaus ohjeet ja versiotiedotteet

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ yarn
```

### Local Development

```
$ yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Hakuindeksi (tukichat)

Kun ohjeita muutetaan, tukichatin hakuvektorit on laskettava uudelleen ja commitoitava samassa muutoksessa, muuten
GitHubin Hakuindeksi-tarkistus menee punaiselle. Aja PowerShell 7:ssä:

```
.\scripts\Paivita-Hakuindeksi.ps1
```

OpenRouter-avain haetaan Bitwardenista, ja skripti kysyy työtilin pääsalasanan. Asenna `bw` kerran: `winget install Bitwarden.CLI`.

### Deployment

Using SSH:

```
$ USE_SSH=true yarn deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
