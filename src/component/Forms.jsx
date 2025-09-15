import { useForm } from "react-hook-form";

function Forms({ hendleFormSubmit }) {
  const { register, handleSubmit,reset } = useForm();   // ✅ सही तरीका
  const handleSubmitform=(data) => {
    hendleFormSubmit(data);
    reset();
  }
  return (
    <div className="mt-2 flex justify-center">
      <form
        className="flex gap-5 flex-wrap"
        onSubmit={handleSubmit(handleSubmitform)}
      >
        <input
          {...register("name")}
          className="outline-none font-semibold bg-gray-300 rounded-md p-1"
          type="text"
          placeholder="Name"
        />
        <input
          {...register("email")}
          className="outline-none font-semibold bg-gray-300 rounded-md p-1"
          type="email"
          placeholder="Email"
        />
        <input
          {...register("image")}   // ✅ छोटा 'i' (Card.jsx में भी यही key use होगी)
          className="outline-none font-semibold bg-gray-300 rounded-md p-1"
          type="url"
          placeholder="Image URL"
        />
        <input
          {...register("paragraph")}
          className="outline-none font-semibold bg-gray-300 rounded-md p-1"
          type="text"
          placeholder="Enter Paragraph"
        />
        <input
          className="px-3 py-1 bg-blue-500 font-bold rounded-full text-gray-300 cursor-pointer"
          type="submit"
        />
      </form>
    </div>
  );
}

export default Forms;
