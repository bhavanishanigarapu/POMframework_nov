import {test} from '../fixtures/ErpFixtures'
test.describe('Erp Modules Inventory',()=>{
    //test supplier module
    test('Validate Supplier',async({supplierpage})=>{
        await supplierpage.addSupplier(
            'Rahul1',
            'Hyd12',
            'Ameerpet1',
            'India',
            'Qedge',
            '987654875652',
            'Test1@gmail.com',
            '876534113',
            'Iam new Supplier1'
        )
        await supplierpage.supplierTable()
    })
    test('Customer Module',async({customerpage})=>{
        await customerpage.addCustomer(
            'CustomerNew12',
            'Bnglr12',
            'Manikonda',
            'India3',
            'Qedge3',
            '86754323113',
            'test1113@gmail.com',
            '7867511665',
            'New Customer1'
        )
         await customerpage.customerTable()
    })
})
