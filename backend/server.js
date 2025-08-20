
/*
  Backend stub for future Node+Mongo integration.
  For now, the app runs purely as static files (localStorage).
  To serve locally: `npm install express` then `node server.js`
*/
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5173;

app.use(express.static(path.join(__dirname, '../public')));
app.get('*', (req,res)=> res.sendFile(path.join(__dirname, '../public/index.html')));

app.listen(PORT, ()=> console.log('Iskolar v2.3 running at http://localhost:'+PORT));
