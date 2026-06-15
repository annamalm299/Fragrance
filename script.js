// Select all "Add to Cart" buttons
const cartButtons = document.querySelectorAll('.add-to-cart');

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.parentElement.querySelector('h3').innerText;
        alert(`${productName} has been added to your cart!`);
    });
});

// Hamburger Menu Toggle Logic
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    // This prints to your DevTools console to prove the click works!
    console.log("Hamburger was clicked!"); 
    
    // This toggles the menu
    navMenu.classList.toggle('active');
});

// Contact Form Logic
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function(event) {
    // This stops the page from automatically refreshing when you submit
    event.preventDefault(); 
    
    // Show a success message
    alert("Thank you for your message! Our team will get back to you shortly.");
    
    // Clear out the boxes so it's ready for a new message
    contactForm.reset(); 
});