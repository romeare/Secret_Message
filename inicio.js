class Inicio extends Phaser.Scene {

    constructor(){
        super("Inicio");
    } // crear el canvas/pantalla de inicio

    create(){

        // fondo
        this.cameras.main.setBackgroundColor("#d9c9f1"); // determinar el fondo de color

        // titulo del juego
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 120,
            "DESCUBRE LA IMAGEN",
            {
                fontSize: "40px",
                color: "#ff00d0"
            }
        ).setOrigin(0.5); //posicion del texto

        // instrucciones
        this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 40,
            "Elimina las imagenes para descubrir el mensaje",
            {
                fontSize: "22px",
                align: "center",
                color: "#ff00d0"
            }
        ).setOrigin(0.5);

        // boton jugar
        let boton = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 + 80,
            "JUGAR",
            {
                fontSize: "32px",
                color: "#ffffff",
                backgroundColor: "#b2a0cd",
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive(); // para poder interactuar con el juego

        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        }); // poder interactuar con el boton de jugar

        // efecto hover, cuando el cursor esta encima del boton/texto de jugar, cambia color
        boton.on("pointerover", () => {
            boton.setStyle({ color: "#ff6dce" });
        });

        boton.on("pointerout", () => { // cuando el cursor no esta encima del boton de jugar, regresa al color blanco
            boton.setStyle({ color: "#b33789" });
        });

    }

}