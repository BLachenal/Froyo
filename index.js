let froyo = {

}
const userInputString = prompt(
  "Please enter some froyo flavors separated by commas.",
  "vanilla,vanilla,vanilla,strawberry,coffee,coffee"
);
function convertToStringArray(commaSeparatedStrings){
    // Split the string of numbers into an array of strings.
    const strings = commaSeparatedStrings.split(",");
    return strings;
}

stringFlavors = convertToStringArray(userInputString);
for(let i = 0; i <stringFlavors.length; i++){
    console.log(stringFlavors[i]);
    let currrentFlavor = stringFlavors[i];
    froyo[currrentFlavor] = 1;
}
console.log(Object.keys(froyo), Object.values(froyo));