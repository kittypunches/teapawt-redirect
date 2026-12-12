# Teapawt Redirect

A lightweight Tampermonkey userscript that redirects X (Twitter) page visits to [Teapawt](https://github.com/4cuck/teapawt), using https://teapawt.org by default.

## Installation

1. Install Tampermonkey in Firefox or another supported browser.
2. [Install the userscript](https://raw.githubusercontent.com/kittypunches/teapawt-redirect/main/teapawt-redirect.user.js).
3. Confirm installation in your userscript manager.
4. Visit https://x.com/NASA to try the redirect.

Alternatively, copy the contents of the userscript into a new Tampermonkey script and save it.

## Features

- Redirects x.com, twitter.com and their subdomains for top-level pages.
- Preserves URL paths, query strings and fragments.
- No external dependencies, telemetry or analytics in the script.

## Configuration

Edit the `INSTANCE` constant in the userscript to use another Teapawt instance. Do not include a trailing slash.

## Privacy and limitations

This script redirects at document start, not at the network layer. The initial request may still reach X. It does not intercept all network traffic, embedded trackers or API requests. The chosen instance receives the redirected URL and your connection information. Some X routes may not work on Teapawt. Instance availability and live browser behavior have not been independently tested.

This is an unofficial companion script, not affiliated with the Teapawt project.

## License

MIT. See [LICENSE](LICENSE).
