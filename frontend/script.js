function trackEvent(eventName, data = {}) {
    console.log({
        event: eventName,
        timestamp: new Date().toISOString(),
        ...data
    });
}

trackEvent("page_view");

const form = document.getElementById("leadForm");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    trackEvent("form_submission", {
        nome,
        email
    });

    try {

        const response = await fetch("http://localhost:3000/lead", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nome,
                email
            })
        });

        const data = await response.json();

        alert(data.message);

        form.reset();

    } catch (error) {

        console.error("Erro ao enviar lead:", error);

        alert("Erro ao enviar formulário");

    }

});