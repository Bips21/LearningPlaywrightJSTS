Promise.allSettled([
    Promise.resolve("Test Case 1 Passed"),
    Promise.reject("Test Case 2 failed"),
    Promise.resolve("Test Case 3 Passed")
]).then(function (results) {
    results.forEach(function (r, i) {
        console.log("Test " + (i + 1) + ":", r.status, "-", r.value || r.reason);
    });
})
