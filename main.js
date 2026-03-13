const config = { // configuracion de la pantalla

type: Phaser.AUTO, // llamando phaser

width: window.innerWidth,
height: window.innerHeight, // estos determina la horizontal y vertical del juego dependiendo de la pantalla, ya que no tiene una escala determinada

scale:{
mode: Phaser.Scale.FIT, // adapta la escala del juego
autoCenter: Phaser.Scale.CENTER_BOTH // centra todo hacia la pantalla
},
scene:[
    Carga,
    Inicio,
    Juego
] // escenas que se van a cargar, en orden
};

const game = new Phaser.Game(config) // reinicar