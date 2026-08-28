import {test, expect} from '@playwright/test';





test('Event Booking', async ({page})=>{

    const BASE_URL = "https://eventhub.rahulshettyacademy.com"
    await page.goto(BASE_URL);
    // login
    await page.getByPlaceholder("you@email.com").fill("baba12345@gmail.com");
    await page.getByLabel("Password").fill('Babajden3234"£$$%^^&&&*/NNHO11');
    await page.locator("#login-btn").click();
    // arrertion to check login sucess
    await page.locator("a span[class*='inline-flex']").waitFor();
    await expect(page.locator("a span[class*='inline-flex']")).toContainText("Browse Events");
    
    // Step 2 — Create a new event
// - Navigate to /admin/events
// - Generate a unique event title using Test Event ${Date.now()} — store this in a variable, you will need it throughout the test
// - Fill Title field (locate by id #event-title-input)
// - Fill Description textarea (locate using #admin-event-form textarea)
// - Fill City field (locate by label City)
// - Fill Venue field (locate by label Venue)
// - Fill Event Date & Time field (locate by label Event Date & Time) — use your futureDateValue() helper
// - Fill Price ($) field (locate by label Price ($)) — use any number e.g. 100
// - Fill Total Seats field (locate by label Total Seats) — use 50
// - Click the submit button (locate by id #add-event-btn)
// - Assert: toast message Event created! is visible
    // create a new event
    await page.getByRole("button",{name: 'Admin'}).click();
    await page.locator("div a.flex").nth(1).waitFor();
    await page.locator("div a.flex").nth(1).click();
    // `${}` syntax used as to load time in a string as regular expression
    const eventName = `Test Event ${Date.now()}`;   
    //const eventName = "the big bang";   
    await page.locator("#event-title-input").fill(eventName);
    await page.locator("#admin-event-form textarea").fill("This is the Biggest Event in the history of your time!!");
    await page.getByLabel("City").fill("Goa");
    await page.getByLabel("Venue").fill("Gesper Dias Goa");
    await page.getByLabel("Event Date & Time").fill("2027-01-01T22:00");
    await page.getByLabel("Price ($)").fill("65");
    await page.getByLabel("Total Seats").fill("300");
    await page.locator("#add-event-btn").click();
    await page.getByText("✓Event created!×").waitFor();
    await expect(page.getByText("✓Event created!×")).toBeVisible();

// Step 3 — Find the event card and capture seats
// - Navigate to /events
    await page.locator("#nav-events").click();
// - Get all event cards (locate by data-testid="event-card")
    const eventCards = page.locator("#event-card")
    await eventCards.last().waitFor()
    
// - Assert the first card is visible (confirms page loaded)
    await expect(eventCards.nth(0)).toBeVisible();
// - From all cards, filter for the one that contains your event title text
    const myCard = await eventCards.filter({ has: page.locator("h3", { hasText: eventName }) });
// - Assert the matched card is visible (timeout 5 seconds)
    await expect(myCard).toBeVisible()
// - Read the seat count text from that card (locate element containing text seat, parse integer from its inner text) — store this as seatsBeforeBooking
    const text = await myCard.locator(".text-emerald-600").textContent();
    let seatsBeforeBooking =  parseInt(text.split(" ")[0]);
    //console.log(seatsBeforeBooking)


// Step 4 — Start booking
// - On the matched event card, click the Book Now button (locate by data-testid="book-now-btn" inside the card)

    await myCard.locator("#book-now-btn").click();

// Step 5 — Fill booking form
// - Assert: element with id #ticket-count has text 1 (default quantity)
    await expect(page.locator("#ticket-count")).toHaveText("1");
// - Fill Full Name (locate by label Full Name)
    await page.getByLabel("Full Name").fill("Max Payne");
// - Fill Email (locate by id #customer-email)
    await page.locator("#customer-email").fill("Max@hotmail.com");
// - Fill Phone (locate by placeholder +91 98765 43210)
    await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
// - Click the confirm button (locate by CSS class .confirm-booking-btn)
    await page.locator(".confirm-booking-btn").click();

// Step 6 — Verify booking confirmation
// - Locate the booking reference element (locate by CSS class .booking-ref, take .first())
    const booking = await page.locator(".booking-ref");
    await booking.waitFor();
// - Assert it is visible
    await expect(booking).toBeVisible()
// - Read its inner text, trim it — store as bookingRef
    const bookingRef =await booking.textContent();
    console.log(bookingRef)


// Step 7 — Verify in My Bookings
// - Click the link View My Bookings
    await page.getByRole("button",{name: 'View My Bookings'}).click();
// - Assert: URL is BASE_URL/bookings   // page is current page url , using `expression
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
// - Get all booking cards (locate by id #booking-card)
    const bookingCards = page.locator("#booking-card");
    await bookingCards.first().waitFor();
// - Assert the first booking card is visible
    expect(bookingCards.first()).toBeVisible();
// - Filter booking cards for the one that contains an element with class .booking-ref matching your bookingRef text
   const myBooking =  await bookingCards.filter({hasText: bookingRef});
// - Assert that matched card is visible
    await expect(myBooking).toBeVisible();
// - Assert that matched card contains your eventTitle text
    await expect(myBooking.locator("h3")).toContainText(eventName);




// Step 8 — Verify seat reduction
// - Navigate back to /events
    await page.locator("#nav-events").click();
    //await page.pause()
// - Assert the first event card is visible
    const updateCards = page.locator("#event-card")
    await updateCards.last().waitFor()
    await page.waitForTimeout(1000);
    console.log(await updateCards.count())
    await expect(updateCards.nth(0)).toBeVisible();
// - Filter cards AGIAN using hasText: eventTitle
    const theCard = await updateCards.filter({ has: page.locator("h3", { hasText: eventName }) });
// - Assert the card is visible
    await expect(theCard).toBeVisible();
// - Read the seat count text again (same as Step 3) — store as seatsAfterBooking
    const text2 = await theCard.locator(".text-emerald-600").textContent();
    let seatsAfterBooking =  parseInt(text2.split(" ")[0]);
    console.log(seatsAfterBooking)
// - Assert: seatsAfterBooking === seatsBeforeBooking - 1
    expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1)

















    








    //await page.pause();









});
