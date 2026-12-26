// GitHub Pages has no server-side routing: opening /Portfolio/portfolio-details/2
// directly asks for a file that does not exist, so GitHub serves 404.html.
// Copying the app shell there lets React Router render the project page from
// a direct link instead of GitHub's "Page not found".
const fs = require('fs');
const path = require('path');

const build = path.join(__dirname, '..', 'build');
fs.copyFileSync(path.join(build, 'index.html'), path.join(build, '404.html'));
console.log('Copied build/index.html to build/404.html');
