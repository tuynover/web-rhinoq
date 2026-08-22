/**
 * RhinoQ Website Comprehensive Automated Test Suite
 * Tests all pages, i18n dictionaries, payload validation, deep links, Brief specs, and static compilation.
 */

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

console.log('🧪 Starting RhinoQ Website Brief Test Suite...\n');

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failedTests++;
  }
}

// TEST 1: Verify i18n English & Vietnamese Dictionary Brief Compliance
console.log('1️⃣ Testing i18n Localization Dictionaries (Brief Specs)...');
try {
  const enFile = readFileSync(join(process.cwd(), 'lib/i18n/dictionaries/en.ts'), 'utf-8');
  const viFile = readFileSync(join(process.cwd(), 'lib/i18n/dictionaries/vi.ts'), 'utf-8');

  assert(enFile.includes('npm install @rhinoq/node@next pg'), 'English dictionary specifies canonical install command npm install @rhinoq/node@next pg');
  assert(viFile.includes('npm install @rhinoq/node@next pg'), 'Vietnamese dictionary specifies canonical install command npm install @rhinoq/node@next pg');
  assert(enFile.includes('Apache-2.0 License'), 'English dictionary specifies Apache-2.0 License');
  assert(viFile.includes('Apache-2.0'), 'Vietnamese dictionary specifies Apache-2.0 License');
  assert(enFile.includes('Durable Async Task Platform'), 'English dictionary specifies Durable Async Task Platform category');
  assert(viFile.includes('Nền tảng Durable Async Task'), 'Vietnamese dictionary specifies Durable Async Task category');
  assert(enFile.includes('https://github.com/RhinoQDev/RhinoQ'), 'English dictionary specifies correct GitHub repository URL');
  assert(viFile.includes('https://github.com/RhinoQDev/RhinoQ'), 'Vietnamese dictionary specifies correct GitHub repository URL');
} catch (err) {
  assert(false, `Dictionary check failed with error: ${err.message}`);
}

// TEST 2: Verify Documentation Dataset Completeness
console.log('\n2️⃣ Testing Documentation Dataset (lib/docs/data.ts)...');
try {
  const docsData = readFileSync(join(process.cwd(), 'lib/docs/data.ts'), 'utf-8');

  assert(docsData.includes("id: 'introduction'"), 'Docs dataset contains Introduction article');
  assert(docsData.includes("id: 'execution-paths'"), 'Docs dataset contains Execution Paths article');
  assert(docsData.includes("id: 'quickstart'"), 'Docs dataset contains Quickstart article');
  assert(docsData.includes("id: 'safety-semantics'"), 'Docs dataset contains Safety Semantics article');
  assert(docsData.includes("id: 'production-readiness'"), 'Docs dataset contains Production Readiness article');
  assert(docsData.includes('defineRhinoQApplication'), 'Docs dataset references defineRhinoQApplication');
  assert(docsData.includes('createBullMQIntegration'), 'Docs dataset references createBullMQIntegration');
} catch (err) {
  assert(false, `Docs dataset check failed with error: ${err.message}`);
}

// TEST 3: Verify Hero Section & Public Beta Warning
console.log('\n3️⃣ Testing Hero Section & Public Beta Warning...');
try {
  const heroFile = readFileSync(join(process.cwd(), 'components/marketing/hero-section.tsx'), 'utf-8');

  assert(heroFile.includes('npm install @rhinoq/node@next pg'), 'Hero section displays correct install command');
  assert(heroFile.includes('Apache-2.0 License'), 'Hero section displays Apache-2.0 License badge');
  assert(heroFile.includes('t.hero.betaNotice'), 'Hero section displays public beta warning notice');
  assert(heroFile.includes('defineRhinoQApplication'), 'Hero section demonstrates defineRhinoQApplication API');
} catch (err) {
  assert(false, `Hero section test check failed with error: ${err.message}`);
}

