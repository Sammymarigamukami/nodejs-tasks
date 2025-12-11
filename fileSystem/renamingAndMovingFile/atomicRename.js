const fs = require('fs').promises;
const path = require('path');
const os = require('os');

async function updateFileAtomic(filePath, newContent) {
    const tempPath = path.join(
        os.tmpdir(),
        `temp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    );

    try {
        // Write new content to a temporary file
        await fs.writeFile(tempPath, newContent, 'utf8');

        // Verify the temp file was written correctly
        const stats = await fs.stat(tempPath);
        if (stats.size === 0) {
            throw new Error('Temporary file is empty, aborting rename.');
        }

        // Rename (atomic on most systems)
        await fs.rename(tempPath, filePath);

        console.log('File updated atomatically');
    } catch (error) {
        try {
            await fs.unlink(tempPath);
        } catch (error) {
            
        }
        console.error('Error updating file atomically:', error);
        throw error;
        
    }
}

// Example usage
updateFileAtomic('important-config.json', JSON.stringify({ key: 'value'}, null, 2));