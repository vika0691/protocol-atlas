const fs = require('node:fs');
for (const file of ['data.js', 'protocol-details.js', 'glossary.js', 'network-models.js', 'app.js', 'atlas-motion.js']) {
    fs.copyFileSync(file, `dist/${file}`);
}
