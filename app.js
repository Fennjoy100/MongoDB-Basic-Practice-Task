const copyButtons = document.querySelectorAll(".copy-button");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const card = button.closest(".command-card");
    const code = card?.querySelector("pre code")?.innerText ?? "";

    if (!code.trim()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      const originalLabel = button.textContent;
      button.textContent = "Copied";
      button.classList.add("copied");

      window.setTimeout(() => {
        button.textContent = originalLabel;
        button.classList.remove("copied");
      }, 1400);
    } catch {
      button.textContent = "Select";
      button.classList.add("copied");
    }
  });
});
