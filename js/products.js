//  popup message on clicking add to cart button 
Array.from(document.getElementsByClassName('add-to-carts')).forEach(button => {
    button.addEventListener('click', function () {
        alert('Dear customer, the item you have selected is added to cart successfully!');
    })
});
//popup message on clicking buy now
Array.from(document.getElementsByClassName('buy-now')).forEach(button => {
    button.addEventListener('click', function () {
        alert('Dear customer, please add the payment methods.');
    })
});
// for search tab function 
function filterProducts() {
    const searchQuery =
        document.getElementById('search').value.toLowerCase();
    const products = document.querySelectorAll('.container');

    products.forEach(product => {
        const productName = product.querySelector('.container h3').textContent.toLowerCase(); 
            if (productName.includes(searchQuery)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}
//to prevent the page from scrolling while clicking the cart icon
document.getElementById('cart')
    .addEventListener('click',function(event){
        event.preventDefault();
    });