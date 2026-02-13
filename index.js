//froyo Object - will store flavors and a count of them
let froyo = {
}
const userInputString = prompt(
  "Please enter some froyo flavors separated by commas.",
  "vanilla,vanilla,vanilla,strawberry,coffee,coffee"
);
function convertToStringArray(commaSeparatedStrings){
    // Split the strings into an array of strings. //used from block3.03 stats assignment
    const strings = commaSeparatedStrings.split(",");
    return strings;
}
//stringFlavors holds the array returned by convertToStringArray Function
let stringFlavors = convertToStringArray(userInputString);

//countFlavors function - adds flavor to object, or adds to the value if already exists. 
function countFlavors(flavorCount){
    for(let i = 0; i <stringFlavors.length; i++){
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