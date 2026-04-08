function generateData() {

    // ---- LOOP + METHOD (Random numbers) ----
    let numbers = "";

    for (let i = 0; i < 5; i++) {
        numbers += Math.floor(Math.random() * 100) + " ";
    }

    document.getElementById("numbers").innerText = numbers;


    // ---- METHOD (Current Date) ----
    let today = new Date();
    document.getElementById("date").innerText =
        today.toDateString();


    // ---- METHOD (Rounded Random Number) ----
    let randomNumber = Math.random() * 50;
    let rounded = Math.round(randomNumber);

    document.getElementById("rounded").innerText = rounded;
}