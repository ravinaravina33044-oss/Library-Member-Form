document.getElementById("memberForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let address = document.getElementById("address").value;
    let membership = document.getElementById("membership").value;
    let date = document.getElementById("date").value;

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Enter a valid 10 digit phone number");
        return;
    }

    document.getElementById("message").innerHTML =
        "Registration Successful!<br>" +
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Phone: " + phone + "<br>" +
        "Address: " + address + "<br>" +
        "Membership: " + membership + "<br>" +
        "Joining Date: " + date;

    document.getElementById("memberForm").reset();
});