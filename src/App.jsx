import { useState } from "react";
import "./App.css";

function App() {
  const [weight, setWeight] = useState(null);
  const [height, setHeight] = useState(null);
  const [bmi, setBmi] = useState("");
  const [massage, setMassage] = useState("");


  let calcBmi=(e)=>{
    e.preventDefault();
    if(!weight || !height){
      alert("please Enter Valid Value");
      return;
    }
    else{
      let bmi=weight / ((height* 0.3048) ** 2)
      setBmi(bmi.toFixed(1))


      if(bmi<18.5){
       setMassage("You are Underweight");
       
      }else if(bmi>=18.5 && bmi<=24.9){
        setMassage("You are Normal")

      }else if(bmi>=25 && bmi<30){
        setMassage("You are Overweight")

      }else if (bmi>=30){
        setMassage("You are Obese");

      }
      
      
      
      

    }
  }
  





  return (
    <>
      <div className="app">
        <div className="container">
          <form action="" onSubmit={calcBmi}>
            <div>
              <label htmlFor="weight">Weight (kgs)</label>

              <input type="number" placeholder="Enter Your Weight" value={weight}
              onChange={(e)=>setWeight(Number(e.target.value))} />
            </div>
            <div>
              <label htmlFor="height">Height (feet)</label>
              <input type="number" placeholder="Enter Your Height" value={height}
              onChange={(event)=>setHeight(Number(event.target.value))} />
            </div>
            <div>
              <button className="btn" type="submit">
                Submit
              </button>
              <button className="btn btn-outline"  type="button" onClick={() => {
                 setWeight(null);
                 setHeight(null);
                 setBmi("");
                setMassage("");}}> Reload
              </button>
 
 
               
            </div>
            <div className="center">
              <h3>Your BMI is:{bmi} </h3>
              <h3> {massage}</h3>
            </div>
          </form>
        </div>
      </div>
      
      
    </>
  );
}

export default App;
