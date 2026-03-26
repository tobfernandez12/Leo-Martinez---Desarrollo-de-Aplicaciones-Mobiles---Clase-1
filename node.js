function login() {
    const usuario = document.getElementById("regUser").value;
    const contra = document.getElementById("regPassword").value;

    localStorage.setItem(usuario, contra);

    const passSaved = localStorage.getItem(usuario);

    if (passSaved === contra) {
        alert ("Welcome human!");
        window.location.href = "home.html";
    } else {
        document.getElementById("mensaje").innerText = "User and Password are wrong";
    }
}