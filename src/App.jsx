import { useState } from "react";
import Cards from "./component/Cards";
import Forms from "./component/Forms";

function App() {
  const [user, setuser] = useState([]);

  const hendleremove = (id)=>{
    setuser(()=>user.filter((item,index)=>index!=id))
  }

  const hendleFormSubmit = (data) => {
    console.log("Form Data:", data);   // ✅ debug check
    setuser([...user, data]);
  };

  return (
    <div className="w-full h-screen bg-zinc-400 flex items-center justify-center">
      <div className="container mx-auto">
        <Cards users={user} hendleremove={hendleremove} />
        <Forms hendleFormSubmit={hendleFormSubmit} />
      </div>
    </div>
  );
}

export default App;
