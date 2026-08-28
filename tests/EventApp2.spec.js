import {test, expect} from '@playwright/test';


// Setup
// - BASE_URL = https://eventhub.rahulshettyacademy.com
// - Credentials: Use your own credentials
// - Write a reusable loginAndGoToBooking(page) helper that logs in and confirms the Browse Events → link is visible

test(' Single ticket booking is eligible for refund', async ({page})=>
{
// Step 1 — Login
// - Call your login helper
    const BASE_URL = "https://eventhub.rahulshettyacademy.com"
    await page.goto(BASE_URL);
    // login
    await page.getByPlaceholder("you@email.com").fill("baba12345@gmail.com");
    await page.getByLabel("Password").fill('Babajden3234"£$$%^^&&&*/NNHO11');
    await page.locator("#login-btn").click();


// Step 2 — Book first event with 1 ticket (default)
// - Navigate to /events
    await page.locator("#nav-events").click();
// - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
    await page.locator("#event-card").first().locator("#book-now-btn").click();
// - Fill Full Name, Email (your email), Phone
    await page.locator("#customerName").fill("Max Payne");
    await page.locator("#customer-email").fill("Max@hotmail.com");
    await page.locator("#phone").fill("1234567890");
// - Click confirm button (.confirm-booking-btn)
    await page.locator("#confirm-booking").click();


// Step 3 — Navigate to booking detail
// - Click View My Bookings link
    await page.getByRole("button", {name: 'View My Bookings'}).click();
// - Assert URL is /bookings
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
// - Click the first View Details link
    await page.locator("#booking-card").first().locator("a").click();
// - Assert: text Booking Information is visible on the page
    await expect(page.getByText("Booking Information")).toBeVisible()

// Step 4 — Validate booking ref
// - Read booking ref from page
    const bookingRef = await page.locator(".font-mono").nth(1).textContent();
// - Read event title from h1
    const eventTitle = await page.locator("h1").textContent();
// - Assert validation : "first character of booking ref equals first character of event title"
    expect(bookingRef[0]).toBe(eventTitle[0]);


// Step 5 — Check refund eligibility
// - Click the Check Refund Eligibility button
    await page.locator("#check-refund-btn").click();
// - Assert: spinner element (#refund-spinner) is immediately visible
    await expect(page.locator("#refund-spinner")).toBeVisible()
// - Assert: spinner is no longer visible within 6 seconds
    await expect(page.locator("#refund-spinner")).toBeHidden({timeout: 10000})


//     Step 6 — Validate result
// - Locate result element by id 
    const result = await page.locator("#refund-result")
// - Assert it is visible
    await expect(result).toBeVisible()
// - Assert it contains text Eligible for refund
    await expect(result).toContainText("Eligible for refund.")
// - Assert it contains text Single-ticket bookings qualify for a full refund
    await expect(result).toContainText(" Single-ticket bookings qualify for a full refund.")


})




// testcase2
test('Group ticket booking is NOT eligible for refund', async ({page})=>
{


// Steps 1–2 — Same as Test 1, except after navigating to the event detail page,
//  click the + button twice to increase quantity to 3 before filling the form

// Step 1 — Login
// - Call your login helper
    const BASE_URL = "https://eventhub.rahulshettyacademy.com"
    await page.goto(BASE_URL);
    // login
    await page.getByPlaceholder("you@email.com").fill("baba12345@gmail.com");
    await page.getByLabel("Password").fill('Babajden3234"£$$%^^&&&*/NNHO11');
    await page.locator("#login-btn").click();


// Step 2 — Book first event with 1 ticket (default)
// - Navigate to /events
    await page.locator("#nav-events").click();
// - Click Book Now on the very first event card (locate data-testid="event-card" → first → data-testid="book-now-btn")
    await page.locator("#event-card").first().locator("#book-now-btn").click();
// increase the quantity to 3
    await page.getByRole("button", {name: '+'}).click({clickCount: 2});
// - Fill Full Name, Email (your email), Phone
    await page.locator("#customerName").fill("Max Payne");
    await page.locator("#customer-email").fill("Max@hotmail.com");
    await page.locator("#phone").fill("1234567890");
// - Click confirm button (.confirm-booking-btn)
    await page.locator("#confirm-booking").click();


//Steps 3–5 — Identical to Test 1

// Step 3 — Navigate to booking detail
// - Click View My Bookings link
    await page.getByRole("button", {name: 'View My Bookings'}).click();
// - Assert URL is /bookings
    await expect(page).toHaveURL(`${BASE_URL}/bookings`);
// - Click the first View Details link
    await page.locator("#booking-card").first().locator("a").click();
// - Assert: text Booking Information is visible on the page
    await expect(page.getByText("Booking Information")).toBeVisible()

// Step 4 — Validate booking ref
// - Read booking ref from page
    const bookingRef = await page.locator(".font-mono").nth(1).textContent();
// - Read event title from h1
    const eventTitle = await page.locator("h1").textContent();
// - Assert validation : "first character of booking ref equals first character of event title"
    expect(bookingRef[0]).toBe(eventTitle[0]);


// Step 5 — Check refund eligibility
// - Click the Check Refund Eligibility button
    await page.locator("#check-refund-btn").click();
// - Assert: spinner element (#refund-spinner) is immediately visible
    await expect(page.locator("#refund-spinner")).toBeVisible()
// - Assert: spinner is no longer visible within 6 seconds
    await expect(page.locator("#refund-spinner")).toBeHidden({timeout: 10000})


// Step 6 — Validate result (different assertions)
// - Assert result contains Not eligible for refund
    const result = await page.locator("#refund-result")
    await expect(result).toContainText("Not eligible for refund.");
// - Assert result contains Group bookings (3 tickets) are non-refundable
    await expect(result).toContainText(" Group bookings (3 tickets) are non-refundable.");












})






