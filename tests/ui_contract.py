from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(path: str) -> str:
    return (ROOT / path).read_text(encoding='utf-8')


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


css = read('app/globals.css')
shell = read('components/app-shell.tsx')
sidebar = read('components/sidebar.tsx')
topbar = read('components/topbar.tsx')

require('--background:' in css and '--foreground:' in css and '--card:' in css,
        'shadcn-style semantic design tokens are missing')
require('.dark{' in css or '.dark {' in css,
        'dark theme token override is missing')
require('data-collapsed' in shell or 'sidebar-collapsed' in shell,
        'AppShell does not expose a collapsed sidebar state')
require('theme' in shell.lower() and 'document.documentElement' in shell,
        'AppShell does not manage a document theme')
require('initialized' in shell.lower(),
        'Persisted theme/sidebar preferences need an initialization guard')
require('aria-label="Collapse sidebar"' in sidebar,
        'Sidebar has no accessible collapse control')
require('aria-label="Toggle theme"' in topbar,
        'Topbar has no accessible theme toggle')
require('breadcrumb' in topbar.lower(),
        'Topbar has no breadcrumb navigation')
require('linear-gradient' not in css and 'radial-gradient' not in css,
        'Redesign should avoid decorative gradients')

print('UI contract passed')
