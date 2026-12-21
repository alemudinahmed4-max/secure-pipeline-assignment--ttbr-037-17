const _ = require('lodash');
const { exec } = require('child_process');
function calc(input) { return eval(input); }
function run(cmd) { exec(cmd); }
module.exports = { calc, run, merge: _.merge };
