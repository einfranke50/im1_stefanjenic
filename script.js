function wechselModus() {
    document.body.classList.toggle("dark");

    var knopf = document.getElementById("dark-button");

    if (document.body.classList.contains("dark")) {
        knopf.textContent = "LIGHT MODE";
    } else {
        knopf.textContent = "DARK MODE";
    }
}
