'use client'


  import { useRef,useState } from "react";

  
    async function addSeo(name:any,email:any,phone:any,message:any){
        let response = await fetch('/api/addSeo', {
        method:'POST',
        body:JSON.stringify({name,email,phone,message}),
        headers:{
            'Content-Type':'application/json'
        }
        }).then((response) => response.json())
        .then((data) => {
        return data;
        })
        .catch((error) => {
        //console.error('Error:', error);
        });
        return response;
    }

  
  export default function ContactUs() {
    const nameRef: any = useRef(null);
    const emailRef : any= useRef(null);
    const phoneRef : any= useRef(null);
    const messageRef : any= useRef(null);
    const [disableButton, setdisableButton] = useState(false);
    const [successMessageShow, setsuccessMessageShow] = useState(false);
    const [submitButtonText, setsubmitButtonText] = useState("Submit");

    async function submitSeo(){
        setdisableButton(true);
        setsubmitButtonText('Submitting please wait...')
        let response =await addSeo(nameRef.current.value,emailRef.current.value,phoneRef.current.value,messageRef.current.value)
        setdisableButton(false);
        setsuccessMessageShow(true);
        setsubmitButtonText('Submit')
        nameRef.current.value='';
        emailRef.current.value='';
        phoneRef.current.value='';
        messageRef.current.value='';
    
      }
    return (
        <section className="bg-gradient-to-b from-gray-100 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pt-32 pb-12 md:pt-40 md:pb-20">
  
            {/* Page header */}
            <div className="max-w-3xl mx-auto text-center pb-12 md:pb-20">
              <h1 className="h1">We are here to help!</h1>
              <p className='mt-3 text-xl'>
                Get in touch with our support team and
                let us know how we can help.
              </p>
            </div>
  
            {/* Form */}
            <div className="max-w-sm mx-auto">
              <form>
                <div className="flex flex-wrap -mx-3 mb-4">
                  <div className="w-full px-3">
                    <label className="block text-gray-800 text-sm font-medium mb-1" htmlFor="name">Name <span className="text-red-600">*</span></label>
                    <input id="name" ref={nameRef} type="text" className="form-input w-full text-gray-800" placeholder="Enter your name" required />
                  </div>
                </div>
                <div className="flex flex-wrap -mx-3 mb-4">
                  <div className="w-full px-3">
                    <label className="block text-gray-800 text-sm font-medium mb-1" htmlFor="email">Email <span className="text-red-600">*</span></label>
                    <input id="email" ref={emailRef}  type="email" className="form-input w-full text-gray-800" placeholder="Enter your email address" required />
                  </div>
                </div>
                <div className="flex flex-wrap -mx-3 mb-4">
                  <div className="w-full px-3">
                    <label className="block text-gray-800 text-sm font-medium mb-1" htmlFor="password">Phone number</label>
                    <input id="phone" ref={phoneRef}  type="phone" className="form-input w-full text-gray-800" placeholder="Enter your phone number" />
                  </div>
                </div>
                <div className="flex flex-wrap -mx-3 mb-4">
                  <div className="w-full px-3">
                    <label className="block text-gray-800 text-sm font-medium mb-1" htmlFor="password">Message <span className="text-red-600">*</span></label>
                    <textarea
                    aria-label='Message'
                    required
                    placeholder="Enter the message"
                    ref={messageRef}
                    className='form-input w-full text-gray-800 resize-none appearance-none'></textarea>  
                                    </div>
                </div>
                { successMessageShow && <p className="text-green-800 text-lg">Submitted successfully, you will get reply within next 24 hours.</p>}                
                <div className="flex flex-wrap -mx-3 mt-6">
                  <div className="w-full px-3">
                    <button  disabled={disableButton}  onClick={(e) => submitSeo()}className="btn text-white bg-[#3b42ca] hover:bg-[#0F17BF] w-full">
                        {submitButtonText}
                    </button>
                  </div>
                </div>
               
              </form>
             
            </div>
  
          </div>
        </div>
      </section>
    );
  }
  