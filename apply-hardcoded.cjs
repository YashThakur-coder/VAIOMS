const fs = require('fs');

function processHardcoded(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  const replacements = [
    [/AI-Driven Business Intelligence/gi, '<HighlightText text="AI" />-Driven Business Intelligence'],
    [/AI Predictions/gi, '<HighlightText text="AI" /> Predictions'],
    [/AI Intelligence/gi, '<HighlightText text="AI" /> Intelligence']
  ];

  replacements.forEach(([pattern, replacement]) => {
    content = content.replace(pattern, replacement);
  });

  fs.writeFileSync(filePath, content);
  console.log('Processed hardcoded strings in', filePath);
}

processHardcoded('src/components/TelecomIoT.tsx');
