# Playwright Testkube.io Tests

This project contains automated end-to-end tests for the testkube.io website using Playwright.

## Features

- Tests homepage loading and basic functionality
- Navigation menu testing
- Responsive design testing
- Link validation
- Meta tags verification
- JavaScript error detection
- Cross-browser testing (Chrome, Firefox, Safari)
- Mobile device testing

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Debug tests
```bash
npm run test:debug
```

### View test report
```bash
npm run test:report
```

## Test Structure

The tests are located in the `tests/` directory:

- `testkube.spec.ts` - Main test file containing all test cases for testkube.io

## Test Cases

1. **Homepage Loading** - Verifies the page loads with correct title
2. **Navigation Menu** - Checks navigation menu visibility and links
3. **Hero Section** - Validates hero section and call-to-action buttons
4. **Footer** - Ensures footer is present with working links
5. **Responsive Design** - Tests mobile viewport compatibility
6. **Link Validation** - Verifies internal links work correctly
7. **Meta Tags** - Checks for essential SEO meta tags
8. **JavaScript Errors** - Ensures no critical JavaScript errors occur

## Configuration

The project uses `playwright.config.ts` for configuration:

- **Base URL**: https://testkube.io
- **Browsers**: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- **Parallel execution**: Enabled for faster test runs
- **Retries**: 2 retries on CI, 0 locally
- **Reporter**: HTML report

## Browser Support

Tests run on:
- Desktop: Chrome, Firefox, Safari
- Mobile: Chrome (Pixel 5), Safari (iPhone 12)

## Troubleshooting

If tests fail:

1. Check your internet connection
2. Verify testkube.io is accessible
3. Run tests in headed mode to see what's happening:
   ```bash
   npm run test:headed
   ```
4. Check the test report for detailed failure information:
   ```bash
   npm run test:report
   ```

## Contributing

To add new tests:

1. Create new test files in the `tests/` directory
2. Follow the existing naming convention: `*.spec.ts`
3. Use descriptive test names and group related tests with `test.describe()`
4. Run tests locally before committing changes
