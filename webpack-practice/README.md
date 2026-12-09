# Webpack Practice

A minimal Webpack 5 project demonstrating core JS build-tool concepts:

- **Entry & Output:** Bundles `src/index.js` into `dist/` with `[contenthash]` filenames in production
- **ES Modules:** Imports helper functions from `src/utils/greet.js`
- **Loaders:** Bundles `src/styles.css` via `css-loader` + `style-loader`
- **Plugins:** Generates `dist/index.html` automatically with `html-webpack-plugin`
- **Minification:** Production build (`npm run build`) minifies output and emits source maps

## Commands

```bash
npm install
npm run dev     # Development build (unminified, fast source maps)
npm run build   # Production build (minified, content-hashed output)
```
