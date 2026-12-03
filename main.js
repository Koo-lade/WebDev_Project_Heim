function valform() {
    event.preventDefault();
    let x = document.forms["feedbackform"]["fname"].value;

    if (x === "") {
        alert("Please enter your first name");
        return;
    }

    console.log(x)
}