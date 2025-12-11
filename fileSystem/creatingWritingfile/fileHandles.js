/**
 * Example: Writing to a file using fs.promises FileHandle in Node.js
 * ------------------------------------------------------------------
 * This script demonstrates how to:
 * 1. Open a file with fs.promises.open() in write mode (creates the file if it doesn't exist)
 * 2. Write multiple lines to the file using the FileHandle object
 * 3. Use async/await for asynchronous file operations
 * 4. Properly close the file in a finally block to ensure no file handle leaks
 * 5. Handle errors safely with try/catch
 */

const fs = require('fs').promises;

async function writeWithFileHandle() {
    let fileHandle;
    try {
         fileHandle = await fs.open('myfile.txt', 'w') // Open file in write mode (create if doesn't exist)

        // Write content to the file
        await fileHandle.write('First line\n');
        await fileHandle.write('Second line\n');
        await fileHandle.write('Third line\n');
    } catch (error) {
        console.error('Error writing file with file handle:', error);
    } finally {
        if (fileHandle){
            await fileHandle.close();
        }
    }
}


writeWithFileHandle();