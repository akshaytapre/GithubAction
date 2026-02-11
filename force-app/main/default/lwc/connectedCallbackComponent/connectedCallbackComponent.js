import { LightningElement,wire } from 'lwc';
import getInsurances from '@salesforce/apex/RoadSideInsuranceClass.getInsurances'
export default class ConnectedCallbackComponent extends LightningElement {
    
    insurance
    error
    connectedCallback(){
         this.loadData()
        
    }



    loadData(){
        getInsurances().then(result=> {
            this.insurance = result
            console.log(this.insurance)
        }).catch(error=> {this.error = error})
            
    }
    
}