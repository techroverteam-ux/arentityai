import AREntityClient from './src/index';

// Initialize client
const client = new AREntityClient({
  apiUrl: 'http://localhost:3001'
});

// Example 1: Analyze code for security issues
async function example1() {
  const code = `
    function login(username, password) {
      const query = "SELECT * FROM users WHERE username='" + username + "'";
      db.query(query);
    }
  `;
  
  const result = await client.analyzeCode(code, {
    role: 'Developer',
    username: 'demo-user'
  });
  
  console.log('Security Analysis:', result);
}

// Example 2: Scan project for vulnerabilities
async function example2() {
  const report = await client.scanSecurity('../backend', 'demo-user');
  console.log('Security Report:', report);
}

// Example 3: Get SBOM analysis
async function example3() {
  const sbom = await client.analyzeSBOM('../backend', 'demo-user');
  console.log('SBOM Report:', sbom);
}

// Example 4: Get user metrics
async function example4() {
  const metrics = await client.getMetrics('demo-user');
  console.log('User Metrics:', metrics);
}

// Run examples
example1();
