document.addEventListener('DOMContentLoaded', ()=>{
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const modalClose = document.querySelector('.modal-close');

  toggle && toggle.addEventListener('click', ()=>{
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
  });

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
        if(window.innerWidth <= 900) navList.style.display = 'none';
      }
    })
  })

  const modalContent = {
    web: {
      title: 'Desain Web Eksklusif',
      text: 'Dapatkan website personal atau bisnis dengan nuansa laut yang elegan, tata letak halus, dan pengalaman pengunjung yang memikat.'
    },
    brand: {
      title: 'Identitas Visual Memikat',
      text: 'Membangun identitas merek yang konsisten, berkelas, dan mengesankan seperti gradasi cahaya di permukaan laut.'
    },
    portfolio: {
      title: 'Portofolio Artistik',
      text: 'Solusi portofolio digital yang menampilkan karya, cerita, dan keindahan visual Anda secara profesional dan mempesona.'
    },
    project1: {
      title: 'Proyek Ombak',
      text: 'Landing page dengan mood laut dan desain yang menyatu, ideal untuk brand kreatif dan produk premium.'
    },
    project2: {
      title: 'Proyek Biru',
      text: 'Identitas visual dengan palet biru elegan, tipografi lembut, dan detail yang membuat merek Anda berkilau.'
    },
    project3: {
      title: 'Proyek Senja',
      text: 'Portofolio digital yang berfokus pada karya artistik, kesan personal, dan pengalaman narasi yang memukau.'
    }
  };

  function openModal(key){
    const content = modalContent[key];
    if(!content) return;
    modalTitle.textContent = content.title;
    modalText.textContent = content.text;
    modalOverlay.classList.remove('hidden');
  }

  document.querySelectorAll('[data-modal]').forEach(button=>{
    button.addEventListener('click', ()=>{
      openModal(button.dataset.modal);
    });
  });

  modalClose && modalClose.addEventListener('click', ()=>{
    modalOverlay.classList.add('hidden');
  });

  modalOverlay && modalOverlay.addEventListener('click', (event)=>{
    if(event.target === modalOverlay){
      modalOverlay.classList.add('hidden');
    }
  });

  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Terima kasih! Pesan Anda telah dikirim (demo).');
    form.reset();
  });
});
