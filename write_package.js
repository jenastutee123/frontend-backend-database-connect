const fs = require('fs');
const pkg = {
  name: 'npm-test',
  version: '1.0.0',
  description: 'this project is new',
  license: 'ISC',
  author: 'complete coding',
  type: 'commonjs',
  main: 'app.js',
  scripts: {
    test: 'echo "Error: no test specified" && exit 1',
    start: 'node app.js',
    dev: 'nodemon app.js'
  },
  devDependencies: {
    nodemon: '^3.1.14'
  }
};
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2));
console.log('package.json overwritten');
