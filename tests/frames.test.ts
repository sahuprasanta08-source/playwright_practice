import{test,expect}from"@playwright/test";

test("frame practice",async({page})=>{
    await page.goto("https://letcode.in/frame");
    
        const allFrames = page.frames();
        console.log("Total no. of frames "+allFrames.length);

  const frame1 = page.frameLocator("#firstFr");
  await frame1.locator("input[name='fname']").fill("Saurabh");
  await frame1.locator("input[name='lname']").fill("Sahu");
  await frame1.locator("input[name='email']").fill("saurabh@example.com");
        
  await page.close();      
})