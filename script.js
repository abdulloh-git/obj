const cart = cartObj();
console.log(cart);
let delivery = 9000;
let message = `you ordered`;
for (const key in cart) {
    message += " " + key;
    console.log(message);
    for (const key2 in cart[key]) {
        if  (key2 == "info") {
            message += " " + cart[key][key2];
            console.log(message);
        }else if (key2 == "price") {
            delivery += " " + cart[key][key2];
            console.log(delivery);
        }
    }
}

console.log(`${message} | total price: ${delivery}  sum with delivery  (9000) `);
