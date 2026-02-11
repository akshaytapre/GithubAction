import { LightningElement ,api,wire} from 'lwc';
import insurancePlans from '@salesforce/apex/CarDataServiceClass.insurancePlans'
import { MessageContext, publish } from 'lightning/messageService';
import InsuranceMC from '@salesforce/messageChannel/insuranceChannel__c';
export default class TabComponent extends LightningElement {


    @api carTypeId
    cardata =[];
    insuranceId
    @wire(MessageContext)
    messageContext;

    @wire(insurancePlans,{ids:'$carTypeId'})
    carData({data,error}){
        if(data){
            this.cardata = data;
            console.log(data)
        }
    }
    handleTile(event){
        this.insuranceId = event.detail.insuranceId;
        console.log('tabbbbbb',this.insuranceId)
        this.sendMessageService(this.insuranceId);
    }
    sendMessageService(insuranceId) { 
    // explicitly pass boatId to the parameter recordId
    publish(this.messageContext, InsuranceMC, { recordId : insuranceId });
  }
    }
