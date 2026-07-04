document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-Form');
    const statusDiv = document.getElementById('message');
    const btn = document.getElementById('btn');
    const builderEmail = 'ksaipriyakotini@gmail.com';
    

    const showStatus = function(message, color) {
        statusDiv.textContent = message;
        statusDiv.style.color = color;
    };

    const resetButton = function() {
        btn.innerText = 'Submit Request';
        btn.disabled = false;
    };

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('number').value.trim();
        const address = document.getElementById('address').value.trim();
        const service = document.getElementById('service').value;
        const description = document.getElementById('description').value.trim();

        if (!name || !Number || !email || !address || !service || !description) {
            showStatus('Please fill in all fields before submitting.', 'red');
            return;
        }

        btn.innerText = 'Opening email...';
        btn.disabled = true;
        showStatus('Preparing your request...', 'black');

        const subject = encodeURIComponent(`Cleaning Service Request from ${name}: ${service}`);
        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n `+
            `Address: ${address}\n `+
            `Service: ${service}\n\n `+
            `Request Details:\n${description}`
        );

        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(builderEmail)}&su=${subject}&body=${body};`
        const newWindow = window.open(gmailLink, '_blank');

        if (newWindow === null) {
            showStatus('Error: Could not open Gmail. Please allow pop-ups or open Gmail manually and try again.', 'red');
            resetButton();
            return;
        }

        showStatus('Gmail compose opened. Send the message from your Gmail account to complete the request.', 'green');
        contactForm.reset();
        resetButton();
    });
});