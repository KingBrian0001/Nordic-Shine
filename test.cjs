const https = require('https');
https.get('https://unsplash.com/napi/search/photos?query=people%20cleaning%20house&per_page=10', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => console.log(JSON.parse(data).results.map(r => r.id).join('\n')));
});
