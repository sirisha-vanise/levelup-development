const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    // 1. Entry point where webpack starts building the dependency graph
    entry: "./src/index.js",

    // 2. Where bundled files are emitted (contenthash enables long-term caching)
    output: {
      filename: isProd ? "[name].[contenthash:8].js" : "[name].bundle.js",
      path: path.resolve(__dirname, "dist"),
      clean: true,
    },

    // 3. Source maps for easier debugging
    devtool: isProd ? "source-map" : "eval-source-map",

    // 4. Loaders transform non-JS files (e.g. CSS) so JS can import them
    module: {
      rules: [
        {
          test: /\.css$/i,
          use: ["style-loader", "css-loader"],
        },
      ],
    },

    // 5. Plugins extend webpack (auto-generates dist/index.html with hashed script tags)
    plugins: [
      new HtmlWebpackPlugin({
        template: "./src/index.html",
      }),
    ],

    // 6. Production mode automatically minifies JS using webpack's built-in minimizer
    optimization: {
      minimize: isProd,
    },
  };
};
