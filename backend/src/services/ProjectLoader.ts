import fs from 'fs';
import path from 'path';

export interface FileChunk {
  filePath: string;
  content: string;
  lines: string;
}

export class ProjectLoader {
  private ignoreDirs = ['node_modules', '.git', 'dist', 'build', '.next', 'coverage'];
  private ignoreFiles = ['.env', '.env.local', 'package-lock.json', 'yarn.lock'];
  private allowedPaths: string[] = [];

  setAllowedPaths(paths: string[]): void {
    this.allowedPaths = paths;
  }

  isPathAllowed(requestedPath: string): boolean {
    if (this.allowedPaths.length === 0) return true;
    return this.allowedPaths.some(allowed => requestedPath.startsWith(allowed));
  }

  loadProject(projectPath: string): FileChunk[] {
    if (!this.isPathAllowed(projectPath)) {
      throw new Error(`Access denied: ${projectPath} is not in allowed paths`);
    }
    const chunks: FileChunk[] = [];
    this.traverseDirectory(projectPath, projectPath, chunks);
    return chunks;
  }

  private traverseDirectory(basePath: string, currentPath: string, chunks: FileChunk[]): void {
    const items = fs.readdirSync(currentPath);

    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        if (!this.ignoreDirs.includes(item)) {
          this.traverseDirectory(basePath, fullPath, chunks);
        }
      } else if (stat.isFile()) {
        if (!this.ignoreFiles.includes(item) && this.isTextFile(item)) {
          try {
            const content = fs.readFileSync(fullPath, 'utf-8');
            const lines = content.split('\n').length;
            const relativePath = path.relative(basePath, fullPath);
            
            if (content.length < 50000) {
              chunks.push({
                filePath: relativePath,
                content: content,
                lines: `${lines} lines`,
              });
            }
          } catch (error) {
            // Skip files that can't be read
          }
        }
      }
    }
  }

  private isTextFile(filename: string): boolean {
    const textExtensions = [
      '.js', '.ts', '.jsx', '.tsx', '.py', '.java', '.cpp', '.c', '.h',
      '.css', '.scss', '.html', '.json', '.md', '.txt', '.yaml', '.yml',
      '.xml', '.sql', '.sh', '.go', '.rs', '.php', '.rb', '.swift', '.kt'
    ];
    return textExtensions.some(ext => filename.endsWith(ext));
  }
}
