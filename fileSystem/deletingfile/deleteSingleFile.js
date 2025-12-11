// Import the Promise-based version of the 'fs' module for using async/await
const fs = require('fs').promises;

async function deleteFile() {
    // File path to delete — you can change this to any file you want
    const filePath = 'file-to-delete.txt';

    try {
        // Check if the file exists; if not, fs.access() will throw an error
        await fs.access(filePath);

        // Delete (unlink) the file
        await fs.unlink(filePath);
        console.log(`File '${filePath}' has been deleted successfully.`);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // ENOENT = "Error NO ENTry" → file does not exist
            console.log('File does not exist');
        } else {
            // Log any unexpected errors such as permission issues
            console.error('Error deleting file:', error);
        }
    }
}

// Execute the file deletion function
deleteFile();
