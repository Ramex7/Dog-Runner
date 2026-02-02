export default class InputHandler {
    constructor(game){
        this.keys = []
        this.game = game
        window.addEventListener('keydown', (e) => {
            if((e.key === 'ArrowDown' ||
                e.key === 'ArrowUp' ||
                e.key === 'ArrowLeft' ||
                e.key === 'ArrowRight' ||
                e.key === 's' ||
                e.key === 'a' ||
                e.key === 'd' ||
                e.key === 'w' ||
                e.key === 'Enter'
            ) 
                && this.keys.indexOf(e.key) === -1){
                this.keys.push(e.key)
            } else if (e.key === 'c') this.game.debug = !this.game.debug
        })
        window.addEventListener('keyup', (e) => {
           if( e.key === 'ArrowDown' ||
                e.key === 'ArrowUp' ||
                e.key === 'ArrowLeft' ||
                e.key === 'ArrowRight' ||
                e.key === 's' ||
                e.key === 'a' ||
                e.key === 'd' ||
                e.key === 'w' ||
                e.key === 'Enter'
            ){
                this.keys.splice(this.keys.indexOf(e.key), 1)
            }
        })
    }
}