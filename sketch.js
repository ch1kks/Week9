let fishes = [];
let ripples = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  for (let i = 0; i < 15; i++) {
    fishes.push(new Fish(random(width), random(height)));
  }
}

function draw() {
  drawWaterBackground();

  for (let i = ripples.length - 1; i >= 0; i--) {
    ripples[i].update();
    ripples[i].display();
    if (ripples[i].done()) ripples.splice(i, 1);
  }

  for (let f of fishes) {
    for (let r of ripples) {
      let d = dist(f.pos.x, f.pos.y, r.x, r.y);
      if (d < r.radius + 40 && d > r.radius - 40) {
        let push = p5.Vector.sub(f.pos, createVector(r.x, r.y));
        push.setMag(0.15);
        f.vel.add(push);
      }
    }
    f.update();
    f.display();
  }
}

function mousePressed() {
  ripples.push(new Ripple(mouseX, mouseY));
}

class Fish {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.vel = p5.Vector.random2D().mult(random(1, 1.5));
    this.size = random(25, 45);
    this.color = color(random(100, 255), random(200, 255), random(100, 255));
  }

  update() {
    this.pos.add(this.vel);
    this.vel.mult(0.98);

    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.vel.heading());
    fill(this.color);
    ellipse(0, 0, this.size, this.size * 0.6);
    triangle(
      -this.size * 0.6,
      0,
      -this.size * 0.9,
      -this.size * 0.3,
      -this.size * 0.9,
      this.size * 0.3
    );
    pop();
  }
  update() {
    this.pos.add(this.vel);
    this.vel.mult(0.98); // friction → smooth swimming

    if (this.pos.x < this.size / 2) {
      this.pos.x = this.size / 2;
      this.vel.x = abs(this.vel.x);
    } else if (this.pos.x > width - this.size / 2) {
      this.pos.x = width - this.size / 2;
      this.vel.x = -abs(this.vel.x);
    }

    if (this.pos.y < this.size / 2) {
      this.pos.y = this.size / 2;
      this.vel.y = abs(this.vel.y);
    } else if (this.pos.y > height - this.size / 2) {
      this.pos.y = height - this.size / 2;
      this.vel.y = -abs(this.vel.y);
    }
  }
}

class Ripple {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 10;
    this.alpha = 180;
  }

  update() {
    this.radius += 1.0; // expansion speed
    this.alpha -= 0.8; // fade speed
  }

  display() {
    noFill();
    stroke(200, 220, 255, this.alpha);
    strokeWeight(5);
    ellipse(this.x, this.y, this.radius * 2);
  }

  done() {
    return this.alpha <= 0;
  }
}

function drawWaterBackground() {
  for (let y = 0; y < height; y++) {
    let c = lerpColor(color(196, 213, 250), color(20, 80, 120), y / height);
    stroke(c);
    line(0, y, width, y);
  }
}
