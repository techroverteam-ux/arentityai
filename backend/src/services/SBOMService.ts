import fs from 'fs';
import path from 'path';

interface Dependency {
  name: string;
  version: string;
  type: 'direct' | 'dev';
}

interface Vulnerability {
  package: string;
  version: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  cve: string;
  description: string;
  fixedIn?: string;
}

interface SBOMReport {
  dependencies: Dependency[];
  vulnerabilities: Vulnerability[];
  outdated: Array<{ name: string; current: string; latest: string }>;
  summary: {
    total: number;
    direct: number;
    dev: number;
    vulnerable: number;
    outdated: number;
  };
}

export class SBOMService {
  // Known vulnerable packages database (simplified)
  private knownVulnerabilities: Record<string, Vulnerability[]> = {
    'lodash': [
      { package: 'lodash', version: '<4.17.21', severity: 'HIGH', cve: 'CVE-2020-8203', description: 'Prototype pollution', fixedIn: '4.17.21' }
    ],
    'express': [
      { package: 'express', version: '<4.17.3', severity: 'MEDIUM', cve: 'CVE-2022-24999', description: 'Open redirect vulnerability', fixedIn: '4.17.3' }
    ],
    'axios': [
      { package: 'axios', version: '<0.21.2', severity: 'HIGH', cve: 'CVE-2021-3749', description: 'SSRF vulnerability', fixedIn: '0.21.2' }
    ],
    'jsonwebtoken': [
      { package: 'jsonwebtoken', version: '<9.0.0', severity: 'MEDIUM', cve: 'CVE-2022-23529', description: 'Token verification bypass', fixedIn: '9.0.0' }
    ]
  };

  async analyzeSBOM(projectPath: string): Promise<SBOMReport> {
    const dependencies = this.extractDependencies(projectPath);
    const vulnerabilities = this.checkVulnerabilities(dependencies);
    const outdated = this.checkOutdated(dependencies);

    return {
      dependencies,
      vulnerabilities,
      outdated,
      summary: {
        total: dependencies.length,
        direct: dependencies.filter(d => d.type === 'direct').length,
        dev: dependencies.filter(d => d.type === 'dev').length,
        vulnerable: vulnerabilities.length,
        outdated: outdated.length
      }
    };
  }

  private extractDependencies(projectPath: string): Dependency[] {
    const deps: Dependency[] = [];

    // Check package.json (Node.js)
    const packageJsonPath = path.join(projectPath, 'package.json');
    if (fs.existsSync(packageJsonPath)) {
      const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
      
      if (pkg.dependencies) {
        Object.entries(pkg.dependencies).forEach(([name, version]) => {
          deps.push({ name, version: version as string, type: 'direct' });
        });
      }
      
      if (pkg.devDependencies) {
        Object.entries(pkg.devDependencies).forEach(([name, version]) => {
          deps.push({ name, version: version as string, type: 'dev' });
        });
      }
    }

    // Check requirements.txt (Python)
    const reqPath = path.join(projectPath, 'requirements.txt');
    if (fs.existsSync(reqPath)) {
      const content = fs.readFileSync(reqPath, 'utf-8');
      content.split('\n').forEach(line => {
        const match = line.match(/^([a-zA-Z0-9_-]+)==(.+)$/);
        if (match) {
          deps.push({ name: match[1], version: match[2], type: 'direct' });
        }
      });
    }

    // Check pom.xml (Java/Maven)
    const pomPath = path.join(projectPath, 'pom.xml');
    if (fs.existsSync(pomPath)) {
      const content = fs.readFileSync(pomPath, 'utf-8');
      const depMatches = content.matchAll(/<artifactId>([^<]+)<\/artifactId>\s*<version>([^<]+)<\/version>/g);
      for (const match of depMatches) {
        deps.push({ name: match[1], version: match[2], type: 'direct' });
      }
    }

    return deps;
  }

  private checkVulnerabilities(dependencies: Dependency[]): Vulnerability[] {
    const vulns: Vulnerability[] = [];

    dependencies.forEach(dep => {
      const knownVulns = this.knownVulnerabilities[dep.name];
      if (knownVulns) {
        knownVulns.forEach(vuln => {
          if (this.isVersionVulnerable(dep.version, vuln.version)) {
            vulns.push({ ...vuln, version: dep.version });
          }
        });
      }
    });

    return vulns;
  }

  private checkOutdated(dependencies: Dependency[]): Array<{ name: string; current: string; latest: string }> {
    // Simplified - in production, query npm/pypi registry
    const outdated: Array<{ name: string; current: string; latest: string }> = [];
    
    const latestVersions: Record<string, string> = {
      'express': '4.18.2',
      'lodash': '4.17.21',
      'axios': '1.6.0',
      'react': '18.2.0',
      'jsonwebtoken': '9.0.2'
    };

    dependencies.forEach(dep => {
      const latest = latestVersions[dep.name];
      if (latest && this.compareVersions(dep.version.replace(/[\^~]/, ''), latest) < 0) {
        outdated.push({ name: dep.name, current: dep.version, latest });
      }
    });

    return outdated;
  }

  private isVersionVulnerable(current: string, vulnerable: string): boolean {
    const cleanCurrent = current.replace(/[\^~]/, '');
    
    if (vulnerable.startsWith('<')) {
      const targetVersion = vulnerable.substring(1);
      return this.compareVersions(cleanCurrent, targetVersion) < 0;
    }
    
    return cleanCurrent === vulnerable;
  }

  private compareVersions(v1: string, v2: string): number {
    const parts1 = v1.split('.').map(Number);
    const parts2 = v2.split('.').map(Number);
    
    for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 > p2) return 1;
      if (p1 < p2) return -1;
    }
    return 0;
  }

  formatReport(report: SBOMReport): string {
    let output = '# 📦 SBOM ANALYSIS REPORT\n\n';
    
    output += '## 📊 SUMMARY\n';
    output += `- Total Dependencies: ${report.summary.total}\n`;
    output += `- Direct: ${report.summary.direct} | Dev: ${report.summary.dev}\n`;
    output += `- 🔴 Vulnerable: ${report.summary.vulnerable}\n`;
    output += `- ⚠️ Outdated: ${report.summary.outdated}\n\n`;

    if (report.vulnerabilities.length > 0) {
      output += '## 🔴 VULNERABILITIES\n\n';
      report.vulnerabilities.forEach((vuln, idx) => {
        output += `### ${idx + 1}. ${vuln.package}@${vuln.version}\n`;
        output += `- **Severity:** ${vuln.severity}\n`;
        output += `- **CVE:** ${vuln.cve}\n`;
        output += `- **Issue:** ${vuln.description}\n`;
        output += `- **Fix:** Upgrade to ${vuln.fixedIn || 'latest'}\n\n`;
      });
    }

    if (report.outdated.length > 0) {
      output += '## ⚠️ OUTDATED PACKAGES\n\n';
      report.outdated.forEach(pkg => {
        output += `- **${pkg.name}:** ${pkg.current} → ${pkg.latest}\n`;
      });
      output += '\n';
    }

    output += '## 📋 ALL DEPENDENCIES\n\n';
    const direct = report.dependencies.filter(d => d.type === 'direct');
    const dev = report.dependencies.filter(d => d.type === 'dev');
    
    if (direct.length > 0) {
      output += '### Production Dependencies\n';
      direct.forEach(d => output += `- ${d.name}@${d.version}\n`);
      output += '\n';
    }
    
    if (dev.length > 0) {
      output += '### Dev Dependencies\n';
      dev.forEach(d => output += `- ${d.name}@${d.version}\n`);
    }

    return output;
  }
}
