const modal = document.getElementById('video-modal');
const mainVideoPlayer = document.getElementById('main-video-player');
const videoCards = document.querySelectorAll('.video-card');
const closeModalBtn = document.querySelector('.close-modal');

videoCards.forEach(card => {
    card.addEventListener('click', () => {
        const videoPath = card.getAttribute('data-video');
        
        mainVideoPlayer.src = videoPath;
        mainVideoPlayer.load();
        modal.style.display = 'flex';
        mainVideoPlayer.play();
        
        document.body.style.overflow = 'hidden'; 
    });
});

const closeVideoModal = () => {
    modal.style.display = 'none';
    mainVideoPlayer.pause();
    mainVideoPlayer.src = ""; 
    document.body.style.overflow = 'auto';
};

if (closeModalBtn) closeModalBtn.onclick = closeVideoModal;
window.onclick = (e) => { if (e.target === modal) closeVideoModal(); };

const bookingForm = document.getElementById('booking-form');
const contactContainer = document.querySelector('.contact-container');
const clientNameInput = document.getElementById('client-name');
const whatsappBtn = document.getElementById('form-whatsapp-btn');

if (whatsappBtn) {
    const baseNumber = "2348162402492"; 
    
    whatsappBtn.href = `https://wa.me/${baseNumber}?text=Hello%20Dee,%20I%20just%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project!`;
    whatsappBtn.target = "_blank";
    if (clientNameInput) {
        clientNameInput.addEventListener('input', (e) => {
            const name = encodeURIComponent(e.target.value);
            whatsappBtn.href = `https://wa.me/${baseNumber}?text=Hello%20Dee,%20my%20name%20is%20${name}.%20I%20just%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project!`;
        });
    }
}

if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('form-submit-btn');
        const originalBtnText = submitBtn.innerText;
        
        submitBtn.innerText = "Sending...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;

        const formData = new FormData(e.target);
        const name = clientNameInput.value || "there";

        try {
            const response = await fetch(e.target.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                contactContainer.style.minHeight = contactContainer.offsetHeight + "px";
                contactContainer.innerHTML = `
                    <div style="text-align: center; padding: 50px 20px; animation: fadeIn 0.6s ease forwards;">
                        <div style="font-size: 4rem; margin-bottom: 20px;">✉️</div>
                        <h3 style="color: var(--primary); font-size: 2rem; margin-bottom: 15px;">Inquiry Sent, ${name}!</h3>
                        <p style="color: #aaa; max-width: 400px; margin: 0 auto 30px;">Your details have been delivered to Dee's inbox. Expect a response shortly.</p>
                        <button onclick="window.location.reload()" class="btn" style="width: auto; padding: 12px 40px;">Back to Form</button>
                    </div>
                `;
            } else {
                throw new Error();
            }
        } catch (error) {
            alert("Submission failed. Please try again or use the WhatsApp button.");
            submitBtn.innerText = originalBtnText;
            submitBtn.style.opacity = "1";
            submitBtn.disabled = false;
        }
    });
}