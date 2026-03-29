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