/**
 * Example: Deleting multiple files in Node.js using fs.promises
 * -------------------------------------------------------------
 * This script demonstrates how to:
 * 1. Define a list of files to delete (e.g., temp1.txt, temp2.txt, temp3.txt)
 * 2. Use fs.promises.unlink() to delete each file asynchronously
 * 3. Use Promise.all() to attempt deleting all files in parallel for efficiency
 * 4. Safely handle errors:
 *    - Ignore "file not found" errors (ENOENT)
 *    - Log other errors if they occur
 * 5. Confirm in the console which files were deleted successfully
 */


const fs = require('fs').promises;
const path = require('path');

async function deleteMultipleFiles() {
    const filesToDelete = [
        'temp1.txt',
        'temp2.txt',
        'temp3.txt'
    ];

    try {
        // Delete all files in parallel
        await Promise.all(
            filesToDelete.map(file => 
                fs.unlink(file).catch(error => {
                    if (error.code !== 'ENOENT') { // Ignore if file does not exist
                        console.error('Error deleting file:', error);
                    }
                })
            )
        )
        console.log('Specified files have been deleted successfully (if they existed).');
    } catch (error) {
        console.error('Error deleting files:', error);
    }
}

deleteMultipleFiles();