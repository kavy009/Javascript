function saveData() {
    let psd = document.getElementById('psd').value;
    let uname = document.getElementById('uname').value;
    // event.preventDefault();

    const newTab = window.open("", "_blank");
    newTab.document.writeln("Details: " + "<br>");
    newTab.document.writeln("password: " + psd + "<br>");
    newTab.document.writeln("Username: " + uname);
}