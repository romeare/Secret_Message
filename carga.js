class Carga extends Phaser.Scene {

    constructor(){
        super("Carga");
    } // crear pantalla de carga

    preload(){ //cargar los recursos antes del juego

        // fondo de carga
        this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            this.scale.width,
            this.scale.height,
            0x222222
        );

        // texto de porcentaje cargado
        let texto = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 50,
            "Cargando 0%",
            { fontSize: "30px", color: "#ff8be4" }
        ).setOrigin(0.5);

        // barra fondo 
        let barraFondo = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            400,
            30,
            0x555555
        );

        // barra progreso
        let barra = this.add.rectangle(
            this.scale.width / 2 - 200,
            this.scale.height / 2,
            0,
            30,
            0xffff00
        ).setOrigin(0, 0.5);

        // archivos/imagenes a cargar en el juego
        this.load.image("beige", "beige.jpg");
        this.load.image("brown", "brown.jpg");
        this.load.image("pink", "pink.jpg");

        // progreso de carga, la barra que se llena como visualizacion del progreso
        this.load.on("progress", (valor) => {

            let porcentaje = parseInt(valor * 100);

            texto.setText("Cargando " + porcentaje + "%");

            barra.width = 400 * valor;

        });

    }

    create(){

        // esperar un poco antes de cambiar de escena, tiempo de espera antes del incio de juego
        this.time.delayedCall(1500, () => {

            this.scene.start("Inicio");

        });

    }

}