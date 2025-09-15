function Card({ user,hendleremove,key,id }) {
  return (
    <div className="w-40  h-full bg-gray-500 rounded-lg flex flex-col items-center p-1">
      <div className="image w-15 h-15 rounded-full overflow-hidden">
        <img
          className="w-full h-full object-cover"
          src={user.image}   // ✅ अब image मिलेगा
          alt=""
        />
      </div>
      <h1 className="font-bold text-center pt-2">{user.name}</h1>
      <h3 className="opacity-60 text-center text-[9px] font-semibold">{user.email}</h3>
      <p className="text-center text-[12px] py-2 leading-3">{user.paragraph}</p>
      <button className="px-3 py-1 bg-red-600 cursor-pointer text-gray-300 font-bold rounded-full" 
      onClick={()=>hendleremove(id)}
      >
        Remove It
      </button>
    </div>
  );
}

export default Card;
