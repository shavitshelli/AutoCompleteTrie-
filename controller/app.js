const ui = require("../view/ui");

function main(){
    ui.displayInitialWelcome()
    while(true){
        const command = ui.getUserInput()
        
        if (command === 'exit'){
            console.log('Goodbye!')
            process.exit(0)
        }
        console.log(command)
    } 
}

main()


