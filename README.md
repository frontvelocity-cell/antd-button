# Ant Design Playwright Automation Tests

This project contains automated end-to-end tests for the Ant Design documentation website using Playwright.

## Overview

The test suite covers the Ant Design Button component documentation page and includes tests for:
- Component functionality and visibility
- Navigation and user interactions
- Page performance and loading
- Responsive design
- Accessibility features

## Project Structure

```
├── package.json              # Project dependencies and scripts
├── playwright.config.js      # Playwright configuration
├── tests/                    # Test files
│   ├── button-component.spec.js    # Button component page tests
│   ├── navigation.spec.js          # Navigation functionality tests
│   └── page-performance.spec.js    # Performance and loading tests
└── README.md                # This file
```

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

## Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode (with browser UI)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode
```bash
npm run test:ui
```

### View test reports
```bash
npm run report
```

## Test Files Description

### button-component.spec.js
Tests for the Ant Design Button component documentation page:
- Page loading and basic functionality
- Button examples and variants display
- Code examples visibility
- Interactive button behavior
- Responsive design
- Documentation structure

### navigation.spec.js
Tests for website navigation functionality:
- Header and logo navigation
- Component category navigation
- Search functionality
- Mobile responsive navigation
- Breadcrumb navigation
- Anchor link navigation

### page-performance.spec.js
Tests for page performance and loading:
- Page load time verification
- Console error detection
- Resource loading validation
- Responsive layout testing
- SEO meta tags verification
- Browser navigation (back/forward)

## Configuration

The `playwright.config.js` file includes:
- Multiple browser support (Chromium, Firefox, WebKit)
- Mobile device testing (Pixel 5, iPhone 12)
- Branded browser testing (Edge, Chrome)
- Screenshot and video recording on failure
- Trace collection for debugging
- Increased timeouts for stability

## Best Practices Used

### Selectors
- Uses semantic selectors when possible
- Fallback selectors for robustness
- Avoids brittle CSS selectors
- Uses text-based selectors for user-facing elements

### Waits and Timeouts
- Explicit waits for element visibility
- Increased timeouts for slow-loading content
- Network idle waits for complete page loads
- Progressive loading verification

### Assertions
- Meaningful assertion messages
- Timeout specifications for assertions
- Multiple verification points per test
- Graceful handling of optional elements

### Error Handling
- Conditional element checks
- Fallback strategies for missing elements
- Resource loading verification
- Console error monitoring

## Supported Browsers

- Chromium
- Firefox
- WebKit (Safari)
- Microsoft Edge
- Google Chrome
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

## Test Reports

Playwright generates HTML reports with:
- Test execution results
- Screenshots of failures
- Video recordings of failed tests
- Trace files for debugging
- Performance metrics

## Continuous Integration

The configuration includes CI-specific settings:
- Retry failed tests on CI
- Optimized worker configuration
- Fail-fast on test.only usage
- Trace collection on first retry

## Troubleshooting

### Common Issues

1. **Tests timing out**: Increase timeout values in playwright.config.js
2. **Selectors not found**: Check if the Ant Design site structure has changed
3. **Network issues**: Ensure stable internet connection for external site testing
4. **Browser installation**: Run `npm run install:browsers` if browsers are missing

### Debug Mode

Use debug mode to step through tests:
```bash
npm run test:debug
```

This opens the Playwright Inspector for interactive debugging.

### Trace Viewer

View traces of failed tests:
```bash
npx playwright show-trace test-results/path-to-trace.zip
```

## Contributing

1. Follow the existing test structure
2. Use descriptive test names
3. Include proper waits and assertions
4. Test across multiple browsers
5. Update documentation for new features

## License

MIT License - feel free to use this project as a template for your own Playwright automation projects.
