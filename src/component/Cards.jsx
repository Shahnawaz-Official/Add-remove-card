import Card from "./Card";

function Cards({ users,hendleremove }) {
  return (
    <div className="w-full items-center justify-center rounded-md p-2 flex flex-wrap gap-5 max-h-[50vh] overflow-auto">
      {users.map((item, index) => (
        <Card hendleremove={hendleremove} id={index} key={index} user={item} />   // ✅ सही prop नाम
      ))}
    </div>
  );
}

export default Cards;
