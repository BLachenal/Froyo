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
function countFlavors(flavorCount){
    for(let i = 0; i <stringFlavors.length; i++){
        console.log(stringFlavors[i]);
        let currrentFlavor = stringFlavors[i];
        if(froyo[currrentFlavor]){
            froyo[currrentFlavor]++;
        }else{
            froyo[currrentFlavor] = 1;
        }
    }
    return froyo;
}
console.log(countFlavors(stringFlavors));

console.log(Object.keys(froyo), Object.values(froyo));

/* function countFlavors(froyo) {
    console.log("Order Totals: ");
    for(let key in froyo){
        
    
    }
} */