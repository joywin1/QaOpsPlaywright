const {test, expect, request} =  require("@playwright/test");


const LoginPayload = {email: "yahooguy@yahoo.com", password: "A123456$"}

async function loginAs(page) {
   
    const BASE_URL = "https://eventhub.rahulshettyacademy.com"
    await page.goto(BASE_URL);
    // login
    await page.getByPlaceholder("you@email.com").fill("gmailguy@gmail.com");
    await page.getByLabel("Password").fill('A123456$');
    await page.locator("#login-btn").click();
    await page.locator("a span[class*='inline-flex']").waitFor();
    
}



test('Cross-User Booking Access Denied', async({page}) =>{
   
    const apiContext = await request.newContext();
    

// Step 1 — Login as Yahoo user via API  -
// - Use request.post() to call POST /api/auth/login - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Auth/post_auth_login)
// - Pass { email, password } as the request body under the data key    

    const loginResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login", 
                    {
                        data: LoginPayload
                    })

// - Assert the response is OK (loginRes.ok() is truthy)
    await expect(loginResponse.ok()).toBeTruthy()
    const loginTesponseJson =  await loginResponse.json();
   

    //await page.goto("https://eventhub.rahulshettyacademy.com/");
// - Parse the JSON response and extract token — you will use this for all subsequent API calls
    const token = loginTesponseJson.token
    console.log(token)

//     Step 2 — Fetch events via API to get a valid event ID
// - Use request.get() to call GET /api/events - (Refer below API Doc link to construct )- https://api.eventhub.rahulshettyacademy.com/api/docs/#/Events/get_events)
// - Pass Authorization: Bearer <token> in the request headers   
const responseId =  await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/events?page=1",
        {
            
            headers:{
                
                'Authorization': `Bearer ${token}`
                
            } 
            
            
        }
    )



// - Assert the response is OK
    const responseIdJson = await responseId.json();
    //console.log(responseIdJson)
// - Parse the JSON, read data[0].id — store this as eventId
     let EventId =  responseIdJson.data[0].id;
    //console.log(eventId)





    //     Step 3 — Create a booking via API as Yahoo user
// - Use request.post() to call POST /api/bookings  - (Refer below API Doc link to construct )-
// https://api.eventhub.rahulshettyacademy.com/api/docs/#/Bookings/post_bookings
// - Pass Authorization: Bearer <token> in headers
// - Pass the booking payload in data:
// - eventId — from Step 2
// - customerName — any name e.g. 'Yahoo User'
// - customerEmail — Yahoo user's email
// - customerPhone — any 10-digit number
// - quantity — 1

    const OrderPayload = {customerName: "Yahoo", customerEmail: "yahooguy@yahoo.com", customerPhone: "1234567890", quantity: 1, eventId : EventId}

    const orderResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",
        
        {
            data: OrderPayload,
            headers: {

                'Authorization': `Bearer ${token}`
            }


        }
    )

// - Assert the response is OK
    //await expect(orderResponse.ok()).toBeTruthy()
// - Parse the JSON and extract data.id — store as yahooBookingId
    const orderResponseJason = await orderResponse.json();
    console.log(orderResponseJason)
    const orderID = orderResponseJason.data.id
    console.log(orderID)


// Step 4 — Login as Gmail user via browser UI
// - Call your loginAs(page, GMAIL_USER) helper
    await loginAs(page);


// Step 5 — Navigate to Yahoo's booking URL as Gmail user
// - Navigate directly to /bookings/${yahooBookingId}
    await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${orderID}`)
// - Pass { waitUntil: 'networkidle' } as the navigation option so the page fully resolves before asserting
    await page.waitForLoadState("networkidle");
   //await page.pause()
// Step 6 — Validate Access Denied
// - Assert text Access Denied is visible
    await expect(page.locator("div h3").getByText("Access Denied")).toBeVisible()
// - Assert text You are not authorized to view this booking is visible
    await expect(page.locator("div p").getByText("You are not authorized to view this booking.")).toBeVisible()






})
