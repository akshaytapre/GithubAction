import { LightningElement ,wire} from 'lwc';
import getCarType from '@salesforce/apex/CarDataServiceClass.getCarType'
export default class ComponentDisplayPage extends LightningElement {
    carOptions='';
    selectedId =''
    @wire(getCarType)
    datas({data,error}){
        if(data){
    this.carOptions=data.map(type=>{
        return {
            label:type.Name,
            value:type.Id
        }
    })

            console.log(data)
        }
    }
    handleComponentChange(event){
        this.selectedId = event.target.value;
        console.log(this.selectedId)
    }
}