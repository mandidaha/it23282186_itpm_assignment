# IT23282186 ITPM Assignment 01

## Project Description
Automated testing of SwiftTranslator (Singlish to Sinhala) using Playwright.

**Website:** https://www.swifttranslator.com/

## Test Coverage
- **24 Positive Functional Tests** (Pos_Fun_001 to Pos_Fun_024)
- **10 Negative Functional Tests** (Neg_Fun_001 to Neg_Fun_010)
- **1 UI Test** (Pos_UI_001)

## Prerequisites
- Node.js (version 16 or higher)
- npm

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/mandidaha/IT23282186_ITPM_Assignment_01.git
cd IT23282186_ITPM_Assignment_01
```

2. **Install Playwright**
```bash
npm init playwright@latest
```
- Choose **JavaScript**
- Use default test folder (tests)
- Install browsers when prompted

## Running the Tests

**Run all tests:**
```bash
npx playwright test
```

**Run tests with visible browser:**
```bash
npx playwright test --headed
```

**View test report:**
```bash
npx playwright show-report
```


## Student Information
- **ID:** IT23282186
- **Course:** IT3040 – ITPM
- **Repository:** https://github.com/mandidaha/IT23282186_ITPM_Assignment_01.git