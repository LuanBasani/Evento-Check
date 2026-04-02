document.getElementById("form-cadastro").addEventListener("submit", (e)=>{
    e.preventDefault();
    let nome = document.getElementById("nome").value;
    let sobrenome = document.getElementById("sobrenome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let empresa = document.getElementById("empresa").value;
    let mensagem = document.getElementById("error-msg")
    
    if(nome==="" || sobrenome==="" || email==="" || telefone==="" || empresa===""){
        mensagem.innerText = "Preencha todos os campos";
        mensagem.style.color = "red";
    }else{
        mensagem.innerText = "Cadastro realizado com sucesso";
        mensagem.style.color = "green";
        document.getElementById("form-cadastro").reset();

        const li = document.createElement("li");
        li.className = "guest-card";
        li.innerHTML = `
                    <div class="guest-info">
                        <strong>${nome}, ${sobrenome}</strong>
                        <span>Email: ${email}</span>
                        <span>Telefone: ${telefone}</span>
                        <span>Empresa: ${empresa}</span>
                    </div>
                    <button class="btn-remove">🗑️</button>
                `;
        li.querySelector(".btn-remove").addEventListener("click", () => {
            li.remove();
        });

        document.getElementById("conviado-list").appendChild(li);
        document.getElementById("form-cadastro").reset();
    }
});

// -------------darkmode--------

document.getElementById("dark-check").addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
});

// --------------Esc limpar form-------
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        document.getElementById("form-cadastro").reset();
        document.getElementById("error-msg").innerText = "";
    }
});