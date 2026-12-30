# psicomariamorales

Website source, built with Astro.

## Language selection

Only the home page at `/` selects a language automatically. An explicit choice
in the language switcher takes priority on future visits in the same browser.
Otherwise, a primary browser language of `ca` or `ca-*` opens `/ca/`, keeping
the query string and fragment. All other languages default to Spanish.

Direct links, including `/ca/`, keep their language. With JavaScript disabled,
the site follows the URL and the language switcher still works.
