const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'historyData.ts');
let content = fs.readFileSync(filePath, 'utf-8');

// Regex to find all nodes in initialNodes array
// We look for objects with id, type, data, position
const nodeRegex = /\{\s*id:\s*'([a-zA-Z0-9-_]+)'[\s\S]*?data:\s*\{([\s\S]*?)\}(?:,\s*position|\s*\})/g;

let matchCount = 0;

content = content.replace(nodeRegex, (match, id, dataContent) => {
    matchCount++;

    // Check if meta already exists
    if (dataContent.includes('meta: {')) {
        return match;
    }

    // Extract Label
    const labelMatch = dataContent.match(/label:\s*'([^']+)'/);
    const label = labelMatch ? labelMatch[1] : '';

    // Extract Category if defined
    const catMatch = dataContent.match(/category:\s*'([^']+)'/);
    let category = catMatch ? catMatch[1] : 'default';

    // Heuristics for Category if default
    if (id.includes('root')) category = 'root';
    else if (id.includes('cluster') || id.includes('reform-') || id.includes('tribal-') || id.includes('phase-') && !id.includes('company') && !id.includes('nationalism') && !id.includes('independence')) category = 'cluster';
    else if (id.includes('phase-')) category = 'phase';
    else if (id.includes('act') || id.includes('bill') || id.includes('charter') || id.includes('pact')) category = 'act';
    else if (id.includes('revolt') || id.includes('mutiny') || id.includes('riot')) category = 'revolt';
    else if (id.includes('war') || id.includes('plassey') || id.includes('buxar')) category = 'war';

    // Override if we have better heuristics from label
    const lowerLabel = label.toLowerCase();
    if (lowerLabel.includes('act') || lowerLabel.includes('bill') || lowerLabel.includes('pact') || lowerLabel.includes('plan')) category = 'act';
    if (lowerLabel.includes('revolt') || lowerLabel.includes('mutiny') || lowerLabel.includes('rebellion') || lowerLabel.includes('uprising')) category = 'revolt';
    if (lowerLabel.includes('war') || lowerLabel.includes('battle')) category = 'war';
    if (lowerLabel.includes('movement') || lowerLabel.includes('satyagraha')) category = 'movement';

    // Heuristics for Importance
    let importance = 3; // Event level
    if (id.includes('root') || id.includes('phase')) importance = 1;
    else if (id.includes('cluster') || dataContent.includes('hasChildren: true')) importance = 2; // Cluster level

    // Extract Year
    let yearStart = 1757; // Default to start of mod history
    const yearMatch = label.match(/\b(1[789]\d{2})\b/);
    if (yearMatch) {
        yearStart = parseInt(yearMatch[1], 10);
    } else {
        // Fallback checks from description
        const descMatch = dataContent.match(/description:\s*'([^']+)'/);
        const desc = descMatch ? descMatch[1] : '';
        const descYearMatch = desc.match(/\b(1[789]\d{2})\b/);
        if (descYearMatch) {
            yearStart = parseInt(descYearMatch[1], 10);
        } else if (id.includes('root') || id.includes('phase')) {
            yearStart = 1757; // generic parents to top
        }
    }

    // Build the meta string
    const metaString = `\n      meta: { category: '${category}', yearStart: ${yearStart}, importance: ${importance} },`;

    // Inject meta into dataContent
    const newDataContent = dataContent.replace(/label:/, `${metaString.trimLeft()}\n      label:`);

    return match.replace(dataContent, newDataContent);
});

fs.writeFileSync(filePath, content, 'utf-8');
console.log(`Successfully injected meta into ${matchCount} nodes.`);
