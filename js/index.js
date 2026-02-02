import Player from "./player.js"
import InputHandler from "./input.js"
import { Background } from "./background.js"
import { FlyingEnemy, GroundEnemy, ClimbingEnemy } from "./enemies.js"
import { UI } from "./ui.js"

window.addEventListener('load', function(){

    const canvas = document.getElementById('canvas1')
    const ctx = canvas.getContext('2d')
    canvas.width = 900
    canvas.height = 500
    const restart = document.getElementById('button')
    restart.addEventListener('click', function(){
        location.reload()
    })

        class Game {
            constructor(width, height){
                this.width = width
                this.height = height
                this.groundMargin = 20
                this.speed = 0
                this.maxSpeed = 3
                this.background = new Background(this)
                this.player = new Player(this)
                this.input = new InputHandler(this)
                this.ui = new UI(this)
                this.enemies = []
                this.particles = []
                this.collisions = []
                this.floatingMessages = []
                this.maxParticles = 50
                this.enemyTimer = 0
                this.enemyInterval = 1000
                this.score = 0
                this.fontColor = 'black'
                this.debug = false
                this.time = 0
                this.maxTime = 20000
                this.maxLives = 5
                this.winningScore = 40
                this.gameOver = false
                this.player.currentState = this.player.states[0]
                this.player.currentState.enter()
            }
            update(deltaTime){
                this.time += deltaTime
                if(this.time > this.maxTime) this.gameOver = true

                //background
                this.background.update()

                //player
                this.player.update(this.input.keys, deltaTime)

                //enemies
                if(this.enemyTimer > this.enemyInterval){
                    this.addEnemy()
                    this.enemyTimer = 0
                }else {
                    this.enemyTimer += deltaTime
                } 

                this.enemies.forEach(enemy => {
                    enemy.update(deltaTime)
                })

                //particles
                this.particles.forEach((particle, index) =>{
                    particle.update()
                })
                if(this.particles.length > this.maxParticles){
                    this.particles.length = this.maxParticles
                }

                //colliosions
                this.collisions.forEach((collision, index) => {
                    collision.update(deltaTime)
                })

                //message
                this.floatingMessages.forEach((message, index) => {
                    message.update()
                })

                //deleting old assets
                this.enemies = this.enemies.filter(enemy => {
                    return !enemy.markedForDeletion
                })

                this.particles = this.particles.filter(particle => {
                    return !particle.markedForDeletion
                })

                this.collisions = this.collisions.filter(collision => {
                    return !collision.markedForDeletion
                })

                this.floatingMessages = this.floatingMessages.filter(message => {
                    return !message.markedForDeletion
                })
            }
            draw(ctx){
                //background
                this.background.draw(ctx)

                //player
                this.player.draw(ctx)

                //enemie
                this.enemies.forEach(enemy => {
                    enemy.draw(ctx)
                })
                //ui
                this.ui.draw(ctx)

                //particles
                this.particles.forEach(particle => {
                    particle.draw(ctx)
                })

                //collision
                this.collisions.forEach(collision => {
                    collision.draw(ctx)
                })

                //message
                this.floatingMessages.forEach(message => {
                    message.draw(ctx)
                })
            }
            addEnemy(){
                if(this.speed > 0 && Math.random() < 0.5) this.enemies.push(new GroundEnemy(this))
                else if(this.speed > 0) this.enemies.push(new ClimbingEnemy(this))
                this.enemies.push(new FlyingEnemy(this))
            }
        }

        const game = new Game(canvas.width, canvas.height)
        let lastTime = 0
        function animate(timeStamp){
            const deltaTime = timeStamp - lastTime
            lastTime = timeStamp
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            game.update(deltaTime)
            game.draw(ctx)
            if(!game.gameOver) {
                requestAnimationFrame(animate)
               
            }else  restart.classList.remove('hidden')
        }

        animate(0)
})