let navlinks = document.querySelectorAll('nav a');
let sections = document.querySelectorAll('section');

navlinks.forEach(link => {
  link.addEventListener('click', () => {
     

    let targetId = link.getAttribute('href').substring(1); // remove the '#' from href

    sections.forEach(section => {
      section.classList.remove('active');
    });

    document.getElementById(targetId).classList.add('active');
  });
});


    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartItemsList = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    let cart = [];
    let total = 0;

    function addToCart(event) {
        event.preventDefault();
        const button = event.currentTarget;
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);

        // Check if the item already exists in the cart
        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            // If it exists, just increase quantity
            existingItem.qty += 1;
        } else {
            // Otherwise, add as new item
            cart.push({ name, price, qty: 1 });
        }

        total += price;
        updateCartDisplay();
    }

    function updateCartDisplay() {
        cartItemsList.innerHTML = '';

        cart.forEach((item, index) => {
            const li = document.createElement('li');
 li.textContent = `${item.name} - ₹${item.price.toFixed(2)} × ${item.qty} = ₹${(item.price * item.qty)
  .toFixed(2)} `;

            // Remove button
            const removeButton = document.createElement('button');
            removeButton.textContent = '❌';
            removeButton.style.marginLeft = '10px';
            removeButton.addEventListener('click', () => removeFromCart(index));

            // Decrease quantity button
            const decreaseButton = document.createElement('button');
            decreaseButton.textContent = '-';
            decreaseButton.style.marginLeft = '10px';
            decreaseButton.addEventListener('click', () => decreaseQuantity(index));

            // Increase quantity button
            const increaseButton = document.createElement('button');
            increaseButton.textContent = '+';
            increaseButton.style.marginLeft = '5px';
            increaseButton.addEventListener('click', () => increaseQuantity(index));

            li.appendChild(decreaseButton);
            li.appendChild(increaseButton);
            li.appendChild(removeButton);

            cartItemsList.appendChild(li);
        });

        cartTotal.textContent = total.toFixed(2);
    }

    function increaseQuantity(index) {
        cart[index].qty += 1;
        total += cart[index].price;
        updateCartDisplay();
    }

    function decreaseQuantity(index) {
        if (cart[index].qty > 1) {
            cart[index].qty -= 1;
            total -= cart[index].price;
        } else {
            removeFromCart(index);
        }
        updateCartDisplay();
    }

    function removeFromCart(index) {
        total -= cart[index].price * cart[index].qty;
        cart.splice(index, 1);
        updateCartDisplay();
    }

    addToCartButtons.forEach(button =>
        button.addEventListener('click', addToCart)
    );

