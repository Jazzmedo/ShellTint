// Built-in styles that ShellTint ships itself, for self-hosted apps that
// Catppuccin's bundle does not cover. Each block is already compiled CSS; the
// colours are taken from the resolved Material palette, so these follow the
// shell just like the recoloured Catppuccin styles.

const HEX = /^#[0-9a-f]{6}$/i;

// Same fallbacks as extension/shared/custom-styles.js, so a palette missing an
// optional role still resolves to a readable neighbour.
const ROLE_FALLBACKS = {
    primary: [], on_primary: ['surface'],
    primary_container: ['primary'], on_primary_container: ['on_surface'],
    secondary: ['primary'], on_secondary: ['on_primary', 'surface'],
    secondary_container: ['primary_container', 'surface_variant'], on_secondary_container: ['on_surface'],
    tertiary: ['secondary', 'primary'], on_tertiary: ['on_primary', 'surface'],
    error: [], on_error: ['surface'],
    background: ['surface'], on_background: ['on_surface'],
    surface: ['background'], on_surface: ['on_background'],
    surface_variant: ['surface_container_high', 'surface'], on_surface_variant: ['on_surface'],
    surface_container_lowest: ['surface_dim', 'background', 'surface'],
    surface_container_low: ['surface_container', 'surface'],
    surface_container: ['surface_container_low', 'surface'],
    surface_container_high: ['surface_variant', 'surface_container', 'surface'],
    surface_container_highest: ['surface_container_high', 'surface_variant', 'surface'],
    outline: ['on_surface_variant', 'on_surface'], outline_variant: ['outline', 'surface_variant'],
};

function roleColours(roles) {
    const pick = role => {
        for (const name of [role, ...(ROLE_FALLBACKS[role] ?? [])]) {
            const value = roles?.[name];
            if (typeof value === 'string' && HEX.test(value)) return value.toLowerCase();
        }
        return '#808080';
    };
    return Object.fromEntries(Object.keys(ROLE_FALLBACKS).map(role => [role, pick(role)]));
}

function glanceCss(roles) {
    const c = roleColours(roles);
    return `/* Glance dashboard (github.com/glanceapp/glance) in the shell's colours.
 * Glance drives its widgets from --color-* properties on :root; the rules
 * after that cover the few places still mixing Glance's own HSL variables. */
:root {
    --color-background: ${c.background} !important;
    --color-widget-background: ${c.surface_container} !important;
    --color-widget-background-highlight: ${c.surface_container_high} !important;
    --color-widget-content-border: ${c.surface_container_high} !important;
    --color-separator: ${c.outline_variant} !important;

    --color-popover-background: ${c.surface_container} !important;
    --color-popover-border: ${c.surface_container_highest} !important;

    --color-progress-border: ${c.surface_container_highest} !important;
    --color-progress-value: ${c.primary} !important;
    --color-vertical-progress-value: ${c.primary} !important;
    --color-graph-gridlines: ${c.surface_container_high} !important;

    --color-text-highlight: ${c.on_surface} !important;
    --color-text-paragraph: ${c.on_surface} !important;
    --color-text-base: ${c.on_surface_variant} !important;
    --color-text-base-muted: ${c.on_surface_variant} !important;
    --color-text-subdue: ${c.outline} !important;

    --color-primary: ${c.primary} !important;
    --color-positive: ${c.primary} !important;
    --color-negative: ${c.error} !important;
}

::selection {
    background-color: color-mix(in srgb, ${c.primary} 35%, transparent) !important;
    color: ${c.on_surface} !important;
}

.loading-icon {
    border-color: ${c.surface_container_high} !important;
    border-top-color: ${c.primary} !important;
}

.old-calendar-day-today {
    background-color: ${c.surface_container_high} !important;
    color: ${c.on_surface} !important;
}

.widget-content:not(.widget-content-frameless),
.widget-content-frame {
    box-shadow: 0 3px 0 0 ${c.surface_container_lowest} !important;
}

.popover-frame {
    --shadow-color: color-mix(in srgb, ${c.background} 65%, transparent) !important;
}

.rss-card-2::before {
    background-image: linear-gradient(
        0deg,
        ${c.surface_container},
        color-mix(in srgb, ${c.surface_container} 80%, transparent) 6rem,
        transparent 14rem
    ) !important;
}

.weather-bar,
.weather-columns:hover .weather-bar {
    background-color: ${c.surface_container_high} !important;
    border-color: ${c.outline_variant} !important;
}

.weather-column-current .weather-bar,
.weather-column:hover .weather-bar {
    background-color: ${c.surface_container_highest} !important;
    border-color: ${c.outline} !important;
}

html {
    scrollbar-color: ${c.outline_variant} transparent !important;
}`;
}

export function buildLocalStyles(palette, _mode) {
    return [{
        id: 'glance',
        name: 'Glance',
        blocks: [{
            // Self-hosted: the options page adds the user's own hostname as an extra matcher.
            matchers: [{ t: 'domain', v: 'glance.example.com' }],
            css: glanceCss(palette?.roles),
        }],
    }];
}
