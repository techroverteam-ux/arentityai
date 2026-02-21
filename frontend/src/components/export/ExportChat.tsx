export function exportChat(messages: any[], sessionTitle: string) {
  const content = messages.map(m => 
    `[${m.role.toUpperCase()}]\n${m.content}\n\n`
  ).join('');
  
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sessionTitle}-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
