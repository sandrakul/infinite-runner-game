var PLAY = 1;
var END = 0;
var gameState = PLAY;

var girlY = 0;

var ground, ground_image, invisible_ground;
var girl,
  girl_running,
  girl_collided,
  girlImage,
  alien,
  alien_running,
  alien_attack;
var obstaclesGroup, obstacle1, obstacle2, obstacle3, obstacle4;
var jumpSound, dieSound, checkpointSound;
var score;
var gameOver, restart, gameOverImage, restartImage;

function preload() {
  ground_image = loadImage("Background.png");
  girl_running = loadAnimation(
    "Run (1).png",
    "Run (2).png",
    "Run (3).png",
    "Run (4).png",
    "Run (5).png",
    "Run (6).png",
    "Run (7).png",
    "Run (8).png",
    "Run (9).png",
    "Run (10).png",
    "Run (11).png",
    "Run (12).png",
    "Run (14).png",
    "Run (15).png",
    "Run (16).png",
    "Run (17).png",
    "Run (18).png",
    "Run (19).png",
    "Run (20).png"
  );
  alien_running = loadAnimation(
/* C#3 */ "Alien/creature.gif"

  );
  alien_attack = loadAnimation(
    "Attack (2).png",
    "Attack (3).png",
    "Attack (4).png",
    "Attack (5).png",
    "Attack (6).png",
    "Attack (7).png",
    "Attack (8).png"
  );
  obstacle1 = loadImage("obstacle1.png");
  alien_idle = loadImage("Stand.png");
  jumpSound = loadSound("jump.mp3");
  dieSound = loadSound("die.mp3");
  checkPointSound = loadSound("checkPoint.mp3");
  gameOverImage = loadImage("gameOver1.png");
  restartImage = loadImage("restart1.png");
  girl_collided = loadImage("Dead (30).png");
  girlImage = loadImage("Idle (1).png");
}

function setup() {
  createCanvas(600, 500);

  ground = createSprite(0, 0, 0, 0);
  ground.shapeColor = "white";
  ground.addImage("ground_image", ground_image);
  ground.scale = 1.4;
  ground.velocityX = -1;

  girl = createSprite(300, 420, 600, 10);
  girl.addAnimation("girl_running", girl_running);
  girl.addImage("girl_collided", girl_collided);
  girl.addImage("girlImage", girlImage);
  girl.scale = 0.2;
  // girl.velocityX=2;
  girl.debug = false;
  girl.setCollider("rectangle", 0, 0, girl.width, girl.height);

  alien = createSprite(50, 410, 600, 10);
  alien.addAnimation("zombie_running", alien_running);
  alien.addAnimation("zombie_attack", alien_attack);
  alien.addImage("zombie_idle", alien_idle);
  alien.scale = 3;
  alien.debug = false;
  // alien.velocityY=-13;
  // alien.velocityX=Math.round(random(1,2));

  invisible_ground = createSprite(300, 470, 600, 10);
  invisible_ground.visible = false;

  gameOver = createSprite(300, 100);
  gameOver.addImage(gameOverImage);

  restart = createSprite(300, 180);
  restart.addImage(restartImage);

  obstaclesGroup = new Group();

  score = 0;
}

function draw() {
  background("black");

  // console.log(girl.y);
  //Gravity
  girl.velocityY = girl.velocityY + 0.8;
  girl.collide(invisible_ground);
  
/* C#4 */  if (keyIsPressed) {
    if (key === "spacebar")
      girl.velocityY = girl.velocityY + 0.8;
    }
  
  //Gravity
  alien.velocityY = alien.velocityY + 0.8;
  alien.collide(invisible_ground);

  if (gameState === PLAY) {
    gameOver.visible = false;
    restart.visible = false;
    //  alien.y=girl.y;
    score = score + Math.round(getFrameRate() / 60);

    spawnObstacles();
    if (obstaclesGroup.isTouching(alien)) {
      alien.velocityY = -12;
    }
    ground.velocityX = -(4 + (3 * score) / 100);

    if (ground.x < 0) {
      ground.x = ground.width / 2;
    }

    if (score > 0 && score % 100 === 0) {
      checkPointSound.play();
    }

/* C#5 */ if (keyDown("space") && girl.y >= 400) {
      girl.velocityY = -12;
      jumpSound.play();
      girlY = girlY + girl.velocityY;
  }
    
    if (girl.isTouching(obstaclesGroup)) {
      gameState = END;
      dieSound.play();
    }
  } else if (gameState === END) {
    gameOver.visible = true;
    restart.visible = true;
    ground.velocityX = 0;
    girl.velocityY = 0;
    girl.changeImage("girlImage", girlImage);
    alien.changeAnimation("Alien/creature-1.png", alien_attack);
    alien.x = girl.x;
    if (alien.isTouching(girl)) {
      girl.changeImage("girl_collided", girl_collided);
      alien.changeImage("Alien/creature-1.png", alien_idle);
    }
    
    //set lifetime of the game objects so that they are never destroyed
    obstaclesGroup.setLifetimeEach(-1);
    obstaclesGroup.setVelocityXEach(0);

    if (mousePressedOver(restart)) {
      reset();
    }
  }

  drawSprites();
  fill("lightpink");
  textSize(20);
  text("Score: " + score, 500, 50);
  
  text("GirlY: " + girlY, 20, 40);
  
  noStroke();
  fill(255, 50);
  rect(0, 0, 600, 270);
}

function reset() {
  gameState = PLAY;
  gameOver.visible = false;
  restart.visible = false;
  girl.changeAnimation("girl_running", girl_running);
  obstaclesGroup.destroyEach();
  score = 0;
  alien.x = 50;
}

function spawnObstacles() {
/* C#1 */ if (frameCount % 40 === 10) {
    var obstacle = createSprite(600, 450, 10, 70);
    obstacle.velocityX = -6; //+ score/100);

    //generate random obstacles
    var rand = Math.round(random(1, 6));
    obstacle.addImage(obstacle1);
/* C#2 */ obstacle.scale = random(0.1, 0.3);
    obstaclesGroup.add(obstacle);
    obstacle.debug = false;
    obstacle.setCollider("circle", 0, 0, 1);
  }
}