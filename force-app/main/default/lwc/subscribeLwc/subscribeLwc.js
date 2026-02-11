import { LightningElement,wire,track } from 'lwc';
import InsuranceMC from '@salesforce/messageChannel/insuranceChannel__c';
import vehicleData from '@salesforce/apex/CarDataServiceClass.vehicleData';
import createInsurance from '@salesforce/apex/CarDataServiceClass.createInsurance';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import {
    subscribe,
    unsubscribe,
    APPLICATION_SCOPE,
    MessageContext
  } from 'lightning/messageService';

export default class SubscribeLwc extends LightningElement {
    insuranceAmount
    insuranceName
    selectedValue
    vehicleOptions = [];
    @track isModalOpen = false;
    insuranceId;
    insurancePlan;
@wire(vehicleData)
datas({data,error}){
    if(data){
        this.vehicleOptions = data.map(item=>{
            return {label:item.Name,value:item.Id}
        })
    }
}

     @wire(MessageContext)
     messageContext;


    subscription = null;
     
  
    // Subscribe to the message channel
    subscribeMC() {
        // local boatId must receive the recordId from the message
        this.subscription = subscribe(
            this.messageContext,
            InsuranceMC,
            (message) => this.insuranceId = message.recordId,
            {scope: APPLICATION_SCOPE}
        );
        console.log('parent Insurance',this.insuranceId)
    }
  
    // Calls subscribeMC()
    connectedCallback() { 
        if (this.subscription) {
            return;
        }
        this.subscribeMC();
    }

    handleOpenModal(event){
        this.isModalOpen = true;
    }

    handleCloseModal(event){
        this.isModalOpen = false;
    }
    handleChange(event){
        this.selectedValue = event.target.value;
        console.log(this.selectedValue);
    }
    handleParam(event){
        const field = event.target.name;
        if (field === 'Name') this.insuranceName = event.target.value;
        else if (field === 'Amount__c') this.insuranceAmount = event.target.value;
    }
    handleSubmit(){
       const Name=this.insuranceName;
       const Amounts=this.insuranceAmount;
       const vehicleId = this.selectedValue; 

       createInsurance({name:Name,amount:Amounts,vehicleId:vehicleId}).then((item) => {
    
            this.insurancePlan = item;
            console.log('plaaan',this.insurancePlan);
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Insurance record created successfully',
                        variant: 'success'
                    })
                );
                this.isModalOpen = false;
                this.clearFields();
            }).catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error creating record',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });

            

    }
    clearFields() {
        this.insuranceName = '';
        this.insuranceAmount = '';
        this.selectedValue = '';
    }
    }

    
