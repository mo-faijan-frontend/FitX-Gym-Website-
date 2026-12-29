var typed = new Typed('#element', {
  strings: ['Transform your body,'],
  typeSpeed: 70,
  showCursor: false,
  
onComplete:function(){

  var typed = new Typed('#element2', {
    strings: ['Transform your life'],
    typeSpeed: 70,
  });
  
    }
    });

  // 1. बटन और मेनू बॉक्स को पहचानना
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('navlinks');

  // 2. जब बटन पर क्लिक हो
  menuBtn.addEventListener('click', (event) => {
    // क्लिक को बाहर फैलने से रोकना
    event.stopPropagation(); 
    // 'hidden' क्लास को हटाना या लगाना (दिखाना/छिपाना)
    navLinks.classList.toggle('hidden');
    navLinks.classList.toggle('flex');
  });

  // 3. स्क्रीन पर कहीं भी बाहर क्लिक करने पर मेनू बंद करना (WhatsApp की तरह)
  document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
      navLinks.classList.add('hidden');
      navLinks.classList.remove('flex');
    }
  });


