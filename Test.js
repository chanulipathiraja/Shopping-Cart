let cart = [];

const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productQuantity = document.getElementById("productQuantity");
const discountInput = document.getElementById("discountInput");
const cartBody = document.getElementById("cartBody");

document.getElementById("addToCart").addEventListener("click", () => {
    const name = productName.value;
    const price = parseFloat(productPrice.value);
    const quantity = parseInt(productQuantity.value);

    if (!name || isNaN(price) || isNaN(quantity)) {
        alert("Please fill all fields!");
        return;
    }

    cart.push({ name, price, quantity });
    updateCart();

    productName.value = "";
    productPrice.value = "";
    productQuantity.value = "";
});

document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
});

discountInput.addEventListener("input", updateCart);

function updateCart() {
    cartBody.innerHTML = "";
    let subtotal = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>Rs.${item.price}</td>
                <td>${item.quantity}</td>
                <td>Rs.${itemTotal}</td>
                <td>
                    <button onclick="removeItem(${index})" 
                    style="background:red;color:white;padding:8px;border:none;border-radius:8px;">
                    Remove
                    </button>
                </td>
            </tr>
        `;
    });

    let discountPercent = parseFloat(discountInput.value) || 0;
    let discountAmount = subtotal * (discountPercent / 100);
    let total = subtotal - discountAmount;

    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("discount").textContent = discountAmount.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}