// TEST 4: Verify Playground JSON Validation Logic & Simulation Banner
console.log('\n4️⃣ Testing Playground JSON Validation Logic & Simulation Banner...');
try {
  const playgroundFile = readFileSync(join(process.cwd(), 'app/playground/page.tsx'), 'utf-8');

  assert(playgroundFile.includes('JSON.parse'), 'Playground implements JSON.parse validation');
  assert(playgroundFile.includes('setJsonError'), 'Playground sets error state on invalid JSON input');
  assert(playgroundFile.includes('disabled={isProcessing || !!jsonError'), 'Playground submit button is disabled when JSON is invalid');
  assert(playgroundFile.includes('Browser-Only Interactive Simulation'), 'Playground contains Browser-Only Simulation notice banner');
} catch (err) {
  assert(false, `Playground test check failed with error: ${err.message}`);
}

// TEST 5: Verify API Reference Canonical Exports
console.log('\n5️⃣ Testing API Reference Canonical Exports...');
try {
  const apiFile = readFileSync(join(process.cwd(), 'app/api-reference/page.tsx'), 'utf-8');

  assert(apiFile.includes("id: 'define-rhinoq-application'"), 'API Reference exports defineRhinoQApplication');
  assert(apiFile.includes("id: 'create-rhinoq-app'"), 'API Reference exports createRhinoQApp');
  assert(apiFile.includes("id: 'create-bullmq-integration'"), 'API Reference exports createBullMQIntegration');
  assert(apiFile.includes("id: 'postgres-producer'"), 'API Reference exports PostgresProducer');
  assert(apiFile.includes("id: 'create-rhinoq-components'"), 'API Reference exports createRhinoQComponents');
} catch (err) {
  assert(false, `API Reference test check failed with error: ${err.message}`);
}

// TEST 6: Verify Footer Apache-2.0 License Link
console.log('\n6️⃣ Testing Site Footer License Link...');
try {
  const footerFile = readFileSync(join(process.cwd(), 'components/layout/site-footer.tsx'), 'utf-8');

  assert(footerFile.includes('Apache-2.0 License'), 'Site Footer includes Apache-2.0 License text');
  assert(footerFile.includes('https://github.com/RhinoQDev/RhinoQ/blob/main/LICENSE'), 'Site Footer links to GitHub LICENSE file');
} catch (err) {
  assert(false, `Footer test check failed with error: ${err.message}`);
}

// TEST 7: Run TypeScript Compiler Check (`npm run typecheck`)
console.log('\n7️⃣ Running TypeScript Compiler Check (tsc --noEmit)...');
try {
  const tscOutput = execSync('npm run typecheck', { encoding: 'utf-8' });
  assert(true, 'TypeScript compilation completed with 0 errors');
} catch (err) {
  assert(false, `TypeScript typecheck failed with error: ${err.message}`);
}

// TEST 8: Run Next.js Production Build (`npm run build`)
console.log('\n8️⃣ Running Next.js Production Build (next build)...');
try {
  const buildOutput = execSync('npm run build', { encoding: 'utf-8' });
  assert(buildOutput.includes('✓ Generating static pages using 11 workers (10/10)'), 'Next.js static prerendering built 10/10 pages successfully');
  assert(existsSync(join(process.cwd(), 'out/index.html')), 'Static export out/index.html generated');
  assert(existsSync(join(process.cwd(), 'out/docs.html')), 'Static export out/docs.html generated');
  assert(existsSync(join(process.cwd(), 'out/api-reference.html')), 'Static export out/api-reference.html generated');
  assert(existsSync(join(process.cwd(), 'out/playground.html')), 'Static export out/playground.html generated');
} catch (err) {
  assert(false, `Next.js build test failed with error: ${err.message}`);
}

// SUMMARY
console.log('\n==================================================');
console.log(`📊 TEST RESULTS: ${passedTests} PASSED, ${failedTests} FAILED.`);
console.log('==================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL BRIEF TESTS PASSED SUCCESSFULLY!\n');
  process.exit(0);
}
