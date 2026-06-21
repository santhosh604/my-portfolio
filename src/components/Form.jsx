
export default function Form() {

    const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const response = await fetch("https://formsubmit.co/ajax/santhoshchinnolla75@gmail.com",
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();
  if (data.success) {
    alert("Message Sent Successfully");
    e.target.reset();
  }
};
    return (
        <form onSubmit={handleSubmit} className="mt-10 gap-5 border-2 border-gray-200 flex flex-col max-w-120 p-10 w-full rounded-2xl" >
            <input
               type="text" 
               className="border border-gray-500 md:text-2xl text-amber-50 p-3 rounded-xl "
               name="name"
               placeholder="Name"
               required
            />
            <input
               type="email"
               name="email" 
               className="border border-gray-500 md:text-2xl text-amber-50 p-3 rounded-xl"
               placeholder="Email"
               required
            />
            <textarea
               name="message"
               placeholder="Message"
               className="border border-gray-500 md:text-2xl text-amber-50 p-3 rounded-xl"
               required
            />
            <button type="submit" className="outline-none md:text-2xl bg-blue-500 text-amber-50 md:p-4 p-3 cursor-pointer rounded-2xl text-center">Send Message</button>
        </form>
    )
}