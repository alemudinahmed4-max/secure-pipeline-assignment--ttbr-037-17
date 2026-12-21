const _ = require('lodash');
function add(a, b) { return Number(a) + Number(b); }
module.exports = { add, merge: _.merge };
