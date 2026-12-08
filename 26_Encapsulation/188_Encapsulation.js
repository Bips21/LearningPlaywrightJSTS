class Person {
    // Hide my variables
    #child1;
    #child2;

    constructor(name, child1, child2) {
        this.name = name;
        this.#child1 = child1;
        this.#child2 = child2;
    }
    getChild() {
        return this.#child1;
    }
    setChild(change_name) {
        {
            this.#child1 = change_name;
        }
    }
}

let p = new Person("Bipesh", "Kim", "William");
// console.log(p.#child1); // error
console.log(p.getChild());

p.setChild("Kimberly");
console.log(p.getChild());
