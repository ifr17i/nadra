// الأزرار الخطيرة (إنهاء، طرد، قفل) تحتاج ضغطتين عشان ما تنضغط بالغلط
document.addEventListener('click',e=>{const b=e.target.closest('[data-sure]');if(!b||b.disabled||b.classList.contains('sure'))return;
  e.stopImmediatePropagation();e.preventDefault();const t=b.innerHTML;b.classList.add('sure');b.textContent=b.dataset.sure||'متأكد؟ اضغط مرة ثانية';
  setTimeout(()=>{if(b.isConnected){b.classList.remove('sure');b.innerHTML=t}},3000)},true);
