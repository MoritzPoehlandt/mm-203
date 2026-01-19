/**************** Imports ******************/
const { Command } = require('commander');
const program = new Command();

/**************** Declarations ******************/
let duration = 0;
let displayDuration = 0;
let unit = 's';
let unitMultipliers = {
    's': 1,
    'm': 60,
    'h': 3600
};
let silent = false;

/**************** Parameters ******************/
program
    .name('alarm')  
    .description('Alarm management CLI tool')
    .version('1.0.0')
    .option('-d, --duration <duration>', 'Alarm duration')
    .option('-u, --unit <unit>', 'Time unit (s for seconds, m for minutes, h for hours)', 's')
    .option('-s, --silent', 'Silent mode, no output')
program.parse(process.argv);

const { duration: durationArg, unit: unitArg } = program.opts();
let durationMs = 0;

if (durationArg !== undefined) {
    duration = Number.parseInt(durationArg, 10);
    unit = unitArg;

    if (!Number.isFinite(duration)) {
        console.error('Invalid duration. Example: -d 3 -u s');
        process.exit(1);
    }
    if (!(unit in unitMultipliers)) {
        console.error('Invalid unit. Use s, m, or h. Example: -u m');
        process.exit(1);
    }

    durationMs = duration * unitMultipliers[unit];
    console.log(`Duration set to: ${duration}${unit}`);
    process.stdout.write(`${duration}${unit}`);
} else {
    program.help();
}



/**************** Definitions ******************/
var timer = setInterval(function(){
    durationMs -= 1;
    
    if (!silent) {
        if (unitMultipliers["m"] < durationMs){
            displayDuration = Math.ceil(durationMs / unitMultipliers["h"]);
            process.stdout.write(`\r${displayDuration}h`)
        }
        if (unitMultipliers["m"] < durationMs && durationMs  <= unitMultipliers["h"] - 1){
            displayDuration = Math.ceil(durationMs / unitMultipliers["m"]);
            process.stdout.write(`\r${displayDuration}m`)
        }

        if (durationMs  <= unitMultipliers["m"] - 1){
            displayDuration = Math.ceil(durationMs / unitMultipliers["s"]);
            process.stdout.write(`\r${displayDuration}s`)
        }
    }

    if (durationMs < 1){
        clearInterval(timer);
        process.stdout.write(`\r`)
        console.log("Timer ended!");
        process.exit(0);
    }
}, 1000);






