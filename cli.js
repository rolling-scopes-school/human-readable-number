const toReadable = require('./src');
const fromReadable = require('./src').fromReadable;
const TOO_BIG = require('./src').TOO_BIG;

const args = process.argv.slice(2);

if( args.length === 0 ){
    console.log('Usage:');
    console.log('  node cli.js three hundred forty two   -> 342');
    console.log('  node cli.js "three hundred forty two" -> 342');
    console.log('  node cli.js 342                       -> three hundred forty two');
    process.exit(0);
}

const input = args.join(' ');

if( /^\d+$/.test(input) ){
    const number = Number(input);

    if( number < 0 || number > 999 ){
        console.log(TOO_BIG);
        process.exit(1);
    }

    console.log(toReadable(number));
    process.exit(0);
}

const result = fromReadable(input);

console.log(result);

if( typeof result === 'string' ){
    process.exit(1);
}
