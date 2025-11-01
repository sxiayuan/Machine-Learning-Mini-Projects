/* credits to Patt Vira*/

//letter variable
let letter, catImage;
let angle = 0;
//mesh variable
let faceMesh, video;
let faces = [];
let options = { maxfaces: 1, refineLandmarks: false, flipped: false }
let previousLipDistance = 0;

function preload() { /*for loading external elements*/
    faceMesh = ml5.faceMesh(options);
    catImage = loadImage('cat.jpg');
}

function setup() {

    createCanvas(640, 480);
    video = createCapture(VIDEO);
    video.size(640, 480);
    video.hide();

    letter = new Letter(width / 2, height / 2, 50);
    faceMesh.detectStart(video, gotFaces);

}

function draw() {

    background(220);

    image(video, 0, 0, width, height)
    if (faces.length > 0 && faces[0].lips) {
        let topLeftLip = createVector(faces[0].lips.x, faces[0].lips.y);
        let bottomRightLip = createVector(faces[0].lips.x + faces[0].lips.width, faces[0].lips.y + faces[0].lips.height);
        let centerLip = createVector(
            faces[0].lips.x + faces[0].lips.width / 2,
            faces[0].lips.y + faces[0].lips.height / 2
        );
        noFill(); /*must place this before stroke...*/
        stroke(0, 255, 0);
        ellipse(topLeftLip.x, topLeftLip.y, 10, 10);
        ellipse(bottomRightLip.x, bottomRightLip.y, 10, 10);
        ellipse(centerLip.x, centerLip.y, 10, 10);

        let lipDistance = dist(topLeftLip.x, topLeftLip.y, bottomRightLip.x, bottomRightLip.y);
        if (previousLipDistance > 60 && (previousLipDistance - lipDistance > 5)) {
            let mouth = createVector(centerLip.x, centerLip.y);
            trigger(letter, mouth);


            print("trigger");
        }
        previousLipDistance = lipDistance;
    }

    letter.update();
    letter.displayCat();
        letter.displayCat1();
    letter.displayCat2();
    letter.displayCat3();


}

function trigger(letter, mouth) {
    let force = p5.Vector.sub(letter.position, mouth);  /*subtracts two vectors, based on where the mouse is and where the letter is*/
    let distance = force.mag();
    force.normalize(); /* means to keep the direction, but make magnitude = 1 */

    let magnitude = map(distance, 0, width, 0.1, 1) * random(0.1, 1);
    force.mult(magnitude); /*mult = multiples*/
    letter.applyForce(force);

    letter.angleV = map(distance, 0, width, 0.01, 0.1) * random(0.5, 2);
}

function gotFaces(results) {
    faces = results;
}