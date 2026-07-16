import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'] });
const options = {
  logLevel: 'error',
  output: 'json',
  onlyCategories: ['performance'],
  port: chrome.port,
  formFactor: 'mobile',
  throttling: {
    rttMs: 150,
    throughputKbps: 1638.4,
    cpuSlowdownMultiplier: 4,
    requestLatencyMs: 562.5,
    downloadThroughputKbps: 1474.5600000000002,
    uploadThroughputKbps: 675,
  },
  screenEmulation: {
    mobile: true,
    width: 412,
    height: 823,
    deviceScaleFactor: 1.75,
    disabled: false,
  },
  emulatedUserAgent: 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36',
};

const runnerResult = await lighthouse('http://localhost:4322/', options);
const reportJson = runnerResult.report;
const report = JSON.parse(reportJson);

console.log('Mobile Performance Score:', report.categories.performance.score * 100);
console.log('LCP:', report.audits['largest-contentful-paint'].displayValue);
console.log('FCP:', report.audits['first-contentful-paint'].displayValue);
console.log('TBT:', report.audits['total-blocking-time'].displayValue);
console.log('CLS:', report.audits['cumulative-layout-shift'].displayValue);
console.log('SI:', report.audits['speed-index'].displayValue);

await chrome.kill();
