function getText() {
    var a = parseInt(document.getElementById('n1').value);
    var b = parseInt(document.getElementById('n2').value);
    var errorPara = document.getElementById('error');

    if (isNaN(a) || isNaN(b)) {
        errorPara.textContent = "Please enter valid numbers in both fields.";
        document.getElementById('n3').value = ""; // clear result if error
    } else {
        document.getElementById('n3').value = a + b;
        errorPara.textContent = ""; // clear error message
    }
}
