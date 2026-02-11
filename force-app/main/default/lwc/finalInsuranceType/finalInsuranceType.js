import { LightningElement,api,wire,track } from 'lwc';
import getInsurance from '@salesforce/apex/RoadSideInsuranceClass.getInsurance'
export default class FinalInsuranceType extends LightningElement {
    @api vehId;
    @track insurance;
    @wire(getInsurance,{vehId:'$vehId'})
    //Property
    dats(result){
        this.insurance = result;
    }

    mapMarkers = [
        {
            location: {
                Latitude: '37.790197',
                Longitude: '-122.396879',
            },
        },
    ];
    
}