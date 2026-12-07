class Car{
    // Constructor
    // Default vs Param

    constructor(assigned_name){
        this.name = assigned_name;
    }
}

let GMC_Denali = new Car("Denali");
console.log(GMC_Denali.name);

let Cadillac_Escalade = new Car("Escalade");
console.log(Cadillac_Escalade.name);

const Yukon = new Car("Yukon");     // constructor runs → "Denali"
const Terramont = new Car("Terramont");