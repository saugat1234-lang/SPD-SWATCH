document.getElementById('contact-form').addEventListener('submit', async function(event) {
    event.preventDefault(); 

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Disable form while processing
    const submitButton = this.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    // Display loading state
    const responseMessage = document.getElementById('response-message');
    responseMessage.textContent = 'Sending message...';

// Show alert message
    alert('Sending your message...');

    try {
        await new Promise(resolve => setTimeout(resolve, 1000));

        
        // Show alert message
        alert('Your massage has been sent...');
        
             // Display success message
        responseMessage.textContent = `Thank you, ${name}! Your message has been sent.`;
        responseMessage.style.color = 'black';
        
        // Clear the form
        this.reset();
    } catch (error) {
        // Handle error
        responseMessage.textContent = 'Sorry, there was an error sending your message. Please try again.';
        responseMessage.style.color = 'red';

    } finally {
        submitButton.disabled = false;
    }
});