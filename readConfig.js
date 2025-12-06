import { readFile } from 'fs/promises';

console.log("Starting to read config...");

async function readConfig(){
    try {
        const data = await readFile('config.json', 'utf-8');
        const config = JSON.parse(data);
        console.log("config loaded:", config);
    } catch (error) {
        console.error("Error loading config:", error);
    } finally {
        console.log("Finished attempting to read config.");
    }
}

readConfig();