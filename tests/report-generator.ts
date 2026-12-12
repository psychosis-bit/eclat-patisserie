/**
 * Test Report Generator
 * Generates comprehensive HTML test reports from Playwright results
 */

import fs from 'fs';
import path from 'path';

interface TestResult {
  passed: number;
  failed: number;
  skipped: number;
  duration: number;
  tests: TestCase[];
}

interface TestCase {
  title: string;
  status: 'passed' | 'failed' | 'skipped' | 'timedout';
  duration: number;
  errors: string[];
  screenshots: string[];
  browser: string;
  viewport: string;
}

interface ReportData {
  timestamp: string;
  summary: {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
    passRate: string;
    duration: string;
  };
  byBrowser: Record<string, { passed: number; failed: number; skipped: number }>;
  byViewport: Record<string, { passed: number; failed: number; skipped: number }>;
  failedTests: TestCase[];
  criticalErrors: string[];
  screenshots: string[];
}

/**
 * Generate HTML test report from Playwright JSON results
 */
export function generateHtmlReport(resultsPath: string, outputPath: string): void {
  const results = JSON.parse(fs.readFileSync(resultsPath, 'utf-8'));
  
  const reportData = processResults(results);
  const html = generateHtml(reportData);
  
  fs.writeFileSync(outputPath, html);
  console.log(`📊 Report generated: ${outputPath}`);
}

function processResults(results: any): ReportData {
  const testCases: TestCase[] = [];
  const errors: string[] = [];
  const screenshots: string[] = [];
  
  // Flatten test results
  for (const suite of results.suites || []) {
    for (const spec of suite.specs || []) {
      for (const result of spec.results || []) {
        const testCase: TestCase = {
          title: spec.title,
          status: result.status,
          duration: result.duration,
          errors: result.errors?.map((e: any) => e.message) || [],
          screenshots: result.attachments?.filter((a: any) => a.contentType?.startsWith('image/')).map((a: any) => a.path) || [],
          browser: result.browserName || 'unknown',
          viewport: result.viewport || 'unknown',
        };
        
        testCases.push(testCase);
        
        if (result.status === 'failed') {
          errors.push(...testCase.errors);
        }
        
        screenshots.push(...testCase.screenshots);
      }
    }
  }
  
  const total = testCases.length;
  const passed = testCases.filter(t => t.status === 'passed').length;
  const failed = testCases.filter(t => t.status === 'failed').length;
  const skipped = testCases.filter(t => t.status === 'skipped').length;
  const duration = testCases.reduce((acc, t) => acc + t.duration, 0);
  
  // Group by browser
  const byBrowser: Record<string, any> = {};
  for (const tc of testCases) {
    if (!byBrowser[tc.browser]) {
      byBrowser[tc.browser] = { passed: 0, failed: 0, skipped: 0 };
    }
    byBrowser[tc.browser][tc.status]++;
  }
  
  // Group by viewport
  const byViewport: Record<string, any> = {};
  for (const tc of testCases) {
    if (!byViewport[tc.viewport]) {
      byViewport[tc.viewport] = { passed: 0, failed: 0, skipped: 0 };
    }
    byViewport[tc.viewport][tc.status]++;
  }
  
  return {
    timestamp: new Date().toISOString(),
    summary: {
      total,
      passed,
      failed,
      skipped,
      passRate: total > 0 ? ((testCases.filter(t => t.status === 'passed').length / total) * 100).toFixed(1) : '0',
      duration: `${(duration / 1000).toFixed(2)}s`,
    },
    byBrowser,
    byViewport,
    failedTests: testCases.filter(t => t.status === 'failed'),
    criticalErrors: [...new Set(errors)],
    screenshots: [...new Set(screenshots)],
  };
}

