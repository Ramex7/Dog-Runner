import { 
    Diving,
    Falling,
    Hit,
    Jumping,
    Rolling,
    Running,
    Sitting,

 } from "./state.js"

 import { Collision } from "./collision.js"
 import { floatingMessage } from "./floatingMessage.js"

export default class Player {
    constructor(game){
        this.game = game
        this.player = playerImage
        this.width = 100
        this.height = 91.3
        this.x = 0
        this.y = this.game.height - this.height - this.game.groundMargin
        this.vy = 0
        this.gravity = 1
        this.speed = 0
        this.maxSpeed = 10
        this.frameX = 0
        this.frameY = 0
        this.maxFrame
        this.frameTimer = 0
        this.fps = 30
        this.frameInterval = 1000/this.fps
        this.states = [
            new Sitting(this.game),
            new Running(this.game),
            new Jumping(this.game),
            new Falling(this.game),
            new Rolling(this.game),
            new Diving(this.game),
            new Hit(this.game)
        ]
        this.currentState = null
    }
    update(input, deltaTime){
        this.checkCollision()
        this.currentState.handleInput(input)
        //Running
        this.x += this.speed
        if((input.includes('ArrowRight') || input.includes('d')) 
            && this.currentState !== this.states[6]) {
            this.speed = this.maxSpeed
        }else if((input.includes('ArrowLeft') || input.includes('a'))
            && this.currentState !== this.states[6]) {
            this.speed = -this.maxSpeed
        }else this.speed = 0

        //x boundary
        if(this.x < 0) this.x = 0
        if(this.x > this.game.width - this.width) this.x = this.game.width - this.width

        //Jumping
        //if(input.includes('ArrowUp') && this.onGround()) this.vy -= 25
        this.y += this.vy
        if(!this.onGround()) this.vy += this.gravity
        else this.vy = 0

        //y boundary
        if(this.y > this.game.height - this.height - this.game.groundMargin){
            this.y = this.game.height - this.height - this.game.groundMargin
        }

        //animation
        if(this.frameTimer > this.frameInterval){
            this.frameTimer = 0
            if(this.frameX < this.maxFrame) this.frameX++
            else this.frameX = 0
        }else this.frameTimer += deltaTime
        
    }
    draw(ctx){
        if(this.game.debug) ctx.strokeRect(this.x, this.y, this.width, this.height)
        ctx.drawImage(this.player, this.frameX * this.width, this.frameY * this.height, 
            this.width, this.height, this.x, this.y, this.width, this.height)
    }
    onGround(){
        return this.y >= this.game.height - this.height - this.game.groundMargin
    }
    setState(state, speed){
        this.currentState = this.states[state]
        this.game.speed = this.game.maxSpeed * speed
        this.currentState.enter()
    }
    checkCollision(){
        this.game.enemies.forEach(enemy => {
            if(enemy.x < this.x + this.width && 
               enemy.x + enemy.width > this.x &&
               enemy.y < this.y + this.height &&
               enemy.y + enemy.height > this.y
            ){
                enemy.markedForDeletion = true
                this.game.collisions.push(new Collision(this.game, enemy.x + enemy.width * 0.5,
                    enemy.y + enemy.height * 0.5
                ))
                if(this.currentState === this.states[4] || this.currentState === this.states[5]){
                    this.game.score++
                    this.game.floatingMessages.push(new floatingMessage('+1', enemy.x, enemy.y, 
                        100, 30))
                }else{
                    this.setState(6, 0)
                    this.game.maxLives--
                    this.game.score--
                    this.game.floatingMessages.push(new floatingMessage('-1', enemy.x, enemy.y, 
                        100, 30))
                    if(this.game.maxLives <= 0) this.game.gameOver = true
                }
                
            }
        })
    }
}
