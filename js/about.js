document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.star');
    let ratingValue = 0;

    stars.forEach(star => {
        star.addEventListener('click', () => {
            ratingValue = star.getAttribute('data-value');
            resetStars();
            highlightStars(ratingValue);
        });
    });

    document.getElementById('feedbackForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const review = document.getElementById('review').value;
        if (ratingValue > 0 && review) {
            console.log(`Rating: ${ratingValue}, Review: ${review}`);
            document.getElementById('thankYouMessage').classList.remove('hidden');
            document.getElementById('feedbackForm').reset();
            resetStars();
            ratingValue = 0;
            alert('Thank you for your feedback!');
        }
    });

    function resetStars() {
        stars.forEach(star => {
            star.classList.remove('selected');
        });
    }

    function highlightStars(rating) {
        stars.forEach(star => {
            if (star.getAttribute('data-value') <= rating) {
                star.classList.add('selected');
            }
        });
    }
});
