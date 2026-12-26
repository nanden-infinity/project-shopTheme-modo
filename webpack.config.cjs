// const path = require("path");
// const HtmlWebpackPlugin = require("html-webpack-plugin");

// module.exports = {
//   // Ficheiro principal
//   entry: "./src/js/index.js",

//   // Ficheiros de saída
//   output: {
//     filename: "js/bundle.js",
//     path: path.resolve(__dirname, "dist"),
//     publicPath: "/js/",
//     assetModuleFilename: "images/[name][ext]",
//     clean: true,
//   },

//   // Configuração CSS
//   module: {
//     rules: [
//       {
//         test: /\.css$/i,
//         use: ["style-loader", "css-loader"],
//       },
//       {
//         test: /\.(png|jpe?g|gif|svg|webp)$/i,
//         type: "asset/resource",
//         generator: {
//           filename: "./src/images/[name][ext]",
//         },
//       },
//     ],
//   },

//   // Plugins
//   plugins: [
//     new HtmlWebpackPlugin({
//       template: "./src/index.html",
//       filename: "index.html",
//     }),
//   ],

//   // Servidor de desenvolvimento
//   devServer: {
//     static: {
//       directory: path.resolve(__dirname, "dist"),
//     // },
//     port: 8080,
//     open: true,
//     hot: true,
//     compress: true,
//     historyApiFallback: true,
//   },

//   // Source maps
//   devtool: "source-map",
// };

const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/js/index.js",

  output: {
    filename: "js/bundle.js",
    path: path.resolve(__dirname, "dist"),
    publicPath: "/",
    assetModuleFilename: "images/[name][ext]",
    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: "asset/resource",
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
      filename: "index.html",
    }),
  ],

  devServer: {
    static: {
      directory: path.resolve(__dirname, "dist"),
    },
    port: 8080,
    open: true,
    hot: true,
    compress: true,
    historyApiFallback: true,
  },

  devtool: "source-map",
};
