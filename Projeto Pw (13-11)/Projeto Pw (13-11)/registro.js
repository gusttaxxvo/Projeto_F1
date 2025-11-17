// --- ESTRUTURA DE CORES E DADOS ---
const f1Data = {
    colors: {
        "RedBull": { primary: '#030869', secondary: '#f0f0f0' }, 
        "Ferrari": { primary: '#d20000', secondary: '#f0f0f0' }, 
        "Mercedes": { primary: '#00a19c', secondary: '#000000' }, 
        "McLaren": { primary: '#ff8700', secondary: '#000000' }, 
        "AstonMartin": { primary: '#005f56', secondary: '#f0f0f0' }, 
        "Default": { primary: '#e10600', secondary: '#000000' }
    },
    drivers: {
        "VER": { name: "Max Verstappen", team: "RedBull" },
        "LEC": { name: "Charles Leclerc", team: "Ferrari" },
        "HAM": { name: "Lewis Hamilton", team: "Mercedes" },
        "NOR": { name: "Lando Norris", team: "McLaren" },
        "ALO": { name: "Fernando Alonso", team: "AstonMartin" }
    }
};

// --- LÓGICA DE REGISTRO E SALVAMENTO DE PREFERÊNCIAS ---
document.getElementById('f1-register-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('reg-name').value;
    const team = document.getElementById('favorite-team').value;
    const driver = document.getElementById('favorite-driver').value;
    const password = document.getElementById('reg-password').value;
    
    if (!name || !team || !driver || !password || password.length < 6) {
        alert("Por favor, preencha todos os campos e use uma senha de no mínimo 6 caracteres.");
        return;
    }

    // 1. Salva as preferências de usuário
    localStorage.setItem('f1_username', name);
    localStorage.setItem('f1_user_team', team);
    localStorage.setItem('f1_user_driver', driver);
    
    // 2. Salva as cores dinâmicas
    const teamColors = f1Data.colors[team] || f1Data.colors["Default"];
    localStorage.setItem('f1_primary_color', teamColors.primary);
    localStorage.setItem('f1_secondary_color', teamColors.secondary);

    alert(`Bem-vindo, ${name}! Suas preferências foram salvas.`);

    // 3. Redireciona para a página principal (index.html)
    window.location.href = 'index.html'; 
});