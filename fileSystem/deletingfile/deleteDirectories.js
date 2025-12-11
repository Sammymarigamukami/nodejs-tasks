/**
 * deleteDirectory.js
 * ---------------------------------------------------------------
 * This script demonstrates how to safely delete an entire directory
 * in Node.js using fs.promises and fs.rm().
 *
 * Features:
 * 1. Checks whether the path exists before deleting.
 * 2. Verifies that the target path is actually a directory.
 * 3. Deletes the directory recursively (removing all contents).
 * 4. Handles common errors cleanly (e.g., directory not found).
 */

const fs = require('fs').promises;
const path = require('path');

async function deleteDirectory(dirPath) { // Path of the directory to be deleted
    try {
        // Check if the directory exists and retrieve stats
        const stats = await fs.stat(dirPath);

        // Ensure the path is actually a directory
        if (!stats.isDirectory()) {
            console.log('Path is not a directory');
            return;
        }

        // Delete directory recursively (rm replaces rmdir from Node 14+)
        await fs.rm(dirPath, { recursive: true, force: true });
        console.log(`Directory '${dirPath}' has been deleted successfully.`);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // Directory not found
            console.log('Directory does not exist');
        } else {
            // Other errors (permissions, locked files, etc.)
            console.error('Error deleting directory:', error);
        }
    }
}

// Call the function with the directory you want to delete
deleteDirectory('directory-to-delete');
