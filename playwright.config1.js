// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';
import { TIMEOUT } from 'node:dns';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  // global timeout for page and locators
  timeout : 30*1000,
  expect : {
    // this timeout is for assertions
     timeout : 5*1000,
  },
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  
  
  
  
  

  use: {
    // timeout for each actions
    actionTimeout: 10*1000,
    // initial page got to timeout
    navigationTimeout: 30*1000,

    // chromium firefox
    browserName : 'chromium',
    headless: false,
    // on testcase failure
    trace: 'retain-on-failure',
    acceptDownloads: true,  // Required to allow downloads
    
  },

 
});

// must needed to run all the declared changed in this file
module.exports = config

