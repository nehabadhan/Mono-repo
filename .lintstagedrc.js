module.exports = {
    // Lint & Prettify TS and JS files
    '**/*.(ts|tsx|js|jsx)': (filenames) => [
      `npm run format -- ${filenames.join(' ')}`,
      `npm run lint --`,
    ],
  };
  