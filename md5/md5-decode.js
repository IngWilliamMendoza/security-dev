document.getElementById('form-md5').addEventListener('submit', function (e) {
    e.preventDefault();

    const input = document.getElementById('input-md5').value.trim();
    if (!input) return;

    const hash = CryptoJS.MD5(input).toString();
    document.getElementById('value').textContent = hash;
});
