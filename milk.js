const whatsappNumber = "03173535952";

function whatsappOrder(product) {
    const message = `Hello M/R Milk Shop! I want to order: ${product}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

function openWhatsApp() {
    const message = "Hello M/R Milk Shop! I want to contact you.";
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}