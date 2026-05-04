document.getElementById('form-argon').addEventListener('submit', async function (e) {
    e.preventDefault();

    const input = document.getElementById('input-argon').value.trim();
    if (!input) return;

    const loadingEl = document.getElementById('loading');
    const valueEl = document.getElementById('value');

    loadingEl.style.display = 'block';
    valueEl.style.display = 'none';

    const salt = crypto.getRandomValues(new Uint8Array(16));

    const result = await argon2.hash({
        pass: input,
        salt,
        time: 2,
        mem: 65536,
        hashLen: 32,
        parallelism: 1,
        type: argon2.ArgonType.Argon2id,
    });

    loadingEl.style.display = 'none';
    valueEl.style.display = 'block';
    valueEl.textContent = result.encoded;
});
