(() => {
  function setupFeedback(formId, statusId, ratingGroup, textareaId) {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    const buttons = [...document.querySelectorAll(`[data-rating-group="${ratingGroup}"] .rating-option`)];
    const textarea = document.getElementById(textareaId);
    let selectedRating = 0;

    function showMessage(text, type) {
      status.textContent = text;
      status.className = `feedback-message ${type || ""}`.trim();
    }
    buttons.forEach(button => {
      button.addEventListener("click", () => {
        selectedRating = Number(button.dataset.rating);
        buttons.forEach(item => {
          const selected = item === button;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        showMessage("", "");
      });
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!selectedRating) {
        showMessage("Please select a rating first.", "error");
        buttons[0].focus();
        return;
      }
      showMessage("Thank you! Your feedback has been recorded.", "success");
    });
  }

  setupFeedback("basic-form","basic-status","basic","basic-message");
  setupFeedback("premium-form","premium-status","premium","premium-message");

  const premiumMessage = document.getElementById("premium-message");
  const counter = document.getElementById("char-count");
  premiumMessage.addEventListener("input", () => {
    counter.textContent = `${premiumMessage.value.length}/250`;
  });
})();
