let cart = [];
const whatsappNumber = "234XXXXXXXXXX"; // Replace with her business number

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <span>₦${item.price.toLocaleString()}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    cartCount.innerText = cart.length;
    cartTotal.innerText = total.toLocaleString();
}

// Attach this to your "Add to Vanity" buttons
document.querySelectorAll('.add-to-vanity').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const name = card.querySelector('.product-name').innerText;
        const priceText = card.querySelector('.price').innerText.replace('₦', '').replace(',', '');
        const price = parseInt(priceText);

        cart.push({ name, price });
        updateCartUI();
        alert(`${name} added to your vanity!`);
    });
});

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

function checkoutToWhatsApp() {
    if (cart.length === 0) return alert("Your vanity is empty!");

    let message = "Hello Flairgrance! I'd like to order:\n\n";
    cart.forEach(item => {
        message += `- ${item.name} (₦${item.price.toLocaleString()})\n`;
    });
    
    const total = document.getElementById('cart-total').innerText;
    message += `\n*Total: ₦${total}*`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
}

function openModal(title, price, notes) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalNotes').innerText = notes;
    // For a real app, you'd pass the image URL too
    document.getElementById('modalImg').src = "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=500";
    
    document.getElementById('productModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Close modal if user clicks outside the content
window.onclick = function(event) {
    let modal = document.getElementById('productModal');
    if (event.target == modal) {
        closeModal();
    }
}

function addToCartFromModal() {
    const name = document.getElementById('modalTitle').innerText;
    const priceText = document.getElementById('modalPrice').innerText.replace('₦', '').replace(',', '');
    const price = parseInt(priceText);

    // Call your existing cart function
    cart.push({ name, price });
    updateCartUI();
    closeModal();
    toggleCart(); // Open cart sidebar to show it worked
}

function sendEnquiry(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const msg = document.getElementById('message').value;
    const phone = "234XXXXXXXXXX"; // Miwa's business number
    
    const finalMsg = `Hello Flairgrance! My name is ${name}. \n\nEnquiry: ${msg}`;
    const encoded = encodeURIComponent(finalMsg);
    
    window.open(`https://wa.me/${phone}?text=${encoded}`, '_blank');
}