import { LightningElement } from 'lwc';
import countCharMethod from '@salesforce/apex/countChar.countCharMethod'
export default class SampleLWC extends LightningElement {
    capturedValue
    handleChange(event){
        this.capturedValue = event.target.value;
        this.makeCountofChar(this.capturedValue);
    }

    makeCountofChar(capturedValue){
        countCharMethod(capturedValue)
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.log(error);
        })
    }
}
