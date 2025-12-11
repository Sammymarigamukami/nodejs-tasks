/**
 * This file demonstrates three ways of reading files in Node.js using Promises:
 *
 * 1. Using `fs.promises.readFile`:
 *    - Modern and recommended.
 *    - Provides Promise-based methods directly from the fs module.
 *
 * 2. Using `async/await` to handle the Promise:
 *    - Cleaner and easier to read.
 *    - Automatically catches errors using try/catch.
 *
 * 3. Using `util.promisify` on fs.readFile:
 *    - Converts callback-based functions into Promise-based ones.
 *    - Useful when working with older Node.js APIs that still use callbacks.
 *
 * NOTE:
 * - Reading a PDF or binary file with `utf8` encoding will NOT show readable content.
 *   Use no encoding to get a Buffer instead.
 */


const fs = require('fs').promises;

async function readFileExample() {
    try {
        const data = await fs.readFile('exam card.pdf', 'utf8');
        console.log('File content:', data);
    } catch (error) {
        console.error('Error reading file:', error);
    }
}

readFileExample();

// Or with util.promisify

const { promisify } = require('util');
const readFileAsync = promisify(require('fs').readFile);

async function readWithPromisify() {
    try {
        const data = await readFileAsync('exam card.pdf', 'utf8');
        console.log('File content using promisify:', data);
    } catch (error) {
        console.error('Error reading file with promisify:', error);
    }
}

readWithPromisify();