class Juego extends Phaser.Scene {

    constructor(){
        super("Juego");
    } // crea el escena de juego

    create(){

         this.cameras.main.setBackgroundColor("#a1f9ff");

        // TEXTO OCULTO DETRAS
        this.add.text(
            this.scale.width / 2, 
            this.scale.height / 2,
            "2 DOLLA!",
            {
                fontSize: "50px",
                color: "#ffa9d7"
            }
        ).setOrigin(0.5); // escala, texto/palabra que se va aparecer, tamaño, y color

        // VARIABLES DE PUNTOS
        this.puntos = 0; // puntaje de incio

        // TEXTO DE PUNTOS
        this.textoPuntos = this.add.text(
            20,
            20,
            "Puntos: 0",
            {
                fontSize: "28px",
                color: "#ffa9d7"
            }
        );

        // GRUPO DE IMAGENES
        this.cubierta = this.add.group(); // agrega un grupo de imagenes dentro img

        // ARREGLO DE IMAGENES POSIBLES
        this.imagenesJuego = [ // llamar los nombres/variables de los imagenes
            "beige",
            "brown",
            "pink"
        ];

let tamaño = 300; // celda tamano/imagen tamaño

// calcular columnas y filas
let columnas = Math.floor(this.scale.width / tamaño); // determinar cuantos columnas hay dentro del juego
let filas = Math.floor(this.scale.height / tamaño); // determina cuantos filas hay

// calcular espacio sobrante para centrar
let offsetX = (this.scale.width - (columnas * tamaño)) / 2; // espacio entre cada imagen por X
let offsetY = (this.scale.height - (filas * tamaño)) / 2; // espacio entre cada imagen por Y

// CREAR CUADRICULA CENTRADA
for (let x = 0; x < columnas; x++){  // crea columnas determinado por la pantalla

    for (let y = 0; y < filas; y++){ // crea las filas determinadas

        let imagenRandom = Phaser.Utils.Array.GetRandom(this.imagenesJuego); // generar imagenes al azar dentro del juego

        let posX = offsetX + x * tamaño + tamaño / 2; //determina la posicion de cada imagen, ordenando por el tamaño y el offset determinado en X
        let posY = offsetY + y * tamaño + tamaño / 2; //determina la posicion de cada imagen, ordenando por el tamaño y el offset determinado en Y

        let img = this.add.image(posX, posY, imagenRandom); //esta hace que el imagen esta creado dentro del juego con un posicion determinado

        img.setDisplaySize(tamaño, tamaño); //determina el tamano de cada image
        img.setInteractive(); // hace que el imagen se puede ser interactivo

        this.cubierta.add(img); // llama el grupo de imagenes

                // EVENTO CLICK
                img.on("pointerdown", () => { //que puedes dar clic al imagen

                    // SISTEMA DE PUNTOS
                    if (img.texture.key === "beige"){ // si esta imagen es beige, entonces ..
                        this.puntos += 1; // valor determinado de beige
                    }

                    if (img.texture.key === "brown"){ // si esta imagen es brown, entonces ..
                        this.puntos += 2; // valor determinado de brown
                    }

                    if (img.texture.key === "pink"){ // si esta imagen es pink, entonces ..
                        this.puntos += 3; // valor determinado de pink
                    }

                    // ACTUALIZAR TEXTO
                    this.textoPuntos.setText("Puntos: " + this.puntos); // se va asumado/actualizando el puntaje del juego dependiendo del valor de los imagenes

                    // ANIMACION DE DESAPARECER
                    this.tweens.add({ // animacion de la imagen cuando se va desaparacer despues de darle clic
                        targets: img,
                        scale: 0,
                        duration: 200, // cuanto dura la animacion
                        onComplete: () => {

                            img.destroy(); // cuando ya se termina la animacion, se destruye la imagen

                    // VERIFICAR SI YA NO QUEDAN
                    if (this.cubierta.countActive(true) === 0){ //si ya no existe este grupo de imagenes, entonces se puede .. 

                        this.add.text( // agrega el texto de ganar
                            this.scale.width / 2,
                            120,
                            "GANASTE 🎉",
                            {
                                fontSize: "40px",
                                color: "#ff9dcb"
                            }
                        ).setOrigin(0.5); // posicion

                    }
                }
                   
                      })
                
                });

            }

        }

        // BOTON REINICIAR
        let botonReiniciar = this.add.text(
            this.scale.width - 120,
            20,
            "Reiniciar",
            {
                fontSize: "24px",
                backgroundColor: "#ff9dcb",
                color: "#ffffff",
                padding: { x: 10, y: 5 }
            }
        );

        botonReiniciar.setInteractive();

        botonReiniciar.on("pointerdown", () => {

            this.scene.restart();

        });

    }

}