document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop reload halaman

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    // akun simulasi
    const validUsername = "maksum";
    const validPassword = "12345";

    if (username === validUsername && password === validPassword) {
        // login berhasil
        window.location.href = "profil-diri.html";
    } else {
        // login gagal
        error.textContent = "Username atau password salah!";
    }
});
