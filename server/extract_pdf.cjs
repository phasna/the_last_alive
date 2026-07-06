const { PDFParse } = require('pdf-parse');
const fs = require('fs');
const buf = fs.readFileSync('C:/Users/ismai/Downloads/NodeJS - 2 - Développer une API REST.pdf');
const parser = new PDFParse();
parser.parse(buf).then(d => console.log(d.text));
