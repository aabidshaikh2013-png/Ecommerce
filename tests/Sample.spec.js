const { test,expect } = require("@playwright/test")

test ("My feature",async({page})=>
{
await page.goto("https://google.com");
}
);