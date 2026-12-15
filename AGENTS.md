# Architecture

- The main deals query uses only the configured Google Sheet; propagate errors instead of silently substituting other catalogues so the selected source stays authoritative.
- Parse JSON blog columns at the data boundary instead of casting them to application interfaces, because database JSON may have invalid shapes.