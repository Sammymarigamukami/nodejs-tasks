/**
 * Example: Appending data to a file using Node.js (fs.promises)
 * -------------------------------------------------------------
 * This script demonstrates how to:
 * 1. Create a timestamped log entry using the current date and time
 * 2. Append the log entry to a file named "app.log"
 * 3. Automatically create the file if it doesn't exist
 * 4. Use async/await with fs.promises for clean file operations
 * 5. Handle errors safely using try/catch
 */

const fs = require('fs').promises;

async function appendToFile() {
    try {
        // Append a timeStamped log entry
        const logEntry = `${new Date().toISOString()}: Application started\n`;     // Create a log entry with the current timestamp
        await fs.appendFile('app.log', logEntry, 'utf8');
        console.log('Log entry appended to app.log');
    } catch (error) {
        console.error('Error appending to file:', error);
    }
}

appendToFile();