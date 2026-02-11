import { LightningElement,wire } from 'lwc';
import getCar from '@salesforce/apex/RoadSideInsuranceClass.getCar'
export default class FinalComboChild extends LightningElement {
   
        options = ''
        selectedId =''
        name=''
        @wire(getCar)
        //Function
        varData({data,error}){
            if(data){
                console.log(data);
                this.options = data.map(item=>{
                    return {
                        label:item.Name,
                        value:item.Id
                    }
                }
                    
                )
            }
        }


        handleChange(event){
            this.selectedId  = event.target.value;
            console.log('value',this.selectedId);

            const ev = new CustomEvent('carid', {
                detail: this.selectedId
            });


            this.dispatchEvent(ev);
     
        }
    
}