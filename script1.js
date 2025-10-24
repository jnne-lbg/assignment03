// 1. Write code to display a triangle in the console that looks similar to the following.
// You should use a loop to accomplish this.
// #
// ##
// ###
// ####
// ###
// ##
// #

let count = 1;

while (count <= 4) {
    console.log("#".repeat(count));
    count += 1;
}

count-= 1;

while (count >= 1) {
    console.log("#".repeat(count));
    count -= 1;
}