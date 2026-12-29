export function mountCitation() {
  const button = document.querySelector('#copy-citation');
  const code = document.querySelector('#bibtex');
  const status = document.querySelector('#citation-status');
  if (!(button instanceof HTMLButtonElement) || !(code instanceof HTMLElement) || !(status instanceof HTMLElement)) return;
  const chinese = document.documentElement.lang === 'zh-CN';
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await navigator.clipboard.writeText(code.textContent || '');
      status.textContent = chinese ? '已复制' : 'Copied';
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(code);
      status.textContent = selection
        ? (chinese ? '已选中，请手动复制' : 'Selected; copy manually')
        : (chinese ? '请选中下方文字手动复制' : 'Select the text below to copy');
    } finally {
      button.disabled = false;
    }
  });
}
