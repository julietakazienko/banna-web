
document.addEventListener('DOMContentLoaded', ()=>{
  const items = document.querySelectorAll('.item');
  const toast = document.getElementById('toast');

  items.forEach(it=>{
    it.addEventListener('click', ()=>{
      const name = it.dataset.name || 'Prenda';
      const price = it.dataset.price || '';
      showToast(`Seleccionaste: ${name} — ${price}`);
      // TODO: aquí podés redirigir a personalización o abrir modal con más opciones
    });
  });

  let toastTimer = null;
  function showToast(text){
    if(toastTimer) clearTimeout(toastTimer);
    toast.textContent = text;
    toast.classList.add('show');
    toastTimer = setTimeout(()=>{
      toast.classList.remove('show');
    }, 2500);
  }
});
