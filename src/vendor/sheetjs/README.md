# SheetJS Community Edition (vendored)

- Version: **0.20.3**
- Official CDN: https://cdn.sheetjs.com/xlsx-0.20.3/
- License: Apache-2.0

## Files

| File | Source |
|------|--------|
| `xlsx.mjs` | https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs |
| `xlsx.full.min.js` | https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js |
| `index.d.ts` | https://cdn.sheetjs.com/xlsx-0.20.3/package/types/index.d.ts |

App code imports `xlsx.mjs` via:

```js
import * as XLSX from "../vendor/sheetjs/xlsx.mjs";
```

Do not use the outdated `xlsx` package from the public npm registry.

## Upgrade

```bash
cd src/vendor/sheetjs
curl -fsSL -o xlsx.mjs "https://cdn.sheetjs.com/xlsx-VERSION/package/xlsx.mjs"
curl -fsSL -o xlsx.full.min.js "https://cdn.sheetjs.com/xlsx-VERSION/package/dist/xlsx.full.min.js"
curl -fsSL -o index.d.ts "https://cdn.sheetjs.com/xlsx-VERSION/package/types/index.d.ts"
```

Replace `VERSION` with the release from https://cdn.sheetjs.com/ and update this README.
