document.addEventListener('DOMContentLoaded', () => {
  // Mise à jour automatique de l'année
  ['year','year2','year3'].forEach(id=>{
    let el=document.getElementById(id);
    if(el) el.textContent=new Date().getFullYear();
  });

  // Menu burger (mobile)
  ['hamburger','hamburger2','hamburger3'].forEach(id=>{
    let btn=document.getElementById(id);
    if(btn){
      btn.addEventListener('click',()=>{
        let nav=document.querySelector('.nav');
        nav.style.display = (nav.style.display==='flex') ? 'none' : 'flex';
        nav.style.flexDirection='column';
      });
    }
  });

  // Boutons WhatsApp
  document.querySelectorAll('.btn.whatsapp').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.preventDefault();
      let name=encodeURIComponent(btn.dataset.name);
      let price=encodeURIComponent(btn.dataset.price);
      let num='237670894047'; // Remplacer par votre numéro
      let msg=encodeURIComponent(`Bonjour, je voudrais commander : ${decodeURIComponent(name)} (Prix: ${decodeURIComponent(price)} FCFA).`);
      window.location.href=`https://wa.me/${num}?text=${msg}`;
    });
  });
});
