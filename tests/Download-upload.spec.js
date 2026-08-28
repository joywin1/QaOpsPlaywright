const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');
const path = require('path');

// put script in function because of await --- async
// function writes the file
async function excelTest(search, replace,columnChange,filePath) {
 //     C:/Users/joywi/Downloads/download.xlsx   


const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet = workbook.getWorksheet("Sheet1");
// this function iterates with row and column(cell) 
// await on function calling
const output = await readFile(worksheet, search);
// columnChange - picks the column you want to update with respect to selected value row
const cell =  worksheet.getCell(output.row, output.col + columnChange);
cell.value = replace;

// save the file    -- read and write are asyncronise steps
await workbook.xlsx.writeFile(filePath);




}
///////////////////////////////////////////////////


async function readFile(worksheet, search) {
    // safeguard as excel starts with index 0
    // object to store row , column
    let output = {row: -1, col: -1};

    worksheet.eachRow((row,rowNumber)=>

    {
        row.eachCell((cell,colNumber)=>
        {

            if(cell.value === search){

                output.row = rowNumber;
                output.col = colNumber;
            }
            
            
        })

    })

    return output;
    
}







// calling the function
const search = 'Apple';
const replace = '999';
const filePath = "C:/Users/joywi/Downloads/download.xlsx";
const columnChange = 2;
//excelTest(search,replace,columnChange,filePath);



// test for validation

test('excel data change UP/Dn', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    // download event 
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    const download = await downloadPromise;
    
    // 2. Explicitly define your desired filename ('download.xlsx') here:
    const Fpath = path.join("C:/Users/joywi/Downloads", 'download.xlsx');
    
    // 3. Save the temporary Playwright download to your explicit file path
    await download.saveAs(Fpath);
    //await page.pause();
    
    //function call
    excelTest(search,replace,columnChange,filePath);

    await page.locator("#fileinput").click();
    // works only on element which has type='file' attribute
    await page.locator("#fileinput").setInputFiles(filePath)

    // assertions
    const textLocator = await page.getByText(search);
    const desiredRow = await page.getByRole('row').filter({has: textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(replace)
    




})