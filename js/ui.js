export class UI{
    constructor(game){
        this.game = game
        this.lives = document.getElementById('lives')
    }
    draw(ctx){
        ctx.save()
        ctx.shadowOffsetX = 2
        ctx.shadowOffsetY = 2
        ctx.shadowColor = 'white'
        ctx.shadowBlur = 0
        ctx.font = '25px Creepster'
        ctx.textAlign = 'left'
        ctx.fillStyle = this.game.fontColor

        //target score
        ctx.fillText('Target score: ' + this.game.winningScore, 20, 60)

        //score
        ctx.fillText('Score: ' + this.game.score, 20, 30)

        //timer
        ctx.fillText('Time: ' + (this.game.time * 0.001).toFixed(1), 20, 90)

        //lives
        for(let i = 0; i < this.game.maxLives; i++){
            ctx.drawImage(this.lives, 25* i + 20, 100, 25, 25)
        }
        

        //gameover
        if(this.game.gameOver){
            ctx.font = '30px Creepster'
            ctx.textAlign = 'center'
            if(this.game.score > this.game.winningScore){
                ctx.fillText('Winner winner chicken dinner!', this.game.width * 0.5, 
                    this.game.height * 0.5)
            }else{
                ctx.fillText('Looser hahaha!', this.game.width * 0.5, this.game.height * 0.5)
            }
        }
        ctx.restore()
    }
}