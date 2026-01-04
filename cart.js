let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
    let cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

    let grandTotal = 0;

    cart.forEach((item, index) => {
        let total = item.price * item.qty;
        grandTotal += total;

        cartBody.innerHTML += `
        <tr>
            <td>
                <img src="${item.image}" width="90" height="60" 
                     style="object-fit:cover;border-radius:6px;">
            </td>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button onclick="updateQty(${index}, -1)">-</button>
                ${item.qty}
                <button onclick="updateQty(${index}, 1)">+</button>
            </td>
            <td>₹${total}</td>
            <td>
                <button onclick="deleteItem(${index})">Remove</button>
            </td>
        </tr>`;
    });

    document.getElementById("grandTotal").innerText =
        "Grand Total: ₹" + grandTotal;

    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    displayCart();
}

function deleteItem(index) {
    cart.splice(index, 1);
    displayCart();
}

displayCart();
