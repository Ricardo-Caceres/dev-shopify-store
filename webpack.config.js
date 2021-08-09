const path = require('path');
const outputDir = path.resolve(__dirname, 'assets');

module.exports = {
    mode: 'development',
    entry: path.resolve(__dirname, './scripts/entry.js'),
    output: {
        path: outputDir,
        filename: 'theme.bundle.js'
    },
    module: {
        rules: [{
            test: /\.js$/,
            exclude: /node_modules/,
            use: ['babel-loader']
        }]
    },
    resolve: {
        alias: {
            'vue$': 'vue/dist/vue.esm.js'
        }
    }
};
