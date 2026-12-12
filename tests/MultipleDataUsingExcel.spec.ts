import path from 'path'
import{test} from '../fixtures/ErpFixtures'
import { ExcelFileUtil } from '../Utils/ExcelFileUtil'
import { SuppliersPage } from '../Pages/SuppliersPage'
//read excel file path
let FileName=path.join(__dirname,"../TestData/StockERRpData.xlsx")
//decalare 2 variable for sheets
let supSheet:any
let cupSheet:any
try {
    //read supplier data
    supSheet=ExcelFileUtil.getExcelData(FileName,"Suppliers")
        //read Customer data
        cupSheet=ExcelFileUtil.getExcelData(FileName,"Customers")



    
} catch (error) {
    console.log("Missing Excel Path")
    
}
test.describe("EHR Module Inventory",()=>{
    //test case for supplier
    for (const data of supSheet) {
        test(`Supplier Module ${data.SupplierName}`,async({supplierpage})=>{
            await supplierpage.addSupplier(
            data.SupplierName,
            data.Address,
            data.City,
            data.Country,
            data.Cperson,
            data.Pnumber,
            data.Email,
            data.Mnumber,
            data.Notes
            )
            await supplierpage.supplierTable()
        })
        
    }
    //test case for customer
    for (const testdata of cupSheet) {
        test(`Customer Module ${testdata.CustomerName}`,async({customerpage})=>{
            await customerpage.addCustomer(
                testdata.CustomerName,
                testdata.Address,
            testdata.City,
            testdata.Country,
            testdata.cperson,
            testdata.pnumber,
            testdata.email,
            testdata.mnumber,
            testdata.Notes
            )
            await customerpage.customerTable()
            

        })
        
    }
})
//nsole.log(supSheet)
//nsole.log(cupSheet)

						
