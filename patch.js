const fs = require('fs');
const path = require('path');

const filePath = 'c:\\Users\\DELL\\Desktop\\onlymilk\\index.html';
let htmlContent = fs.readFileSync(filePath, 'utf8');

// The marker where the React script customization starts
const marker = '        // Main Preloader Component with centered panel and sliding upwards exit';
let index = htmlContent.indexOf(marker);

// If the file was already partially patched in a previous run and the old marker is gone,
// let's look for the new marker:
if (index === -1) {
    const newMarker = '        // Main Preloader Component with curtain exit split and can progress indicator';
    index = htmlContent.indexOf(newMarker);
}

if (index === -1) {
    console.error("Marker not found in index.html!");
    process.exit(1);
}

// Keep everything before the marker
const before = htmlContent.substring(0, index);

// Read the new script content from react_script.txt
const newScript = fs.readFileSync('react_script.txt', 'utf8');

// Write the result back
fs.writeFileSync(filePath, before + newScript + '\n</script>\n</body>\n</html>', 'utf8');
console.log("Successfully patched index.html!");

