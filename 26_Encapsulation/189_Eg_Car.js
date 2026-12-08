class Car{
    #engine;  //.#private variable
    constructor(name, engineName){
        this.name = name;
        this.#engine = engineName;
            }
          getEngine(){
            return this.#engine;
                      }
                      setEngine(nameEngine){
                        this.#engine = nameEngine;
                                              } 

}
let Cadillac = new Car("Cadillac", "V12");
console.log(Cadillac.getEngine());
Cadillac.setEngine("V8");
console.log(Cadillac.getEngine());
