const fs = require('fs');
const filePath = '/build/programs/server/app/app.js';
let content = fs.readFileSync(filePath, 'utf8');
content = content.replace(
  'fields=Object.keys(fieldNames)',
  'fields=fieldNames.fieldName?[fieldNames.fieldName]:Object.keys(fieldNames)'
);
fs.writeFileSync(filePath, content);
console.log('Patch applied successfully!');
