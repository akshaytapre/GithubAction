public with sharing class countChar {
    @AuraEnabled
    public static Map<String,Integer> countCharMethod(String capturedValue){
        Map<String,Integer> mapOfChar = new Map<String,Integer>();
        for(Integer i=0;i<capturedValue.length();i++){
            String key = capturedValue.substring(i,i+1);
            if(mapOfChar.containsKey(key)){
                Integer value = mapOfChar.get(key);
                
            }
        }
        //System.debug
        return mapOfChar;
}
}