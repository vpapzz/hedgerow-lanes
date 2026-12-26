// Wraps src/game.html (the game itself) into a standalone index.html for GitHub Pages.
// Run: node build.js
const fs = require('fs'), path = require('path');
const game = fs.readFileSync(path.join(__dirname, 'src', 'game.html'), 'utf8');
const cut = game.indexOf('<canvas id="view"');
const head = game.slice(0, cut).replace(/<meta name="claude:[^>]*>\n?/, '');
const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="description" content="Arcade bowling with curled-up garden animals, moles, mud and turnip skittles.">
<meta name="theme-color" content="#102b2c">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Hedgerow">
<link rel="apple-touch-icon" href="icon.png">
<link rel="icon" href="icon.png">
<style>html,body{margin:0}[hidden]{display:none!important}</style>
${head}</head>
<body>
${game.slice(cut)}</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, 'index.html'), page);
console.log('index.html', page.length, 'bytes');
