// Creation du server du demarage
// les librairie 
import * as THR from "three"


//  Le scene et les element a afficher
const scene = new THR.Scene()
// Ajout de la camera : {70 VOF et  iw/ih ratio eviter et } / materialisation du tableau 
const camera = new THR.PerspectiveCamera(70, iw/ih)
const geometry = new THR.BoxGeometry(1, 1, 1)
const material = new THR.MeshBasicMaterial
// TRansposer les objet du point de vu de observateur {canvas : balise utiliser} 
const renderer = new THR.WebGL3DRenderTarget({canvas})
// la scene a afficher et la camera 
renderer.render(scene , camera)
