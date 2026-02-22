import AREntityClient from './src/index';

// Initialize client
const client = new AREntityClient({
  apiUrl: 'http://localhost:3001'
});

async function main() {
  // Example 1: Analyze code
  console.log('Analyzing code...');
  const codeAnalysis = await client.analyzeCode(`
    function calculateTotal(items) {
      let total = 0;
      for (let i = 0; i < items.length; i++) {
        total += items[i].price;
      }
      return total;
    }
  `, { role: 'Developer', username: 'demo-user' });
  console.log('Code Analysis:', codeAnalysis);

  // Example 2: Security scan
  console.log('\nScanning for security issues...');
  const securityScan = await client.scanSecurity('./src', 'demo-user');
  console.log('Security Scan:', securityScan);

  // Example 3: SBOM analysis
  console.log('\nAnalyzing SBOM...');
  const sbomAnalysis = await client.analyzeSBOM('./', 'demo-user');
  console.log('SBOM Analysis:', sbomAnalysis);

  // Example 4: Get metrics
  console.log('\nFetching metrics...');
  const metrics = await client.getMetrics('demo-user');
  console.log('Metrics:', metrics);
}

main().catch(console.error);
