const fs = require('fs');
const path = require('path');

const targetDir = path.join(process.cwd(), '.next');

try {
  fs.rmSync(targetDir, { recursive: true, force: true });
  console.log('Cleared .next cache for a fresh Next.js start.');
} catch (error) {
  console.warn('Unable to clear .next cache automatically:', error.message);
}
