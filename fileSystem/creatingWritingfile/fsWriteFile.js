/**
 * Example: Writing and reading files using Node.js (fs.promises)
 * --------------------------------------------------------------
 * This script demonstrates how to:
 * 1. Write plain text to a file (myfile.txt)
 * 2. Read the content of that text file and print it to the terminal
 * 3. Convert a JavaScript object to JSON and save it as data.json
 * 4. Use async/await with fs.promises for clean and readable file operations
 * 5. Handle any file errors using try/catch
 * 
 */

const fs = require('fs').promises;

async function writeFileExample() {
    try {
        // Write text to file
        await fs.writeFile('myfile.txt', 'Hello, World!', 'utf8');
        console.log('File written successfully.');
        const fileContent = await fs.readFile('myfile.txt', 'utf8');
        console.log('myfile.txt content:', fileContent);


        // Write JSON data
        const data = { name: 'John', age: 30, city: 'Kiambu'};
        await fs.writeFile('data.json', JSON.stringify(data, null, 2), 'utf8');
        console.log('JSON file written successfully.');
        console.log('data:',data );
    } catch (error) {
        console.error('Error writing file:', error);
    }
}

writeFileExample();