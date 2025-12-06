const box = document.getElementById("box");
    const status = document.getElementById("status");

    document.getElementById("copyBtn").addEventListener("click", async () => {
    await navigator.clipboard.writeText(box.value);

    box.value = "";

    status.textContent = "✔ TEXT COPIED!";
    status.classList.add("show");
    setTimeout(() => status.classList.remove("show"), 1000);
    });

    document.getElementById("pasteBtn").addEventListener("click", async () => {
    try {
        const text = await navigator.clipboard.readText();

        box.value += text;

        status.textContent = "✔ TEXT PASTED!";
        status.classList.add("show");
        setTimeout(() => status.classList.remove("show"), 1000);
    } catch (err) {
        status.textContent = "❌ Unable to paste!";
    }
    });