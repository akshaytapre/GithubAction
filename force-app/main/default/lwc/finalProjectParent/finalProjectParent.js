import { LightningElement } from 'lwc';

export default class FinalProjectParent extends LightningElement {
    caridsssssss =''
    handleChild(event){
        console.log('event',event.detail);
        this.caridsssssss = event.detail;
    }
}