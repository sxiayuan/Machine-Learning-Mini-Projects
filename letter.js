class Letter {
    constructor(x, y) {
        this.letter = "P";
        this.fontSize = 50;

        this.position = createVector(x, y);
        this.velocity = createVector(0.0, 0);
        this.acceleration = createVector(0.0, 0);

        this.angle = 0;
        this.angleV = 0.1

    }

    applyForce(force) {
        this.acceleration.add(force);
    }
    update() {
        this.velocity.add(this.acceleration); /*adding two vectors together*/
        this.position.add(this.velocity);
        this.acceleration.mult(0); /*clear acc value so it doesn't accumulate to very big*/
        this.angle += this.angleV;
    }
    displayCat() {

        noStroke();
        push();
        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        rotate(this.angle); /* rotates the thing*/

        imageMode(CENTER); //the image instead of making the xy cordinate at the top left corner
        image(catImage, 0, -30, 60, 60);

        pop();
    }
    displayCat() {

        noStroke();
        push();
        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        rotate(this.angle); /* rotates the thing*/

        imageMode(CENTER); //the image instead of making the xy cordinate at the top left corner
        image(catImage, 0, -30, 60, 60);

        pop();
    }
    displayCat1() {

        noStroke();
        push();
        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        rotate(this.angle + 30); /* rotates the thing*/

        imageMode(CENTER); //the image instead of making the xy cordinate at the top left corner
        image(catImage, 0, -30, 60, 60);

        pop();
    }
    displayCat2() {

        noStroke();
        push();
        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        rotate(this.angle+60); /* rotates the thing*/

        imageMode(CENTER); //the image instead of making the xy cordinate at the top left corner
        image(catImage, 0, -30, 60, 60);

        pop();
    }
     displayCat3() {

        noStroke();
        push();
        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        rotate(this.angle+90); /* rotates the thing*/

        imageMode(CENTER); //the image instead of making the xy cordinate at the top left corner
        image(catImage, 0, -30, 60, 60);

        pop();
    }
    /*
    displayLetter() {

        noStroke();
        push();

        translate(this.position.x, this.position.y) /* makes the letter rotate in the center rather than top left corner*/
        /*rotate(this.angle); /* rotates the thing*/
        /*
        fill(0);

        textSize(this.fontSize);
        textAlign(CENTER, CENTER); /* centers first x axis, and then y axis*/
      /*  text(this.letter, 0, 30);

        pop();
        
    }
        */

 
}
