class BaseTest {
    setup() {
        console.log("Base: Open Browser");
    }
}
class APITest extends BaseTest{
    setup() {
        console.log("APITest: Open Browser");
    }
}
let bTest = new BaseTest();
let test = new APITest();
bTest.setup();
test.setup();