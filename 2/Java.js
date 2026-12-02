
document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("kesipkoy-contact-button");
    const contact = document.getElementById("kesipkoy-contact");

    if (!button || !contact) {
        console.error("Кнопка же байланыш блогу табылган жок!");
        return;
    }

    contact.hidden = true;

    button.addEventListener("click", function () {
        contact.hidden = !contact.hidden;

        button.textContent = contact.hidden
            ? "Академияга чалуу"
            : "Байланыш маалыматтарын жабуу";
    });

});
