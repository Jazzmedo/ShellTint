# Contributing to ShellTint

## Development

```sh
node --test "builder/test/*.test.mjs"
python3 -m unittest discover -s host/tests
./scripts/package.sh    # web-ext lint + Firefox zip, Chromium build (dist/chromium) and zip
./release.sh --dry-run  # tests and package only; ./release.sh tags, pushes and publishes a GitHub release
```

To add a colour source, see [docs/adapters.md](docs/adapters.md). The helper protocol is in [docs/protocol.md](docs/protocol.md).

## Report a bug

Open an issue with your distribution, shell/desktop, browser, ShellTint version, and the contents of `~/.cache/shelltint/build.log` if styles failed.

## License

By contributing, you agree your work is licensed under the MIT license (see [LICENSE](LICENSE)).
