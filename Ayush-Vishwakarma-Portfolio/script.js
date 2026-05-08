// Mobile nav
// Mobile navigation toggle
function toggleMob() {
  document.getElementById('mobNav').classList.toggle('open');
}

// Mobile menu toggle for hamburger
function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  const hamburger = document.getElementById('hamburger');
  
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const navMenu = document.getElementById('navMenu');
      const hamburger = document.getElementById('hamburger');
      navMenu.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });
});

// Scroll top
window.addEventListener('scroll',()=>{
  document.getElementById('stbtn').classList.toggle('show',window.scrollY>400);
});

// Fade-in observer
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
      e.target.classList.add('vis');
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
});
document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

// Cert modal
// Open certificate modal
function openModal(src, title) {
  document.getElementById('modalImg').src = src;
  document.getElementById('modalImg').alt = title;
  document.getElementById('certModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
// Close certificate modal
function closeModal(e, force) {
  if (force || e && e.target === document.getElementById('certModal')) {
    document.getElementById('certModal').classList.remove('open');
    document.body.style.overflow = '';
  }
}
// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal(null, true);
});

// Contact form — sends via mailto (SMTP relay)
// Initialize EmailJS
emailjs.init("zmUtaRJsY6DpQyKsr");

async function sendMsg(){
  const name=document.getElementById('fname').value.trim();
  const email=document.getElementById('femail').value.trim();
  const subject=document.getElementById('fsubject').value.trim();
  const msg=document.getElementById('fmsg').value.trim();
  const btn=document.getElementById('fsendBtn');
  const msgEl=document.getElementById('formMsg');

  // Enhanced validation
  if(!name||!email||!msg){
    msgEl.textContent='⚠ Please fill in Name, Email and Message.';
    msgEl.className='form-msg err';msgEl.style.display='block';return;
  }
  if(name.length < 2){
    msgEl.textContent='⚠ Name must be at least 2 characters long.';
    msgEl.className='form-msg err';msgEl.style.display='block';return;
  }
  if(!/[^\s@]+@[^\s@]+\.[^\s@]+/.test(email)){
    msgEl.textContent='⚠ Please enter a valid email address.';
    msgEl.className='form-msg err';msgEl.style.display='block';return;
  }
  if(msg.length < 10){
    msgEl.textContent='⚠ Message must be at least 10 characters long.';
    msgEl.className='form-msg err';msgEl.style.display='block';return;
  }

  btn.disabled=true;btn.textContent='Sending...';

  try{
    // Use EmailJS
    const response = await emailjs.send(
      "service_xo900vf",
      "template_o20kztf",
      {
        from_name: name,
        from_email: email,
        subject: subject || 'Portfolio Inquiry – ' + name,
        message: msg,
        reply_to: email
      }
    ).then(function(response) {
      console.log('=== EMAILJS DEBUG INFO ===');
      console.log('EmailJS Response:', response);
      console.log('Response Status:', response.status);
      console.log('Response Text:', response.text);
      console.log('Full Response Object:', JSON.stringify(response, null, 2));
      console.log('========================');

      if(response.status === 200){
        msgEl.textContent='✅ Message sent! I\'ll get back to you soon.';
        msgEl.className='form-msg ok';msgEl.style.display='block';
        document.getElementById('fname').value='';
        document.getElementById('femail').value='';
        document.getElementById('fsubject').value='';
        document.getElementById('fmsg').value='';
      }else{
        throw new Error('Failed to send message');
      }
    });
      document.getElementById('fsubject').value='';
      document.getElementById('fmsg').value='';
    }else{
      throw new Error('Failed to send message');
    }
  }catch(err){
    console.error('EmailJS Error:', err);
    let errorMsg = '❌ Failed to send message.';
    if(err.text){
      if(err.text.includes('Invalid public key')){
        errorMsg += ' Check your Public Key.';
      }else if(err.text.includes('Invalid service ID')){
        errorMsg += ' Check your Service ID.';
      }else if(err.text.includes('Invalid template ID')){
        errorMsg += ' Check your Template ID.';
      }else{
        errorMsg += ' ' + err.text;
      }
    }else{
      errorMsg += ' ' + err.message;
    }
    msgEl.textContent=errorMsg;
    msgEl.className='form-msg err';msgEl.style.display='block';
  }

  btn.disabled=false;btn.textContent='Send Message →';
}


// Image Lightbox
function openImgLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('imgLightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeImgLightbox() {
  document.getElementById('imgLightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Download Resume
function downloadResume() {
  // Open resume in new tab
  window.open('https://app.enhancv.com/share/c69b8abe/?utm_medium=growth&utm_campaign=share-resume&utm_source=dynamic', '_blank');
  
  // You can also trigger a download if you have a PDF file
  // Uncomment and update the path when you have the PDF:
  /*
  const link = document.createElement('a');
  link.href = 'path/to/Ayush_Vishwakarma_Resume.pdf';
  link.download = 'Ayush_Vishwakarma_Resume.pdf';
  link.click();
  */
}

// Download Portfolio
function downloadPortfolio() {
  // Option 1: Save current page as HTML
  const blob = new Blob([document.documentElement.outerHTML], { type: 'text/html' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'Ayush_Vishwakarma_Portfolio.html';
  link.click();
  
  // Option 2: If you have a PDF portfolio, use this instead:
  /*
  const link = document.createElement('a');
  link.href = 'path/to/portfolio.pdf';
  link.download = 'Ayush_Vishwakarma_Portfolio.pdf';
  link.click();
  */
}

// Escape key closes lightbox
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeImgLightbox();
  }
});
