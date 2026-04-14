// function App() {
  //
  //     alert("Clicked on OK");
  //   }
  
  //   return (
  //     <>
  //     <h1> html page</h1>
  //       <button onClick={abc}>
  //          OK
  //       </button>
  //     </>
  //   )
  // }
  
  // export default App
  
  
  
  // function App() {
  //   
  //   
      //  const fruits =()=>{ 
  //     alert("Clicked on OK");
  //   
  // }
  
  //   return (
  //     <>
  //     <h1> html page</h1>
  //       <button onClick={abc}>
  //          OK
  //       </button>
  //     </>
  //   )
  // }
  
  // export default App
  
  
  // function App() {
  //     const fruits=(name)=>{ 
  //     alert(name)
  //   }
  
  
  //   return (
  //     <>
  //     <h1> html page</h1>
  //       <button onClick={()=>fruits("Apple")}>click me</button>
  //       <button onClick={()=>fruits("Banana")}>click me</button>
  //     </>
  //   )
  // }
  
  // export default App
  
// import { useState } from "react";

// function App() {

// const fun =()=>{
//   alert("button clicked");
// }
// const [data, setData] = useState("Hello");
//   function changeData() {
//     setData("Changed to Hello🚀");
//   }

//   return (
//     <>
//       <h1>{data}</h1>
//      <button onClick={() => fun()}>Click me</button>
//     </>
//   );
// }

// export default App;

import { useState } from "react";

function App() {
  const [money, setMoney] = useState(1000); // initial balance

  const deductMoney = () => {
    const amount = 100; // amount to deduct
    setMoney(money - amount);
  };

  return (
    <>
      <h1>Balance: ₹{money}</h1>
      <button onClick={deductMoney}>Deduct ₹100</button>
    </>
  );
}

export default App;