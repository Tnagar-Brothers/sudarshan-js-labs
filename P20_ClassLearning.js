/**
 * Class
 *      - Class is a blue print which can hold common properties and methods can be  shared across an object.
 *      - A class is defined using the keyword called class.
 *      - A class contain class variables, static variable and local variables
 *      - A function which presence inside a class is called as Method
 *      - The class variables can be declared inside the constructor
 *      - Contructors are used to initiate the class variables and Object
 *      - Constructor should be declared as constructor keyword
 *      - Constructor will get invoked when we create an object for a class.
 *      - this keyword will represent an instance of a class (Object)
 *      - this keyword will represent the current class class variables and methods .
 *      - this keyword is mandatory to access the class properties and methods
 */


/**
 * Class Room Assignment
 * =====================
 * Create a class called Institute which has below class properties and methods
 *  - studentName
 *  - studentRollNo
 *  - batch = "Weekend"
 * 
 *  startBatch()
 *  completeBatch()
 *  courseDetails()
 *  courseFees()
 *  display()
 */
class Car {
    brand;
    model;
    year;
    speed = 0;

    constructor(brand,model,year){
        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    startEngine(){
        console.log(`The engine of ${this.brand}, will be very smmooth`)
    }

    stopEngine(){
        console.log(`All the car models will be having switch to stop the car`)
    }

    moveCar(newspeed){
        this.speed = newspeed;
        console.log('New speed is '+this.speed);
    }

    display(){
        this.startEngine();
    }

}

const car1 = new Car('Maruti','swift',2026);
car1.startEngine();
car1.stopEngine();
car1.moveCar(40);


class StudentDetails {

batch = "Weekend";

    constructor(studentName,studentRollNo,studentMobile){
        this.studentName = studentName;
        this.studentRollNo = studentRollNo;
        this.studentMobile = studentMobile;
    }

studentDetails(){
    console.log(`Student name ${this.studentName} and RollNo is ${this.studentRollNo} and batch is ${this.batch}.`)
}
}

const stud1 = new StudentDetails('Aravind',100,9844444555);
stud1.studentDetails();