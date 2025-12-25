import {test,expect} from '@playwright/test';

test.beforeAll( async()=>{
    console.log("BeforeAll hook");
})

test.afterAll(async ()=>{
    console.log("AfterAll hook");
})

test.beforeEach(async ()=>{
    console.log("BeforeEach hook");
})

test.afterEach(async()=>{
    console.log("AfrerEach hook");
})

test.describe("Group1", async()=>{

    test("test1", async()=>{
        console.log("from test1");
    })

    test("test2", async()=>{
        console.log("from test2");
    })
})

// test.describe.skip ()  -> To skip particular block of testcases.
test.describe.only("Group2", async()=>{

    test("test3", async()=>{
        console.log("from test3");
    })

    test("test4", async()=>{
        console.log("from test4");
    })
})