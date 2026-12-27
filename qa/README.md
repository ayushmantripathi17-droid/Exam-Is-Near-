# Quality checks

`contrast-audit.py` opens every NFSU screen on a phone-sized viewport in light and dark mode and
lists any text that is too faint to read (WCAG contrast). Run it after any design change:

    npm run build
    cd dist && python3 -m http.server 8901 &
    python3 qa/contrast-audit.py 8901

Requires `pip install playwright` and `playwright install chromium`. Aim for zero failures.
Known accepted items: the Google "G" logo and tiny file counters from older screens.
