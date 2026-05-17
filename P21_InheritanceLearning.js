/**
 * Inheritance:
 *      - Sharing the properties and methods across parent and child class.
 *      - "extends" keyword is used to build the relationship between parent and child
 *      - super() is used to invoke the parent class corresponding constructor
 *      - super() should be in the first line of the constructor
 *      - When there is a constructor defined by the user then invoking super() method is mandatory
 *      - Multiple Inheritance is not supported in JS and TS
 */

class TrainingInstitue {

    constructor(instituteName,instituteAddress,instituteMobile){
        this.instituteName = instituteName;
        this.instituteAddress = instituteAddress;
        this.instituteMobile = instituteMobile;
    }

    trainingStart(trainerName,courseName) {
        console.log(`Training started for ${courseName} by the mentor ${trainerName} in the ${this.instituteName} institute`)
    }

    trainingCompleted(trainerName,courseName) {
        console.log(`Training completed for ${courseName} by the mentor ${trainerName} in the ${this.instituteName} institute`)
    }

    trainingMode(mode){
        console.log(`Training mode is ${mode}`)
    }

}

class KVInfo extends TrainingInstitue {

    constructor(instituteName,instituteAddress,instituteMobile,watsupSupport){
        super(instituteName,instituteAddress,instituteMobile);
        this.watsupSupport = watsupSupport;
    }

    trainingAssistance(){
        console.log(`Training will be provided from real time experience trainer with zero fake commitment`)
    }

    institueDetails(){
        console.log(`Institue Name ${this.instituteName} address is ${this.instituteAddress} and
            watsup support is ${this.watsupSupport}`)
    }
}

const kv = new KVInfo("KV Info Training","Chennai",9841140890,"Yes");
kv.institueDetails();
kv.trainingMode("OnLine");
kv.trainingAssistance();
kv.trainingStart("Mathan","Playwright TS");
kv.trainingCompleted("Mathan","Playwright TS");
