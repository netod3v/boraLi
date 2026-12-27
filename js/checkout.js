document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const steps = [...document.querySelectorAll(".form-step")];
  const indicators = [...document.querySelectorAll(".progress-step")];
  const select = document.getElementById("package-select");
  const packages = window.BORA_PACKAGES || [];
  packages.forEach(item => {
    const option = document.createElement("option");
    option.value = item.id; option.textContent = item.name; select.appendChild(option);
  });
  const preselected = new URLSearchParams(location.search).get("pacote");
  if (preselected && packages.some(p => p.id === preselected)) select.value = preselected;

  function showStep(number) {
    steps.forEach(step => step.classList.toggle("active", Number(step.dataset.step) === number));
    indicators.forEach((item, index) => item.classList.toggle("active", index < number));
    window.scrollTo({top: document.querySelector(".checkout-wrap").offsetTop - 25, behavior:"smooth"});
  }
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    showStep(2);
  });
  document.querySelectorAll("[data-back]").forEach(button => button.addEventListener("click", () => showStep(Number(button.dataset.back))));
  document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showStep(Number(button.dataset.next))));

  document.getElementById("send-request").addEventListener("click", () => {
    const data = new FormData(form);
    const chosen = packages.find(p => p.id === data.get("package"));
    const message = [
      "Olá! Tenho interesse em uma viagem com a Bora Li Viagens.",
      `Nome: ${data.get("name")}`,
      `WhatsApp: ${data.get("phone")}`,
      `E-mail: ${data.get("email") || "Não informado"}`,
      `Experiência: ${chosen ? chosen.name : data.get("package")}`,
      `Viajantes: ${data.get("travelers")}`,
      `Período: ${data.get("period") || "A combinar"}`,
      `Observações: ${data.get("notes") || "Nenhuma"}`
    ].join("\n");
    // Substituir pelo WhatsApp comercial oficial da agência (somente números, com DDI e DDD).
    const whatsappNumber = "5598984085991";
    const feedback = document.getElementById("form-feedback");
    if (!whatsappNumber) {
      feedback.textContent = "O número comercial do WhatsApp ainda precisa ser configurado no arquivo js/checkout.js. Nenhum dado foi enviado.";
      return;
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});
