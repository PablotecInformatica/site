const HASH_SENHA_TECNICO = "7056be19371a96d83e6092b6b28a84d192cfa1ff725ad716a689f8bfbdf9251d";
const TECHNICIAN_SESSION_KEY = "pablotec-tecnico-authenticated";

const loginPanel = document.querySelector("#technician-login");
const linksPanel = document.querySelector("#technician-panel");
const loginForm = document.querySelector("#technician-login-form");
const passwordInput = document.querySelector("#technician-password");
const passwordToggle = document.querySelector("#password-visibility");
const loginError = document.querySelector("#technician-login-error");
const linksContainer = document.querySelector("#technician-links");
const linksError = document.querySelector("#technician-links-error");
const logoutButton = document.querySelector("#technician-logout");

async function gerarHashSenha(senha) {
    const bytes = new TextEncoder().encode(senha);
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

// Gere outro hash no console: gerarHashSenha("sua-senha").then(console.log); depois atualize este valor e publique novamente.

const setAuthenticated = (authenticated) => {
    loginPanel.hidden = authenticated;
    linksPanel.hidden = !authenticated;

    if (authenticated) {
        loadTechnicianLinks();
    } else {
        passwordInput.value = "";
        loginError.textContent = "";
        passwordInput.focus();
    }
};

const loadTechnicianLinks = async () => {
    linksContainer.replaceChildren();
    linksError.hidden = true;
    linksError.textContent = "";

    try {
        const response = await fetch("assets/data/tecnico-links.json");
        if (!response.ok) {
            throw new Error(`Falha ao carregar os links (${response.status}).`);
        }

        const links = await response.json();
        if (!Array.isArray(links)) {
            throw new Error("O arquivo de links deve conter uma lista.");
        }

        for (const item of links) {
            if (!item || typeof item.title !== "string" || typeof item.url !== "string") {
                throw new Error("Cada link precisa ter título e URL.");
            }

            const url = new URL(item.url);
            if (url.protocol !== "https:") {
                throw new Error("Os links da área técnica devem usar HTTPS.");
            }

            const link = document.createElement("a");
            link.className = "technician-link";
            link.href = url.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const title = document.createElement("span");
            title.textContent = item.title;
            const arrow = document.createElement("span");
            arrow.setAttribute("aria-hidden", "true");
            arrow.textContent = "→";
            link.append(title, arrow);
            linksContainer.append(link);
        }
    } catch (error) {
        linksError.textContent = "Não foi possível carregar os links. Verifique o arquivo tecnico-links.json e tente novamente.";
        linksError.hidden = false;
        console.error(error);
    }
};

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    loginError.textContent = "";

    if (!window.crypto || !window.crypto.subtle) {
        loginError.textContent = "Este navegador não oferece suporte à autenticação segura. Acesse o site por HTTPS.";
        return;
    }

    const submitButton = loginForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
        const passwordHash = await gerarHashSenha(passwordInput.value);
        if (passwordHash !== HASH_SENHA_TECNICO) {
            loginError.textContent = "Senha incorreta. Tente novamente.";
            passwordInput.select();
            return;
        }

        sessionStorage.setItem(TECHNICIAN_SESSION_KEY, "true");
        setAuthenticated(true);
    } catch (error) {
        loginError.textContent = "Não foi possível verificar a senha neste navegador. Tente novamente.";
        console.error(error);
    } finally {
        submitButton.disabled = false;
    }
});

passwordToggle.addEventListener("click", () => {
    const showingPassword = passwordInput.type === "text";
    passwordInput.type = showingPassword ? "password" : "text";
    passwordToggle.textContent = showingPassword ? "Mostrar" : "Ocultar";
    passwordToggle.setAttribute("aria-label", showingPassword ? "Mostrar senha" : "Ocultar senha");
});

logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem(TECHNICIAN_SESSION_KEY);
    setAuthenticated(false);
});

if (sessionStorage.getItem(TECHNICIAN_SESSION_KEY) === "true") {
    setAuthenticated(true);
} else {
    setAuthenticated(false);
}
