let country = "El Salvador"
let answer = document.getElementById("Countryoption")

if(country === "El Salvador"){
    answer.textContent = "The typical food from El Salvador are: Las pupusas"
}else if(country === "Guatemala"){
    answer.textContent = "The typical food from Guatemala are: Los tamales"
}else if(country === "Honduras"){
    answer.textContent = "The typical food from Honduras are: Las empanadas"
}else if(country === "Nicaragua"){
    answer.textContent = "The typical food from Nicaragua are: Gallo pinto"
}else if(country === "Costa Rica"){
    answer.textContent = "The typical food from Costa Rica are: Casado"
}else{
    answer.textContent = "That country is not in the list"
}