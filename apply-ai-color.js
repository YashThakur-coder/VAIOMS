const fs = require('fs');
const path = require('path');

const filesToProcess = [
  path.join(__dirname, 'src', 'pages', 'Pages.tsx'),
  path.join(__dirname, 'src', 'pages', 'Home.tsx'),
  path.join(__dirname, 'src', 'components', 'TelecomIoT.tsx')
];

filesToProcess.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');

  // We need to carefully replace \b(AI|Ai|ai)\b with <span className="text-ai-cyan">$1</span>
  // But we have to avoid:
  // - glow-ai
  // - vaioms_parallax_ai
  // - text-ai-cyan
  // - <AI />
  // - const AI
  // - import { AI }
  // - // AI PAGE
  
  const lines = content.split('\n');
  const newLines = lines.map(line => {
    // Skip lines that define components or are imports
    if (line.includes('const AI =') || line.includes('import { AI') || line.includes('// AI PAGE') || line.includes('export { AI')) {
      return line;
    }
    
    // Skip component tags like <AI />
    if (line.includes('<AI />') || line.trim() === '<AI />') {
      return line;
    }

    // Replace function
    let processedLine = line;
    
    // If it's a string property like desc: '...', we need to turn it into desc: <>...</> if we inject JSX.
    // However, if we just replace it inside the string, it becomes desc: '...<span...>AI</span>...', which renders as raw string in React!
    // React handles strings as raw text. To render HTML, it must be JSX.
    // So if we inject JSX, the surrounding string quotes must be removed, and wrapped in <></>
    
    // Actually, doing this via Regex is extremely difficult because we don't know if the string is rendered as `{desc}` (which escapes HTML).
    
    return processedLine;
  });

});
console.log('Script dry run complete.');
