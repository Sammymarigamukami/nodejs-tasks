const fs = require('fs').promises;
const path = require('path');

async function moveFile() {
    const sourceFile = 'source/file.txt';
    const targetDir = 'destination';
    const targetFile = path.join(targetDir, 'file.txt');

    try {
        // Ensure source file exists
        await fs.access(sourceFile);

        // Create target directory if it doesn't exist
        await fs.mkdir(targetDir, { recursive: true });

        // Move the file to the new directory
        await fs.rename(sourceFile, targetFile);

        console.log('File moved successfully');
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.log('Source file does not exist');
        } else if (error.code === 'EXDEV') {
            console.log('Cross-device move detected, using copy+delete fallback');
            await moveAcrossDevices(sourceFile, targetFile);
        } else {
            console.error('Error moving file:', error);
        }
    }
}

// Helper function for cross-device moves
async function moveAcrossDevice(source, target) {
    try {
        // copy the file
        await fs.copyFile(source, target);

        // Delete the original file after copying
        await fs.unlink(source);
        console.log('File moved successfully across devices');
    } catch (error) {
        // If copy or delete fails, clean up the copied file
        try {
            fs.unlink(target);
        } catch (error) {
            
        }
        throw error;
    }
}

moveFile();