function saludar(nombre) {
    alert ("¡Bienvenido/a " + nombre + " a Fundación Neko!");
}
let nombreUser = prompt ("Ingresa tu nombre");
saludar (nombreUser);
let adoptar = "Gatito";
let eleccion;
while (eleccion != "5") {
    eleccion = prompt (
        "Ingrese que gatito desea adoptar: \n 1) Garfio \n 2) Mantecado \n 3) Panterita \n 4) Tigresito \n 5) Salir"
    );
    switch (eleccion) {
        case "1":
            adoptar = adoptar + "Garfio";
            console.log ("Adoptaste a Garfio!");
        break;
        case "2":
            adoptar = adoptar + "Mantecado";
            console.log ("Adoptaste a Mantecado!");
        break;    
        case "3":
            adoptar = adoptar + "Panterita";
            console.log ("Adoptaste a Panterita!");
        break;
        case "4":
            adoptar = adoptar + "Tigresito";
            console.log ("Adoptaste a Tigresito!");
        break;
        case "5":
            console.log ("Muchas gracias por visitar nuestra página");
        break;        
        default:
            console.log ("Te equivocaste de tecla");
        break;
    }
}
let gatitos = ["Garfio", "Mantecado", "Panterita", "Tigresito"];
for (let i = 0; i < gatitos.length; i++) {
    const element = gatitos[i];
    console.log (element);
}