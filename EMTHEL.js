

const orderButtons = document.querySelectorAll(".order-btn");




orderButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const product = button.dataset.product;

        document.getElementById("selectedProduct").value = product;

        document.getElementById("order").scrollIntoView({
            behavior: "smooth"
        });

    });

});


const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;

    const phone = document.getElementById("customerPhone").value;

    const product = document.getElementById("selectedProduct").value;

    const quantity = document.getElementById("quantity").value;


    // CREATE THE WHATSAPP MESSAGE

    const message =
        "Hello EMTHEL Enterprise!\n\n" +
        "I would like to place an order.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Product: " + product + "\n" +
        "Quantity: " + quantity;


   

    const businessNumber = "233XXXXXXXXX";



    const whatsappURL =
        "https://wa.me/" + businessNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});