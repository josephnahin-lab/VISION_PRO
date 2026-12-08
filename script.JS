const contactForm = document.querySelector(".contact-form");
const emailAddress = "josephnahin@icloud.com";
const whatsappNumber = "2250585946090";

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name").trim();
    const senderEmail = formData.get("email").trim();
    const subject = formData.get("subject").trim() || "Nouveau message depuis mon portfolio";
    const message = formData.get("message").trim();
    const formattedMessage = `Nom : ${name}\nEmail : ${senderEmail}\n\n${message}`;
    const encodedMessage = encodeURIComponent(formattedMessage);
    const encodedSubject = encodeURIComponent(subject);
    const target = event.submitter?.dataset.target;

    if (target === "whatsapp") {
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedSubject}%0A%0A${encodedMessage}`, "_blank", "noopener");
        return;
    }

    window.location.href = `mailto:${emailAddress}?subject=${encodedSubject}&body=${encodedMessage}`;
});
