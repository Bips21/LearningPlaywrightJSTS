function openBrowser() {
    return new Promise(function (resolve) {
        resolve("Browser Opened");
    });
}
function goToLogin() {
    return new Promise(function (resolve) {
        resolve("Login Page Opened");
    });
}
function enterCredentials() {
    return new Promise(function (resolve) {
        resolve("Credentials Entered");
    });
}
function clickLogin() {
    return new Promise(function (resolve) {
        resolve("Login Button Clicked");
    })
}
openBrowser()
    .then(function (message) {
        console.log("Step 1 :", message);
        return goToLogin();
    }).then(function (message) {
        console.log("Step 2 :", message);
        return enterCredentials();
    }).then(function (message) {
        console.log("Step 3 :", message);
        return clickLogin();
    }).then(function(message){
        console.log("Step 4 :", message);
    }).catch(function(error){
        console.log("Error Occurred", error);
    }).finally(function(){
        console.log("Done Execution of the Promise Chain!");
    });
        
