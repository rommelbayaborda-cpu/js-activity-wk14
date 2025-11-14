document.addEventListener("DOMContentLoaded", function() {
    let isUserReady = confirm("Are you ready?");
    console.log(isUserReady);
    if (isUserReady) {
        alert("User ready!");
    }
});