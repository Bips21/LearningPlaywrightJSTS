class ApiClient{
    constructor(baseURL){
this.baseURL = baseURL;
    }
    get(path){
        return this.baseURL + path;
    }
}
let staging = new ApiClient("https://staging.api.com");
console.log(staging.get("/users"));
let prod = new ApiClient("https://prod.api.com");
console.log(prod.get("/prod/users"));
