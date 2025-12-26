const readline = require('readline-sync');

function input(promptText) {
    return readline.question(promptText);
}

module.exports = input;
