// FORMULÁRIO

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos!");
        return;
    }

    if(!email.includes("@")){
        alert("Digite um e-mail válido!");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});


// DARK MODE

const temaBtn = document.getElementById("tema-btn");

temaBtn.addEventListener("click", function(){

    document.body.classList.toggle("light");

});