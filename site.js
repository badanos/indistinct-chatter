const motion = matchMedia('(hover:hover) and (min-width:901px) and (prefers-reduced-motion:no-preference)')
for (const panel of document.querySelectorAll('.panel')) {
  const video = panel.querySelector('video')
  let timer
  function stop() {
    clearTimeout(timer)
    panel.classList.remove('playing')
    video.pause()
  }
  panel.addEventListener('pointerenter', () => {
    if (!motion.matches) return
    timer = setTimeout(async () => {
      try {
        video.muted = true
        await video.play()
        if (panel.matches(':hover') && motion.matches) panel.classList.add('playing')
        else stop()
      } catch { stop() }
    }, 650)
  })
  panel.addEventListener('pointerleave', stop)
  motion.addEventListener('change',stop)
  document.addEventListener('visibilitychange',stop)
}
const dialog = document.querySelector('dialog')
document.querySelectorAll('.still').forEach(still => {
  still.onclick = () => {
    const img = dialog.querySelector('img')
    img.src = still.firstElementChild.src
    img.alt = still.firstElementChild.alt
    dialog.showModal()
  }
})
dialog?.addEventListener('click',() => dialog.close())
