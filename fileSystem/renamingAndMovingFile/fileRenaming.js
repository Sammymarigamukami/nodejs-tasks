// Import the filesystem module (Promise-based version)
// This allows us to work with files using async/await instead of callbacks
const fs = require('fs').promises;

async function renameFile() {
    // Define the current file name and the new name we want to give it
    const oldPath = 'old-name.txt';
    const newPath = 'new-name.txt';

    try {
        // Check if the original/source file exists
        // If the file doesn't exist, fs.access() will throw an error
        await fs.access(oldPath);

        try {
            // Check if a file already exists with the new name
            // If it exists, we stop the process to avoid overwriting
            await fs.access(newPath);
            console.log('Destination file already exists');
            return; // Exit the function to avoid renaming
        } catch (error) {
            // If fs.access(newPath) throws ENOENT, it means the destination doesn’t exist
            // That's good — we can continue with renaming
            // We intentionally ignore the error here
        }

        // Rename the file if both checks pass
        await fs.rename(oldPath, newPath);
        console.log(`File renamed from '${oldPath}' to '${newPath}' successfully.`);

    } catch (error) {
        // Handle errors from checking/renaming the source file
        if (error.code === 'ENOENT') {
            // ENOENT means the source file does not exist
            console.log('Source file does not exist');
        } else {
            // Any other unexpected error
            console.error('Error renaming file:', error);
        }
    }
}

// Call the function to run the renaming process
renameFile();