function generateHtml(data: ReportData): string {
  const { summary, byBrowser, byViewport, failedTests, criticalErrors, screenshots } = data;
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ÉCLAT PATISSERIE - Playwright Test Report</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1a1a1a; background: #fafafa; padding: 20px; }
    .container { max-width: 1200px; margin: 0 auto; }
    header { background: linear-gradient(135deg, #3d2b1f 0%, #2d1b10 100%); color: #fff; padding: 40px 20px; border-radius: 12px; margin-bottom: 30px; text-align: center; }
    h1 { font-size: 2.5rem; margin-bottom: 10px; }
    .subtitle { opacity: 0.9; font-size: 1.1rem; }
    .meta { display: flex; gap: 20px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
    .meta-item { background: rgba(255,255,255,0.15); padding: 8px 16px; border-radius: 8px; font-size: 0.9rem; }
    
    .summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px; }
    .stat-card { background: #fff; border-radius: 12px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); text-align: center; border-top: 4px solid #c9a876; }
    .stat-value { font-size: 2.5rem; font-weight: 700; color: #2d1b10; }
    .stat-label { color: #666; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px; margin-top: 4px; }
    .stat-card.passed { border-top-color: #28a745; }
    .stat-card.failed { border-top-color: #dc3545; }
    .stat-card.skipped { border-top-color: #ffc107; }
    .stat-card.duration { border-top-color: #c9a876; }
    
    .section { background: #fff; border-radius: 12px; padding: 24px; margin-bottom: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .section-title { font-size: 1.25rem; font-weight: 600; margin-bottom: 16px; color: #2d1b10; display: flex; align-items: center; gap: 10px; }
    .section-title::before { content: ''; width: 4px; height: 24px; background: #c9a876; border-radius: 2px; }
    
    .table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .table th, .table td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #eee; }
    .table th { background: #f8f5f0; font-weight: 600; color: #3d2b1f; }
    .table tr:hover td { background: #fdfbf7; }
    
    .badge { display: inline-block; padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; }
    .badge-passed { background: #d4edda; color: #155724; }
    .badge-failed { background: #f8d7da; color: #721c24; }
    .badge-skipped { background: #fff3cd; color: #856404; }
    
    .error-list { list-style: none; padding: 0; }
    .error-list li { background: #fff5f5; border-left: 4px solid #dc3545; padding: 12px 16px; margin-bottom: 8px; border-radius: 4px; font-family: monospace; font-size: 0.85rem; color: #721c24; }
    
    .screenshot-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
    .screenshot-item { background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .screenshot-item img { width: 100%; height: auto; display: block; }
    .screenshot-item figcaption { padding: 12px; font-size: 0.85rem; color: #666; }
    
    .progress-bar { height: 8px; background: #e9ecef; border-radius: 4px; overflow: hidden; margin: 16px 0; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #c9a876, #e8d5b7); border-radius: 4px; transition: width 0.3s ease; }
    
    footer { text-align: center; padding: 40px 20px; color: #999; font-size: 0.85rem; }
    .status-passed { color: #28a745; font-weight: 600; }
    .status-failed { color: #dc3545; font-weight: 600; }
    .status-skipped { color: #ffc107; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>🧪 ÉCLAT PATISSERIE - Playwright Test Report</h1>
      <p class="subtitle">Automated E2E Test Results</p>
      <div class="meta">
        <div class="meta-item">📅 ${new Date(data.timestamp).toLocaleString()}</div>
        <div class="meta-item">⏱️ Duration: ${data.summary.duration}</div>
        <div class="meta-item">🌐 Browsers: ${Object.keys(data.byBrowser).length}</div>
        <div class="meta-item">📱 Viewports: ${Object.keys(data.byViewport).length}</div>
      </div>
    </header>

    <div class="container">
      <!-- Summary Stats -->
      <div class="summary-grid">
        <div class="stat-card passed">
          <div class="stat-value">${data.summary.passed}</div>
          <div class="stat-label">Passed</div>
        </div>
        <div class="stat-card failed">
          <div class="stat-value">${data.summary.failed}</div>
          <div class="stat-label">Failed</div>
        </div>
        <div class="stat-card skipped">
          <div class="stat-value">${data.summary.skipped}</div>
          <div class="stat-label">Skipped</div>
        </div>
        <div class="stat-card duration">
          <div class="stat-value">${data.summary.passRate}%</div>
          <div class="stat-label">Pass Rate</div>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${data.summary.passRate}%"></div>
      </div>

      <!-- By Browser -->
      <section class="section">
        <h2 class="section-title">📊 Results by Browser</h2>
        <table class="table">
          <thead>
            <tr><th>Browser</th><th>Total</th><th>✅ Passed</th><th>❌ Failed</th><th>⏭️ Skipped</th><th>Pass Rate</th></tr>
          </thead>
          <tbody>
            ${Object.entries(data.byBrowser).map(([browser, stats]) => `
              <tr>
                <td><strong>${browser}</strong></td>
                <td>${stats.passed + stats.failed + stats.skipped}</td>
                <td class="status-passed">${stats.passed}</td>
                <td class="status-failed">${stats.failed}</td>
                <td class="status-skipped">${stats.skipped}</td>
                <td>${((stats.passed / (stats.passed + stats.failed + stats.skipped)) * 100).toFixed(1)}%</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>

      <!-- By Viewport -->
      <section class="section">
        <h2 class="section-title">📱 Results by Viewport</h2>
        <table class="table">
          <thead>
            <tr><th>Viewport</th><th>Total</th><th>✅ Passed</th><th>❌ Failed</th><th>⏭️ Skipped</th><th>Pass Rate</th></tr>
          </thead>
          <tbody>
            ${Object.entries(data.byViewport).map(([viewport, stats]) => `
              <tr>
                <td><strong>${viewport}</strong></td>
                <td>${stats.passed + stats.failed + stats.skipped}</td>
                <td class="status-passed">${stats.passed}</td>
                <td class="status-failed">${stats.failed}</td>
                <td class="status-skipped">${stats.skipped}</td>
                <td>${((stats.passed / (stats.passed + stats.failed + stats.skipped)) * 100).toFixed(1)}%</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>

      <!-- Failed Tests -->
      ${data.failedTests.length > 0 ? `
      <section class="section">
        <h2 class="section-title">❌ Failed Tests (${data.failedTests.length})</h2>
        <table class="table">
          <thead>
            <tr><th>Test</th><th>Browser</th><th>Viewport</th><th>Duration</th><th>Errors</th></tr>
          </thead>
          <tbody>
            ${data.failedTests.map(test => `
              <tr>
                <td><strong>${test.title}</strong></td>
                <td>${test.browser}</td>
                <td>${test.viewport}</td>
                <td>${(test.duration / 1000).toFixed(2)}s</td>
                <td><pre style="font-size: 0.75rem; max-width: 300px; overflow: auto;">${test.errors.join('\n')}</pre></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </section>
      ` : '<section class="section"><h2 class="section-title">✅ No Failed Tests</h2><p style="color: #28a745; font-weight: 600;">All tests passed! 🎉</p></section>'}

      <!-- Critical Errors -->
      ${data.criticalErrors.length > 0 ? `
      <section class="section">
        <h2 class="section-title">⚠️ Critical Errors</h2>
        <ul class="error-list">
          ${data.criticalErrors.map(err => `<li>${err}</li>`).join('')}
        </ul>
      </section>
      ` : ''}

      <!-- Screenshots -->
      ${data.screenshots.length > 0 ? `
      <section class="section">
        <h2 class="section-title">📸 Screenshots (${data.screenshots.length})</h2>
        <div class="screenshot-grid">
          ${data.screenshots.map(screenshot => `
            <figure class="screenshot-item">
              <img src="file://${screenshot}" alt="Screenshot" loading="lazy">
              <figcaption>${path.basename(screenshot)}</figcaption>
            </figure>
          `).join('')}
        </div>
      </section>
      ` : ''}

      <footer>
        <p>Generated by Playwright Test Reporter • ${new Date().toLocaleString()}</p>
        <p>ÉCLAT PATISSERIE • Luxury Cake Studio</p>
      </footer>
    </div>
  </body>
</html>
  `;
}

/**
 * Generate JSON summary for CI/CD
 */
export function generateJsonSummary(resultsPath: string, outputPath: string): void {
  const results = JSON.parse(fs.readFileSync(resultsPath, 'utf-8'));
  const data = processResults(results);
  
  const summary = {
    timestamp: data.timestamp,
    summary: data.summary,
    byBrowser: data.byBrowser,
    byViewport: data.byViewport,
    failedCount: data.failedTests.length,
    criticalErrors: data.criticalErrors,
    screenshotCount: data.screenshots.length,
  };
  
  fs.writeFileSync(outputPath, JSON.stringify(summary, null, 2));
  console.log(`📋 JSON summary generated: ${outputPath}`);
}

/**
 * Generate JUnit XML for CI/CD
 */
export function generateJUnitXml(resultsPath: string, outputPath: string): void {
  const results = JSON.parse(fs.readFileSync(resultsPath, 'utf-8'));
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<testsuites>\n';
  
  for (const suite of results.suites || []) {
    xml += `  <testsuite name="${suite.title}" tests="${suite.specs?.length || 0}">\n`;
    
    for (const spec of suite.specs || []) {
      for (const result of spec.results || []) {
        const status = result.status;
        const time = (result.duration / 1000).toFixed(3);
        
        xml += `    <testcase name="${spec.title.replace(/"/g, '&quot;')}" classname="${suite.title}" time="${time}">\n`;
        
        if (status === 'failed') {
          xml += `      <failure message="Test failed">${result.errors?.map((e: any) => e.message).join('\n') || 'Test failed'}</failure>\n`;
        } else if (status === 'skipped') {
          xml += `      <skipped/>\n`;
        } else if (status === 'timedout') {
          xml += `      <error message="Test timed out">Test exceeded timeout</error>\n`;
        }
        
        xml += '    </testcase>\n';
      }
    }
    
    xml += '  </testsuite>\n';
  }
  
  xml += '</testsuites>';
  
  fs.writeFileSync(outputPath, xml);
  console.log(`📄 JUnit XML generated: ${outputPath}`);
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  const resultsPath = args[0] || 'test-results/results.json';
  const outputDir = args[1] || 'test-report';
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  generateHtmlReport(resultsPath, path.join(outputDir, 'index.html'));
  generateJsonSummary(resultsPath, path.join(outputDir, 'summary.json'));
  generateJUnitXml(resultsPath, path.join(outputDir, 'junit.xml'));
  
  console.log('✅ All reports generated successfully!');
}