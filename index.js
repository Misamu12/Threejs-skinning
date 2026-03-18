// Creation du server du demarage
// les librairie 
import * as THR from "three"
// import gltfloader from "gltfloader"

// La scene est les element a afficher
const scene = new THR.Scene()
// Ajout de la camera : {70 VOF et  iw/ih ratio eviter et } / materialisation du tableau 
const camera = new THR.PerspectiveCamera(70, iw/ih)
const geometry = new THR.BoxGeometry(1, 1,  1) // await gltfloader.loaddGeometry("mario.glb") 
const texture = new THR.TextureLoader().load('pikachu.jpeg') // ("mario.png")
const material = new THR.MeshPhongMaterial({map: texture}) // , shininess : 0  faire disparaitre la brillance du materiaux
const mesh = new THR.Mesh(geometry , material)

// ajout de l'image dans les surfaces
// Ajout de la lumiere (summilation)
const lumiere = new THR.PointLight(0xeeeeee)

// Ajout des element a la scene 
scene.add(mesh)
scene.add(lumiere)

// Positionnement des elements par rapport a la camera
// (0, 1.5 , 4)
camera.position.set(0 , 0 , 3 ) // Z , Y , X
// (0, 4, 4)
lumiere.position.set(0 , 0, 3) // meme niveau que la camera

// TRansposer les objet du point de vu de observateur {canvas : balise utiliser} 
const renderer = new THR.WebGLRenderer({canvas})


// Boucle a intervale regulier pour declancher le rendu
loop()
function loop(){
    // Appel la function a chaque fois le navigateur terminer un rendu
    requestAnimationFrame(loop)
    // ingrementer la propiete rotation sur axe Y
    mesh.rotation.y += 0.01 // unite est en radiant
    mesh.rotation.x += 0.005
    // intervale regulier pour implementer le rendu
    renderer.render(scene , camera) 
}

// la scene a afficher et la camera 
