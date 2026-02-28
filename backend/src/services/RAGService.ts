import { FileChunk } from './ProjectLoader';

export class RAGService {
  retrieveRelevantChunks(chunks: FileChunk[], query: string, topK: number = 5): FileChunk[] {
    const scoredChunks = chunks.map(chunk => ({
      chunk,
      score: this.calculateRelevance(chunk, query),
    }));

    scoredChunks.sort((a, b) => b.score - a.score);
    return scoredChunks.slice(0, topK).map(sc => sc.chunk);
  }

  private calculateRelevance(chunk: FileChunk, query: string): number {
    const queryTokens = query.toLowerCase().split(/\s+/);
    const contentLower = chunk.content.toLowerCase();
    const filePathLower = chunk.filePath.toLowerCase();

    let score = 0;

    for (const token of queryTokens) {
      // Escape special regex characters
      const escapedToken = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const contentMatches = (contentLower.match(new RegExp(escapedToken, 'g')) || []).length;
      const pathMatches = (filePathLower.match(new RegExp(escapedToken, 'g')) || []).length;
      
      score += contentMatches * 1;
      score += pathMatches * 5;
    }

    return score;
  }

  formatContext(chunks: FileChunk[]): string {
    if (chunks.length === 0) return 'No relevant project files found.';

    return chunks
      .map(chunk => `
FILE: ${chunk.filePath} (${chunk.lines})
\`\`\`
${chunk.content.slice(0, 800)}
\`\`\`
`)
      .join('\n');
  }
}
