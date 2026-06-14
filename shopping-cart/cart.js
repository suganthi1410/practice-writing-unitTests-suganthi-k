//step 1 : Adding items to shopping cart
function addItem(cart, item, quantity) {
    if (!item || quantity <= 0) {
        return cart; 
    }

    if (!cart[item]) {
        cart[item] = quantity;
    } else {
        cart[item] += quantity;
    }

    return cart;
}
//step 2 : Removing items from cart
function removeItem(cart, item) {
    if (cart[item]) {
        delete cart[item];
    }
    return cart;
}
//Total items in cart
function getTotalItems(cart) {
    let total = 0;

    for (let key in cart) {
        total += cart[key];
    }
    return total;
}

module.exports = { addItem, removeItem, getTotalItems };
