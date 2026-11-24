const formulario = document.getElementById("formMoto");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const gmail = document.getElementById("gmail").value;
    const contraseña = document.getElementById("contraseña").value;

    if(
        gmail === "jm6534180@gmail.com" &&
        contraseña === "chocolate123"
    ){
        window.location.href = "admin.html";
    }else{
        alert("Correo o contraseña incorrectos");
    }

});