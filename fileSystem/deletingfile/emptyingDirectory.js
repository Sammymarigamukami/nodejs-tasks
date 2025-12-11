// Import the Promise-based 'fs' module for working with files using async/await
const fs = require('fs').promises;

// Import the 'path' module to safely join paths across different operating systems
const path = require('path');

async function emptyDirectory(dirPath) {
    try {
        // Read all items inside the directory
        // 'withFileTypes: true' returns objects that tell us if each item is a file or folder
        const files = await fs.readdir(dirPath, { withFileTypes: true });

        // Use Promise.all to delete everything in parallel for better performance
        await Promise.all(
            files.map(file => {
                // Create the full absolute path of the file/folder
                const fullPath = path.join(dirPath, file.name);

                // If the item is a directory → remove it recursively
                // If it's a file → delete it using fs.unlink()
                return file.isDirectory()
                    ? fs.rm(fullPath, { recursive: true, force: true })
                    : fs.unlink(fullPath);
            })
        );

        console.log(`Directory '${dirPath}' has been emptied successfully.`);
    } catch (error) {
        // Catch any errors that occur, such as missing directory or permission issues
        console.error('Error emptying directory:', error);
    }
}

// Call the function and pass the directory you want to empty
emptyDirectory('directory-to-empty');
