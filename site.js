const filters = document.querySelector('#filters')
if (filters) {
  const buttons = [...filters.querySelectorAll('button')]
  const groups = document.querySelectorAll('main section')
  function show(kind) {
    groups.forEach(group => group.hidden = kind !== 'all' && group.id !== kind)
    buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.kind === kind))
  }
  filters.hidden = false
  buttons.forEach(button => button.onclick = () => show(button.dataset.kind))
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      show('all')
      target.scrollIntoView()
    }
  })
}
document.querySelectorAll('.copy').forEach(button => {
  button.onclick = async () => {
    const source = button.previousElementSibling
    try {
      await navigator.clipboard.writeText(source.textContent)
      button.textContent = 'Copied'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(source)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      button.textContent = 'Selected – press Ctrl+C or ⌘C'
    }
    setTimeout(() => button.textContent = 'Copy BibTeX', 3500)
  }
})
