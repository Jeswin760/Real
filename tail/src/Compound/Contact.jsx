import React from 'react'
import { toast, ToastContainer } from 'react-toastify';

function Contact() {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "958cb44d-780b-4ed7-bdc5-3a1fac6129e5");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult(data.message);
    }
  };



  return (        
    <div className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact    <span className='underline underline-offset-4 decoration-1 under font-light'>With us</span>
      </h1>
      <p className='text-gray-800'>Ready to Make a Move?
        Let's Build Your Future Together</p>
        <form onSubmit={onSubmit}>
          <div className='flex py-10'>
            <div className='w-full md:w-1/2 text-left'>
              Your Name
              <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
              type="text" name="Name" placeholder='Your Name' required/>            
            </div>
            <div className='w-full md:w-1/2 text-left md:pl-4'>
              Your Email
              <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
              type="Email" name="Email" placeholder='Your Email' required/>            
            </div>
          </div>
          <div className='my-6 text-left'>
            Message
            <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none' name='Message' Placeholder='Message' required></textarea>
          </div>
          <button className='bg-blue-600 text-white rounded py-2 px-12 mb-10' >{result ? result: "Send Message"}</button>
        </form>
        <ToastContainer />
    </div>
  )
}

export default Contact
