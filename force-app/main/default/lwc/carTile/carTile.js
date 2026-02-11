import { LightningElement,api } from 'lwc';
import Background from '@salesforce/resourceUrl/Background';
export default class CarTile extends LightningElement {
    backgroundImage  = Background;
    @api car
    @api insuranceId

    get backgroundStyle() {
        return `background-image: url(${Background});`;
    }

    handleClick(event){
        console.log('tile is clicked' ,this.insuranceId)
        const carClicked = new CustomEvent('carclicked', {
            detail: {
                
                insuranceId: this.insuranceId
            }
        });
        this.dispatchEvent(carClicked);
    }
}