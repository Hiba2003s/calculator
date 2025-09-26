function calculate() {
    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;
    const operation = document.getElementById("operation").value;
    const resultDiv = document.getElementById("result");

    if (num1 === "" || num2 === "") {
        resultDiv.innerText = "⚠ Please enter both numbers!";
        return;
    }

    fetch("/calculate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            num1: num1,
            num2: num2,
            operation: operation
        })
    })
    .then(response => response.json())
    .then(data => {
        resultDiv.innerText = `Result: ${data.result}`;
    })
    .catch(error => {
        resultDiv.innerText = `Error: ${error}`;
    });
}
