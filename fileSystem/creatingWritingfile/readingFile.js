/**
 * Reading a PDF file in Node.js:
 * - PDF is binary data, not text.
 * - Do NOT use utf8 or toString(), because it corrupts binary files.
 * - Use fs.readFile without encoding to get a Buffer.
 * - You can log the Buffer or the file size.
 */

const fs = require('fs');

fs.readFile('exam card.pdf', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File size:', data.length, 'bytes');
    console.log('File content (as buffer):', data);
})