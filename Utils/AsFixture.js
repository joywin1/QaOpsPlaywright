const  base = require('@playwright/test');
const {request} = require('@playwright/test');







exports.customtest = base.test.extend({


    // Fixture for Login
    authenticatedPage : async ({browser}, use)=>
    {
        const context = await browser.newContext()
        const page = await context.newPage();
        page.goto("https://eventhub.rahulshettyacademy.com/login");
        await page.getByPlaceholder("you@email.com").fill("gmailguy@gmail.com");
        await page.getByLabel("Password").fill('A123456$');
        await page.locator("#login-btn").click();
        await page.locator("a span[class*='inline-flex']").waitFor();
        
        await use(page);
        


    },

    createEvent : async ({}, use)=>
    {
        // api call for login
        const LoginPayload = {email: "gmailguy@gmail.com", password: "A123456$"};
        const apiContext = await request.newContext();
         const loginResponse =  await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
            {
                data: LoginPayload
            })

        const loginTesponseJson =  await loginResponse.json();
   
        const token = loginTesponseJson.token
        console.log(token)

        const eventPayload = {
                                title: "The Grand SunBurn",
                                description: "The Best Event of your Life!!",
                                category: "Concert",
                                venue: "Calangut Community Groung",
                                city: "Goa",
                                eventDate: "2026-12-25T09:00:00.000Z",
                                price: 4000,
                                totalSeats: 1500,
                                imageUrl: "https://images.squarespace-cdn.com/content/v1/625f03a32594c86b2b12e8e6/1709906364969-QGKS9S5F7EGIPHW4QKDB/SUNBURN+GOA+2022+-+011.jpg"
                                }
        // api call to create an event
        const eventResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
                {
                    data: eventPayload,
                    headers:{
                        'Authorization': `Bearer ${token}`
                    },
                    
                }
            )

       const eventResponsejson = await eventResponse.json();
       const eventId = eventResponsejson.data.id;

       await use(eventId);
    
       







    }


})

